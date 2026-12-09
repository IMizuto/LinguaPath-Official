# Công bố Minh bạch AI, Nguồn gốc Học liệu & Bảo mật Hệ thống

Tài liệu này công khai đầy đủ vai trò của Trí tuệ nhân tạo (AI), nguồn gốc từng nhóm học liệu, giấy phép phần mềm và kiến trúc bảo vệ dữ liệu của dự án **LinguaPath Official**, tuân thủ nghiêm ngặt quy định về **Liêm chính học thuật và trách nhiệm sử dụng AI** (Mục III.4 & Mục V.2 — Kế hoạch số `1445/KH-ĐHTL` cuộc thi *TLU AI Challenge 2027* của Trường Đại học Thủy Lợi).

---

## 1. Minh bạch Vai trò của AI & Kiểm chứng Đầu ra

| Thành phần kỹ thuật | Công nghệ sử dụng | Vai trò & Cơ chế Kiểm soát Đầu ra |
| :--- | :--- | :--- |
| **Nhận diện giọng nói & Shadowing** | `S4Whisper` (Web Worker + `s4-core.wasm` Rust DSP 16kHz High-pass & VAD) + Web Speech API + Proxy STT tùy chọn | Hỗ trợ nhận diện trên thiết bị khi ngoại tuyến hoặc streaming qua Proxy. Đo tốc độ nói, khoảng lặng âm học và đối chiếu độ khớp từng từ/chữ Hán với văn bản mục tiêu. |
| **Thuật toán Lặp lại Ngắt quãng (SRS)** | Thuật toán tất định **SM-2** kết hợp hàng đợi thích ứng (`s4-vocab-engine.js`) | Lập lịch ôn tập cá nhân hóa dựa trên hệ số dễ (`ease`), số lần quên (`lapses`) và lịch sử ôn tập thực tế — 100% minh bạch toán học, không phụ thuộc hộp đen. |
| **Tách từ & Nhận diện Cấp độ Đọc (Tủ Sách)** | **Maximum Forward Matching** trên 5.212 mục từ HSK + `Intl.Segmenter("zh")` + Bộ lọc AWL/TOEIC | Tự động nhận diện ngôn ngữ (Anh / Trung / Song ngữ), gắn Pinyin `<ruby>` theo ngưỡng trình độ và trích xuất chính xác câu ngữ cảnh gốc khi lưu vào SRS. |
| **Chấm bài Viết & Nói theo Rubric học thuật** | Kiến trúc 3 tầng: **Phân tích định lượng cục bộ** + **Proxy giới hạn tốc độ / BYOK (`gemini-3.5-flash-lite`, `gpt-6-luna`)** + **Bộ kiểm chứng trích dẫn (`LPAIVerifier`)** | AI đóng vai trò phản biện & gợi ý cải thiện theo 4 tiêu chí IELTS. Mọi nhận xét sửa lỗi/nâng cấp phải đính kèm trích dẫn từ bài làm gốc của sinh viên để đối chiếu nguyên văn (`≥ 88%`), kết hợp **Band Sanity Guard** khóa trần điểm theo ngưỡng độ dài và mật độ lỗi thực tế. |

> **Nguyên tắc Đạo đức Học thuật:** Hệ thống được thiết kế để huấn luyện năng lực ngôn ngữ thực chất thông qua phản hồi có dẫn chứng và vận dụng chủ động, không cung cấp công cụ gian lận thi cử.

---

## 2. Nguồn gốc Học liệu, Giấy phép Mở (OER) & Tài liệu Tham khảo

### 2.1. Học liệu tự biên soạn gốc & Học liệu Mở (Open-License / OER)

1. **Tác phẩm mẫu trong Tủ Sách & Tài Liệu (`/library/`):**
   - *Urban Ecosystems & Climate Resilience*: Biên tập học thuật từ nguồn mở **OpenStax Environmental Science / Biology** — Giấy phép **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
   - *The Gift of the Magi (O. Henry)*: Tác phẩm thuộc **Phạm vi Công cộng (Public Domain)** từ **Project Gutenberg**.
   - *一杯热茶的故事 (Câu chuyện tách trà nóng)*: Truyện đọc phân cấp HSK 2–4 do nhóm dự án tự biên soạn mới.
2. **Dữ liệu Từ điển Anh – Trung Hai Chiều (`assets/s4-dict-*`):**
   - Kho mục từ và phiên âm Pinyin tiếng Trung kế thừa cấu trúc từ điển mở **CC-CEDICT** — Giấy phép **CC BY-SA 4.0**.
   - Danh mục từ học thuật tiếng Anh dựa trên **Academic Word List (AWL — Averil Coxhead)** kết hợp giải nghĩa tiếng Việt, gốc từ Latin/Hy Lạp (`s4-word-roots-data.js`) và phân tách 214 bộ thủ Khang Hy (`radicals_214_data.js`).
   - **Từ điển thuật ngữ AI / Tech (`assets/packs/ai-dictionary/`):** Chỉ mục `255` thuật ngữ song ngữ Anh – Việt từ kho mở [dat-santa/ai-dictionary](https://github.com/dat-santa/ai-dictionary) của **Dat Santa** (`https://datsanta.com`) — Giấy phép **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)**.
3. **445 Bài giảng Tự học Chuyên sâu, 55 Âm IPA & Đề luyện tập Tự biên soạn:**
   - **IELTS:** `99` bài giảng tự học OER (Grammar `67` + `89` bài nền tảng = `156` mục, Listening `44` bài + `2` đề CBT, Reading `24` bài + `2` đề CBT, Writing `39` bài + `24` đề luyện tập biểu đồ SVG tự dựng, Speaking `96` bài), `2.206` từ SRS và `55` tệp âm thanh IPA chuẩn Anh-Anh (`assets/audio/ipa/*.mp3`).
   - **TOEIC 0–990:** `84` bài giảng tự học 7 mục (Grammar `56`, Listening `10`, Reading `8`, Speaking–Writing `10`), `3.470` từ SRS và `20` đề mô phỏng (12 tranh SVG tự dựng).
   - **HSK 1–6 & 3.0:** `262` bài giảng tự học (Grammar `132`, 4 kỹ năng & HSKK `24`, Giáo trình HSK 0–6 `106` kèm 4-part Workbooks), `5.212` từ SRS, `12` đề luyện nhanh HSK (`mock_data.js`) và `3` đề tổng hợp Speaking tự biên soạn.
4. **Thư viện & Tài nguyên Mã nguồn Mở của Bên thứ ba:**
   - **Hanzi Writer (`hsk/hanzi-writer.min.js`):** **MIT License**.
   - **Mozilla PDF.js (nạp lười khi mở tệp `.pdf` cá nhân):** **Apache License 2.0**.
   - **Pinyin Audio (`davinfifield/mp3-chinese-pinyin-sound` qua jsDelivr):** Kho âm thanh Pinyin mã nguồn mở + Web Speech API fallback.
   - **Lõi xử lý âm thanh & tìm kiếm mờ (`rust-core/` → `assets/s4-core.wasm`):** Mã nguồn Rust tự phát triển biên dịch sang WebAssembly (~7.5 KB).

### 2.2. Nguồn Đề Tham Khảo HSK (Luyện tập Phi lợi nhuận)

> **Tuyên bố minh bạch:** Nhóm sử dụng bộ đề mẫu công bố công khai để phục vụ luyện tập phi lợi nhuận. **Đề thi và hình ảnh minh họa thuộc chủ thể quyền ghi tại từng nguồn (Hanban / Chinese Testing International — CTI). Nhóm chỉ phát triển phần mềm luyện thi và công cụ giải thích/chấm tự động.**

| Nhóm cấp độ | Mã đề tham khảo (30 đề) | Năm công bố tham chiếu | Nguồn chính thức | Phạm vi quyền & Sử dụng |
| :--- | :--- | :---: | :--- | :--- |
| **HSK 1** | `H11008`, `H11009`, `H11112`, `H11113`, `H11220` | 2010–2012 | [CTI / ChineseTest Official Downloads](https://admin.chinesetest.cn/godownload.do) | Chủ thể quyền: Hanban/CTI · Chỉ dùng tham khảo luyện tập phi lợi nhuận, không thương mại hóa. |
| **HSK 2** | `H21004`, `H21005`, `H21006`, `H21007`, `H21008` | 2010–2012 | [CTI / ChineseTest Official Downloads](https://admin.chinesetest.cn/godownload.do) | Chủ thể quyền: Hanban/CTI · Tham khảo luyện tập phi lợi nhuận. |
| **HSK 3** | `H31004`, `H31005`, `H31008`, `H31009`, `H31110` | 2010–2012 | [CTI / ChineseTest Official Downloads](https://admin.chinesetest.cn/godownload.do) | Chủ thể quyền: Hanban/CTI · Tham khảo luyện tập phi lợi nhuận. |
| **HSK 4** | `H41001`, `H41004`, `H41006`, `H41007`, `H41220` | 2010–2012 | [CTI / ChineseTest Official Downloads](https://admin.chinesetest.cn/godownload.do) | Chủ thể quyền: Hanban/CTI · Tham khảo luyện tập phi lợi nhuận. |
| **HSK 5** | `H51004`, `H51005`, `H51009`, `H51110`, `H51111` | 2010–2012 | [CTI / ChineseTest Official Downloads](https://admin.chinesetest.cn/godownload.do) | Chủ thể quyền: Hanban/CTI · Tham khảo luyện tập phi lợi nhuận. |
| **HSK 6** | `H61008`, `H61009`, `H61110`, `H61111`, `H61218` | 2010–2012 | [CTI / ChineseTest Official Downloads](https://admin.chinesetest.cn/godownload.do) | Chủ thể quyền: Hanban/CTI · Tham khảo luyện tập phi lợi nhuận. |
| **HSKK** | 15 đề tham khảo HSKK Sơ – Trung – Cao (2014) | 2014 | [CTI / ChineseTest Official Downloads](https://admin.chinesetest.cn/godownload.do) | Chủ thể quyền: Hanban/CTI · Tham khảo luyện tập khẩu ngữ phi lợi nhuận. |

*(Lưu ý liêm chính: Bất kỳ chủ thể quyền nào yêu cầu gỡ bỏ hoặc khi đóng gói phát hành phân phối độc lập không có văn bản cấp phép tái phân phối, kho mã nguồn có thể loại bỏ 4 tệp `mock_full_*.js` cùng thư mục ảnh `hsk/mock/media/` và giữ nguyên 12 đề HSK tự biên soạn trong `mock_data.js` mà không ảnh hưởng hoạt động hệ thống.)*

---

## 3. Kiến trúc Bảo mật & Bảo vệ Dữ liệu Cá nhân

1. **Lưu trữ Tài liệu Cá nhân Cục bộ 100% (`Local-First`):**
   - Tệp sách cá nhân (`.epub`, `.pdf`, `.txt`, `.srt`, `.mp3`) lưu hoàn toàn trong `IndexedDB` (`lp_library_idb_v1`) ngay trên thiết bị người học — **không tải tệp hay tài liệu nội bộ lên máy chủ ngoài**.
2. **Lưu trữ Hồ sơ & Tiến độ Cục bộ 100% (`Zero-PII / Local-First` theo Luật 91/2025/QH15):**
   - Không yêu cầu đăng nhập, không thu thập email, tên thật, số điện thoại hay lịch sử học lên máy chủ bên ngoài; toàn bộ tiến độ học và hồ sơ hiển thị (`lp_local_profile_v1`) lưu 100% cục bộ trên trình duyệt (hỗ trợ xuất/nhập tệp sao lưu `.json`).
   - Quy tắc [firebase-database.rules.json](firebase-database.rules.json) đã khóa cứng toàn bộ nút gốc (`.read: false, .write: false`) để chấm dứt hoàn toàn truy cập/lưu trữ dữ liệu người dùng từ client.
3. **Cloudflare Worker Proxy An toàn & Không Lưu Dấu vết (`cloudflare-worker/ai-proxy-worker.js`):**
   - Bật chế độ fail-closed `REQUIRE_JUDGE_PASSKEY = "true"` (chặn `403` trước khi đọc body nếu thiếu `X-LP-Judge-Passkey` hoặc vé WebSocket HMAC-SHA256 hợp lệ; cộng đồng dùng lớp định lượng `0ms`/Whisper cục bộ hoặc **BYOK** trực tiếp với khóa riêng), tắt toàn bộ `observability` (`logs`/`invocation_logs`/`traces = false`), băm địa chỉ IP khi đếm hạn mức `LP_QUOTA` KV (không lưu IP thô), kiểm soát CORS allowlist chặt (từ chối `Origin: null` trả `403`), truyền API Key qua header `x-goog-api-key` và ngắt luồng stream tại mốc `24 KB` trước `JSON.parse` (`413`).
4. **Hiệu năng Offline-First & Phần cứng Phổ thông (8 GB RAM):**
   - Kiến trúc thuần HTML5 + CSS3 + Vanilla JS + WebAssembly (`0` bundler nặng), Service Worker (`sw.js` `lp-off-shell-v182`) đệm đầy đủ học liệu cốt lõi, `55/55` âm IPA và toàn bộ gói bài giảng ngoại tuyến.
