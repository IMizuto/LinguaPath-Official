# LinguaPath — Bộ Demo 4 Phút Dành Cho Ban Giám Khảo (TLU AI Challenge 2027)

Thư mục `demo-kit/` cung cấp đầy đủ học liệu mẫu 100% nguyên bản / nguồn mở (không dính bản quyền thương mại) để Ban Giám Khảo hoặc đội thi kiểm chứng trực tiếp **tất cả tính năng cốt lõi trong đúng 4 phút** ngay cả khi **không có API key** và **ngắt kết nối Internet (Offline)**.

## Danh sách tệp mẫu
1. **`01_bilingual_oer_reading_sample.txt`** — Đoạn đọc song ngữ Anh – Trung nguyên bản về Đô thị bền vững & Quản trị AI. Dùng để nạp vào **Tủ Sách & Tài Liệu (`/library/`)**, chạm tra từ ngoại tuyến (`< 15 ms`), bật Pinyin 3 chế độ và gặt từ kèm câu gốc vào SRS.
2. **`02_shadowing_clip_sample.srt` + `02_shadowing_clip_sample.wav`** — Phụ đề song ngữ và tệp âm thanh mẫu tổng hợp sạch (12 giây) để kiểm chứng trình phát Sách nói cục bộ IndexedDB, đồng bộ dòng chữ và **Vòng lặp A–B (A–B Loop)**.
3. **`03_writing_flawed_and_hallucination_demo.txt`** — Gồm:
   - Bài luận IELTS Task 2 ngắn (86 từ) cài sẵn 5 lỗi ngữ pháp + 3 cụm thông tục để chứng minh **Tầng 1 Kiểm định 0ms** và **Band Sanity Guard** (tự động khóa trần Band khi thiếu độ dài).
   - Đoạn nhận xét AI giả lập có cài sẵn **1 câu trích dẫn ảo giác** (không hề tồn tại trong bài viết) để bấm nút **"Soi Ảo Giác Nhận Xét Đã Dán"** và chứng kiến cảnh báo màu đỏ `⚠ Cảnh báo trích dẫn lệch` tức thì.

## Kịch bản Demo Chuẩn 4 Phút (Tình huống Thực tế Chung kết)
| Mốc thời gian | Phân hệ | Thao tác trực tiếp & Điểm chứng minh |
| :--- | :--- | :--- |
| **0:00 – 0:50** | **Tủ Sách (`/library/`)** | Nạp `01_bilingual_oer_reading_sample.txt` (chứng minh dữ liệu nằm 100% cục bộ IndexedDB). Chạm vào từ `mitigate`, `sustainable`, `可持续发展` → Từ điển Anh–Trung bật `< 15 ms`, bấm **Lưu SRS** (lưu kèm nguyên văn câu gốc trong sách). |
| **0:50 – 1:50** | **AI Study Coach** | Bấm biểu tượng **AI Coach** ngay trên thanh công cụ trình đọc → Mở **Micro-Drill 3 phút (Read → Harvest → Active Production)**. Viết nhanh 60 từ chứa các từ vừa gặt → Chip xanh bật tự động, bấm **Chấm & Kiểm Chứng Ngay (0ms)** → Hệ thống tự cộng điểm SRS Active Mastery. |
| **1:50 – 3:00** | **IELTS Writing & Speaking (`LPAIVerifier`)** | Mở `/ielts/writing/`, dán bài luận mẫu trong `03_writing_flawed_and_hallucination_demo.txt` → Bấm Nộp bài: chứng minh **Band Sanity Guard** khóa trần điểm bài ngắn & trích dẫn lỗi khớp `100%` nguyên văn. Tiếp tục dán đoạn nhận xét ảo giác và bấm **"Soi Ảo Giác Nhận Xét Đã Dán"** → Hệ thống bắt ngay câu bịa (`⚠ Cảnh báo trích dẫn lệch`). |
| **3:00 – 4:00** | **Telemetry & Minh bạch AI** | Quay về Trang chủ → Mở **"Báo cáo Thực nghiệm & Tác động"** (so sánh đối chứng tốc độ tra/gặt từ vs 32s thủ công, tỷ lệ xác thực trích dẫn, xuất CSV ẩn danh 27 cột) và modal **"Minh bạch AI & Bản quyền OER"**. |
