# LinguaPath Official — Nền tảng Học Ngoại ngữ Thích ứng & Tủ Sách Thông minh Ứng dụng AI

**LinguaPath** là ứng dụng Web lũy tiến (**Offline-First PWA**) phi lợi nhuận dành cho sinh viên Việt Nam, kết hợp **Đọc sách/tài liệu tương tác đa định dạng (`.epub`, `.pdf`, `.txt`, `.srt` + Audiobook)**, **Từ điển Gốc từ & Bộ thủ Anh–Trung 2 chiều**, **Thuật toán ghi nhớ ngắt quãng SM-2** và **AI Phản hồi có Kiểm chứng Đầu ra** cho cả 3 lộ trình: **IELTS Academic**, **HSK Tiếng Trung (1–6 & 3.0)** và **TOEIC 0–990**.

> Dự án tham gia **Cuộc thi Sinh viên Ứng dụng Trí tuệ Nhân tạo trong Học tập — TLU AI Challenge 2027** (Chủ đề: *AI trong học tập thông minh*).

---

## Điểm Nhấn Sáng tạo & Chiều sâu Kỹ thuật

1. **Vòng khép kín "Đọc Sách → Chạm Tra Từ → Thu Hoạch Ngữ Cảnh → Ôn Tập SRS → Vận Dụng AI" (`/library/`):**
   - Hỗ trợ nạp trực tiếp `.epub` (giải nén ZIP + `DecompressionStream` thuần trình duyệt), `.pdf`, `.txt/.md`, phụ đề `.srt/.vtt` và sách nói `.mp3/.m4a/.wav` lưu cục bộ 100% trong `IndexedDB`.
   - Giao diện đọc sách toàn màn hình thuần chữ (4 nền giấy, bảng tùy chỉnh `Aa`, chế độ cuộn dọc hoặc lật trang ngang, tự nhận diện tiếng Anh / tiếng Trung / Song ngữ, bật tắt phiên âm **Pinyin `<ruby>`** trên chữ Hán).
   - Chạm 1 lần vào từ bất kỳ để mở **Từ điển Gốc từ Latin–Hy Lạp & 214 Bộ thủ Hán tự (`LPDict`)** và lưu thẳng vào hàng đợi SRS của **IELTS / HSK / TOEIC** kèm **nguyên văn câu ngữ cảnh trong cuốn sách**.
2. **Xử lý Giọng nói & Tìm kiếm Mờ Tốc độ Cao trên Thiết bị (`WebAssembly + On-Device Whisper`):**
   - Lõi Rust tự biên dịch ra `assets/s4-core.wasm` (~15 KB) xử lý lọc thông cao 80Hz, chuẩn hóa biên độ, phát hiện khoảng lặng (VAD) và tìm kiếm mờ có dấu/Pinyin trong `< 2 ms`.
   - Tích hợp vòng lặp nghe **A–B Loop**, đồng bộ phụ đề `.srt` và chấm đọc **Shadowing** từng từ cho cả tiếng Anh lẫn chữ Hán.
3. **Kiến trúc Siêu nhẹ Tối ưu Thiết bị Sinh viên (8 GB RAM) & Bảo mật Chuẩn mực:**
   - Không phụ thuộc framework nặng; nạp lười dữ liệu theo từng chương sách/bài học; hoạt động ngoại tuyến với `Service Worker`.
   - Đồng bộ đám mây an toàn qua **Firebase Authentication** và quy tắc cơ sở dữ liệu cô lập nghiêm ngặt theo `auth.uid` ([firebase-database.rules.json](firebase-database.rules.json)).
   - Công khai minh bạch vai trò AI và nguồn học liệu mở tại [ATTRIBUTIONS_AND_AI_TRANSPARENCY.md](ATTRIBUTIONS_AND_AI_TRANSPARENCY.md).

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
- `assets/`: Khung giao diện Liquid Glass, Từ điển 2 chiều `s4-word-dict.js`, Bộ thu hoạch SRS `lp-vocab-collector.js`, Lõi `s4-core.wasm` & Worker âm thanh/Whisper.
- `ielts/`: Lộ trình 5 mốc, Foundation A0–A2, Vocab SRS (2.206 từ), Grammar (156 bài), Listening, Reading, Writing & Speaking OER.
- `hsk/`: Lộ trình HSK 1–6 & 3.0 (5.212 từ SRS, bài giảng Pinyin, viết nét chữ Hán, luyện 4 kỹ năng & đề thi thử).
- `toeic/`: Lộ trình TOEIC 0–990 (3.470 từ SRS, ngữ pháp, Nghe–Đọc & Speaking–Writing).
- `rust-core/`: Mã nguồn Rust và trình biên dịch + kiểm thử tự động `s4-core.wasm`.
