# Công bố Minh bạch AI, Nguồn gốc Dữ liệu Mở (OER) & Bảo mật Hệ thống

Tài liệu này công khai đầy đủ vai trò của Trí tuệ nhân tạo (AI), nguồn gốc học liệu mở, giấy phép phần mềm và kiến trúc bảo vệ dữ liệu của dự án **LinguaPath Official**, tuân thủ nghiêm ngặt quy định về **Liêm chính học thuật và trách nhiệm sử dụng AI** (Mục III.4 & Mục V.2 — Kế hoạch số `1445/KH-ĐHTL` cuộc thi *TLU AI Challenge 2027* của Trường Đại học Thủy Lợi).

---

## 1. Minh bạch Vai trò của AI & Kiểm chứng Đầu ra

| Thành phần kỹ thuật | Công nghệ sử dụng | Vai trò & Cơ chế Kiểm soát Đầu ra |
| :--- | :--- | :--- |
| **Nhận diện giọng nói & Shadowing ngoại tuyến** | `S4Whisper` (Web Worker + `s4-core.wasm` Rust DSP 16kHz High-pass & VAD) + Web Speech API | Chạy trực tiếp trên thiết bị người học (Offline-capable). Đo tốc độ nói, khoảng lặng âm học và đối chiếu độ khớp từng từ/chữ Hán với văn bản mục tiêu. |
| **Thuật toán Lặp lại Ngắt quãng (Spaced Repetition)** | Thuật toán tất định **SM-2** kết hợp hàng đợi thích ứng (`s4-vocab-engine.js`) | Lập lịch ôn tập cá nhân hóa dựa trên hệ số dễ (`ease`), số lần quên (`lapses`) và chuỗi ngày học thực tế — 100% minh bạch toán học, không phụ thuộc hộp đen. |
| **Tách từ & Nhận diện Cấp độ Đọc (Tủ Sách)** | Thuật toán **Maximum Forward Matching** trên 5.212 mục từ HSK + `Intl.Segmenter("zh")` + Bộ lọc AWL/TOEIC | Tự động nhận diện ngôn ngữ (Anh / Trung / Song ngữ), gắn Pinyin `<ruby>` theo ngưỡng trình độ và trích xuất chính xác câu ngữ cảnh gốc khi lưu vào SRS. |
| **Chấm bài Viết & Nói theo Rubric học thuật** | Kiến trúc đa tầng: **Phân tích định lượng cục bộ** + **Mô hình ngôn ngữ lớn (Gemini / OpenAI-compatible)** + **Bộ kiểm chứng trích dẫn (`LPAIVerifier`)** | AI chỉ đóng vai trò phản biện & gợi ý cải thiện theo 4 tiêu chí IELTS/HSK. Mọi nhận xét trừ điểm đều phải đính kèm trích dẫn câu gốc trong bài làm của sinh viên và được kiểm tra chéo với các chỉ số định lượng (số từ, độ phức tạp câu, mật độ AWL) để ngăn chặn ảo giác (*hallucination*). |

> **Nguyên tắc Đạo đức Học thuật:** Hệ thống được thiết kế để huấn luyện năng lực ngôn ngữ thực chất cho sinh viên thông qua phản hồi có dẫn chứng và lặp lại chủ động, không cung cấp công cụ gian lận thi cử.

---

## 2. Nguồn gốc Học liệu Mở (OER) & Giấy phép Thư viện

Toàn bộ học liệu nhúng sẵn trong kho mã nguồn `LinguaPath-Official` đều có nguồn gốc mở hợp pháp hoặc do nhóm phát triển trực tiếp biên soạn mới:

1. **Tác phẩm mẫu trong Tủ Sách & Tài Liệu (`/library/`):**
   - *Urban Ecosystems & Climate Resilience*: Tổng hợp và biên tập học thuật dựa trên nguồn mở **OpenStax Environmental Science / Biology** — Giấy phép **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
   - *The Gift of the Magi (O. Henry)*: Tác phẩm thuộc **Phạm vi Công cộng (Public Domain)** từ kho **Project Gutenberg**.
   - *一杯热茶的故事 (Câu chuyện tách trà nóng)*: Truyện đọc phân cấp HSK 2–4 do nhóm dự án tự biên soạn gốc.
2. **Dữ liệu Từ điển Anh – Trung Hai Chiều (`assets/s4-dict-*`):**
   - Kho mục từ và phiên âm Pinyin tiếng Trung kế thừa cấu trúc từ dự án từ điển mở **CC-CEDICT** — Giấy phép **CC BY-SA 4.0**.
   - Danh mục từ học thuật tiếng Anh dựa trên **Academic Word List (AWL — Averil Coxhead)** kết hợp giải nghĩa tiếng Việt, ví dụ song ngữ, gốc từ Latin/Hy Lạp (`s4-word-roots-data.js`) và phân tách 214 bộ thủ Khang Hy (`radicals_214_data.js`).
3. **Hệ thống Bài giảng & Đề luyện tập IELTS / HSK / TOEIC:**
   - **IELTS (Foundation, Vocab 2.206 từ, Grammar 156 bài, Listening 44 bài + 2 đề CBT, Reading 24 bài + 2 đề CBT, Writing 39 bài, Speaking 96 bài):** Nội dung lý thuyết, đoạn hội thoại, bài đọc khoa học, biểu đồ SVG/PNG và bài mẫu được biên soạn mới 100% theo chuẩn định dạng kỳ thi học thuật quốc tế.
   - **HSK 1–6 & 3.0 (5.212 từ) và TOEIC (3.470 từ):** Hệ thống hóa theo khung năng lực ngôn ngữ tiêu chuẩn kèm ví dụ và câu hỏi tự biên soạn.
4. **Thư viện Mã nguồn Mở của Bên thứ ba:**
   - **Hanzi Writer (`hsk/hanzi-writer.min.js`):** Giấy phép **MIT License** (hỗ trợ luyện viết nét chữ Hán).
   - **Mozilla PDF.js (nạp lười khi người dùng mở tệp `.pdf` cá nhân):** Giấy phép **Apache License 2.0**.
   - **Lõi xử lý âm thanh & tìm kiếm mờ (`rust-core/` → `assets/s4-core.wasm`):** Mã nguồn Rust tự phát triển biên dịch sang WebAssembly không phụ thuộc thư viện nặng.

---

## 3. Kiến trúc Bảo mật & Bảo vệ Dữ liệu Cá nhân

1. **Lưu trữ Tài liệu Cá nhân Cục bộ 100% (`Local-First IndexedDB`):**
   - Khi sinh viên tải tệp sách cá nhân (`.epub`, `.pdf`, `.txt`, `.srt`, `.mp3`) vào **Tủ Sách & Tài Liệu**, tệp chỉ nằm trong `IndexedDB` (`lp_library_idb_v1`) ngay trên thiết bị của người đó — **không tải tệp hay tài liệu nội bộ lên máy chủ đám mây hay hệ thống AI bên ngoài**.
2. **Xác thực & Phân quyền Đám mây Chuẩn Công nghiệp:**
   - Sử dụng **Firebase Authentication REST API** chính thức (mật khẩu băm Bcrypt/Scrypt phía Google Identity Toolkit, không bao giờ lưu mật khẩu hay mã băm mật khẩu trong `localStorage` hoặc Realtime Database).
   - Quy tắc bảo mật [firebase-database.rules.json](file:///d:/LinguaPath_Official/firebase-database.rules.json) khóa mặc định toàn bộ nút gốc (`.read: false, .write: false`) và cô lập nghiêm ngặt dữ liệu đồng bộ tiến độ của từng người học theo định danh xác thực `auth.uid === $uid`.
3. **Tối ưu Phần cứng Phổ thông cho Sinh viên (8 GB RAM & Offline PWA):**
   - Kiến trúc thuần HTML5 + CSS3 + Vanilla JS + WebAssembly (`0` bundler nặng, nạp lười theo từng chương/chặng học), hoạt động mượt trên laptop cấu hình phổ thông và điện thoại tầm trung ngay cả khi mất kết nối Internet (`Service Worker v147`).
