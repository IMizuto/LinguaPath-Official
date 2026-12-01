# Hồ Sơ Dự Thi TLU AI Challenge 2027 — Dự án LinguaPath

Tài liệu tổng hợp đầy đủ các thành phần hồ sơ bám sát **Kế hoạch số 1445/KH-ĐHTL** (Thang điểm Phụ lục 01 — 100 điểm) của Trường Đại học Thủy Lợi:
- **Đăng ký & Nộp ý tưởng:** `01/12/2026 – 08/12/2026`
- **Nộp sản phẩm hoàn thiện:** trước `20/01/2027`
- **Chung kết & Thử thách trực tiếp 4 phút:** `23/01/2027`

---

## 1. Nội dung Phiếu Đăng ký Dự thi (`01–08/12/2026`)

- **Tên sản phẩm:** **LinguaPath — Nền tảng Học Ngoại ngữ (IELTS, HSK, TOEIC) & Trình đọc Tương tác Tích hợp AI Có Kiểm Chứng Đầu Ra**
- **Lĩnh vực:** Ứng dụng AI trong Giáo dục Đại học & Tự học Ngoại ngữ Cộng đồng (Phi lợi nhuận, 100% Nguồn mở OER)
- **URL Trải nghiệm trực tiếp (Live PWA):** `https://imizuto.github.io/LinguaPath-Official/`
- **Mã nguồn công khai (GitHub Public):** `https://github.com/IMizuto/LinguaPath-Official`
- **Bài toán thực tiễn giải quyết:**
  1. **Đứt gãy giữa Đọc hiểu & Ghi nhớ chủ động:** Sinh viên khi đọc tài liệu học thuật/sách ngoại văn phải chuyển qua lại nhiều ứng dụng để tra từ, ghi chép câu ví dụ vào sổ/Anki mất trung bình `~32 giây/từ`, khiến đa số chỉ dừng ở đọc thụ động mà không biến từ mới thành năng lực viết/nói.
  2. **Rủi ro ảo giác & chấm điểm khống của Chatbot AI đại trà:** Khi sinh viên dán bài IELTS Writing/Speaking vào chatbot thông thường, mô hình thường khen quá đà (chấm khống Band 7.5–8.0 cho bài quá ngắn), bịa trích dẫn câu không có trong bài, và không đồng bộ điểm yếu về kế hoạch ôn tập dài hạn.
  3. **Rào cản chi phí, bản quyền & quyền riêng tư:** Các ứng dụng thương mại thu phí cao, yêu cầu kết nối mạng liên tục và tải tài liệu cá nhân của sinh viên lên máy chủ ngoài.
- **Giải pháp công nghệ cốt lõi (3 Trụ cột khác biệt):**
  1. **Kiến trúc Kiểm chứng Đầu ra AI 3 Tầng (`LPAIVerifier`):** Tầng 1 chạy phân tích ngôn ngữ định lượng `0ms` cục bộ (không cần API key: đếm từ, đoạn văn, 220+ từ học thuật AWL, tỷ lệ câu phức, 12 quy tắc ngữ pháp & 15 cụm nâng cấp); Tầng 2/3 kết nối Proxy giới hạn tốc độ hoặc BYOK Gemini/OpenRouter nhưng **bắt buộc đi qua bộ lọc đối khớp trích dẫn nguyên văn (`≥ 88%` tương đồng)** để gắn nhãn `✓ Trích dẫn xác thực` / `⚠ Cảnh báo trích dẫn lệch` và **Band Sanity Guard** khóa trần điểm theo ngưỡng độ dài/bằng chứng chuẩn IELTS.
  2. **Vòng lặp Khép kín `Read → Harvest → Active Production` (`Tủ Sách` + `LPAICoach`):** Trình đọc toàn màn hình EPUB/PDF/TXT/SRT + Sách nói cục bộ IndexedDB tích hợp Từ điển Anh–Trung 2 chiều (`< 15 ms` ngoại tuyến, Pinyin 3 chế độ, Whisper On-Device 16kHz). Từ vựng gặt 1 chạm tự động lưu kèm câu gốc vào SM-2 SRS và chảy thẳng vào **Micro-Drill 3 phút** (Viết 60–80 từ / Nói 45 giây) chấm trực tiếp qua `LPAIVerifier`.
  3. **Đo lường Thực nghiệm Ẩn danh (`LPImpactTelemetry`) & 100% OER:** Đo độ trễ tra từ (`ms`), thời gian tạo thẻ (`s`), tỷ lệ giữ trí nhớ SRS, tiến triển Band và tỷ lệ kiểm chứng AI; xuất 1 chạm **CSV 27 cột / JSON / PDF A4 ẩn danh** phục vụ đánh giá đối chứng nhóm thực nghiệm vs đối chứng trên sinh viên TLU.

---

## 2. Kịch bản Video Demo 2 Phút 45 Giây (Nộp vòng Sơ khảo / Chung kết)

| Cảnh | Thời lượng | Hình ảnh trên màn hình | Lời thuyết minh (Voiceover ngắn gọn) |
| :--- | :---: | :--- | :--- |
| **Cảnh 1: Nỗi đau thực tế** | 0:00 – 0:25 | Chia đôi màn hình: cách học truyền thống (chuyển 3 tab tra từ + chép Anki + chatbot chấm ảo) vs mở `LinguaPath` trên Desktop & Mobile. | *"Sinh viên học ngoại ngữ thường mất hơn 30 giây chỉ để tra và chép một từ mới, còn khi nhờ AI chấm bài viết thì dễ gặp tình trạng chấm khống điểm hoặc bịa trích dẫn. LinguaPath ra đời để giải quyết triệt để hai bài toán này."* |
| **Cảnh 2: Đọc & Gặt từ 1 chạm** | 0:25 – 1:05 | Mở **Tủ Sách (`/library/`)**, mở sách mẫu Anh–Trung OER, chạm từ `mitigate` và `可持续发展` → Từ điển mở `< 15 ms`, bật Pinyin, bấm **Lưu SRS**. | *"Trong Tủ Sách cục bộ hoàn toàn riêng tư trên IndexedDB, người học nạp sách EPUB, PDF hay tài liệu song ngữ. Chỉ một chạm để tra từ điển Anh–Trung ngoại tuyến và lưu thẻ SRS kèm nguyên văn câu gốc trong chưa đầy 2 giây."* |
| **Cảnh 3: Active Production 3 phút** | 1:05 – 1:40 | Bấm nút **AI Study Coach**, viết nhanh đoạn 60 từ chứa các từ vừa gặt → Chip xanh sáng dần → Bấm **Chấm & Kiểm Chứng 0ms** → Cộng điểm SRS. | *"Để không dừng lại ở đọc thụ động, Adaptive AI Study Coach tự gom từ vừa gặt và từ yếu SRS thành bài tập viết hoặc nói 3 phút, giúp biến từ mới thành phản xạ chủ động ngay lập tức."* |
| **Cảnh 4: Lớp Kiểm Chứng Chống Ảo Giác** | 1:40 – 2:15 | Mở **IELTS Writing**, nộp bài ngắn 86 từ cài lỗi → Hiện **Band Sanity Guard** hạ trần điểm + trích dẫn xanh `100%`. Dán nhận xét bịa → Hiện cảnh báo đỏ `⚠ Cảnh báo trích dẫn lệch`. | *"Điểm nhấn kỹ thuật sâu nhất của LinguaPath là lớp kiểm chứng đầu ra AI 3 tầng. Mọi nhận xét đều được đối khớp nguyên văn bài làm để gắn cờ ảo giác, đồng thời khóa trần Band minh bạch theo bằng chứng ngôn ngữ thực tế."* |
| **Cảnh 5: Thực nghiệm, OER & Kết** | 2:15 – 2:45 | Mở **Báo cáo Thực nghiệm & Tác động** (biểu đồ giảm `94%` thời gian, xuất CSV) + modal **Minh bạch AI & OER** + mã QR truy cập Live PWA. | *"LinguaPath hoàn toàn miễn phí cho cộng đồng, sử dụng 100% học liệu nguồn mở OER, tích hợp sẵn công cụ đo lường đối chứng ẩn danh và chạy mượt cả ngoại tuyến trên mọi trình duyệt."* |

---

## 3. Bố cục Thiết kế Poster A1 (Dọc `594 × 841 mm`)

Chia làm **6 khối rõ ràng** (tỷ lệ chữ ≤ 35%, ưu tiên sơ đồ kiến trúc & ảnh chụp màn hình thật từ dự án):
1. **Header (Trên cùng):** Logo LinguaPath + Tiêu đề lớn: *"LinguaPath: Hệ sinh thái Tự học Ngoại ngữ & Kiểm chứng Đầu ra AI Chống Ảo Giác"* + Mã QR dẫn thẳng tới `https://imizuto.github.io/LinguaPath-Official/`.
2. **Khối 1 — Bài toán & Khoảng trống:** 3 con số trực quan (`32 giây/từ` chép thủ công · `0%` kiểm chứng ảo giác ở chatbot thường · `0 đồng` chi phí bản quyền OER).
3. **Khối 2 — Kiến trúc AI 3 Tầng (`LPAIVerifier`):** Sơ đồ luồng `Bài làm người học → Tầng 1 Định lượng 0ms (AWL/Câu phức/12 quy tắc) → Tầng 2/3 LLM Proxy/BYOK → Quote-Grounding Verifier (≥88%) + Band Sanity Guard → Báo cáo minh bạch`.
4. **Khối 3 — Vòng lặp `Read → Harvest → Active Production`:** 3 ảnh chụp màn hình nối mũi tên: Tủ Sách Mobile (chạm tra `< 15 ms`) → AI Coach Micro-Drill 3 phút → Tự động tăng SRS Active Mastery.
5. **Khối 4 — Kết quả Đo lường & Đối chứng Thực nghiệm:** Biểu đồ so sánh `1.9s vs 32s (-94%)`, độ trễ tra từ `< 15 ms`, tỷ lệ xác thực trích dẫn `100%`, và bảng tổng hợp từ đợt thực nghiệm 15–30 sinh viên TLU (xuất trực tiếp từ CSV của `LPImpactTelemetry`).
6. **Khối 5 — Liêm chính Học thuật, Bảo mật & Quyền riêng tư:** Khung tóm tắt 100% học liệu OER (OpenStax CC BY 4.0, Gutenberg Public Domain, CC-CEDICT), IndexedDB cục bộ Zero-PII, Firebase Auth UID Isolation.

---

## 4. Quy trình Thực nghiệm Pilot 15–30 Sinh viên TLU (Chuẩn bị trước 20/01/2027)

Để đạt tối đa `25/25 điểm` tiêu chí **Tính thực tiễn & Tác động (#2 Tiebreaker)**:
1. **Chia 2 nhóm ngẫu nhiên trong 7 ngày** (hoặc 14 ngày):
   - **Nhóm Thực nghiệm (`10–15 SV`, cohort = `experimental`):** Dùng LinguaPath đọc 2 bài học thuật OER, gặt tối thiểu 15 từ/tuần, hoàn thành 3 phiên Micro-Drill 3 phút và 2 bài Writing/Speaking.
   - **Nhóm Đối chứng (`5–10 SV`, cohort = `control`):** Tự học cùng bài đọc bằng cách tra từ điển/Google Dịch + ghi sổ/Anki thủ công, bấm giờ trung bình mỗi từ và làm cùng bài kiểm tra từ vựng sau 7 ngày.
2. **Thu thập dữ liệu ẩn danh (Zero-PII):**
   - Mỗi sinh viên nhóm Thực nghiệm mở **Trang chủ → Báo cáo Thực nghiệm & Tác động**, nhập mã ẩn danh (`TLU-SV01..TLU-SV20`) và bấm **Xuất CSV Thực nghiệm**.
   - Ghép các dòng CSV vào 1 bảng Excel để báo cáo: (a) thời gian trung bình tạo thẻ SRS (`s`), (b) tỷ lệ nhớ từ sau 7 ngày (`%`), (c) tỷ lệ vận dụng đúng từ mới vào đoạn viết (`%`), và (d) điểm hài lòng UX / độ tin cậy kiểm chứng AI (`Likert 1–5`).

---

## 5. 8 Câu hỏi Phản biện Trọng tâm từ Ban Giám Khảo & Hướng Trả lời

1. **BGK:** *"Sản phẩm của nhóm khác gì với việc sinh viên tự copy bài dán lên ChatGPT / Gemini?"*
   - **Trả lời:** Ba điểm cốt lõi: (1) ChatGPT không có **lớp kiểm chứng trích dẫn chống ảo giác** — chúng em có thể demo trực tiếp ngay tại chỗ việc bắt trích dẫn bịa và khóa trần điểm **Band Sanity Guard**; (2) ChatGPT rời rạc từng phiên chat, còn LinguaPath khép kín **Đọc sách thật → Gặt từ kèm câu gốc → SM-2 SRS → Luyện viết/nói 3 phút**; (3) LinguaPath chạy **Offline 0ms** không cần API key vẫn phân tích được AWL, câu phức, lỗi ngữ pháp nền tảng và Whisper On-Device.
2. **BGK:** *"Nếu Ban Giám Khảo test ngay bây giờ mà không có API Key Gemini thì AI có chạy không?"*
   - **Trả lời:** Có ạ! Kiến trúc **3 Tầng Hybrid** đảm bảo Tầng 1 chấm định lượng `0ms` + trích dẫn nguyên văn + Band Sanity Guard hoạt động tức thì khi không có key; ngoài ra hệ thống hỗ trợ sẵn Tầng 2 **Cloudflare Worker Proxy** có Passkey riêng cho BGK mà không lộ khóa API trên mã nguồn công khai.
3. **BGK:** *"Nhóm xử lý vấn đề bản quyền sách và đề thi IELTS/HSK/TOEIC như thế nào?"*
   - **Trả lời:** Hệ thống phân tách rõ hai nhóm và công bố minh bạch trong `ATTRIBUTIONS_AND_AI_TRANSPARENCY.md` và modal **Minh bạch AI**: (1) **445 bài giảng tự học, 55 âm IPA, 24 đề IELTS Writing, 20 đề TOEIC mô phỏng và sách mẫu** đều là nội dung tự biên soạn mới hoặc học liệu mở có giấy phép rõ ràng (OpenStax CC BY 4.0, Project Gutenberg Public Domain, CC-CEDICT CC BY-SA 4.0, AWL, SVG tự dựng); (2) **30 đề tham khảo HSK (Hanban/CTI)** được ghi rõ nguồn chính thức phục vụ luyện tập phi lợi nhuận, chủ thể quyền thuộc đơn vị công bố gốc. Tệp sách cá nhân người dùng tự nạp chỉ lưu cục bộ trong `IndexedDB` trên thiết bị, không tải lên máy chủ.
4. **BGK:** *"Làm sao chứng minh lớp kiểm chứng trích dẫn không bỏ sót hoặc báo nhầm?"*
   - **Trả lời:** `LPAIVerifier` áp dụng đối khớp 2 bước: chuẩn hóa dấu câu/nháy thông minh để kiểm tra khớp chính xác (`exact`), sau đó dùng cửa sổ trượt đa từ kết hợp hệ số Dice và khoảng cách Levenshtein ở ngưỡng nghiêm ngặt `≥ 0.88` (`fuzzy`). Các gợi ý mở rộng tổng quát được tách riêng nhãn `Gợi ý mở rộng` để không gây cảnh báo giả.
5. **BGK:** *"Dữ liệu người dùng đồng bộ đám mây có an toàn không?"*
   - **Trả lời:** Hệ thống dùng **Firebase Authentication** chính thức, áp dụng Realtime Database Rules cô lập tuyệt đối theo `auth.uid`, và chức năng xuất báo cáo thực nghiệm **Zero-PII** chỉ dùng mã ẩn danh (`TLU-P-xxxx`), tuyệt đối không xuất email hay nội dung sách cá nhân.
6. **BGK:** *"Ứng dụng chạy được trên điện thoại cấu hình thấp hoặc khi mất mạng không?"*
   - **Trả lời:** LinguaPath là Vanilla JS PWA không phụ thuộc framework nặng, Service Worker (`sw.js`) lưu đệm đầy đủ học liệu cốt lõi, hỗ trợ cài đặt toàn màn hình Mobile-First (`0 px` tràn ngang ở `390×844`) và chạy mượt trên máy 8 GB RAM / điện thoại phổ thông.
7. **BGK:** *"AI có làm hộ bài thi cho sinh viên không?"*
   - **Trả lời:** Tuyệt đối không. Triết lý thiết kế là **AI Huấn luyện & Kiểm chứng có trách nhiệm**: chỉ phân tích trên chính bài viết/lời nói do sinh viên tự tạo, yêu cầu tối thiểu độ dài và đưa ra gợi ý sửa có trích dẫn đối chiếu để sinh viên tự cải thiện.
8. **BGK:** *"Thử thách 4 phút trực tiếp: BGK muốn tự nhập 1 bài viết ngắn có lỗi lạ hoặc 1 đoạn tài liệu mới ngay trên máy trình chiếu?"*
   - **Trả lời:** Sẵn sàng 100%! Có thể kéo-thả bất kỳ tệp `.txt/.pdf/.epub` nào vào **Tủ Sách** hoặc gõ bất kỳ bài viết nào vào **IELTS Writing / AI Study Coach** — mọi xử lý diễn ra ngay trên trình duyệt trong `< 50 ms`.
