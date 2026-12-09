# Bộ Hồ Sơ Dự Thi TLU AI Challenge 2027 — Dự án LinguaPath Official

Tài liệu tổng hợp toàn bộ cấu trúc hồ sơ dự thi bám sát **Kế hoạch số 1445/KH-ĐHTL** (Thang điểm Phụ lục 01 — 100 điểm) của Trường Đại học Thủy Lợi:
- **Mốc 1 — Đăng ký & Nộp ý tưởng:** `01/12/2026 – 08/12/2026`
- **Mốc 2 — Nộp sản phẩm hoàn thiện & Báo cáo thực nghiệm:** trước `20/01/2027`
- **Mốc 3 — Chung kết & Demo trực tiếp 4 phút:** `23/01/2027`

## 1. Chỉ mục Trọn bộ Hồ sơ trong `docs/`

| STT | Tệp tài liệu | Mục đích & Mốc nộp | Trạng thái |
| :---: | :--- | :--- | :--- |
| 1 | [01_IDEA_REGISTRATION_FORM.md](01_IDEA_REGISTRATION_FORM.md) | **Phiếu Đăng ký Ý tưởng Dự thi** — điền thông tin đội thi & nộp ngay `01–08/12/2026` | Sẵn sàng nộp |
| 2 | [02_TECHNICAL_PRODUCT_REPORT.md](02_TECHNICAL_PRODUCT_REPORT.md) | **Báo cáo Thuyết minh Sản phẩm Hoàn chỉnh** theo 5 tiêu chí Phụ lục 01 (có sơ đồ kiến trúc, ma trận bảo mật live, kết quả test tự động & khung bảng điền số liệu Pilot) | Sẵn sàng (điền số liệu Pilot trước `20/01/2027`) |
| 3 | [03_PITCH_DECK_10_SLIDES.md](03_PITCH_DECK_10_SLIDES.md) | **Dàn ý 10 Slide Pitch Deck + Speaker Notes 4 phút + Bố cục Poster A1** cho Chung kết `23/01/2027` | Sẵn sàng dựng slide |
| 4 | [04_TLU_PILOT_GUIDE_AND_SURVEY.md](04_TLU_PILOT_GUIDE_AND_SURVEY.md) | **Hướng dẫn Thực nghiệm 1 trang & Phiếu Khảo sát Likert** triển khai Pilot 7 ngày trên `15–30` sinh viên ĐH Thủy Lợi | Sẵn sàng phát cho SV |
| 5 | [../demo-kit/README.md](../demo-kit/README.md) | **Bộ Demo 4 phút chống cháy giờ** gồm 4 tệp mẫu nguyên bản (`01..04`) hoạt động kể cả khi Offline | Đã kiểm chứng |
| 6 | [../ATTRIBUTIONS_AND_AI_TRANSPARENCY.md](../ATTRIBUTIONS_AND_AI_TRANSPARENCY.md) | **Công bố Minh bạch AI, Nguồn gốc Học liệu & Bảo mật** (tách bạch nội dung tự biên soạn/OER và bảng kê 30 đề tham khảo HSK Hanban/CTI) | Đã đồng bộ |

---

## 2. Câu Định vị Mũi nhọn (Positioning Hook)

> **LinguaPath Official** là nền tảng PWA ngoại tuyến sử dụng **1 lõi AI Kiểm chứng Đầu ra chống ảo giác (`LPAIVerifier`) kết hợp vòng lặp Đọc sách → Gặt từ → Vận dụng 3 phút (`LPAICoach`)**, được thiết kế dạng mô-đun để phục vụ đồng bộ các chuẩn đầu ra ngoại ngữ phổ biến của sinh viên ĐH Thủy Lợi (IELTS, TOEIC, HSK).

*(Lưu ý chiến lược trình bày: Nhấn mạnh **1 lõi kiến trúc AI + SRS dùng chung**, còn IELTS/TOEIC/HSK là **3 gói học liệu chuẩn hóa** chạy trên cùng một lõi — tránh để Ban Giám khảo hiểu nhầm là dự án dàn trải.)*

---

## 3. Kịch bản Video Demo 2 Phút 45 Giây (Nộp vòng Sơ khảo / Chung kết)

| Cảnh | Thời lượng | Hình ảnh trên màn hình | Lời thuyết minh (Voiceover) |
| :--- | :---: | :--- | :--- |
| **Cảnh 1: Bài toán thực tế** | 0:00 – 0:25 | Chia đôi màn hình: cách học cũ (mở nhiều tab tra từ + chép tay Anki + chatbot khen ảo) vs mở `LinguaPath Official` trên Desktop & Mobile (`390×844`). | *"Sinh viên luyện chuẩn đầu ra ngoại ngữ thường gặp hai nút thắt: đọc tài liệu nhưng chép từ thủ công quá chậm nên nhanh bỏ cuộc, và dán bài viết vào chatbot đại trà thì dễ bị chấm khống điểm hoặc bịa trích dẫn. LinguaPath giải quyết trực tiếp hai vấn đề này bằng một ứng dụng web ngoại tuyến."* |
| **Cảnh 2: Đọc & Gặt từ 1 chạm** | 0:25 – 1:00 | Mở **Tủ Sách (`/library/`)**, nạp `01_bilingual_oer_reading_sample.txt`, chạm từ `mitigate`, `sustainable`, `可持续发展` → Từ điển Anh–Trung bật tức thì → Bấm **Lưu SRS**. | *"Trong Tủ Sách lưu hoàn toàn trên máy qua IndexedDB, người học nạp trực tiếp EPUB, PDF, TXT hay phụ đề SRT. Một chạm mở từ điển gốc từ và bộ thủ ngoại tuyến, rồi lưu thẻ SM-2 SRS kèm nguyên văn câu ngữ cảnh trong cuốn sách."* |
| **Cảnh 3: Active Production 3 phút** | 1:00 – 1:35 | Mở **AI Study Coach → Viết 3 phút**, dán đoạn 62 từ từ `04_coach_active_production_sample.txt` → 4 chip xanh bật tự động → Bấm **Chấm nhanh** → Cộng điểm SRS. | *"Để tránh đọc thụ động, AI Study Coach gom từ vừa gặt và từ yếu SRS thành bài tập viết hoặc nói 3 phút, chấm trực tiếp và cộng thưởng độ nhớ chủ động ngay sau khi người học vận dụng đúng."* |
| **Cảnh 4: Lớp Kiểm Chứng Chống Ảo Giác** | 1:35 – 2:15 | Mở **IELTS Writing**, nộp bài ngắn 86 từ cài 5 lỗi (`03_writing_flawed_and_hallucination_demo.txt`) → Bấm **Chấm nhanh** (Band Sanity Guard khóa trần điểm). Dán nhận xét bịa → Bấm **Kiểm tra trích dẫn** → Hiện câu nguồn khớp và cảnh báo đỏ cho câu bịa. | *"Điểm nhấn kỹ thuật sâu nhất là lớp kiểm chứng đầu ra AI 3 tầng. Mọi nhận xét sửa lỗi đều phải đối khớp nguyên văn bài làm để gắn cờ ảo giác, đồng thời Band Sanity Guard khóa trần điểm theo bằng chứng độ dài và lỗi ngữ pháp thực tế."* |
| **Cảnh 5: Thực nghiệm, Minh bạch & Kết** | 2:15 – 2:45 | Mở **Thực nghiệm** (`LPImpactTelemetry` xuất CSV 27 cột ẩn danh Zero-PII) + modal **Minh bạch AI** + mã QR dẫn tới Live PWA. | *"Hệ thống chạy mượt hoàn toàn ngoại tuyến nhờ lõi Rust WebAssembly 7,5 KB, bảo mật nhiều lớp từ Firebase Auth đến Cloudflare Worker, tích hợp công cụ đo thực nghiệm ẩn danh và mở miễn phí cho cộng đồng sinh viên."* |

---

## 4. 12 Câu hỏi Phản biện Trọng tâm từ Ban Giám Khảo & Chiến lược Trả lời 30 Giây

1. **BGK:** *"Sản phẩm của nhóm khác gì với việc sinh viên tự copy bài dán lên ChatGPT / Gemini?"*
   - **Trả lời:** Ba điểm cốt lõi: (1) ChatGPT không có **lớp đối khớp trích dẫn chống ảo giác** — nhóm demo tại chỗ việc bắt câu bịa và khóa trần điểm **Band Sanity Guard** ngay cả trên nhận xét dán từ ChatGPT; (2) khép kín vòng lặp **Đọc sách → Gặt từ kèm câu gốc → SM-2 SRS → Vận dụng 3 phút**; (3) chạy **Chấm nhanh 0ms và Whisper/WASM hoàn toàn ngoại tuyến** không cần API key.
2. **BGK:** *"Nếu BGK kiểm tra ngay bây giờ mà không có API Key cá nhân thì AI có hoạt động không?"*
   - **Trả lời:** Có. Tầng 1 chấm định lượng `0ms`, kiểm tra trích dẫn nguyên văn và Band Sanity Guard chạy trực tiếp trên trình duyệt không cần khóa API; đồng thời Tầng 2 **Cloudflare Worker Proxy** đã triển khai thực tế có Passkey riêng cho BGK mà không lộ API key trong mã nguồn.
3. **BGK:** *"Tại sao dự án có cả IELTS, TOEIC, HSK — liệu có bị dàn trải, thiếu trọng tâm không?"*
   - **Trả lời:** Đây không phải 3 ứng dụng riêng lẻ mà là **1 lõi công nghệ duy nhất** (Tủ Sách cục bộ + SM-2 SRS + AI Study Coach + Lớp kiểm chứng 3 tầng) chạy với 3 bộ gói dữ liệu chuẩn hóa theo đúng các chứng chỉ chuẩn đầu ra phổ biến nhất của sinh viên ĐH Thủy Lợi (TOEIC, IELTS và ngoại ngữ 2 HSK).
4. **BGK:** *"Nhóm xử lý bản quyền sách và đề thi như thế nào, đặc biệt là 30 đề HSK Hanban/CTI?"*
   - **Trả lời:** Chúng em tách bạch minh bạch 2 nhóm trong `ATTRIBUTIONS_AND_AI_TRANSPARENCY.md` và modal **Minh bạch AI**: (1) **445 bài giảng tự học, 55 âm IPA, 24 đề Writing SVG, 20 đề TOEIC mô phỏng và 3 sách mẫu** đều là tự biên soạn mới hoặc học liệu mở có giấy phép rõ ràng (OpenStax CC BY 4.0, Gutenberg Public Domain, CC-CEDICT CC BY-SA 4.0); (2) **30 đề tham khảo HSK (Hanban/CTI)** được liệt kê đầy đủ mã đề (`H11008–H61218`) và nguồn CTI chính thức cho mục đích luyện tập phi lợi nhuận, chủ thể quyền thuộc đơn vị công bố gốc — và kiến trúc cho phép gỡ bỏ độc lập 4 tệp `mock_full_*.js` mà không ảnh hưởng hệ thống. Sách cá nhân người dùng nạp chỉ lưu cục bộ trong `IndexedDB`.
5. **BGK:** *"Làm sao chứng minh thuật toán kiểm tra trích dẫn không bỏ sót hoặc báo nhầm?"*
   - **Trả lời:** `LPAIVerifier` đối khớp 2 bước: chuẩn hóa dấu câu/dấu nháy để khớp chính xác (`exact`), sau đó quét cửa sổ trượt đa từ kết hợp hệ số Dice và khoảng cách Levenshtein ở ngưỡng chặt `≥ 0.88` (`fuzzy`). Gợi ý mở rộng chung được tách nhãn riêng để tránh báo động giả, và kết quả hiển thị kèm **câu nguồn nguyên văn** cho người học tự đối chiếu.
6. **BGK:** *"Tại sao Band Sanity Guard khóa trần điểm — nếu bài ngắn nhưng viết rất hay thì sao?"*
   - **Trả lời:** Theo chuẩn chấm thi chính thức của Hội đồng IELTS (Task Response / Task Achievement), bài viết dưới ngưỡng độ dài bắt buộc (ví dụ 86/250 từ cho Task 2) chắc chắn bị giới hạn trần điểm do chưa phát triển đầy đủ luận điểm. Sanity Guard bám đúng nguyên tắc đó và luôn công khai lý do giới hạn ngay trong báo cáo.
7. **BGK:** *"Chưa thấy số liệu Pilot thực tế hay nhóm đang dùng số liệu ước lượng?"*
   - **Trả lời:** Chúng em giữ kỷ luật trung thực khoa học tuyệt đối: khi máy chưa có mẫu đo (`n = 0`), `LPImpactTelemetry` hiển thị rõ **"Chưa có mẫu đo"** và tách riêng mốc đối chứng giả định (`32s/từ`), tuyệt đối không bịa KPI. Toàn bộ hạ tầng đo ẩn danh Zero-PII (CSV 27 cột) và bộ hướng dẫn Pilot 7 ngày đã hoàn thiện để thu thập dữ liệu thật từ `15–30` sinh viên TLU trước mốc `20/01/2027`.
8. **BGK:** *"Cloudflare Worker Proxy có nguy cơ bị lạm dụng quota hoặc lộ khóa API không?"*
   - **Trả lời:** Bản live hiện tại (`61176ca`) đã vượt qua kiểm thử bảo mật trực tiếp: khóa cứng CORS allowlist (từ chối `Origin: null` trả `403`), ngắt luồng đọc stream ở mốc `24 KB` **trước** khi gọi `JSON.parse()` (`413`), tách giới hạn tốc độ công khai vs BGK, gửi khóa Gemini qua header `x-goog-api-key`, và cấp vé WebSocket ký **HMAC-SHA256** hạn 60 giây dùng 1 lần (giữ chỗ nguyên tử trước `await`).
9. **BGK:** *"Lõi Rust WebAssembly (`s4-core.wasm`) thực sự làm gì hay chỉ gắn cho đẹp?"*
   - **Trả lời:** `s4-core.wasm` nặng đúng `7,537 bytes` (biên dịch từ `rust-core/`, tự kiểm thử trong `95 ms`) đảm nhận 3 tác vụ nặng chạy trực tiếp trên trình duyệt: lọc thông cao + phát hiện khoảng lặng giọng nói (VAD), ước lượng cao độ YIN (`220.02 Hz` chuẩn mẫu), và chấm khớp tìm kiếm mờ tiếng Anh/Việt (`1000/1000` mẫu kiểm định) giúp phản hồi dưới `2 ms` ngay cả trên máy 8 GB RAM.
10. **BGK:** *"Dữ liệu học viên và quyền riêng tư được bảo vệ như thế nào?"*
    - **Trả lời:** Tuân thủ **Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15**, hệ thống vận hành theo kiến trúc **Zero-PII Local-First 100%**: không yêu cầu tạo tài khoản hay gửi email/lịch sử học lên máy chủ, Firebase RTDB đã khóa cứng `.read: false, .write: false`, tệp sách lưu trong `IndexedDB` và chuyển máy qua xuất/nhập JSON. Cloudflare Worker AI Proxy bật fail-closed `REQUIRE_JUDGE_PASSKEY = "true"`, tắt toàn bộ observability log và chỉ dùng `LPImpactTelemetry` xuất CSV mã ẩn danh (`TLU-P-xxxx`).
11. **BGK:** *"Nếu mất Wi-Fi ngay trong phòng thi Chung kết hoặc sinh viên dùng điện thoại cấu hình thấp thì sao?"*
    - **Trả lời:** Ứng dụng là Vanilla JS PWA không dùng bundler nặng, Service Worker `v174` đệm sẵn 153 tài nguyên cốt lõi + 5 gói ngoại tuyến, hiển thị chuẩn `0px` tràn ngang trên Mobile `390×844` và chạy trọn vẹn kịch bản Demo 4 phút kể cả khi bật chế độ máy bay.
12. **BGK:** *"AI trong dự án có vô tình tiếp tay làm hộ bài thi cho sinh viên không?"*
    - **Trả lời:** Tuyệt đối không. Mọi chức năng chấm và kiểm chứng chỉ hoạt động trên văn bản/bản thu âm do chính sinh viên tự tạo, chỉ ra vị trí lỗi cụ thể kèm câu nguồn và yêu cầu người học tự sửa hoặc vận dụng từ mới trong bài Micro-Drill 3 phút.
