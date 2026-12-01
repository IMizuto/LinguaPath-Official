# LinguaPath Official — Nền tảng Học Ngoại ngữ Thích ứng & Tủ Sách Thông minh Ứng dụng AI

**LinguaPath** là ứng dụng Web lũy tiến (**Offline-First PWA**) phi lợi nhuận dành cho sinh viên Việt Nam, kết hợp **Đọc sách/tài liệu tương tác đa định dạng (`.epub`, `.pdf`, `.txt`, `.srt` + Audiobook)**, **Từ điển Gốc từ & Bộ thủ Anh–Trung 2 chiều**, **Thuật toán ghi nhớ ngắt quãng SM-2** và **AI Phản hồi có Kiểm chứng Đầu ra** cho cả 3 lộ trình: **IELTS Academic**, **HSK Tiếng Trung (1–6 & 3.0)** và **TOEIC 0–990**.

> Dự án tham gia **Cuộc thi Sinh viên Ứng dụng Trí tuệ Nhân tạo trong Học tập — TLU AI Challenge 2027** (Kế hoạch `1445/KH-ĐHTL`).
>
> - **Trải nghiệm trực tiếp (Live PWA):** https://imizuto.github.io/LinguaPath-Official/
> - **Bộ Demo 4 phút cho Ban Giám Khảo:** [demo-kit/README.md](demo-kit/README.md)
> - **Hồ sơ dự thi & Kịch bản Trình bày TLU:** [docs/TLU_SUBMISSION_PACKAGE.md](docs/TLU_SUBMISSION_PACKAGE.md)
> - **Minh bạch AI & Bản quyền OER:** [ATTRIBUTIONS_AND_AI_TRANSPARENCY.md](ATTRIBUTIONS_AND_AI_TRANSPARENCY.md)

---

## Điểm Nhấn Sáng tạo & Chiều sâu Kỹ thuật

1. **Lớp Kiểm Chứng Đầu Ra AI 3 Tầng Chống Ảo Giác (`assets/lp-ai-verifier.js`):**
   - **Tầng 1 (0ms Cục bộ — 0 API Key):** Phân tích định lượng tức thì số từ, bố cục đoạn, 220+ từ học thuật AWL, tỷ lệ câu phức, 12 quy tắc ngữ pháp & 15 cụm nâng cấp kèm trích dẫn nguyên văn — hoạt động ngay cả khi ngoại tuyến hoặc không nhập khóa API.
   - **Tầng 2 & 3 (Cloudflare Worker Judge Proxy / BYOK Gemini & OpenRouter):** Mọi nhận xét & câu sửa lỗi từ LLM (kể cả nhận xét dán từ ChatGPT/Claude ngoài) đều đi qua bộ lọc đối khớp trích dẫn nguyên văn (`≥ 88%`) để gắn huy hiệu `✓ Trích dẫn xác thực từ bài làm` hoặc `⚠ Cảnh báo trích dẫn lệch`, kết hợp **Band Sanity Guard** tự động khóa trần điểm khi thiếu độ dài hoặc cấu trúc chuẩn IELTS.
2. **Vòng khép kín "Đọc Sách → Gặt Từ → Active Production 3 Phút" (`/library/` + `assets/lp-ai-coach.js`):**
   - Hỗ trợ nạp trực tiếp `.epub` (giải nén ZIP + `DecompressionStream` thuần trình duyệt), `.pdf`, `.txt/.md`, phụ đề `.srt/.vtt` và sách nói `.mp3/.m4a/.wav` lưu cục bộ 100% trong `IndexedDB`.
   - Chạm 1 lần vào từ bất kỳ để mở **Từ điển Gốc từ Latin–Hy Lạp & 214 Bộ thủ Hán tự (`LPDict`)** trong `< 15 ms` và lưu thẳng vào SM-2 SRS kèm **nguyên văn câu ngữ cảnh trong cuốn sách**.
   - **Adaptive AI Study Coach** tự động gom từ vừa gặt và từ yếu SRS tạo phiên **Micro-Drill 3 phút** (Viết 60–80 từ / Nói 45 giây bằng Web Speech STT cho cả tiếng Anh & tiếng Trung), chấm trực tiếp qua `LPAIVerifier` và tự cộng điểm trí nhớ chủ động (`SRS Active Mastery`).
3. **Đo lường Tác động Thực nghiệm Ẩn danh (`assets/lp-impact-telemetry.js`):**
   - Đo thực tế độ trễ tra từ (`ms`), thời gian tạo thẻ SRS ngữ cảnh (`s`), tỷ lệ giữ trí nhớ SRS, tỷ lệ vận dụng chủ động và tỷ lệ kiểm chứng trích dẫn AI, so sánh trực tiếp với ngưỡng đối chứng thủ công (`32 giây/từ`).
   - Xuất 1 chạm **CSV UTF-8 (27 cột)**, **JSON ẩn danh (Zero-PII)** và **In / Lưu PDF A4** sẵn sàng tổng hợp thực nghiệm 15–30 sinh viên TLU.
4. **Xử lý Giọng nói & Tìm kiếm Mờ Tốc độ Cao (`WebAssembly + On-Device Whisper`) & Bảo mật Chuẩn mực:**
   - Lõi Rust tự biên dịch ra `assets/s4-core.wasm` (~15 KB) xử lý DSP/VAD/Fuzzy Search trong `< 2 ms`, kết hợp vòng lặp **A–B Loop**, phụ đề `.srt` và chấm **Shadowing**.
   - Đồng bộ đám mây an toàn qua **Firebase Authentication** và quy tắc cơ sở dữ liệu cô lập theo `auth.uid` ([firebase-database.rules.json](firebase-database.rules.json)).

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

- `index.html`, `auth.js`, `sw.js`, `manifest.json`: Trang chủ, xác thực & đồng bộ Firebase Auth, bộ nhớ đệm ngoại tuyến PWA.
- `library/`: **Tủ Sách & Tài Liệu Toàn Màn Hình** (EPUB/PDF/TXT/SRT + Audiobook A–B Loop + Whisper Shadowing).
- `assets/`: Khung giao diện Liquid Glass, Lớp kiểm chứng `lp-ai-verifier.js`, AI Coach `lp-ai-coach.js`, Telemetry `lp-impact-telemetry.js`, Từ điển 2 chiều `s4-word-dict.js`, Bộ thu hoạch SRS `lp-vocab-collector.js`, Lõi `s4-core.wasm` & Worker âm thanh/Whisper.
- `cloudflare-worker/`: Template Proxy giới hạn tốc độ (`ai-proxy-worker.js`) hỗ trợ chế độ BGK chấm thử không lộ API key.
- `demo-kit/`: Bộ tài liệu mẫu 100% OER cho thử thách demo trực tiếp 4 phút (tệp song ngữ `.txt`, `.srt` + `.wav`, bài luận mẫu cài lỗi & nhận xét ảo giác).
- `docs/`: Bộ hồ sơ dự thi [TLU_SUBMISSION_PACKAGE.md](docs/TLU_SUBMISSION_PACKAGE.md) (Phiếu đăng ký, Kịch bản Video, Poster A1, Quy trình Pilot & Q&A phản biện).
- `ielts/`: Lộ trình 5 mốc, Foundation A0–A2, Vocab SRS (2.206 từ), 99 bài giảng tự học & 55 âm IPA MP3, Listening, Reading, Writing (24 đề CBT) & Speaking.
- `hsk/`: Lộ trình HSK 1–6 & 3.0 (5.212 từ SRS, 262 bài giảng tự học, 4-part Workbooks, 214 bộ thủ, luyện 4 kỹ năng & phòng thi thử).
- `toeic/`: Lộ trình TOEIC 0–990 (3.470 từ SRS, 84 bài giảng tự học, Nghe–Đọc, 20 đề mô phỏng & Speaking–Writing).
- `rust-core/`: Mã nguồn Rust và trình biên dịch + kiểm thử tự động `s4-core.wasm`.
