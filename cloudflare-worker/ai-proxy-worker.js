/**
 * LinguaPath Rate-Limited AI Proxy — Cloudflare Worker Template
 * Purpose: Tier 2 Judge Sandbox Proxy so TLU AI Challenge judges can test live LLM grading
 *          WITHOUT exposing any API key in client-side source code.
 *
 * Deploy (Cloudflare Workers Free Tier):
 *   1. wrangler secret put GEMINI_API_KEY
 *   2. wrangler secret put JUDGE_PASSKEY   (optional passkey for elevated judge quota)
 *   3. Paste Worker URL into LinguaPath "Proxy URL (Judge Sandbox)" field.
 *
 * Security controls:
 *   - Strict Origin CORS allowlist
 *   - Per-IP sliding window rate limiter (15 req / hour default; 60 req / hour with valid X-LP-Judge-Passkey)
 *   - Model whitelist & 16 KB payload ceiling
 *   - Zero secrets in repository
 */

const ALLOWED_ORIGINS = new Set([
  'https://imizuto.github.io',
  'http://127.0.0.1:8899',
  'http://localhost:8899',
  'http://127.0.0.1:8897',
  'http://localhost:8897'
]);

const ALLOWED_MODELS = new Set([
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash'
]);

const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 60 * 60 * 1000;
const PUBLIC_LIMIT_PER_HOUR = 15;
const JUDGE_LIMIT_PER_HOUR = 60;

// Lightweight per-isolate rate limiter (upgrade to Cloudflare KV / Durable Objects for multi-region scale)
const ipHits = new Map();

function corsHeaders(origin) {
  const allowed = origin && ALLOWED_ORIGINS.has(origin) ? origin : 'https://imizuto.github.io';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-LP-Judge-Passkey',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function checkRateLimit(key, limit) {
  const now = Date.now();
  const list = (ipHits.get(key) || []).filter((ts) => now - ts < WINDOW_MS);
  if (list.length >= limit) {
    ipHits.set(key, list);
    return { ok: false, remaining: 0 };
  }
  list.push(now);
  ipHits.set(key, list);
  return { ok: true, remaining: Math.max(0, limit - list.length) };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
        status: 405,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return new Response(JSON.stringify({ error: 'Origin not allowed' }), {
        status: 403,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }
    if (!env || !env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Worker missing GEMINI_API_KEY secret' }), {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return new Response(JSON.stringify({ error: 'Payload exceeds 16 KB safety limit' }), {
        status: 413,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'local';
    const passkey = request.headers.get('X-LP-Judge-Passkey') || '';
    const isJudge = Boolean(env.JUDGE_PASSKEY && passkey && passkey === env.JUDGE_PASSKEY);
    const rate = checkRateLimit((isJudge ? 'judge:' : 'pub:') + clientIp, isJudge ? JUDGE_LIMIT_PER_HOUR : PUBLIC_LIMIT_PER_HOUR);
    if (!rate.ok) {
      return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please retry later or use Tier 1 Offline / BYOK.' }), {
        status: 429,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch (_) {
      return new Response(JSON.stringify({ error: 'Invalid JSON payload' }), {
        status: 400,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    const model = ALLOWED_MODELS.has(payload.model) ? payload.model : 'gemini-2.5-flash-lite';
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

    const upstreamRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: String(payload.systemPrompt || '').slice(0, 2500) }] },
        contents: [{ role: 'user', parts: [{ text: String(payload.userPrompt || '').slice(0, 10000) }] }],
        generationConfig: {
          temperature: Math.min(0.6, Math.max(0, Number(payload.temperature) || 0.25)),
          maxOutputTokens: Math.min(3072, Math.max(256, Number(payload.maxOutputTokens) || 2048)),
          responseMimeType: 'application/json'
        }
      })
    });

    const upstreamJson = await upstreamRes.json().catch(() => ({}));
    if (!upstreamRes.ok) {
      return new Response(JSON.stringify({ error: upstreamJson?.error?.message || `Upstream HTTP ${upstreamRes.status}` }), {
        status: upstreamRes.status,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    const text = (upstreamJson?.candidates?.[0]?.content?.parts || [])
      .map((pt) => pt.text || '')
      .join('\n');

    return new Response(JSON.stringify({
      text,
      model,
      judgeMode: isJudge,
      remainingQuota: rate.remaining
    }), {
      status: 200,
      headers: { ...headers, 'Content-Type': 'application/json' }
    });
  }
};
