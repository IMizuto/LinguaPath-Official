# LinguaPath Official — Nền tảng Học Ngoại ngữ Thích ứng & Tủ Sách Thông minh Ứng dụng AI

**LinguaPath** là ứng dụng Web lũy tiến (**Offline-First PWA**) phi lợi nhuận dành cho sinh viên Việt Nam, kết hợp **Đọc sách/tài liệu tương tác đa định dạng (`.epub`, `.pdf`, `.txt`, `.srt` + Audiobook)**, **Từ điển Gốc từ & Bộ thủ Anh–Trung 2 chiều**, **Thuật toán ghi nhớ ngắt quãng SM-2** và **AI Phản hồi có Kiểm chứng Đầu ra** cho cả 3 lộ trình: **IELTS Academic**, **HSK Tiếng Trung (1–6 & 3.0)** và **TOEIC 0–990**.

> Dự án tham gia **Cuộc thi Sinh viên Ứng dụng Trí tuệ Nhân tạo trong Học tập — TLU AI Challenge 2027** (Kế hoạch `1445/KH-ĐHTL`).
>
> - **Trải nghiệm trực tiếp (Live PWA):** https://imizuto.github.io/LinguaPath-Official/
> - **Bộ Demo 4 phút cho Ban Giám Khảo:** [demo-kit/README.md](demo-kit/README.md)
> - **Bộ Hồ sơ Dự thi TLU AI Challenge 2027:** [docs/TLU_SUBMISSION_PACKAGE.md](docs/TLU_SUBMISSION_PACKAGE.md) · [Phiếu Đăng ký Ý tưởng](docs/01_IDEA_REGISTRATION_FORM.md) · [Báo cáo Kỹ thuật](docs/02_TECHNICAL_PRODUCT_REPORT.md) · [Pitch Deck 10 Slide](docs/03_PITCH_DECK_10_SLIDES.md) · [Hướng dẫn Pilot TLU](docs/04_TLU_PILOT_GUIDE_AND_SURVEY.md)
> - **Minh bạch AI & Bản quyền Học liệu:** [ATTRIBUTIONS_AND_AI_TRANSPARENCY.md](ATTRIBUTIONS_AND_AI_TRANSPARENCY.md)

---

## Điểm Nhấn Sáng tạo & Chiều sâu Kỹ thuật

1. **Lớp Kiểm Chứng Đầu Ra AI 3 Tầng Chống Ảo Giác (`assets/lp-ai-verifier.js`):**
   - **Tầng 1 (Chấm nhanh 0ms — 0 API Key):** Phân tích định lượng tức thì số từ, bố cục đoạn, 220+ từ học thuật AWL, tỷ lệ câu phức, 12 quy tắc ngữ pháp & 15 cụm nâng cấp kèm trích dẫn câu nguồn nguyên văn — hoạt động ngay cả khi ngoại tuyến hoặc không nhập khóa API.
   - **Tầng 2 & 3 (Cloudflare Worker Proxy / BYOK `gemini-3.5-flash-lite` & `gpt-6-luna`):** Mọi nhận xét & câu sửa lỗi từ LLM (kể cả nhận xét dán từ ChatGPT/Claude bên ngoài) đều đi qua bộ lọc đối khớp trích dẫn nguyên văn (`≥ 88%`) để gắn huy hiệu **Trích dẫn khớp** hoặc **Cảnh báo trích dẫn lệch**, kết hợp **Band Sanity Guard** tự động khóa trần điểm khi thiếu độ dài hoặc cấu trúc chuẩn IELTS.
2. **Vòng khép kín "Đọc Sách → Gặt Từ → Active Production 3 Phút" (`/library/` + `assets/lp-ai-coach.js`):**
   - Hỗ trợ nạp trực tiếp `.epub` (giải nén ZIP + `DecompressionStream` thuần trình duyệt), `.pdf`, `.txt/.md`, phụ đề `.srt/.vtt` và sách nói `.mp3/.m4a/.wav` lưu cục bộ 100% trong `IndexedDB`.
   - Chạm 1 lần vào từ bất kỳ để mở **Từ điển Gốc từ Latin–Hy Lạp & 214 Bộ thủ Hán tự (`LPDict`)** ngoại tuyến và lưu thẳng vào SM-2 SRS kèm **nguyên văn câu ngữ cảnh trong cuốn sách**.
   - **AI Study Coach** tự động gom từ vừa gặt và từ yếu SRS tạo phiên **Micro-Drill 3 phút** (Viết 60–80 từ / Nói 45 giây bằng Web Speech STT cho cả tiếng Anh & tiếng Trung), chấm trực tiếp qua `LPAIVerifier` và tự cộng điểm trí nhớ chủ động (`SRS Active Mastery`).
3. **Đo lường Tác động Thực nghiệm Ẩn danh (`assets/lp-impact-telemetry.js`):**
   - Ghi nhận thực tế độ trễ tra từ (`ms`), thời gian tạo thẻ SRS ngữ cảnh (`s`), tỷ lệ giữ trí nhớ SRS, tỷ lệ vận dụng chủ động và tỷ lệ kiểm chứng trích dẫn AI, hiển thị trung thực `"Chưa có mẫu đo"` khi chưa phát sinh lượt đo (`n = 0`) và tách rõ mốc đối chứng giả định (`32 giây/từ`).
   - Xuất 1 chạm **CSV UTF-8 (27 cột)**, **JSON ẩn danh (Zero-PII)** và **In / Lưu PDF A4** sẵn sàng tổng hợp thực nghiệm 15–30 sinh viên TLU.
4. **Xử lý Giọng nói & Tìm kiếm Mờ Tốc độ Cao (`WebAssembly + On-Device Whisper`) & Bảo mật Đã Kiểm Chứng Live:**
   - Lõi Rust tự biên dịch ra `assets/s4-core.wasm` (**7.5 KB / 7,537 bytes**) xử lý DSP/VAD/Fuzzy Search trong `< 2 ms`, kết hợp vòng lặp **A–B Loop**, phụ đề `.srt` và chấm **Shadowing**.
   - Kiến trúc **Zero-PII Local-First (tuân thủ Luật 91/2025/QH15)**: lưu 100% cục bộ trên trình duyệt kèm xuất/nhập JSON ([firebase-database.rules.json](firebase-database.rules.json) khóa cứng `.read: false, .write: false`), kết hợp **Cloudflare Worker Proxy** khóa `X-LP-Judge-Passkey` fail-closed & tắt log (`observability: false`, từ chối `Origin: null` trả `403`, ngắt stream `24 KB` trước `JSON.parse`, vé WebSocket HMAC-SHA256 dùng 1 lần).

---

## Khởi chạy & Kiểm thử Cục bộ

Yêu cầu duy nhất: **Node.js >= 18** (không cần `npm install` hay bước đóng gói trung gian).

```bash
# 1. Khởi chạy máy chủ cục bộ tại http://127.0.0.1:8899
node server.js

# 2. Mở qua mạng nội bộ Wi-Fi để trải nghiệm trên điện thoại (PWA)
node server.js --lan

# 3. Tự biên dịch lại lõi WebAssembly & chạy bộ kiểm thử tự động DSP/Fuzzy Search
node rust-core/build-wasm.js
```

---

## Cấu trúc Thư mục Chính

- `index.html`, `auth.js`, `sw.js`, `manifest.json`: Trang chủ, hồ sơ cục bộ Zero-PII (Local-First) & sao lưu JSON, bộ nhớ đệm ngoại tuyến PWA.
- `library/`: **Tủ Sách & Tài Liệu Toàn Màn Hình** (EPUB/PDF/TXT/SRT + Audiobook A–B Loop + Whisper Shadowing).
- `assets/`: Khung giao diện Liquid Glass, Lớp kiểm chứng `lp-ai-verifier.js`, AI Coach `lp-ai-coach.js`, Telemetry `lp-impact-telemetry.js`, Từ điển 2 chiều `s4-word-dict.js`, Bộ thu hoạch SRS `lp-vocab-collector.js`, Lõi `s4-core.wasm` & Worker âm thanh/Whisper.
- `cloudflare-worker/`: Template Proxy giới hạn tốc độ (`ai-proxy-worker.js`) hỗ trợ chế độ BGK chấm thử không lộ API key.
- `demo-kit/`: Bộ tài liệu mẫu nguyên bản cho thử thách demo trực tiếp 4 phút (đọc song ngữ `.txt`, shadowing `.srt` + `.wav`, bài luận cài lỗi + nhận xét ảo giác, và đoạn viết mẫu 62 từ cho AI Study Coach).
- `docs/`: Trọn bộ hồ sơ dự thi TLU AI Challenge 2027 ([TLU_SUBMISSION_PACKAGE.md](docs/TLU_SUBMISSION_PACKAGE.md), [01_IDEA_REGISTRATION_FORM.md](docs/01_IDEA_REGISTRATION_FORM.md), [02_TECHNICAL_PRODUCT_REPORT.md](docs/02_TECHNICAL_PRODUCT_REPORT.md), [03_PITCH_DECK_10_SLIDES.md](docs/03_PITCH_DECK_10_SLIDES.md), [04_TLU_PILOT_GUIDE_AND_SURVEY.md](docs/04_TLU_PILOT_GUIDE_AND_SURVEY.md)).
- `ielts/`: Lộ trình 5 mốc, Foundation A0–A2, Vocab SRS (2.206 từ), 99 bài giảng tự học & 55 âm IPA MP3, Listening, Reading, Writing (24 đề CBT) & Speaking.
- `hsk/`: Lộ trình HSK 1–6 & 3.0 (5.212 từ SRS, 262 bài giảng tự học, 4-part Workbooks, 214 bộ thủ, luyện 4 kỹ năng & phòng thi thử).
- `toeic/`: Lộ trình TOEIC 0–990 (3.470 từ SRS, 84 bài giảng tự học, Nghe–Đọc, 20 đề mô phỏng & Speaking–Writing).
- `rust-core/`: Mã nguồn Rust và trình biên dịch + kiểm thử tự động `s4-core.wasm`.
