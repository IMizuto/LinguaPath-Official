# Dàn Ý 10 Slide Pitch Deck, Speaker Notes 4 Phút & Poster A1 — TLU AI Challenge 2027

> **Nguyên tắc vàng trên sân khấu Chung kết (`23/01/2027`):**
> - Dùng **1 câu định vị mũi nhọn** xuyên suốt: *"Một lõi AI kiểm chứng đầu ra chống ảo giác & khép kín Đọc → Gặt từ → Vận dụng 3 phút, mở rộng đa ngôn ngữ cho sinh viên ĐH Thủy Lợi."*
> - Trong phần Demo trực tiếp 4 phút, **dán nhanh từ `demo-kit/01..04`** (không gõ tay 60 từ trực tiếp) để luôn dư 25–30 giây mời BGK tự thử đề bất kỳ và chứng minh chạy Offline.
> - **Tuyệt đối không in số liệu chưa đo** lên slide hoặc poster; chỉ điền số liệu thật sau khi hoàn tất Pilot `15–30` SV TLU trước `20/01/2027`.

---

## Phần 1. Cấu trúc 10 Slide Pitch Deck (Tỷ lệ 16:9 · Tối giản chữ)

| Slide | Tiêu đề Slide | Nội dung hiển thị chính (Visual / Bullet gọn) | Speaker Notes gợi ý (Nói ngắn gọn) |
| :---: | :--- | :--- | :--- |
| **1** | **Trang bìa & Định vị** | Logo **LinguaPath Official** · Tiêu đề: *"AI Kiểm chứng Đầu ra & Học Ngoại ngữ Chủ động Ngoại tuyến"* · Mã QR Live PWA · Tên đội thi TLU. | *"Kính chào Ban Giám khảo. LinguaPath là nền tảng PWA ngoại tuyến giúp sinh viên ĐH Thủy Lợi biến việc đọc tài liệu ngoại văn thành năng lực viết–nói thực chất, với lớp AI kiểm chứng đầu ra chống ảo giác."* |
| **2** | **2 Nút thắt Thực tế của Sinh viên** | 2 khối đối xứng: (1) Đọc tài liệu nhưng chép từ thủ công mất thời gian → bỏ dở, chỉ đọc thụ động; (2) Dán bài vào Chatbot AI → chấm khống Band & bịa trích dẫn. | *"Khi ôn chuẩn đầu ra TOEIC, IELTS hay HSK, sinh viên gặp hai rào cản lớn: tra và tạo flashcard thủ công quá chậm, còn dùng chatbot đại trà chấm bài thì dễ gặp ảo giác và chấm điểm thiếu căn cứ."* |
| **3** | **Giải pháp: 1 Lõi Công nghệ — 3 Lộ trình** | Sơ đồ 1 lõi ở giữa (`Tủ Sách + SM-2 SRS + AI Coach + LPAIVerifier + WASM 7.5 KB`) tỏa ra 3 gói học liệu (`IELTS · TOEIC · HSK`). | *"Thay vì làm 3 app rời rạc, nhóm xây dựng một lõi công nghệ thống nhất và đóng gói 3 lộ trình chuẩn đầu ra phổ biến nhất của sinh viên TLU trên cùng một nền tảng nhẹ."* |
| **4** | **Trụ cột 1 — Vòng lặp `Read → Harvest → Active Production`** | 3 ảnh chụp thật nối mũi tên: Tủ Sách đọc EPUB/PDF cục bộ → Chạm tra từ điển Anh–Trung & Lưu SRS kèm câu gốc → AI Study Coach Micro-Drill 3 phút cộng thưởng SRS. | *"Đọc xong không để quên: một chạm lưu từ kèm nguyên văn câu gốc vào SM-2 SRS, và AI Study Coach lập tức tạo bài viết 3 phút hoặc nói 45 giây ép người học vận dụng ngay."* |
| **5** | **Trụ cột 2 — Lớp Kiểm chứng AI 3 Tầng (`LPAIVerifier`)** | Sơ đồ 3 tầng: Tầng 1 `0ms` Cục bộ (0 API key) → Tầng 2 Cloudflare Proxy / Tầng 3 BYOK 2 model → Bộ lọc **Quote-Grounding `≥ 88%`** + **Band Sanity Guard**. | *"Khác biệt kỹ thuật sâu nhất là lớp kiểm chứng 3 tầng: kể cả khi người học dán nhận xét từ ChatGPT ngoài, hệ thống vẫn đối chiếu từng câu trong bài gốc để bắt trích dẫn bịa và khóa trần điểm theo bằng chứng thực tế."* |
| **6** | **Trụ cột 3 — Hiệu năng Rust WASM & Bảo mật Live** | 4 thẻ số liệu đã kiểm chứng: `7.5 KB` `s4-core.wasm` (DSP/VAD/Fuzzy) · `0` lỗi console & `0px` tràn ngang Mobile `390×844` · `Zero-PII Local-First` (Luật 91/2025/QH15) · Cloudflare Worker (`REQUIRE_JUDGE_PASSKEY` fail-closed `403`, tắt log, `413` ngắt stream `24 KB`, vé WS HMAC 1 lần). | *"Sản phẩm được tối ưu cho máy cấu hình phổ thông 8 GB RAM và điện thoại, hoạt động ngay khi mất mạng nhờ Service Worker và tuân thủ tuyệt đối Zero-PII theo Luật 91/2025/QH15."* |
| **7** | **Kết quả Kiểm thử & Thực nghiệm Pilot TLU** | Bảng 2 cột: (Trái) 8/8 bài kiểm thử kỹ thuật & trình duyệt tự động PASS; (Phải) Biểu đồ kết quả Pilot 7 ngày trên `15–30` SV TLU (`[Điền số liệu thật từ CSV LPImpactTelemetry trước 20/01/2027]`). | *"Bên cạnh kiểm thử tự động 100% đạt, nhóm triển khai thực nghiệm đối chứng ẩn danh trên sinh viên ĐH Thủy Lợi qua công cụ LPImpactTelemetry tích hợp sẵn."* |
| **8** | **Liêm chính Học thuật & Minh bạch Bản quyền** | Bảng tách bạch 2 nhóm học liệu (445 bài giảng tự soạn/OER có giấy phép rõ ràng vs 30 đề tham khảo HSK ghi rõ mã đề & nguồn CTI) + Cam kết AI không làm hộ bài thi + Lưu sách 100% IndexedDB Zero-PII. | *"Chúng em công khai minh bạch từng nguồn học liệu, lưu tài liệu cá nhân hoàn toàn trên thiết bị người học và đảm bảo AI chỉ phản biện dựa trên bài tự làm."* |
| **9** | **DEMO TRỰC TIẾP 4 PHÚT (Chuyển sang trình duyệt)** | Màn hình chờ hiển thị 4 bước demo + mã QR để BGK mở thử song song trên điện thoại. | *(Chuyển sang trình duyệt chạy đúng kịch bản từng giây ở Phần 2 bên dưới.)* |
| **10** | **Lộ trình Mở rộng & Kêu gọi Hợp tác tại TLU** | 3 mốc: Tích hợp CLB Ngoại ngữ TLU → Mở rộng gói đọc tài liệu chuyên ngành Thủy lợi/CNTT (OER) → Công bố mã nguồn mở cộng đồng sinh viên. | *"LinguaPath sẵn sàng đồng hành cùng các CLB và sinh viên ĐH Thủy Lợi ngay hôm nay. Nhóm trân trọng cảm ơn và kính mời Ban Giám khảo đặt câu hỏi phản biện."* |

---

## Phần 2. Kịch bản Thao tác Demo Trực tiếp 4 Phút (Từng Mốc Giây · Chống Cháy Giờ)

**Chuẩn bị trước khi lên sân khấu (2 phút trước lượt):**
1. Mở sẵn 2 tab Chrome trên máy trình chiếu: Tab 1 = `https://imizuto.github.io/LinguaPath-Official/` (hoặc `http://127.0.0.1:8899` dự phòng); Tab 2 = thư mục `demo-kit/` mở sẵn Notepad chứa `03_writing_flawed_and_hallucination_demo.txt` và `04_coach_active_production_sample.txt`.
2. Bấm chấp nhận hộp thoại giới thiệu lần đầu trước để không mất 3 giây trên sân khấu.

| Mốc thời gian | Thao tác tay trên màn hình | Câu nói chốt giá trị (1–2 câu) |
| :---: | :--- | :--- |
| **0:00 – 0:20** | Ở **Trang chủ**: chỉ nhanh 4 cổng học liệu + thẻ **AI Study Coach** + trạng thái sạch trên Desktop/Mobile. | *"Đây là giao diện LinguaPath Official — 1 lõi AI và SRS phục vụ đồng bộ IELTS, TOEIC, HSK và Tủ Sách cá nhân."* |
| **0:20 – 0:55** | Mở **Tủ Sách** → kéo thả `01_bilingual_oer_reading_sample.txt` → chạm `mitigate` & `可持续发展` → bấm **Lưu SRS**. | *"Sách lưu 100% cục bộ trong IndexedDB. Một chạm tra từ điển Anh–Trung ngoại tuyến và lưu thẻ SRS kèm nguyên văn câu gốc."* |
| **0:55 – 1:35** | Mở **AI Study Coach → Viết 3 phút** → copy-paste đoạn 62 từ từ `04_coach_active_production_sample.txt` → chỉ 4 chip bật xanh → bấm **Chấm nhanh**. | *"AI Coach biến ngay từ vừa gặt thành bài viết 3 phút; chip xanh khớp tự động cả biến thể từ và cộng thưởng độ nhớ chủ động về SRS."* |
| **1:35 – 2:25** | Mở **IELTS Writing** → dán bài 86 từ cài 5 lỗi từ `03_writing_flawed_and_hallucination_demo.txt` → nộp & bấm **Chấm nhanh**. | *"Tầng 1 chạy 0ms không cần API key: phát hiện ngay các lỗi ngữ pháp kèm câu nguồn và Band Sanity Guard khóa trần điểm bài thiếu độ dài."* |
| **2:25 – 2:55** | Dán tiếp phần 2 của `03_...txt` (có 1 câu bịa + điểm phồng 7.5) → bấm **Kiểm tra trích dẫn**. | *"Kể cả với nhận xét AI bên ngoài, hệ thống bắt tại chỗ trích dẫn bịa màu đỏ (67% khớp) và tự động hạ trần điểm phồng 7.5 xuống 4.0."* |
| **2:55 – 3:30** | Về Trang chủ → bấm **Thực nghiệm** → chỉ các lượt đo thật vừa tạo + bấm **Xuất CSV** ẩn danh. | *"Mọi thao tác vừa rồi đều được ghi nhận ẩn danh Zero-PII và xuất thẳng ra CSV 27 cột để đánh giá đối chứng Pilot."* |
| **3:30 – 4:00** | Mở **Minh bạch AI** → tắt Wi-Fi (hoặc chứng minh Offline PWA) → mời BGK nhập thử 1 câu bất kỳ. | *"Hệ thống chạy mượt ngay cả khi ngắt mạng và sẵn sàng nhận đề thử trực tiếp từ Ban Giám khảo."* |

---

## Phần 3. Bố cục Thiết kế Poster A1 Dọc (`594 × 841 mm`)

Chia làm **6 khối trực quan** (tỷ lệ chữ ≤ 35%, dùng ảnh chụp màn hình thật đã lưu trong hồ sơ kiểm chứng):
1. **Header:** Logo LinguaPath + Tiêu đề lớn + Mã QR Live PWA (`https://imizuto.github.io/LinguaPath-Official/`).
2. **Khối 1 — Bài toán Sinh viên TLU:** Nút thắt đọc thụ động / chép từ chậm vs ảo giác & chấm khống của chatbot đại trà.
3. **Khối 2 — Kiến trúc AI 3 Tầng (`LPAIVerifier`):** Sơ đồ luồng `Tầng 1 (0ms) → Tầng 2/3 (Proxy/BYOK) → Quote-Grounding ≥ 88% + Band Sanity Guard`.
4. **Khối 3 — Vòng lặp `Read → Harvest → Active Production`:** 3 ảnh chụp màn hình thật nối mũi tên (Tủ Sách → AI Coach → IELTS Writing Verifier).
5. **Khối 4 — Kết quả Kiểm thử & Pilot Thực tế TLU:** 8/8 bài test tự động & trình duyệt PASS + Biểu đồ kết quả Pilot thật (`[điền sau đợt Pilot 7 ngày trước 20/01/2027]`).
6. **Khối 5 — Liêm chính Học thuật & Bảo mật:** Bảng tóm tắt nguồn OER + đề tham khảo ghi rõ nguồn, `Local-First Zero-PII` (Luật 91/2025/QH15, `IndexedDB` + JSON backup), Cloudflare Worker fail-closed Passkey (`observability: false`, `24 KB` cap & HMAC WS ticket).
