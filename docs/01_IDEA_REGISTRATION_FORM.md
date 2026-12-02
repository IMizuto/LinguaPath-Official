# Phiếu Đăng ký Ý tưởng Dự thi — TLU AI Challenge 2027 (Mốc 1: `01–08/12/2026`)

> Tài liệu chuẩn hóa theo **Kế hoạch số 1445/KH-ĐHTL** của Trường Đại học Thủy Lợi. Copy trực tiếp vào biểu mẫu đăng ký chính thức và điền thông tin thành viên vào các ô `[Điền ...]`.

---

## 1. Thông tin chung về Đội thi & Đề tài

| Hạng mục | Nội dung |
| :--- | :--- |
| **Tên dự án / sản phẩm** | **LinguaPath Official** — Nền tảng Tự học Ngoại ngữ Thích ứng & Kiểm chứng Đầu ra AI Chống Ảo Giác |
| **Lĩnh vực dự thi** | Ứng dụng Trí tuệ Nhân tạo (AI) trong Giáo dục Đại học & Tự học Ngoại ngữ Cộng đồng |
| **Tên đội thi** | `[Điền tên đội thi]` |
| **Trưởng nhóm & Thành viên** | `[Điền Họ tên — Lớp — Khoa — MSSV — Email/SĐT]` |
| **Giảng viên hướng dẫn (nếu có)** | `[Điền Họ tên — Bộ môn/Khoa]` |
| **Liên kết trải nghiệm trực tiếp (Live PWA)** | https://imizuto.github.io/LinguaPath-Official/ |
| **Kho mã nguồn công khai (GitHub)** | https://github.com/IMizuto/LinguaPath-Official |

---

## 2. Tóm tắt Ý tưởng (1 Câu Định vị)

> **LinguaPath Official** ứng dụng **lớp kiểm chứng đầu ra AI 3 tầng chống ảo giác (`LPAIVerifier`)** kết hợp **vòng lặp khép kín Đọc sách → Gặt từ ngữ cảnh → Luyện viết/nói chủ động 3 phút (`LPAICoach`)** trên một nền tảng PWA ngoại tuyến siêu nhẹ, phục vụ sinh viên ĐH Thủy Lợi tự luyện các chứng chỉ chuẩn đầu ra ngoại ngữ (TOEIC, IELTS, HSK) hoàn toàn miễn phí và bảo vệ quyền riêng tư tuyệt đối.

---

## 3. Đặt vấn đề Thực tiễn tại Trường Đại học Thủy Lợi

Sinh viên đại học hiện đối mặt với **3 nút thắt lớn** khi tự học ngoại ngữ để đạt chuẩn đầu ra và đọc tài liệu chuyên ngành:
1. **Đứt gãy giữa đọc tài liệu và ghi nhớ chủ động:** Khi đọc giáo trình tiếng Anh/Trung, sinh viên phải chuyển đổi qua lại nhiều công cụ để tra từ, chép nghĩa và tạo thẻ flashcard thủ công — mất nhiều thời gian nên dễ nản chí, dẫn đến chỉ đọc thụ động mà không đưa được từ mới vào kỹ năng Viết/Nói.
2. **Ảo giác & chấm điểm khống của Chatbot AI đại trà:** Khi sinh viên dán bài luận IELTS/TOEIC vào chatbot thông thường, mô hình thường khen quá mức (chấm Band 7.0–7.5 cho bài quá ngắn), tự bịa trích dẫn không tồn tại trong bài làm và không liên kết điểm yếu với kế hoạch ôn tập dài hạn.
3. **Chi phí, bản quyền & quyền riêng tư:** Nhiều nền tảng thương mại có chi phí cao, bắt buộc kết nối mạng liên tục và yêu cầu tải tài liệu cá nhân lên máy chủ bên ngoài.

---

## 4. Giải pháp Công nghệ & Điểm Sáng tạo Cốt lõi

Dự án xây dựng **1 lõi công nghệ thống nhất** gồm 3 trụ cột đã chạy thực tế (Live MVP):

1. **Lớp Kiểm chứng Đầu ra AI 3 Tầng Chống Ảo Giác (`LPAIVerifier`):**
   - **Tầng 1 (Chấm nhanh `0ms` ngoại tuyến — không cần API key):** Phân tích định lượng tức thì bố cục đoạn, mật độ từ học thuật AWL (220+ từ), tỷ lệ câu phức, 12 quy tắc lỗi ngữ pháp phổ biến và 15 cụm nâng cấp kèm câu nguồn nguyên văn.
   - **Tầng 2 (Cloudflare Worker Proxy bảo mật cao):** Cho phép chấm sâu bằng LLM & nhận diện giọng nói có kiểm soát hạn mức, bảo vệ chống lạm dụng (`403` CORS chặt, `413` ngắt luồng `24 KB` trước `JSON.parse`, vé WebSocket HMAC-SHA256 dùng 1 lần).
   - **Tầng 3 (BYOK 2 model chuẩn `gemini-3.5-flash-lite` & `gpt-6-luna`):** Người dùng có thể dùng khóa riêng lưu cục bộ; mọi nhận xét AI (kể cả nhận xét dán từ ChatGPT/Claude bên ngoài) đều đi qua bộ **đối khớp trích dẫn nguyên văn (`≥ 88%`)** để gắn cờ ảo giác và **Band Sanity Guard** khóa trần điểm theo ngưỡng bằng chứng IELTS.
2. **Vòng lặp Khép kín `Read → Harvest → Active Production` (`Tủ Sách` + `LPAICoach`):**
   - Trình đọc toàn màn hình hỗ trợ trực tiếp `.epub`, `.pdf`, `.txt/.md`, phụ đề `.srt/.vtt` và sách nói `.mp3/.m4a/.wav` lưu **100% cục bộ trên trình duyệt (`IndexedDB`)**.
   - Chạm 1 lần vào từ bất kỳ để tra **Từ điển Anh–Trung 2 chiều** (tích hợp gốc từ Latin–Hy Lạp và 214 bộ thủ Khang Hy) và lưu thẻ **SM-2 SRS** kèm nguyên văn câu gốc trong cuốn sách.
   - **AI Study Coach** tự động gom từ vừa gặt và từ SRS hay quên thành bài tập **Viết 3 phút / Nói 45 giây**, chấm trực tiếp qua `LPAIVerifier` và cộng thưởng độ nhớ chủ động về SRS.
3. **Kiến trúc Siêu nhẹ Offline-First + Đo lường Thực nghiệm Ẩn danh (`LPImpactTelemetry`):**
   - Thuần HTML5/CSS3/Vanilla JS kết hợp lõi **Rust WebAssembly (`s4-core.wasm`, 7,5 KB)** cho DSP giọng nói (YIN pitch, VAD) và tìm kiếm mờ; Service Worker `v174` cho phép học mượt cả khi mất mạng trên máy tính 8 GB RAM và điện thoại.
   - Tích hợp sẵn công cụ đo thực nghiệm ẩn danh (**Zero-PII**), xuất 1 chạm CSV 27 cột / JSON / PDF phục vụ kiểm chứng thực tế trên sinh viên TLU.

---

## 5. Lộ trình Triển khai & Kiểm chứng Thực nghiệm đến Chung kết (`23/01/2027`)

| Giai đoạn | Thời gian | Mục tiêu & Sản phẩm đầu ra |
| :--- | :--- | :--- |
| **Giai đoạn 1 (Đã hoàn thành)** | Trước `08/12/2026` | Hoàn thiện Live PWA (`sw.js v174`), lõi Rust WASM `7.5 KB`, `LPAIVerifier` 3 tầng, Cloudflare Worker gia cố bảo mật live, 445 bài giảng tự học gốc, bộ `demo-kit/` 4 phút và tài liệu minh bạch bản quyền. |
| **Giai đoạn 2 (Thực nghiệm Pilot TLU)** | `10/12/2026 – 10/01/2027` | Triển khai thử nghiệm đối chứng 7 ngày trên `15–30` sinh viên ĐH Thủy Lợi (nhóm Thực nghiệm vs Đối chứng), thu thập CSV ẩn danh `LPImpactTelemetry` và phiếu khảo sát Likert 1–5. |
| **Giai đoạn 3 (Hoàn thiện Hồ sơ & Nộp sản phẩm)** | `11/01/2027 – 19/01/2027` | Tổng hợp phân tích số liệu Pilot thực tế vào Báo cáo Thuyết minh, quay Video Demo 2 phút 45 giây, hoàn thiện Poster A1 và nộp trọn bộ trước `20/01/2027`. |
| **Giai đoạn 4 (Chung kết)** | `23/01/2027` | Trình bày Pitch Deck 10 slide & thực hiện thử thách Demo trực tiếp 4 phút trước Hội đồng Ban Giám khảo. |

---

## 6. Cam kết Liêm chính Học thuật & Sử dụng AI có Trách nhiệm

1. **AI đóng vai trò trợ lý phản biện, tuyệt đối không làm hộ bài thi:** Mọi đánh giá đều dựa trên chính bài làm của người học và hiển thị trích dẫn nguồn đối chiếu.
2. **Minh bạch tuyệt đối nguồn gốc học liệu:** Toàn bộ nguồn mở OER (OpenStax CC BY 4.0, Project Gutenberg Public Domain, CC-CEDICT CC BY-SA 4.0, AWL), 445 bài giảng tự biên soạn mới và bảng kê 30 đề tham khảo HSK (Hanban/CTI — dùng phi lợi nhuận, ghi rõ mã đề & chủ thể quyền gốc) được công khai đầy đủ tại [ATTRIBUTIONS_AND_AI_TRANSPARENCY.md](../ATTRIBUTIONS_AND_AI_TRANSPARENCY.md).
3. **Trung thực số liệu thực nghiệm:** Không sử dụng số liệu ước lượng hoặc giả định để thay thế kết quả đo thật; mọi báo cáo thống kê nộp ngày `20/01/2027` sẽ được tổng hợp từ dữ liệu ẩn danh `Zero-PII` thu thập trực tiếp từ sinh viên TLU.
