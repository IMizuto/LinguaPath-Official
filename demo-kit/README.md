# LinguaPath — Bộ Demo 4 Phút Dành Cho Ban Giám Khảo (TLU AI Challenge 2027)

Thư mục `demo-kit/` cung cấp đầy đủ học liệu mẫu nguyên bản để Ban Giám Khảo hoặc đội thi kiểm chứng trực tiếp **toàn bộ chuỗi tính năng cốt lõi trong đúng 4 phút** ngay cả khi **không có API key** và **ngắt kết nối Internet (Offline)**.

## Danh sách tệp mẫu
1. **`01_bilingual_oer_reading_sample.txt`** — Đoạn đọc song ngữ Anh–Trung nguyên bản về Đô thị bền vững & Quản trị AI. Dùng để nạp vào **Tủ Sách & Tài Liệu (`/library/`)**, chạm tra từ ngoại tuyến, bật Pinyin 3 chế độ và gặt từ kèm câu gốc vào SRS.
2. **`02_shadowing_clip_sample.srt` + `02_shadowing_clip_sample.wav`** — Phụ đề song ngữ và tệp âm thanh mẫu sạch (12 giây) để kiểm chứng trình phát Sách nói cục bộ IndexedDB, đồng bộ dòng chữ và **Vòng lặp A–B (A–B Loop)**.
3. **`03_writing_flawed_and_hallucination_demo.txt`** — Gồm:
   - Bài luận IELTS Task 2 ngắn (86 từ) cài sẵn 5 lỗi ngữ pháp + 3 cụm thông tục để chứng minh **Tầng 1 Chấm nhanh 0ms** và **Band Sanity Guard** (tự động khóa trần Band khi thiếu độ dài).
   - Đoạn nhận xét AI giả lập có cài sẵn **1 câu trích dẫn ảo giác** (không tồn tại trong bài viết) để bấm nút **"Kiểm tra trích dẫn"** và chứng kiến cảnh báo đỏ **Cảnh báo trích dẫn lệch** cùng câu nguồn nguyên văn cho các trích dẫn khớp.
4. **`04_coach_active_production_sample.txt`** — Đoạn văn học thuật 62 từ chứa sẵn 4 từ mục tiêu (`sustainable`, `mitigate`, `allocate`, `resilience`) dùng dán nhanh vào **AI Study Coach** trên sân khấu (giảm thời gian thao tác từ 50 giây gõ tay xuống 10 giây, chống cháy giờ tuyệt đối).

## Kịch bản Demo 4 Phút Chống Cháy Giờ (Chung kết `23/01/2027`)
| Mốc thời gian | Phân hệ | Thao tác trực tiếp & Điểm chứng minh |
| :--- | :--- | :--- |
| **0:00 – 0:20** | **Định vị & Trang chủ** | Nêu câu định vị mũi nhọn (*"Nền tảng AI kiểm chứng đầu ra chống ảo giác & khép kín Đọc → Gặt từ → Vận dụng 3 phút cho sinh viên tự học ngoại ngữ"*), chỉ nhanh 1 lõi công nghệ phục vụ 3 lộ trình (IELTS, HSK, TOEIC) + Tủ Sách. |
| **0:20 – 0:55** | **Tủ Sách (`/library/`)** | Kéo-thả `01_bilingual_oer_reading_sample.txt` (lưu cục bộ trên máy). Chạm `mitigate`, `sustainable`, `可持续发展` → Từ điển Anh–Trung bật tức thì → Bấm **Lưu SRS** kèm nguyên văn câu gốc. |
| **0:55 – 1:35** | **AI Study Coach** | Mở **Viết 3 phút** → Dán đoạn 62 từ từ `04_coach_active_production_sample.txt` → 4 chip từ mục tiêu bật xanh tự động → Bấm **Chấm nhanh** → Cộng điểm **SRS Active Mastery** ngay lập tức. |
| **1:35 – 2:55** | **IELTS Writing (`LPAIVerifier`)** | Mở `/ielts/writing/`, dán bài luận 86 từ cài lỗi (`03_writing_flawed_and_hallucination_demo.txt`) → Nộp & bấm **Chấm nhanh**: chứng minh **Band Sanity Guard** khóa trần điểm (`TR/GRA`) & chỉ rõ lỗi kèm câu nguồn. Dán nhận xét cài ảo giác → Bấm **Kiểm tra trích dẫn** → Bắt tại chỗ `1/3` trích dẫn bịa & tự động khóa trần điểm phồng `7.5 → 4.0`. |
| **2:55 – 3:30** | **Báo cáo Thực nghiệm** | Quay về Trang chủ → Mở **Thực nghiệm** (`LPImpactTelemetry`) cho thấy toàn bộ lượt đo thật vừa thao tác (Lookup, Harvest, Micro-Drill, AI Grounding %) + tải 1 chạm **CSV 27 cột ẩn danh Zero-PII**. |
| **3:30 – 4:00** | **Minh bạch AI & Thử thách BGK** | Mở modal **Minh bạch AI**, bật chế độ máy bay/ngắt Wi-Fi chứng minh PWA + `s4-core.wasm` (7.5 KB) vẫn hoạt động mượt, mời BGK nhập đề hoặc câu bất kỳ kiểm chứng trực tiếp. |
