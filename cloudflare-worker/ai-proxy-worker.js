/**
 * LinguaPath Rate-Limited AI Proxy — Cloudflare Worker (Tier 2 Judge Sandbox)
 * Purpose: Enables live LLM grading for TLU AI Challenge 2027 judges & community learners
 *          WITHOUT exposing any API key in client-side source code.
 *
 * Inference Routing (Dual Engine):
 *   1. If `env.GEMINI_API_KEY` secret is set -> Google Gemini (gemini-2.5-flash-lite / gemini-2.5-flash)
 *   2. Automatic Zero-Key Free Fallback -> Cloudflare Workers AI (`env.AI`, @cf/meta/llama-3.1-8b-instruct)
 *
 * Security Controls:
 *   - Strict Origin CORS allowlist (GitHub Pages + local dev)
 *   - Per-IP sliding window rate limiter (15 req/hr public; 60 req/hr with valid X-LP-Judge-Passkey)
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

const ALLOWED_GEMINI_MODELS = new Set([
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash'
]);

const WORKERS_AI_MODELS = [
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  '@cf/meta/llama-4-scout-17b-16e-instruct'
];
const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 60 * 60 * 1000;
const PUBLIC_LIMIT_PER_HOUR = 15;
const JUDGE_LIMIT_PER_HOUR = 60;

const ipHits = new Map();

function corsHeaders(origin) {
  const allowed = origin && ALLOWED_ORIGINS.has(origin) ? origin : 'https://imizuto.github.io';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-LP-Judge-Passkey',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function jsonResp(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' }
  });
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

async function runGemini(env, payload) {
  const model = ALLOWED_GEMINI_MODELS.has(payload.model) ? payload.model : 'gemini-2.5-flash-lite';
  const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

  const upstreamRes = await fetch(geminiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: String(payload.systemPrompt || '').slice(0, 2500) }] },
      contents: [{ role: 'user', parts: [{ text: String(payload.userPrompt || '').slice(0, 10000) }] }],
      generationConfig: {
        temperature: Math.min(0.5, Math.max(0, Number(payload.temperature) || 0.25)),
        maxOutputTokens: Math.min(2400, Math.max(256, Number(payload.maxOutputTokens) || 1800)),
        responseMimeType: 'application/json'
      }
    })
  });

  const upstreamJson = await upstreamRes.json().catch(() => ({}));
  if (!upstreamRes.ok) {
    throw new Error(upstreamJson?.error?.message || `Gemini HTTP ${upstreamRes.status}`);
  }
  const text = (upstreamJson?.candidates?.[0]?.content?.parts || [])
    .map((pt) => pt.text || '')
    .join('\n');
  return { text, model, provider: 'gemini' };
}

async function runWorkersAi(env, payload) {
  const sys = String(payload.systemPrompt || '').slice(0, 2200)
    + ' Return ONLY raw valid JSON matching the exact schema requested, with no markdown fences and no extra prose.';
  const usr = String(payload.userPrompt || '').slice(0, 9000);

  let lastErr = null;
  for (const model of WORKERS_AI_MODELS) {
    try {
      const result = await env.AI.run(model, {
        messages: [
          { role: 'system', content: sys },
          { role: 'user', content: usr }
        ],
        temperature: Math.min(0.4, Math.max(0, Number(payload.temperature) || 0.2)),
        max_tokens: Math.min(1800, Math.max(400, Number(payload.maxOutputTokens) || 1400))
      });

      const raw = typeof result === 'string'
        ? result
        : (result?.response || result?.choices?.[0]?.message?.content || result?.text || JSON.stringify(result || {}));
      const text = typeof raw === 'string' ? raw : JSON.stringify(raw);
      return { text, model, provider: 'cloudflare-workers-ai' };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Workers AI inference failed');
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    // Health check endpoint (GET /)
    if (request.method === 'GET') {
      return jsonResp({
        ok: true,
        service: 'linguapath-ai-proxy',
        engines: {
          geminiConfigured: Boolean(env && env.GEMINI_API_KEY),
          workersAiAvailable: Boolean(env && env.AI)
        },
        rateLimits: { publicPerHour: PUBLIC_LIMIT_PER_HOUR, judgePerHour: JUDGE_LIMIT_PER_HOUR }
      }, 200, headers);
    }

    if (request.method !== 'POST') {
      return jsonResp({ error: 'Method Not Allowed' }, 405, headers);
    }
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return jsonResp({ error: 'Origin not allowed' }, 403, headers);
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResp({ error: 'Payload exceeds 16 KB safety limit' }, 413, headers);
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'local';
    const passkey = request.headers.get('X-LP-Judge-Passkey') || '';
    const isJudge = Boolean(env && env.JUDGE_PASSKEY && passkey && passkey === env.JUDGE_PASSKEY);
    const rate = checkRateLimit((isJudge ? 'judge:' : 'pub:') + clientIp, isJudge ? JUDGE_LIMIT_PER_HOUR : PUBLIC_LIMIT_PER_HOUR);
    if (!rate.ok) {
      return jsonResp({ error: 'Rate limit exceeded. Please retry later or use Tier 1 Offline / BYOK.' }, 429, headers);
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch (_) {
      return jsonResp({ error: 'Invalid JSON payload' }, 400, headers);
    }

    try {
      let out = null;
      if (env && env.GEMINI_API_KEY) {
        try {
          out = await runGemini(env, payload);
        } catch (geminiErr) {
          console.log(JSON.stringify({ event: 'gemini_fallback_to_workers_ai', message: geminiErr.message }));
        }
      }
      if (!out && env && env.AI) {
        out = await runWorkersAi(env, payload);
      }
      if (!out) {
        return jsonResp({ error: 'No AI backend configured on proxy' }, 503, headers);
      }

      console.log(JSON.stringify({
        event: 'proxy_ok',
        provider: out.provider,
        model: out.model,
        judgeMode: isJudge,
        remainingQuota: rate.remaining
      }));

      return jsonResp({
        text: out.text,
        model: out.model,
        provider: out.provider,
        judgeMode: isJudge,
        remainingQuota: rate.remaining
      }, 200, headers);
    } catch (err) {
      console.log(JSON.stringify({ event: 'proxy_error', message: err?.message || 'unknown' }));
      return jsonResp({ error: err?.message || 'Proxy inference failed' }, 502, headers);
    }
  }
};
