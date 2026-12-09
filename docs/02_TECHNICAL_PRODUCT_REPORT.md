# Báo Cáo Thuyết Minh Sản Phẩm — LinguaPath Official
**Cuộc thi Sinh viên Ứng dụng Trí tuệ Nhân tạo trong Học tập — TLU AI Challenge 2027 (Kế hoạch `1445/KH-ĐHTL`)**

- **Live PWA:** https://imizuto.github.io/LinguaPath-Official/
- **Mã nguồn công khai:** https://github.com/IMizuto/LinguaPath-Official
- **Cloudflare AI Proxy (Live):** https://linguapath-ai-proxy.hoangtheanh398.workers.dev/
- **Phiên bản đóng gói kiểm chứng:** PWA Service Worker `linguapath-cache-v174` · Rust WASM `s4-core.wasm` (`7,537 bytes`)

---

## Phần 1. Tổng quan & Tính Sáng tạo — Chiều sâu AI (Tiêu chí 1 · 30 điểm)

### 1.1. Định vị Giải pháp
**LinguaPath Official** là nền tảng Web lũy tiến (**Offline-First PWA**) sử dụng **một lõi kiến trúc AI Kiểm chứng Đầu ra (`LPAIVerifier`) kết hợp vòng lặp học chủ động `Read → Harvest → Active Production` (`LPAICoach`)**, triển khai đồng bộ cho 3 lộ trình ngoại ngữ thiết yếu của sinh viên Trường Đại học Thủy Lợi (**IELTS Academic**, **TOEIC 0–990**, **HSK 1–6 & 3.0**).

### 1.2. Kiến trúc Hệ thống Tổng thể

```mermaid
flowchart LR
  subgraph Client["Trình duyệt người học (Offline-First PWA · 0 Bundler · 8GB RAM)"]
    LIB["Tủ Sách & Tài Liệu\nEPUB/PDF/TXT/SRT + IndexedDB"] --> DICT["LPDict 2 Chiều Anh-Trung\nCC-CEDICT + AWL + 214 Bộ thủ"]
    DICT --> SRS["SM-2 SRS Engine\ns4-vocab-engine.js"]
    SRS --> COACH["AI Study Coach\nMicro-Drill Viết 3p / Nói 45s"]
    COACH --> VER["LPAIVerifier 3 Tầng\nQuote-Grounding ≥ 88%\nBand Sanity Guard"]
    WASM["Rust s4-core.wasm (7.5 KB)\nYIN Pitch · VAD · Fuzzy Search"] --> COACH
    VER -->|"Tăng ease/reps"| SRS
    VER --> TEL["LPImpactTelemetry\nZero-PII CSV/JSON/PDF"]
  end

  subgraph Cloud["Hạ tầng Bảo mật & AI Cá nhân (Zero-PII)"]
    CF["Cloudflare Worker Proxy\nPasskey Fail-Closed · Observability Off\nStream Cap 24KB · HMAC One-Time WS Ticket"]
    LOC["Local-First Storage + JSON Backup\nFirebase RTDB Locked (.read/.write: false)"]
  end

  VER <-->|"Tầng 2 Passkey / Tầng 3 BYOK"| CF
  SRS <-->|"Lưu cục bộ + Xuất/Nhập JSON"| LOC
```

### 1.3. Ba Đột phá Kỹ thuật Cốt lõi
1. **Kiến trúc Kiểm chứng Đầu ra AI 3 Tầng (`assets/lp-ai-verifier.js`):**
   - **Tầng 1 — Định lượng cục bộ `0ms` (0 API Key):** Tách câu, đếm từ, kiểm tra bố cục đoạn văn, nhận diện `220+` từ học thuật AWL, tính tỷ lệ câu phức, phát hiện `12` nhóm lỗi ngữ pháp thường gặp và `15` nhóm diễn đạt thông tục kèm trích dẫn câu nguồn nguyên văn.
   - **Tầng 2 — Cloudflare Worker Proxy (`cloudflare-worker/ai-proxy-worker.js`):** Cho phép chấm sâu bằng LLM (Workers AI) và nhận diện giọng nói (Whisper STT) với hạn mức tách biệt cho cộng đồng và Ban Giám khảo mà không lộ API key trong mã nguồn frontend.
   - **Tầng 3 — BYOK tối giản 2 model (`gemini-3.5-flash-lite` & `gpt-6-luna`):** Truyền khóa Gemini qua header `x-goog-api-key` (không đặt trên URL) và hỗ trợ trực tiếp OpenAI-compatible `sk-...`.
   - **Bộ lọc Chống Ảo Giác & Band Sanity Guard:** Đối khớp từng trích dẫn lỗi do AI sinh ra (hoặc do người học dán từ ChatGPT/Claude ngoài) với bài làm gốc qua 2 bước: chuẩn hóa khớp chính xác (`exact`) và cửa sổ trượt đa từ kết hợp Dice + Levenshtein ở ngưỡng `≥ 0.88` (`fuzzy`). Đồng thời tự đọc điểm `TR/CC/LR/GRA` và áp trần điểm minh bạch theo độ dài thực tế và mật độ lỗi (ví dụ bài Task 2 dài `86/250` từ bị khóa trần `TR ≤ 4.0`, `GRA ≤ 4.0`).
2. **Vòng lặp Khép kín `Read → Harvest → Active Production` (`library/` + `assets/lp-ai-coach.js`):**
   - Giải nén trực tiếp `.epub` bằng `DecompressionStream` thuần trình duyệt, nạp `.pdf` qua PDF.js lười, `.txt/.md`, phụ đề `.srt/.vtt` và sách nói `.mp3/.m4a/.wav` lưu hoàn toàn trong `IndexedDB`.
   - Chạm 1 lần tra từ Anh–Trung, lưu thẻ SM-2 SRS kèm câu ngữ cảnh gốc; **AI Study Coach** tự gom từ vừa gặt và thẻ SRS đến hạn thực tế (đã loại trừ thẻ `ignored` và thẻ chưa đến hạn, không đếm đúp) thành bài luyện Viết 3 phút / Nói 45 giây có gạch sáng biến thể từ vựng theo thời gian thực và cộng thưởng `reps/ease` ngược về SRS.
3. **Lõi Xử lý Tín hiệu & Tìm kiếm Rust WebAssembly (`rust-core/` → `assets/s4-core.wasm`):**
   - Biên dịch gọn còn **`7,537 bytes`**, chạy tự kiểm thử trong **`95 ms`**, xử lý lọc thông cao 16 kHz, phát hiện hoạt động giọng nói (VAD), ước lượng cao độ YIN (`220.02 Hz` chuẩn mẫu sin 220 Hz) và chấm điểm tìm kiếm mờ song ngữ (`EN=640/1000`, `VI=1000/1000`).

---

## Phần 2. Tính Thực tiễn & Đo lường Tác động (Tiêu chí 2 · 25 điểm)

### 2.1. Khả năng Triển khai Rộng rãi cho Sinh viên ĐH Thủy Lợi
- **0 chi phí triển khai & vận hành cơ bản:** Chạy tĩnh trên GitHub Pages, không cần máy chủ backend nặng, miễn phí hoàn toàn cho sinh viên.
- **Tương thích thiết bị phổ thông:** Không dùng framework/bundler ngốn bộ nhớ; hoạt động mượt trên laptop RAM 8 GB và điện thoại Android/iOS ở chế độ cài đặt PWA toàn màn hình (`0px` tràn ngang ở `390×844`).
- **Quy mô học liệu đồng bộ 1 lõi:** `2.206` từ IELTS + `99` bài giảng + `55` âm IPA + `24` đề Writing SVG; `3.470` từ TOEIC + `84` bài giảng + `20` đề mô phỏng; `5.212` từ HSK + `262` bài giảng + 214 bộ thủ + luyện 4 kỹ năng; cùng Tủ Sách đọc tài liệu chuyên ngành không giới hạn.

### 2.2. Thiết kế Thực nghiệm Đối chứng & Khung Bảng Kết quả Pilot (`15–30` SV TLU)
Công cụ đo tích hợp sẵn **`LPImpactTelemetry`** (`assets/lp-impact-telemetry.js`) tuân thủ nguyên tắc **trung thực khoa học**: khi `n = 0`, mọi KPI hiển thị `"Chưa có mẫu đo"` / `null`, tách biệt rõ mốc đối chứng giả định (`32 giây/từ`). Hướng dẫn chi tiết triển khai 7 ngày nằm tại [04_TLU_PILOT_GUIDE_AND_SURVEY.md](04_TLU_PILOT_GUIDE_AND_SURVEY.md).

> **Bảng Kết quả Thực nghiệm Pilot TLU (`[Điền số liệu thật sau khi hoàn tất thu thập CSV 15–30 SV trước 20/01/2027]`):**

| Chỉ số đo lường (KPI) | Nhóm Đối chứng (Thủ công · `n = ...`) | Nhóm Thực nghiệm (LinguaPath · `n = ...`) | Chênh lệch / Cải thiện | Nguồn đo |
| :--- | :---: | :---: | :---: | :--- |
| Thời gian tra từ & tạo 1 thẻ SRS kèm câu gốc (`s`) | `[Đo thực tế / đối chiếu mốc 32s]` | `[Trung bình từ CSV cột avgHarvestSec]` | `[...%]` | `LPImpactTelemetry` |
| Độ trễ tra từ điển ngoại tuyến (`ms`) | N/A | `[Trung bình từ CSV cột avgLookupMs]` | `< 15 ms` mục tiêu | `LPImpactTelemetry` |
| Tỷ lệ nhớ từ sau 7 ngày (`%`) | `[Bài test sau 7 ngày]` | `[Cột overallRetentionPct & test 7 ngày]` | `[+...%]` | `LPImpactTelemetry` + Test |
| Tỷ lệ vận dụng đúng từ mới trong Micro-Drill (`%`) | N/A | `[Cột avgActiveUsagePct]` | — | `LPImpactTelemetry` |
| Tỷ lệ trích dẫn AI được xác thực nguyên văn (`%`) | N/A | `[Cột avgGroundingPct]` | — | `LPAIVerifier` |
| Mức độ hài lòng UX & tin cậy phản hồi AI (`1–5`) | `[Điểm Likert TB]` | `[Điểm Likert TB]` | `[+...]` | Phiếu khảo sát 6 câu |

---

## Phần 3. Hoàn thiện Kỹ thuật, Kiểm thử & Trải nghiệm Người dùng (Tiêu chí 3 · 20 điểm)

Toàn bộ kết quả kiểm chứng tự động và trình duyệt thực tế trên bản live (`eb909f0`):

| Hạng mục kiểm thử | Công cụ / Phạm vi | Kết quả thực tế |
| :--- | :--- | :--- |
| Cú pháp JavaScript | `node --check` trên `15` tệp JS cốt lõi | **PASS** (`0` lỗi) |
| Biên dịch & Unit Test Rust WASM | `node rust-core/build-wasm.js` | **PASS** (`7,537 bytes`, `95 ms`) |
| Kiểm thử `LPAIVerifier` E2E (`demo-kit/03`) | Bài luận 86 từ cài 5 lỗi + nhận xét cài 1 trích dẫn bịa | **PASS** (`≥5` lỗi ngữ pháp, `2/3` khớp = `67%`, bắt `1/3` bịa, tự parse & khóa trần `TR/GRA`) |
| Kiểm thử `LPAICoach` & `Telemetry` | Đếm thẻ SRS đến hạn + kiểm chứng trạng thái `n = 0` | **PASS** (đếm đúng thẻ đến hạn, không đếm đúp, loại trừ `ignored` & thẻ tương lai; `n=0` trả `null`/rỗng CSV) |
| Kiểm thử Avatar & XSS (`auth.js`) | 16 SVG avatar + 17 emoji cũ + payload `data:image/svg+xml` / `javascript:` | **PASS** (ánh xạ mượt, chặn 100% XSS) |
| Toàn vẹn Service Worker (`sw.js v174`) | Kiểm tra tồn tại tệp trên ổ đĩa | **PASS** (`153 CORE_ASSETS` + `5 OFFLINE_PACKS`, `0` thiếu, `0` trùng) |
| Trình duyệt thực tế Headless Chrome | 8 màn hình Desktop `1440×900` & Mobile `390×844` | **PASS** (`0` lỗi console, `0px` tràn ngang, `0` emoji thô hiển thị trên DOM) |
| Kiểm thử Live Production | Kiểm tra trực tiếp GitHub Pages + Cloudflare Worker | **PASS** (`sw.js v174` live, Worker `200` health, `403` `Origin: null`, `413` payload `26 KB` bị ngắt tại `24 KB`) |

---

## Phần 4. Liêm chính Học thuật, Bản quyền & Bảo mật Hệ thống (Tiêu chí 4 · 15 điểm)

### 4.1. Minh bạch Học liệu & Bản quyền
Chi tiết đầy đủ tại [ATTRIBUTIONS_AND_AI_TRANSPARENCY.md](../ATTRIBUTIONS_AND_AI_TRANSPARENCY.md) và modal **Minh bạch AI** ngay trên trang chủ:
- **Nhóm tự biên soạn mới & học liệu mở (OER):** 445 bài giảng tự học, 55 tệp âm thanh IPA, 24 đề IELTS Writing biểu đồ SVG tự dựng, 20 đề TOEIC mô phỏng, 3 sách mẫu mở (OpenStax `CC BY 4.0`, Project Gutenberg `Public Domain`, HSK Reader tự viết), từ điển `CC-CEDICT (CC BY-SA 4.0)` và `AWL`.
- **Nhóm đề tham khảo phi lợi nhuận:** 30 đề tham khảo HSK (`H11008–H61218`) và 15 đề HSKK (2014) công khai đầy đủ mã đề và nguồn chính thức Hanban/CTI, ghi rõ chủ thể quyền gốc và tách mô-đun độc lập (`mock_full_*.js`) để có thể gỡ bỏ dễ dàng khi cần phân phối thương mại/độc lập.
- **Tệp sách cá nhân:** 100% lưu cục bộ trên `IndexedDB` của thiết bị người dùng, không tải lên máy chủ.

### 4.2. Ma trận Bảo mật Đã Kiểm chứng Live

| Lớp bảo vệ | Cơ chế triển khai | Bằng chứng kiểm chứng |
| :--- | :--- | :--- |
| **Lưu trữ Zero-PII & Khóa Cloud** | Hồ sơ cục bộ `Local-First` + Xuất/Nhập JSON; Firebase RTDB khóa cứng `.read: false, .write: false` | Luật 91/2025/QH15: không thu thập email/tài khoản, truy cập ẩn danh RTDB trả `401 Unauthorized` |
| **Khóa Proxy Fail-Closed & Tắt Log** | `REQUIRE_JUDGE_PASSKEY = "true"`, `observability: false`, băm IP trên `LP_QUOTA` KV | Request thiếu Passkey bị chặn `403` trước khi đọc body; không lưu log hay IP thô |
| **Chặn giả mạo Origin** | Cloudflare Worker CORS allowlist chặt | Request `Origin: null` trả live `403 Forbidden` |
| **Chống ngập bộ nhớ (DoS)** | Đọc stream giới hạn byte `24 KB` **trước** `JSON.parse()` cho LLM | Request `26 KB` live trả `413 Payload exceeds 24 KB safety limit` (unit test chứng minh ngắt ở chunk thứ 3, không gọi `JSON.parse`) |
| **Bảo vệ kênh WebSocket STT** | Đổi Passkey qua `POST { action: 'ws_ticket' }` lấy vé **HMAC-SHA256** hạn `60s`, giữ chỗ nguyên tử `usedWsTickets` đồng bộ trước `await` + KV/edge cache | Không truyền passkey trên query string; endpoint live trả `403 Invalid judge passkey` khi thiếu khóa |
| **Bảo vệ khóa API BYOK** | Gửi khóa Gemini qua header `x-goog-api-key`, mặc định lưu phiên, chỉ lưu dài hạn khi người dùng bật xác nhận | Xác nhận trên cả `lp-ai-verifier.js` & `speaking.js` |
| **Ẩn danh Thực nghiệm** | `LPImpactTelemetry` chỉ xuất mã ngẫu nhiên `TLU-P-xxxx` | Zero-PII trong toàn bộ 27 cột CSV & JSON |

---

## Phần 5. Tài liệu Trình diễn & Sẵn sàng Thử thách 4 Phút (Tiêu chí 5 · 10 điểm)
- **Bộ kịch bản & dữ liệu mẫu không phụ thuộc mạng:** [../demo-kit/README.md](../demo-kit/README.md) (`01` đọc song ngữ, `02` shadowing `.srt+.wav`, `03` bài luận cài lỗi + nhận xét bịa, `04` đoạn mẫu 62 từ dán nhanh AI Coach).
- **Dàn ý 10 Slide Pitch Deck & Speaker Notes khớp từng giây:** [03_PITCH_DECK_10_SLIDES.md](03_PITCH_DECK_10_SLIDES.md).
- **12 câu hỏi phản biện chuyên sâu & phương án trả lời 30 giây:** [TLU_SUBMISSION_PACKAGE.md](TLU_SUBMISSION_PACKAGE.md).
