/* LinguaPath OER — IELTS Listening Practice Zone CBT (2 Full Tests • 8 Recordings • 80 Câu hỏi tự động chấm)
 * 100% nội dung học thuật tự biên soạn (OER), tích hợp Bản đồ SVG nội tuyến, kịch bản Web Speech TTS và giải thích tiếng Việt sau khi nộp bài.
 */
(function (root) {
  "use strict";

  const MAP_ECO_PARK_SVG = `
    <svg class="lp-oer-map-svg" viewBox="0 0 560 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Oakridge Eco-Park Visitor Map">
      <rect x="8" y="8" width="544" height="344" rx="14" fill="rgba(16,185,129,0.08)" stroke="rgba(148,163,184,0.45)" stroke-width="2"/>
      <!-- Compass -->
      <g transform="translate(508,42)" fill="currentColor" stroke="currentColor">
        <circle cx="0" cy="0" r="22" fill="rgba(15,23,42,0.4)" stroke-width="1.4"/>
        <line x1="0" y1="-16" x2="0" y2="16" stroke-width="1.4"/>
        <line x1="-16" y1="0" x2="16" y2="0" stroke-width="1.4"/>
        <polygon points="0,-17 -4,-7 4,-7" fill="#f59e0b" stroke="none"/>
        <text x="0" y="-25" text-anchor="middle" font-size="10" font-weight="800" stroke="none">N</text>
        <text x="0" y="33" text-anchor="middle" font-size="9" font-weight="700" stroke="none">S</text>
        <text x="27" y="3" text-anchor="middle" font-size="9" font-weight="700" stroke="none">E</text>
        <text x="-27" y="3" text-anchor="middle" font-size="9" font-weight="700" stroke="none">W</text>
      </g>
      <!-- River & Reed Pond -->
      <path d="M 280 340 L 280 148 M 110 148 L 460 148" stroke="#f59e0b" stroke-width="6" stroke-dasharray="8 4" fill="none" opacity="0.75"/>
      <text x="290" y="255" font-size="11" font-weight="700" fill="#f59e0b">River Path</text>
      <ellipse cx="220" cy="198" rx="46" ry="26" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
      <text x="220" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#38bdf8">Central Pond</text>
      <!-- Footbridge -->
      <rect x="256" y="136" width="48" height="22" rx="4" fill="#d97706" stroke="#fde68a" stroke-width="1.5"/>
      <text x="280" y="151" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Footbridge</text>
      <!-- Existing labelled features -->
      <rect x="26" y="274" width="84" height="44" rx="6" fill="rgba(148,163,184,0.2)" stroke="rgba(148,163,184,0.6)" stroke-width="1.5"/>
      <text x="68" y="300" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Car Park</text>
      <rect x="318" y="64" width="96" height="44" rx="8" fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="1.5"/>
      <text x="366" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Heritage Orchard</text>
      <rect x="448" y="182" width="82" height="42" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="489" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Greenhouse</text>
      <text x="370" y="268" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">South Lawn</text>
      <text x="536" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" transform="rotate(90 536 160)">Eastern Boundary</text>
      <!-- Main Entrance -->
      <rect x="224" y="328" width="112" height="22" rx="6" fill="#10b981"/>
      <text x="280" y="343" text-anchor="middle" font-size="11" font-weight="800" fill="#052e16">MAIN ENTRANCE</text>
      <!-- Lettered Zones A-H -->
      <g font-size="14" font-weight="900" text-anchor="middle">
        <rect x="130" y="274" width="64" height="42" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="162" y="300" fill="#fde68a">A</text>
        <rect x="320" y="274" width="68" height="42" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="354" y="300" fill="#fde68a">B</text>
        <rect x="46" y="180" width="64" height="42" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="78" y="206" fill="#fde68a">C</text>
        <rect x="172" y="76" width="68" height="44" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="206" y="103" fill="#fde68a">D</text>
        <rect x="46" y="42" width="66" height="42" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="79" y="68" fill="#fde68a">E</text>
        <rect x="434" y="64" width="68" height="44" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="468" y="91" fill="#fde68a">F</text>
        <rect x="448" y="272" width="76" height="44" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="486" y="299" fill="#fde68a">G</text>
        <rect x="336" y="176" width="68" height="42" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="370" y="202" fill="#fde68a">H</text>
      </g>
    </svg>
  `;

  const MAP_MARITIME_SVG = `
    <svg class="lp-oer-map-svg" viewBox="0 0 560 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Harbour Maritime Museum Floorplan">
      <rect x="12" y="12" width="536" height="336" rx="14" fill="rgba(56,189,248,0.07)" stroke="rgba(148,163,184,0.45)" stroke-width="2"/>
      <!-- Harbour Pier (East exterior) -->
      <rect x="510" y="70" width="32" height="220" rx="6" fill="rgba(14,165,233,0.22)" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="526" y="180" text-anchor="middle" font-size="10.5" font-weight="800" fill="#38bdf8" transform="rotate(90 526 180)">HARBOUR PIER</text>
      <!-- Central Atrium -->
      <rect x="200" y="126" width="160" height="114" rx="12" fill="rgba(148,163,184,0.14)" stroke="rgba(148,163,184,0.5)" stroke-width="1.5"/>
      <text x="280" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">Central Atrium</text>
      <text x="280" y="196" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">(18th-Century Ship)</text>
      <!-- Existing rooms -->
      <rect x="122" y="254" width="76" height="38" rx="6" fill="rgba(148,163,184,0.2)" stroke="rgba(148,163,184,0.55)" stroke-width="1.4"/>
      <text x="160" y="277" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Ticket Desk</text>
      <rect x="30" y="126" width="84" height="44" rx="6" fill="rgba(148,163,184,0.2)" stroke="rgba(148,163,184,0.55)" stroke-width="1.4"/>
      <text x="72" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Compass Hall</text>
      <rect x="230" y="34" width="110" height="42" rx="6" fill="rgba(148,163,184,0.2)" stroke="rgba(148,163,184,0.55)" stroke-width="1.4"/>
      <text x="285" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Cinema Room</text>
      <!-- Main Lobby -->
      <rect x="218" y="314" width="124" height="26" rx="6" fill="#2563eb"/>
      <text x="280" y="331" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">MAIN LOBBY (SOUTH)</text>
      <!-- Zones A-H -->
      <g font-size="14" font-weight="900" text-anchor="middle">
        <rect x="130" y="34" width="72" height="42" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="166" y="60" fill="#bae6fd">A</text>
        <rect x="364" y="280" width="96" height="44" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="412" y="307" fill="#bae6fd">B</text>
        <rect x="30" y="250" width="74" height="46" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="67" y="278" fill="#bae6fd">C</text>
        <rect x="30" y="186" width="74" height="46" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="67" y="214" fill="#bae6fd">D</text>
        <rect x="30" y="34" width="82" height="46" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="71" y="62" fill="#bae6fd">E</text>
        <rect x="394" y="104" width="88" height="44" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="438" y="131" fill="#bae6fd">F</text>
        <rect x="394" y="34" width="88" height="46" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="438" y="62" fill="#bae6fd">G</text>
        <rect x="394" y="176" width="88" height="68" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="438" y="215" fill="#bae6fd">H</text>
      </g>
    </svg>
  `;

  function qBox(qid, num, text, correct, explainVi, optsHtml) {
    return `
      <div class="question-wrapper" id="question-wrapper-${qid}" data-qid="${qid}">
        <div class="question-number"><strong>${num}</strong></div>
        <div class="question-content">
          <div class="question-text">${text}</div>
          <div class="question-answers">${optsHtml || ""}</div>
          <div class="question-correct">${correct}</div>
          <div class="s4-oer-explain"><strong>Giải thích:</strong> ${explainVi}</div>
        </div>
      </div>
    `;
  }

  root.__STUDY4_LISTEN_PZ = [
    {
      id: 9001,
      title: "IELTS Collection 1 Listening Test 1",
      answers: {
        "900101": "Whitaker",
        "900102": "CB4 2LP / CB42LP",
        "900103": "intermediate",
        "900104": "14 October / October 14 / 14th October",
        "900105": "58 / £58",
        "900106": "jersey",
        "900107": "bridge",
        "900108": "Thursday",
        "900109": "sister",
        "900110": "vegetarian",
        "900111": "B",
        "900112": "D",
        "900113": "F",
        "900114": "A",
        "900115": "G",
        "900116": "B",
        "900117": "C",
        "900118": "A",
        "900119": "B",
        "900120": "C",
        "900121": "B",
        "900122": "C",
        "900123": "A",
        "900124": "B",
        "900125": "C",
        "900126": "A",
        "900127": "C",
        "900128": "B",
        "900129": "D",
        "900130": "F",
        "900131": "costs / cost",
        "900132": "limestone",
        "900133": "wind",
        "900134": "filter",
        "900135": "noise",
        "900136": "brain",
        "900137": "masks",
        "900138": "clothing",
        "900139": "slope",
        "900140": "erosion"
      },
      parts: [
        {
          name: "Section 1: Greenfield Cycling Club Registration",
          audioUrl: "",
          ttsScript: [
            { speaker: "Receptionist", lang: "en-GB", text: "Good afternoon, Greenfield Cycling Club, Hannah speaking. How can I help you today?", vi: "Chào buổi chiều, CLB Đạp xe Greenfield, tôi là Hannah. Tôi có thể giúp gì?" },
            { speaker: "Caller", lang: "en-GB", text: "Hi Hannah, I saw your poster at the library and I would like to sign up for the autumn season.", vi: "Chào Hannah, tôi thấy áp-phích ở thư viện và muốn đăng ký mùa thu." },
            { speaker: "Receptionist", lang: "en-GB", text: "Fantastic! Let me open a new member form. First, could I take your full name please?", vi: "Tuyệt vời! Để tôi mở mẫu đăng ký. Cho tôi xin họ tên đầy đủ nhé?" },
            { speaker: "Caller", lang: "en-GB", text: "My name is Oliver Whitaker. People often put two T's, so let me spell the surname: W-H-I-T-A-K-E-R.", vi: "Tôi là Oliver Whitaker. Mọi người hay viết hai chữ T, tôi đánh vần là W-H-I-T-A-K-E-R." },
            { speaker: "Receptionist", lang: "en-GB", text: "Single T—got it, Whitaker. Now what is your home postcode for our local route newsletter?", vi: "Một chữ T — Whitaker. Mã bưu chính nhà bạn là gì?" },
            { speaker: "Caller", lang: "en-GB", text: "It is C-B-four, two-L-T. Oh, hold on—I just moved streets! The new one ends in P, so C-B-four, two-L-P.", vi: "Là CB4 2LT. Ồ khoan — tôi mới chuyển phố! Mã mới kết thúc bằng P, là CB4 2LP." },
            { speaker: "Receptionist", lang: "en-GB", text: "Glad we checked! Next, which riding pace suits you—beginners, intermediate, or fast touring?", vi: "May mà kiểm tra! Nhóm tốc độ nào hợp với bạn — người mới, trung cấp, hay đường dài?" },
            { speaker: "Caller", lang: "en-GB", text: "I was tempted by the beginners group, but since I already commute twenty kilometres daily, I will join the intermediate riders.", vi: "Tôi định chọn nhóm mới, nhưng vì đã đạp đi làm 20 km mỗi ngày nên tôi chọn nhóm trung cấp (intermediate)." },
            { speaker: "Receptionist", lang: "en-GB", text: "Good choice. Our October seventh induction is fully booked, so your first group ride will be on the fourteenth of October.", vi: "Đợt 7/10 đã kín, nên buổi đạp đầu tiên của bạn là ngày 14 tháng 10." },
            { speaker: "Receptionist", lang: "en-GB", text: "Standard annual membership is sixty-five pounds, though because you are enrolling online this week, the fee is fifty-eight pounds.", vi: "Phí chuẩn là £65, nhưng đăng ký online tuần này chỉ còn £58." },
            { speaker: "Caller", lang: "en-GB", text: "That is very reasonable. Does that include any club gear, like front lights or a jersey?", vi: "Rất hợp lý. Phí đó có kèm đèn trước hay áo đạp xe không?" },
            { speaker: "Receptionist", lang: "en-GB", text: "Lights are sold separately, but every new annual member receives a complimentary green club jersey.", vi: "Đèn bán riêng, nhưng thành viên năm mới được tặng áo đạp xe (jersey) miễn phí." },
            { speaker: "Receptionist", lang: "en-GB", text: "Also note our Saturday meeting point changed: instead of the railway station, we now gather beside the old stone bridge.", vi: "Điểm hẹn thứ Bảy đã đổi: thay vì nhà ga, giờ tập trung cạnh cây cầu đá cổ (bridge)." },
            { speaker: "Receptionist", lang: "en-GB", text: "Tuesday nights are track drills, while our free bike repair workshop runs every Thursday evening at seven.", vi: "Tối thứ Ba là tập tốc độ, còn lớp sửa xe miễn phí vào mỗi tối thứ Năm (Thursday)." },
            { speaker: "Caller", lang: "en-GB", text: "Wonderful. For emergency contact, my father is travelling overseas, so please list my sister, Clara. Oh, and for weekend cafe stops, I am vegetarian—no nut allergies.", vi: "Liên hệ khẩn cấp: bố đi nước ngoài nên ghi chị gái (sister) Clara. Về ăn uống, tôi ăn chay (vegetarian)." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 1–10 • Form Completion</h3>
                <p>Complete the club registration form below. Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.</p>
                <div style="padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:var(--box-sub);margin-top:8px;">
                  <strong>GREENFIELD CYCLING CLUB — AUTUMN MEMBERSHIP</strong>
                  <ul style="margin:8px 0 0 18px;line-height:1.7;">
                    <li>Applicant: Oliver <strong>[1]</strong></li>
                    <li>Postcode: <strong>[2]</strong></li>
                    <li>Selected riding group: <strong>[3]</strong> riders</li>
                    <li>Date of first group ride: <strong>[4]</strong></li>
                    <li>Online annual fee: £<strong>[5]</strong></li>
                    <li>Complimentary gear included: green club <strong>[6]</strong></li>
                    <li>Saturday meeting point: beside the old stone <strong>[7]</strong></li>
                    <li>Free bike repair workshop day: <strong>[8]</strong> evening</li>
                    <li>Emergency contact (Clara): applicant's <strong>[9]</strong></li>
                    <li>Dietary preference for cafe stops: <strong>[10]</strong></li>
                  </ul>
                </div>
              </div>
              ${qBox(900101, 1, "Applicant's surname: Oliver ________", "Whitaker", "Người gọi đánh vần rõ <strong>W-H-I-T-A-K-E-R</strong> và nhấn mạnh chỉ có 1 chữ T (tránh bẫy viết 2 chữ T).")}
              ${qBox(900102, 2, "Home postcode: ________", "CB4 2LP / CB42LP", "Bẫy tự sửa: ban đầu đọc CB4 2LT, nhưng sau đó sửa lại chữ cái cuối thành P → <strong>CB4 2LP</strong>.")}
              ${qBox(900103, 3, "Selected riding group: ________ riders", "intermediate", "Ban đầu phân vân <em>beginners</em>, nhưng vì đã đạp 20km/ngày nên chốt nhóm <strong>intermediate</strong>.")}
              ${qBox(900104, 4, "Date of first group ride: ________", "14 October / October 14 / 14th October", "Ngày 7/10 đã kín chỗ (fully booked), lịch mới là <strong>14 October</strong>.")}
              ${qBox(900105, 5, "Annual membership fee (online rate): £ ________", "58 / £58", "Bẫy giá chuẩn £65; vì đăng ký trực tuyến trong tuần nên phí là <strong>58</strong>.")}
              ${qBox(900106, 6, "Complimentary item included: green club ________", "jersey", "Đèn xe (lights) bán riêng, món tặng kèm miễn phí là chiếc áo <strong>jersey</strong>.")}
              ${qBox(900107, 7, "New Saturday meeting point: beside the old stone ________", "bridge", "Bẫy địa điểm cũ: nhà ga (station) đã đổi sang tập trung cạnh cây cầu đá cổ (<strong>bridge</strong>).")}
              ${qBox(900108, 8, "Free bike repair workshop day: ________ evening", "Thursday", "Thứ Ba là bài tập tốc độ (track drills), lớp sửa xe miễn phí diễn ra tối <strong>Thursday</strong>.")}
              ${qBox(900109, 9, "Emergency contact relationship (Clara): applicant's ________", "sister", "Bố (father) đang công tác nước ngoài nên ghi người liên hệ là chị gái (<strong>sister</strong>).")}
              ${qBox(900110, 10, "Dietary preference for cafe stops: ________", "vegetarian", "Không bị dị ứng hạt (no nut allergies), lưu ý duy nhất là ăn chay (<strong>vegetarian</strong>).")}
            </div>
          `
        },
        {
          name: "Section 2: Oakridge Eco-Park Visitor Map & Facilities",
          audioUrl: "",
          ttsScript: [
            { speaker: "Guide", lang: "en-GB", text: "Welcome to Oakridge Eco-Park! Before setting off along our trails, please unfold your park map so we can locate five key spots.", vi: "Chào mừng tới Công viên Sinh thái Oakridge! Hãy mở bản đồ để định vị 5 địa điểm chính." },
            { speaker: "Guide", lang: "en-GB", text: "Notice the Main Entrance at the bottom centre. Immediately to your right as you step inside, facing the South Lawn, stands our new Visitor Centre.", vi: "Ngay bên tay phải Cổng Chính, hướng ra Bãi cỏ Nam, là Trung tâm Du khách (ô B)." },
            { speaker: "Guide", lang: "en-GB", text: "Now look directly to the left of the Main Entrance, right beside the Car Park on the western edge—that timber building is the Bicycle Hire Hub.", vi: "Ngay bên trái Cổng Chính, sát Bãi đỗ xe phía tây là Trạm Thuê Xe Đạp (ô A)." },
            { speaker: "Guide", lang: "en-GB", text: "Next, follow River Path straight north past the Central Pond and cross the wooden Footbridge. Immediately on your left, overlooking the western reed beds, is the Bird Hide.", vi: "Đi thẳng lên bắc qua Hồ Trung Tâm và Cầu Đi Bộ; ngay bên trái là Đài Quan Sát Chim (ô D)." },
            { speaker: "Guide", lang: "en-GB", text: "From the Footbridge, turn right past the Heritage Orchard all the way to the top-right north-east corner, where our Wildflower Meadow blooms all summer.", vi: "Từ Cầu Đi Bộ rẽ phải qua Vườn Quả Di Sản tới góc trên-phải đông bắc là Đồng Cỏ Hoa Dại (ô F)." },
            { speaker: "Guide", lang: "en-GB", text: "Finally, trace the Eastern Boundary south behind the Greenhouse; tucked in the south-east corner is our hands-on Composting Workshop.", vi: "Dọc Ranh giới Đông xuống nam sau Nhà Kính, góc đông nam là Xưởng Ủ Phân Hữu Cơ (ô G)." },
            { speaker: "Guide", lang: "en-GB", text: "Now a few seasonal updates. Some visitors asked about guided canoe trips. Our boats are in fine shape and funding is secure, yet we have paused trips until July to keep reed banks quiet for nesting waterfowl.", vi: "Tour chèo xuồng tạm dừng đến tháng 7 để giữ yên tĩnh cho chim nước làm tổ." },
            { speaker: "Guide", lang: "en-GB", text: "On a brighter note, our weekend electric shuttle bus kept the same route and exact two-pound fare, but this summer it departs every fifteen minutes instead of half-hourly.", vi: "Xe buýt điện giữ nguyên giá và tuyến, nhưng hè này chạy dày hơn (15 phút/chuyến)." },
            { speaker: "Guide", lang: "en-GB", text: "If you have signed up for Saturday's habitat restoration volunteers, we supply sturdy gloves and lunch vouchers, though you must bring your own waterproof boots because paths remain muddy.", vi: "Găng tay và phiếu ăn đã có sẵn, tình nguyện viên bắt buộc tự mang ủng chống nước." },
            { speaker: "Guide", lang: "en-GB", text: "Morning bird talks are drop-in and trail maps are free at reception; however, our popular night bat walk has strict group limits and requires advance online booking.", vi: "Hoạt động duy nhất cần đặt chỗ online trước là chuyến đi bộ xem dơi ban đêm." },
            { speaker: "Guide", lang: "en-GB", text: "Looking ahead to next year's budget, residents voted against widening the car park and we postponed the cafe extension so we can prioritize installing underground rainwater harvesting tanks.", vi: "Ưu tiên ngân sách năm tới là lắp đặt bể thu gom nước mưa ngầm." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 11–15 • Map Labelling</h3>
                <p>Label the map of <strong>Oakridge Eco-Park</strong> below. Write the correct letter, <strong>A–H</strong>, next to Questions 11–15.</p>
                ${MAP_ECO_PARK_SVG}
              </div>
              ${qBox(900111, 11, "Visitor Centre", "B", "Ngay bên phải Cổng Chính (<em>immediately to your right</em>), hướng ra South Lawn → ô <strong>B</strong>.")}
              ${qBox(900112, 12, "Bird Hide", "D", "Đi thẳng River Path lên Bắc, qua Footbridge rồi rẽ ngay bên trái nhìn xuống hồ sậy → ô <strong>D</strong>.")}
              ${qBox(900113, 13, "Wildflower Meadow", "F", "Từ Footbridge rẽ phải qua Heritage Orchard tới tận góc trên-phải (north-east corner) → ô <strong>F</strong>.")}
              ${qBox(900114, 14, "Bicycle Hire Hub", "A", "Nằm ngay bên trái Cổng Chính, sát cạnh Car Park ở rìa Tây → ô <strong>A</strong>.")}
              ${qBox(900115, 15, "Composting Workshop", "G", "Men theo Eastern Boundary xuống Nam sau Greenhouse, ở góc đông nam (south-east corner) → ô <strong>G</strong>.")}
            </div>
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 16–20 • Multiple Choice</h3>
                <p>Choose the correct letter, <strong>A, B or C</strong>.</p>
              </div>
              ${qBox(900116, 16, "Why are guided canoe trips currently suspended?", "B", "Thuyền vẫn tốt (loại C) và kinh phí đảm bảo (loại A); tạm dừng để giữ yên tĩnh cho chim nước làm tổ (<em>nesting waterfowl</em>) → <strong>B</strong>.", "<ul><li>A. A shortage of park maintenance funding</li><li>B. The need to protect nesting wildlife</li><li>C. Ongoing repairs to the wooden canoes</li></ul>")}
              ${qBox(900117, 17, "What change was introduced to the weekend shuttle bus this summer?", "C", "Giá vé £2 và lộ trình giữ nguyên (loại A, B); tần suất tăng từ 30 phút lên 15 phút/chuyến → <strong>C</strong>.", "<ul><li>A. The ticket price was slightly increased</li><li>B. The departure stop moved to the station</li><li>C. Services run at more frequent intervals</li></ul>")}
              ${qBox(900118, 18, "What must Saturday habitat volunteers bring themselves?", "A", "Công viên phát sẵn găng tay và phiếu ăn trưa (loại B, C); người tham gia phải tự mang ủng chống nước (<em>waterproof boots</em>) → <strong>A</strong>.", "<ul><li>A. Waterproof footwear</li><li>B. Protective gardening gloves</li><li>C. Packed lunch and drinking water</li></ul>")}
              ${qBox(900119, 19, "Which visitor activity requires booking online in advance?", "B", "Nói chuyện về chim sáng là tự do (drop-in), bản đồ phát tại quầy; chỉ có <em>night bat walk</em> yêu cầu đặt trước trực tuyến → <strong>B</strong>.", "<ul><li>A. The morning bird-spotting talk</li><li>B. The guided night bat walk</li><li>C. The family children's trail</li></ul>")}
              ${qBox(900120, 20, "What is the park's top funding priority for next year?", "C", "Cư dân bác bỏ mở rộng bãi xe (A), mở rộng quán cà phê bị hoãn (B); ưu tiên số một là lắp hệ thống thu nước mưa (<em>rainwater harvesting tanks</em>) → <strong>C</strong>.", "<ul><li>A. Expanding the western car park</li><li>B. Building a larger lakeside cafe</li><li>C. Installing rainwater collection tanks</li></ul>")}
            </div>
          `
        },
        {
          name: "Section 3: Evaluating Bioplastic Packaging Dissertations",
          audioUrl: "",
          ttsScript: [
            { speaker: "Dr. Patel", lang: "en-GB", text: "Come in, Maya and Liam. Let us review your joint dissertation progress on seaweed-based food packaging.", vi: "Mời vào, Maya và Liam. Hãy rà soát tiến độ luận văn chung về bao bì thực phẩm từ rong biển." },
            { speaker: "Maya", lang: "en-GB", text: "Thanks, Dr. Patel. I finished the literature review, and what genuinely shocked me was discovering that most commercial bioplastics will not break down in home bins—they actually require high-heat industrial composters.", vi: "Điều khiến em bất ngờ nhất là hầu hết nhựa sinh học thương mại cần lò ủ công nghiệp nhiệt cao chứ không tự phân hủy tại nhà." },
            { speaker: "Liam", lang: "en-GB", text: "We had also planned an observational survey inside local supermarkets, and ethics clearance was straightforward, yet waiting for head-office management approval would easily take two months, so we both agreed to drop it.", vi: "Chờ tổng công ty siêu thị duyệt quá lâu (2 tháng) nên cả hai đồng ý bỏ khảo sát tại siêu thị." },
            { speaker: "Dr. Patel", lang: "en-GB", text: "Wise decision. Turning to Liam's lab trials, your film thickness and seven-day window were fine, yet I noticed room humidity fluctuated wildly between mornings and afternoons, which undermines the moisture-barrier data.", vi: "Độ dày màng và thời lượng 7 ngày đều ổn, nhưng độ ẩm phòng dao động mạnh làm sai lệch thí nghiệm chống ẩm." },
            { speaker: "Liam", lang: "en-GB", text: "Good catch—I will rerun those tests inside the sealed climate chamber. For our final comparison, frozen meals create heavy condensation and carbonated drinks need pressurized seals, so we will focus strictly on dry bakery items.", vi: "Em sẽ chạy lại trong buồng khí hậu kín và tập trung so sánh cho nhóm bánh nướng khô." },
            { speaker: "Maya", lang: "en-GB", text: "Before Friday's seminar, our title and bibliography look tidy, don't they? Liam: Yes, what really needs immediate work is reorganizing the methodology section so readers can follow our testing sequence clearly. Maya: Agreed, let us fix that first.", vi: "Cả hai thống nhất ưu tiên sắp xếp lại cấu trúc phần phương pháp luận (methodology) trước thứ Sáu." },
            { speaker: "Dr. Patel", lang: "en-GB", text: "Let us quickly check five components of your draft. First, that Coastal Algae Policy Report you cited—be careful, its production statistics date all the way back to 2014.", vi: "Báo cáo Chính sách Tảo Ven Biển có số liệu đã cũ từ 2014 (A)." },
            { speaker: "Maya", lang: "en-GB", text: "What about our Pilot Questionnaire Transcripts? Right now they take up six pages in Chapter Three. Dr. Patel: Move those full transcripts to the appendix immediately so your main narrative stays crisp.", vi: "Chuyển toàn bộ Bản ghi Phỏng vấn xuống phụ lục (C)." },
            { speaker: "Liam", lang: "en-GB", text: "And my Tensile Strength Comparison Table? Dr. Patel: The raw numbers are accurate, yet packed so tightly that a clean visual bar chart would communicate the trend far more clearly.", vi: "Bảng độ bền kéo nên chuyển thành biểu đồ cột trực quan (B)." },
            { speaker: "Maya", lang: "en-GB", text: "I am glad we included the Nordic Seafood Case Study—those five-year factory trials provide really strong empirical evidence. Dr. Patel: Indeed, keep that prominent.", vi: "Nghiên cứu Thủy sản Bắc Âu cung cấp bằng chứng thực nghiệm mạnh mẽ (D)." },
            { speaker: "Dr. Patel", lang: "en-GB", text: "Lastly, in your Introduction to Polymer Degradation, you use 'compostable' and 'biodegradable' interchangeably—make sure you define those core terms rigorously right at the start.", vi: "Phần Mở đầu thiếu định nghĩa rạch ròi giữa hai thuật ngữ cốt lõi (F)." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 21–25 • Multiple Choice</h3>
                <p>Choose the correct letter, <strong>A, B or C</strong>.</p>
              </div>
              ${qBox(900121, 21, "What surprised Maya most during her literature review?", "B", "Maya nhấn mạnh <em>what genuinely shocked me</em> là nhựa sinh học thương mại cần lò ủ công nghiệp nhiệt độ cao (<em>high-heat industrial composters</em>) → <strong>B</strong>.", "<ul><li>A. Shoppers are unwilling to pay higher prices</li><li>B. Commercial bioplastics need industrial composting</li><li>C. Harvestable seaweed supplies are declining</li></ul>")}
              ${qBox(900122, 22, "Why did both students agree to cancel the supermarket observation survey?", "C", "Thủ tục đạo đức đơn giản (loại A), nhưng chờ ban quản lý tổng công ty duyệt sẽ mất tới 2 tháng → <strong>C</strong>.", "<ul><li>A. The university ethics paperwork was too complex</li><li>B. Printing survey sheets exceeded their budget</li><li>C. Obtaining corporate permission would cause long delays</li></ul>")}
              ${qBox(900123, 23, "What methodological flaw did Dr. Patel point out in Liam's lab trials?", "A", "Độ dày màng và khung 7 ngày đều ổn (loại B, C); lỗi là độ ẩm phòng (<em>room humidity</em>) dao động thất thường → <strong>A</strong>.", "<ul><li>A. Room humidity was not held constant</li><li>B. The seaweed sheets were cut too thickly</li><li>C. The seven-day test window was too brief</li></ul>")}
              ${qBox(900124, 24, "Which food product category will they focus on for their final comparison?", "B", "Đồ đông lạnh đọng hơi nước (loại A), nước có ga cần chịu áp suất (loại C); họ chọn nhóm bánh nướng khô (<em>dry bakery items</em>) → <strong>B</strong>.", "<ul><li>A. Frozen ready-made meals</li><li>B. Dry bakery products</li><li>C. Carbonated soft drinks</li></ul>")}
              ${qBox(900125, 25, "What do Maya and Liam decide to revise first before Friday's seminar?", "C", "Tiêu đề và tài liệu tham khảo đã gọn (loại A, B); cả hai đồng thuận sửa cấu trúc phần <em>methodology</em> trước → <strong>C</strong>.", "<ul><li>A. The formatting of their bibliography</li><li>B. The wording of their dissertation title</li><li>C. The organization of the methodology section</li></ul>")}
            </div>
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 26–30 • Matching Comments</h3>
                <p>What comment does Dr. Patel make about each draft component? Choose <strong>FIVE</strong> answers from the box and write the correct letter, <strong>A–F</strong>, next to Questions 26–30.</p>
                <div style="padding:10px 14px;border-radius:10px;border:1px solid var(--border);background:var(--box-sub);margin-top:8px;">
                  <p data-pool-key="A"><strong>A.</strong> It relies on outdated statistics.</p>
                  <p data-pool-key="B"><strong>B.</strong> It needs a clearer visual chart.</p>
                  <p data-pool-key="C"><strong>C.</strong> It should be relocated to the appendix.</p>
                  <p data-pool-key="D"><strong>D.</strong> It provides strong empirical support.</p>
                  <p data-pool-key="E"><strong>E.</strong> It exceeds the recommended word limit.</p>
                  <p data-pool-key="F"><strong>F.</strong> It fails to define key terminology clearly.</p>
                </div>
              </div>
              ${qBox(900126, 26, "Coastal Algae Policy Report", "A", "Số liệu sản lượng của báo cáo này đã cũ từ năm 2014 (<em>date all the way back to 2014</em>) → <strong>A</strong>.")}
              ${qBox(900127, 27, "Pilot Questionnaire Transcripts", "C", "TS. Patel yêu cầu chuyển toàn bộ bản ghi phỏng vấn 6 trang xuống phụ lục (<em>move to the appendix</em>) → <strong>C</strong>.")}
              ${qBox(900128, 28, "Tensile Strength Comparison Table", "B", "Số liệu thô dày đặc nên cần chuyển sang biểu đồ cột trực quan (<em>clean visual bar chart</em>) → <strong>B</strong>.")}
              ${qBox(900129, 29, "Nordic Seafood Case Study", "D", "Các thử nghiệm nhà máy suốt 5 năm mang lại bằng chứng thực nghiệm mạnh mẽ (<em>strong empirical evidence</em>) → <strong>D</strong>.")}
              ${qBox(900130, 30, "Introduction to Polymer Degradation", "F", "Dùng lẫn lộn <em>compostable</em> và <em>biodegradable</em> nên cần định nghĩa thuật ngữ chặt chẽ ngay đầu → <strong>F</strong>.")}
            </div>
          `
        },
        {
          name: "Section 4: Acoustic Architecture of Ancient Amphitheatres",
          audioUrl: "",
          ttsScript: [
            { speaker: "Lecturer", lang: "en-GB", text: "Today we examine one of classical engineering's enduring marvels: the astonishing acoustic performance of ancient Greek amphitheatres.", vi: "Hôm nay chúng ta tìm hiểu hiệu suất âm học đáng kinh ngạc của nhà hát vòng cung Hy Lạp cổ." },
            { speaker: "Lecturer", lang: "en-GB", text: "Built in the fourth century BCE, the theatre at Epidaurus seated fourteen thousand spectators, yet a coin dropped on stage could be heard from the highest row.", vi: "Nhà hát Epidaurus chứa 14.000 khán giả nhưng tiếng đồng xu rơi vẫn nghe rõ từ hàng cao nhất." },
            { speaker: "Lecturer", lang: "en-GB", text: "Practically speaking, Greek architects carved seating directly into natural hillsides rather than erecting freestanding walls, a strategy that dramatically reduced construction costs.", vi: "Đẽo bậc ngồi vào sườn đồi tự nhiên giúp cắt giảm mạnh chi phí xây dựng (costs)." },
            { speaker: "Lecturer", lang: "en-GB", text: "Equally important was their choice of stone: the fifty-five concentric tiers at Epidaurus were crafted almost entirely from dense local limestone.", vi: "55 bậc ngồi đồng tâm được chế tác từ đá vôi địa phương (limestone)." },
            { speaker: "Lecturer", lang: "en-GB", text: "For generations, tour guides claimed prevailing wind blowing upward from the valley carried actors' voices to the back rows—a neat theory, yet modern instruments proved it wrong.", vi: "Giả thuyết cũ cho rằng gió thịnh hành (wind) mang giọng nói lên hàng sau đã bị bác bỏ." },
            { speaker: "Lecturer", lang: "en-GB", text: "In 2007, physicists discovered that the corrugated geometry of the stepped limestone benches acts as an acoustic filter.", vi: "Cấu trúc bậc thang gợn sóng hoạt động như một bộ lọc âm học (filter)." },
            { speaker: "Lecturer", lang: "en-GB", text: "Specifically, this stepped surface suppresses low-frequency background noise below five hundred hertz—such as rustling leaves and crowd murmurs—while reflecting clearer higher speech harmonics.", vi: "Bề mặt bậc thang triệt tiêu tạp âm nền (noise) tần số thấp dưới 500 Hz." },
            { speaker: "Lecturer", lang: "en-GB", text: "You might wonder why voices still sound rich once low pitches are filtered out. Remarkably, missing fundamental tones are automatically reconstructed by the human brain.", vi: "Các âm cơ bản bị khuyết được bộ não con người (brain) tự động tái tạo." },
            { speaker: "Lecturer", lang: "en-GB", text: "Turning to performance practices, actors wore rigid sculpted masks whose wide mouth openings slightly focused vocal projection outward.", vi: "Diễn viên đeo mặt nạ điêu khắc (masks) giúp hội tụ nhẹ âm giọng hướng ra ngoài." },
            { speaker: "Lecturer", lang: "en-GB", text: "Interestingly, tests also revealed that an empty stone theatre rings slightly harshly, whereas spectators' clothing during full performances absorbs excess echo naturally.", vi: "Quần áo của khán giả (clothing) khi lấp đầy ghế giúp hấp thụ tự nhiên tiếng vọng dư." },
            { speaker: "Lecturer", lang: "en-GB", text: "Today, contemporary designers of open-air amphitheatres still replicate Epidaurus's steep seating slope—around twenty-six degrees—to maintain unobstructed sightlines and direct sound paths.", vi: "Kiến trúc sư hiện đại mô phỏng đúng độ dốc hàng ghế (slope) khoảng 26 độ." },
            { speaker: "Lecturer", lang: "en-GB", text: "Meanwhile, heritage engineers now deploy three-dimensional laser scanning every winter to monitor gradual erosion caused by rainwater and heavy visitor footfall.", vi: "Kỹ sư bảo tồn quét laser 3D mỗi mùa đông để giám sát sự xói mòn dần dần (erosion)." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 31–40 • Lecture Note Completion</h3>
                <p>Complete the lecture notes below. Write <strong>ONE WORD ONLY</strong> for each answer.</p>
                <div style="padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:var(--box-sub);margin-top:8px;line-height:1.7;">
                  <strong>ACOUSTICS OF ANCIENT GREEK AMPHITHEATRES</strong>
                  <p style="margin-top:6px;"><strong>Design &amp; Materials</strong></p>
                  <ul style="margin:4px 0 8px 18px;">
                    <li>Carving seating into hillsides cut construction <strong>[31]</strong></li>
                    <li>55 rows at Epidaurus built primarily from local <strong>[32]</strong></li>
                  </ul>
                  <p><strong>Acoustic Findings (2007 Study)</strong></p>
                  <ul style="margin:4px 0 8px 18px;">
                    <li>Disproved earlier myth that upward <strong>[33]</strong> amplified voices</li>
                    <li>Corrugated stone steps function as an acoustic <strong>[34]</strong></li>
                    <li>Suppresses low-frequency background <strong>[35]</strong> (&lt; 500 Hz)</li>
                    <li>Missing lower speech tones are reconstructed by the <strong>[36]</strong></li>
                  </ul>
                  <p><strong>Performance &amp; Modern Legacy</strong></p>
                  <ul style="margin:4px 0 0 18px;">
                    <li>Sculpted actor <strong>[37]</strong> modestly focused sound projection</li>
                    <li>Spectators' <strong>[38]</strong> naturally absorbs harsh echoes</li>
                    <li>Modern venues copy the steep 26-degree seating <strong>[39]</strong></li>
                    <li>3D laser scans track stone <strong>[40]</strong> from rain and visitors</li>
                  </ul>
                </div>
              </div>
              ${qBox(900131, 31, "Carving seats into natural hillsides significantly reduced construction ________.", "costs / cost", "Đẽo vào sườn đồi thay vì dựng tường giúp giảm mạnh chi phí xây dựng (<em>dramatically reduced construction <strong>costs</strong></em>).")}
              ${qBox(900132, 32, "The fifty-five concentric tiers at Epidaurus were crafted from dense local ________.", "limestone", "Vật liệu chính là đá vôi địa phương (<em>dense local <strong>limestone</strong></em>).")}
              ${qBox(900133, 33, "Instruments disproved the traditional claim that prevailing ________ carried actors' voices.", "wind", "Bẫy giả thuyết cũ: gió thịnh hành (<em>prevailing <strong>wind</strong></em>) thổi từ thung lũng lên đã bị bác bỏ.")}
              ${qBox(900134, 34, "Physicists found that the corrugated stone tiers operate as an acoustic ________.", "filter", "Cấu trúc gợn bậc hoạt động như một bộ lọc âm học (<em>acts as an acoustic <strong>filter</strong></em>).")}
              ${qBox(900135, 35, "Stepped benches suppress low-frequency background ________ under 500 hertz.", "noise", "Triệt tiêu tạp âm nền tần số thấp (<em>suppresses low-frequency background <strong>noise</strong></em>).")}
              ${qBox(900136, 36, "Missing fundamental voice pitches are automatically restored by the human ________.", "brain", "Âm cơ bản bị khuyết được bộ não tái tạo tự động (<em>reconstructed by the human <strong>brain</strong></em>).")}
              ${qBox(900137, 37, "Actors' rigid sculpted ________ helped focus vocal projection slightly outward.", "masks", "Mặt nạ điêu khắc có miệng rộng (<em>sculpted <strong>masks</strong></em>) — chú ý số nhiều.")}
              ${qBox(900138, 38, "During full performances, spectators' ________ naturally dampens harsh echoes.", "clothing", "Quần áo khán giả hấp thụ tiếng vọng dư (<em>spectators' <strong>clothing</strong> absorbs excess echo</em>).")}
              ${qBox(900139, 39, "Modern open-air concert designers replicate the steep 26-degree seating ________.", "slope", "Mô phỏng đúng độ dốc hàng ghế (<em>steep seating <strong>slope</strong></em>) khoảng 26 độ.")}
              ${qBox(900140, 40, "Heritage engineers use 3D laser scans every winter to monitor gradual ________.", "erosion", "Giám sát sự xói mòn do mưa và bước chân khách (<em>monitor gradual <strong>erosion</strong></em>).")}
            </div>
          `
        }
      ]
    },
    {
      id: 9002,
      title: "IELTS Collection 1 Listening Test 2",
      answers: {
        "900201": "Galloway",
        "900202": "47",
        "900203": "NG8 3HR / NG83HR",
        "900204": "bill",
        "900205": "12",
        "900206": "podcasting",
        "900207": "19 November / November 19 / 19th November",
        "900208": "15 / £15",
        "900209": "microphones",
        "900210": "free",
        "900211": "C",
        "900212": "E",
        "900213": "G",
        "900214": "H",
        "900215": "B",
        "900216": "A",
        "900217": "C",
        "900218": "B",
        "900219": "A",
        "900220": "B",
        "900221": "A",
        "900222": "B",
        "900223": "C",
        "900224": "A",
        "900225": "B",
        "900226": "A",
        "900227": "E",
        "900228": "C",
        "900229": "F",
        "900230": "D",
        "900231": "light",
        "900232": "melatonin",
        "900233": "temperature",
        "900234": "metabolic",
        "900235": "glucose",
        "900236": "rotating",
        "900237": "recovery",
        "900238": "naps",
        "900239": "amber",
        "900240": "spectrum"
      },
      parts: [
        {
          name: "Section 1: Northgate Public Library Workshop & Card Enquiry",
          audioUrl: "",
          ttsScript: [
            { speaker: "Librarian", lang: "en-GB", text: "Good morning, Northgate Public Library, Martin speaking. How may I assist you?", vi: "Chào buổi sáng, Thư viện Công cộng Northgate, tôi là Martin." },
            { speaker: "Caller", lang: "en-GB", text: "Hi Martin, I would like to apply for a borrower card and sign up for one of your evening digital workshops.", vi: "Tôi muốn làm thẻ mượn sách và đăng ký một lớp thực hành kỹ thuật số buổi tối." },
            { speaker: "Librarian", lang: "en-GB", text: "Certainly. Let us get your contact details down first. What is your surname, and could you spell it?", vi: "Cho tôi xin họ của bạn và cách đánh vần nhé?" },
            { speaker: "Caller", lang: "en-GB", text: "My name is Sophie Galloway—that is G-A-double L-O-W-A-Y.", vi: "Tên tôi là Sophie Galloway — G-A-hai chữ L-O-W-A-Y." },
            { speaker: "Librarian", lang: "en-GB", text: "Thank you, Ms Galloway. And your current street address? Caller: I moved out of 74 Maple Road last month; I now live at 47 Cedar Avenue.", vi: "Tháng trước rời 74 Maple Road; nay ở số 47 Cedar Avenue." },
            { speaker: "Librarian", lang: "en-GB", text: "Forty-seven Cedar Avenue—and the postcode? Caller: N-G-eight, three-M-R... wait, sorry, my handwriting is messy, it is N-G-eight, three-H-R.", vi: "Sửa từ NG8 3MR thành NG8 3HR." },
            { speaker: "Librarian", lang: "en-GB", text: "Got it, NG8 3HR. When you collect your card, a bank card alone will not work, so please bring a recent utility bill as proof of address.", vi: "Mang theo hóa đơn tiện ích (utility bill) để xác minh địa chỉ." },
            { speaker: "Caller", lang: "en-GB", text: "Sure thing. How many print books can I borrow at once? Librarian: Junior cards allow eight items, while a standard adult card lets you borrow up to twelve books.", vi: "Thẻ thiếu nhi mượn 8 cuốn; thẻ người lớn mượn tối đa 12 cuốn." },
            { speaker: "Librarian", lang: "en-GB", text: "Now for the workshops. Digital photography is full until January, though we still have spaces in podcasting and basic coding. Caller: Podcasting sounds ideal for my community project!", vi: "Lớp nhiếp ảnh đã kín; cô chọn lớp podcasting." },
            { speaker: "Librarian", lang: "en-GB", text: "We run that on November twelfth and November nineteenth. Caller: The twelfth clashes with an evening shift, so put me down for the nineteenth of November.", vi: "Ngày 12 trùng ca làm nên chốt ngày 19 tháng 11." },
            { speaker: "Librarian", lang: "en-GB", text: "Non-members pay twenty-five pounds, yet as a library cardholder your materials fee is just fifteen pounds.", vi: "Khách ngoài đóng £25, chủ thẻ đóng £15." },
            { speaker: "Caller", lang: "en-GB", text: "Do I need to bring recording gear? Librarian: Just bring your own headphones; the studio provides studio-grade microphones for everyone.", vi: "Tự mang tai nghe; thư viện cung cấp sẵn micro (microphones)." },
            { speaker: "Caller", lang: "en-GB", text: "One last question—what is the parking situation outside? Librarian: The council car park charges during the day, but after six in the evening it is completely free.", vi: "Đậu xe tính phí ban ngày nhưng sau 6 giờ tối hoàn toàn miễn phí (free)." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 1–10 • Form Completion</h3>
                <p>Complete the library registration notes below. Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.</p>
                <div style="padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:var(--box-sub);margin-top:8px;">
                  <strong>NORTHGATE PUBLIC LIBRARY — CARD &amp; WORKSHOP APPLICATION</strong>
                  <ul style="margin:8px 0 0 18px;line-height:1.7;">
                    <li>Applicant: Sophie <strong>[1]</strong></li>
                    <li>Current address: <strong>[2]</strong> Cedar Avenue</li>
                    <li>Postcode: <strong>[3]</strong></li>
                    <li>Proof of address required: recent utility <strong>[4]</strong></li>
                    <li>Adult borrowing limit: up to <strong>[5]</strong> books</li>
                    <li>Chosen evening workshop: <strong>[6]</strong></li>
                    <li>Booked workshop date: <strong>[7]</strong></li>
                    <li>Cardholder materials fee: £<strong>[8]</strong></li>
                    <li>Equipment supplied by studio: <strong>[9]</strong></li>
                    <li>Council car park cost after 6 pm: <strong>[10]</strong></li>
                  </ul>
                </div>
              </div>
              ${qBox(900201, 1, "Applicant's surname: Sophie ________", "Galloway", "Đánh vần <strong>G-A-double L-O-W-A-Y</strong> (nhớ hai chữ L).")}
              ${qBox(900202, 2, "Current street number: ________ Cedar Avenue", "47", "Bẫy số nhà cũ 74 Maple Road; địa chỉ hiện tại là <strong>47</strong> Cedar Avenue.")}
              ${qBox(900203, 3, "Postcode: ________", "NG8 3HR / NG83HR", "Bẫy tự sửa: ban đầu đọc nhầm 3MR, sau đính chính thành <strong>NG8 3HR</strong>.")}
              ${qBox(900204, 4, "Required proof of address: recent utility ________", "bill", "Thẻ ngân hàng không đủ điều kiện; cần mang hóa đơn điện nước (<em>utility <strong>bill</strong></em>).")}
              ${qBox(900205, 5, "Maximum books for adult cardholders: ________", "12", "Thẻ thiếu nhi là 8 cuốn (nhiễu), thẻ người lớn tiêu chuẩn được mượn tối đa <strong>12</strong> cuốn.")}
              ${qBox(900206, 6, "Evening workshop selected: ________", "podcasting", "Lớp nhiếp ảnh (digital photography) đã hết chỗ; cô chọn <strong>podcasting</strong>.")}
              ${qBox(900207, 7, "Workshop session date: ________", "19 November / November 19 / 19th November", "Ngày 12/11 trùng ca tối, nên đăng ký ngày <strong>19 November</strong>.")}
              ${qBox(900208, 8, "Cardholder materials fee: £ ________", "15 / £15", "£25 dành cho khách ngoài; chủ thẻ thư viện chỉ đóng <strong>15</strong>.")}
              ${qBox(900209, 9, "Recording equipment provided by the library: ________", "microphones", "Học viên tự mang tai nghe (headphones), thư viện cung cấp sẵn <strong>microphones</strong>.")}
              ${qBox(900210, 10, "Council parking charge after 6 pm: ________", "free", "Thu phí ban ngày nhưng sau 6 giờ tối hoàn toàn miễn phí (<strong>free</strong>).")}
            </div>
          `
        },
        {
          name: "Section 2: Harbour Maritime Exhibition Floorplan & Guided Tour",
          audioUrl: "",
          ttsScript: [
            { speaker: "Curator", lang: "en-GB", text: "Good afternoon and welcome to the Harbour Maritime Museum. Let us orient ourselves using the ground-floor plan before you explore.", vi: "Chào mừng tới Bảo tàng Hàng hải Harbour. Hãy xem sơ đồ tầng trệt." },
            { speaker: "Curator", lang: "en-GB", text: "We are gathered in the Main Lobby at the southern entrance. Directly to your right as you face the Central Atrium—just before the exit doors—is our Museum Bookshop.", vi: "Ngay bên phải Sảnh Chính phía nam là Hiệu Sách Bảo Tàng (ô B)." },
            { speaker: "Curator", lang: "en-GB", text: "Now turn left into the West Wing. Opposite the Ticket Desk, behind a floor-to-ceiling glass partition so you can watch specialists at work, is the Shipwreck Conservation Lab.", vi: "Rẽ trái vào Cánh Tây, đối diện Quầy Vé là Phòng Bảo tồn Tàu Đắm (ô C)." },
            { speaker: "Curator", lang: "en-GB", text: "Continue north past Compass Hall into the top-left north-west corner, where historic sextants and chronometers fill the Navigation Instruments Gallery.", vi: "Đi lên bắc qua Sảnh La Bàn tới góc trên-trái tây bắc là Phòng Dụng cụ Dẫn đường (ô E)." },
            { speaker: "Curator", lang: "en-GB", text: "Walking across the northern corridor past the Cinema Room brings you to the top-right north-east corner, home to our thrilling Interactive Storm Simulator.", vi: "Dọc hành lang bắc qua Phòng Chiếu Phim tới góc trên-phải đông bắc là Buồng Mô Phỏng Bão (ô G)." },
            { speaker: "Curator", lang: "en-GB", text: "Finally, head south down the Eastern Wing; the sunlit room overlooking Harbour Pier houses our quiet Maritime Archive Reading Room.", vi: "Xuống nam dọc Cánh Đông, căn phòng nhìn ra Cầu Tàu là Phòng Đọc Lưu Trữ (ô H)." },
            { speaker: "Curator", lang: "en-GB", text: "Visitors often ask why our centerpiece—the eighteenth-century merchant ship—was moved indoors in 2018. Despite rumours of storm damage or pier expansion, the real culprit was constant salt air accelerating decay in the oak hull.", vi: "Tàu được đưa vào nhà năm 2018 vì hơi muối mặn làm mục gỗ sồi nhanh chóng." },
            { speaker: "Curator", lang: "en-GB", text: "Make sure you pick up our updated audio guide. While we kept the same six languages and family quiz, this season features personal narratives recorded by retired local sailors.", vi: "Tính năng mới mùa này là câu chuyện do các thủy thủ nghỉ hưu kể lại." },
            { speaker: "Curator", lang: "en-GB", text: "Photography for personal sharing and short video clips are warmly welcomed, provided you switch off camera flashes, which gradually fade antique paper charts.", vi: "Được chụp ảnh và quay clip ngắn, nhưng nghiêm cấm bật đèn flash vì làm phai hải đồ cổ." },
            { speaker: "Curator", lang: "en-GB", text: "Do not miss our live traditional rope-making demonstration in the Courtyard—it previously ran on weekends at ten, yet now takes place every single afternoon at two o'clock.", vi: "Biểu diễn bện dây thừng nay diễn ra mỗi buổi chiều lúc 2 giờ." },
            { speaker: "Curator", lang: "en-GB", text: "Lastly, if you enjoy maritime history, annual museum membership does not cover harbour ferries or cafes, but it grants priority booking for our sold-out evening lectures.", vi: "Thẻ hội viên năm cho phép đặt chỗ ưu tiên các buổi diễn thuyết buổi tối." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 11–15 • Floorplan Labelling</h3>
                <p>Label the ground-floor plan of the <strong>Harbour Maritime Museum</strong>. Write the correct letter, <strong>A–H</strong>, next to Questions 11–15.</p>
                ${MAP_MARITIME_SVG}
              </div>
              ${qBox(900211, 11, "Shipwreck Conservation Lab", "C", "Rẽ trái vào Cánh Tây, đối diện Quầy Vé (<em>opposite the Ticket Desk</em>) → ô <strong>C</strong>.")}
              ${qBox(900212, 12, "Navigation Instruments Gallery", "E", "Đi lên bắc qua Compass Hall tới góc trên-trái tây bắc (<em>top-left north-west corner</em>) → ô <strong>E</strong>.")}
              ${qBox(900213, 13, "Interactive Storm Simulator", "G", "Dọc hành lang phía bắc qua Cinema Room tới góc trên-phải đông bắc (<em>top-right north-east corner</em>) → ô <strong>G</strong>.")}
              ${qBox(900214, 14, "Maritime Archive Reading Room", "H", "Đi xuống nam dọc Cánh Đông, căn phòng lớn nhìn thẳng ra Harbour Pier → ô <strong>H</strong>.")}
              ${qBox(900215, 15, "Museum Bookshop", "B", "Ngay bên phải Main Lobby khi hướng vào Central Atrium → ô <strong>B</strong>.")}
            </div>
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 16–20 • Multiple Choice</h3>
                <p>Choose the correct letter, <strong>A, B or C</strong>.</p>
              </div>
              ${qBox(900216, 16, "Why was the 18th-century merchant ship moved indoors in 2018?", "A", "Bẫy tin đồn bão và mở rộng cầu tàu (loại B, C); nguyên nhân thật là hơi muối mặn làm mục thân gỗ sồi (<em>salt air accelerating decay</em>) → <strong>A</strong>.", "<ul><li>A. Salt air was causing the wooden hull to decay</li><li>B. A winter storm damaged its upper mast</li><li>C. The harbour needed space to widen the pier</li></ul>")}
              ${qBox(900217, 17, "What new feature was added to the museum audio guide this season?", "C", "6 ngôn ngữ và câu đố gia đình giữ nguyên (loại A, B); điểm mới là lời kể của các thủy thủ địa phương đã nghỉ hưu → <strong>C</strong>.", "<ul><li>A. Four additional foreign language tracks</li><li>B. Interactive treasure quizzes for children</li><li>C. Personal stories from retired local sailors</li></ul>")}
              ${qBox(900218, 18, "What are visitors forbidden to do when taking pictures in the galleries?", "B", "Chụp ảnh và quay clip ngắn đều được phép; chỉ cấm dùng đèn flash (<em>switch off camera flashes</em>) vì làm phai hải đồ cổ → <strong>B</strong>.", "<ul><li>A. Record short video clips on phones</li><li>B. Use camera flashes near exhibits</li><li>C. Photograph historic model ships</li></ul>")}
              ${qBox(900219, 19, "When does the live rope-making demonstration now take place?", "A", "Bẫy lịch cũ 10h sáng cuối tuần (<em>previously ran on weekends at ten</em>); lịch hiện tại là mỗi buổi chiều lúc 2 giờ → <strong>A</strong>.", "<ul><li>A. Every afternoon at two o'clock</li><li>B. On Saturday and Sunday mornings</li><li>C. Weekday mornings at ten o'clock</li></ul>")}
              ${qBox(900220, 20, "Which benefit is included with annual museum membership?", "B", "Không gồm vé phà hay giảm giá nhà hàng (loại A, C); quyền lợi là đặt chỗ ưu tiên cho các buổi diễn thuyết tối → <strong>B</strong>.", "<ul><li>A. Unlimited rides on the harbour ferry</li><li>B. Priority booking for evening lectures</li><li>C. Discounts at waterfront restaurants</li></ul>")}
            </div>
          `
        },
        {
          name: "Section 3: Fieldwork Proposal on Urban Pollinator Corridors",
          audioUrl: "",
          ttsScript: [
            { speaker: "Prof. Evans", lang: "en-GB", text: "Welcome back, Noah and Priya. Let us go through your urban pollinator corridor proposal before the ethics deadline.", vi: "Chào mừng Noah và Priya. Hãy duyệt đề cương hành lang thụ phấn đô thị." },
            { speaker: "Noah", lang: "en-GB", text: "Thank you, Professor. People expected us to study manicured city parks, yet we chose railway embankments because fences keep pedestrians out, leaving wild plants largely undisturbed.", vi: "Tụi em chọn taluy đường sắt vì hàng rào ngăn người đi bộ, giữ thực vật hoang dã ít bị xáo trộn." },
            { speaker: "Prof. Evans", lang: "en-GB", text: "Clever rationale. However, I noticed your schedule only logs bee counts on sunny weekends. If you omit weekdays, you will distort how heavy commuter traffic and air turbulence affect foraging.", vi: "Chỉ đếm ong cuối tuần sẽ làm sai lệch đánh giá tác động giao thông ngày thường." },
            { speaker: "Priya", lang: "en-GB", text: "Good point—we will sample Tuesdays and Thursdays too. We also tested a free smartphone identification app; battery life was fine, yet it repeatedly misclassified tiny native solitary bees as common wasps.", vi: "Ứng dụng điện thoại miễn phí, pin ổn, nhưng liên tục nhận nhầm ong đơn độc bản địa thành ong bắp cày." },
            { speaker: "Noah", lang: "en-GB", text: "So we will cross-check photos with the university field guide. For recording plant diversity, collecting pressed specimens takes too long and council lists are outdated, so Priya and I agreed to photograph one-metre-square quadrants along each transect.", vi: "Cả hai thống nhất chụp ảnh các ô mẫu 1 mét vuông dọc tuyến khảo sát." },
            { speaker: "Prof. Evans", lang: "en-GB", text: "Solid method. For your final presentation, skip global city comparisons and instead include a realistic maintenance cost estimate—local councils always ask what mowing less actually saves.", vi: "Bài thuyết trình cuối nên bổ sung bảng ước tính chi phí bảo trì cho chính quyền địa phương." },
            { speaker: "Prof. Evans", lang: "en-GB", text: "Now let us check five logistical tasks. First, accessing the railside corridors—remember you cannot step onto railway property until you obtain written safety clearance from the rail authority.", vi: "Tiếp cận đường sắt cần văn bản cho phép an toàn (A)." },
            { speaker: "Priya", lang: "en-GB", text: "What about calibrating light and temperature sensors? Buying new ones blew our budget. Prof. Evans: No need—the hydrology lab has six pre-calibrated units you can borrow for the term.", vi: "Cảm biến mượn lại thiết bị đã hiệu chuẩn từ phòng thí nghiệm thủy văn (E)." },
            { speaker: "Noah", lang: "en-GB", text: "Once we gather counts, we want to run a species-richness regression model, though neither of us is confident with mixed-effects software. Prof. Evans: Book a drop-in slot with the department statistician early.", vi: "Mô hình hồi quy cần tư vấn từ chuyên gia thống kê của khoa (C)." },
            { speaker: "Priya", lang: "en-GB", text: "Earlier we considered surveying commercial rooftop beehives too, but since managed honeybees compete with wild insects, we decided to drop that part altogether.", vi: "Khảo sát tổ ong trên mái nhà đã bị loại bỏ khỏi nghiên cứu (F)." },
            { speaker: "Prof. Evans", lang: "en-GB", text: "Sensible streamlining. Finally, make sure your ethics and risk checklist is signed and submitted before mid-May so fieldwork starts cleanly in June.", vi: "Bảng kiểm đạo đức & rủi ro phải hoàn tất trước giữa tháng Năm (D)." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 21–25 • Multiple Choice</h3>
                <p>Choose the correct letter, <strong>A, B or C</strong>.</p>
              </div>
              ${qBox(900221, 21, "Why did Noah and Priya choose railway embankments as their main study sites?", "A", "Hàng rào ngăn người đi bộ giúp thảm thực vật hoang dã ít bị xáo trộn (<em>largely undisturbed</em>) → <strong>A</strong>.", "<ul><li>A. Fences protect wild flora from foot traffic</li><li>B. The municipal council recommended those sites</li><li>C. Soil along tracks is unusually rich in nutrients</li></ul>")}
              ${qBox(900222, 22, "Why does Prof. Evans criticize counting pollinators only on sunny weekends?", "B", "Bỏ qua ngày thường sẽ làm sai lệch tác động của giao thông giờ cao điểm và luồng khí (<em>distort how heavy commuter traffic affects foraging</em>) → <strong>B</strong>.", "<ul><li>A. Student volunteers are busy on weekends</li><li>B. It overlooks the impact of weekday traffic</li><li>C. Too many species appear during sunny spells</li></ul>")}
              ${qBox(900223, 23, "What limitation did they discover when testing the smartphone identification app?", "C", "Ứng dụng miễn phí (loại B) và pin ổn (loại A), nhưng hay nhận nhầm ong đơn độc bản địa thành ong bắp cày → <strong>C</strong>.", "<ul><li>A. It drained phone batteries too quickly</li><li>B. It required an expensive university licence</li><li>C. It frequently misidentified native solitary bees</li></ul>")}
              ${qBox(900224, 24, "How do both students agree to record plant diversity along each transect?", "A", "Ép mẫu quá mất thời gian (B), danh sách thành phố đã cũ (C); hai bạn chốt chụp ảnh ô mẫu 1m² (<em>photograph one-metre-square quadrants</em>) → <strong>A</strong>.", "<ul><li>A. Photographing measured square-metre plots</li><li>B. Pressing physical leaf specimens in folders</li><li>C. Copying records from city botanical archives</li></ul>")}
              ${qBox(900225, 25, "What does Prof. Evans advise adding to their final presentation?", "B", "Bỏ qua so sánh toàn cầu (A), thêm bảng ước tính chi phí bảo trì thực tế (<em>realistic maintenance cost estimate</em>) → <strong>B</strong>.", "<ul><li>A. Comparisons with overseas megacities</li><li>B. Estimated maintenance savings for councils</li><li>C. Archival photographs of nineteenth-century tracks</li></ul>")}
            </div>
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 26–30 • Matching Tasks</h3>
                <p>What decision or requirement applies to each fieldwork task? Choose <strong>FIVE</strong> answers from the box and write the correct letter, <strong>A–F</strong>, next to Questions 26–30.</p>
                <div style="padding:10px 14px;border-radius:10px;border:1px solid var(--border);background:var(--box-sub);margin-top:8px;">
                  <p data-pool-key="A"><strong>A.</strong> Requires written safety clearance</p>
                  <p data-pool-key="B"><strong>B.</strong> Will be split equally between both partners</p>
                  <p data-pool-key="C"><strong>C.</strong> Needs consultation with a statistician</p>
                  <p data-pool-key="D"><strong>D.</strong> Must be submitted before mid-May</p>
                  <p data-pool-key="E"><strong>E.</strong> Can borrow gear from another laboratory</p>
                  <p data-pool-key="F"><strong>F.</strong> Has been removed from the project</p>
                </div>
              </div>
              ${qBox(900226, 26, "Accessing railside corridors", "A", "Phải có văn bản cho phép an toàn (<em>written safety clearance</em>) từ cơ quan đường sắt → <strong>A</strong>.")}
              ${qBox(900227, 27, "Calibrating light and temperature sensors", "E", "Mượn 6 thiết bị đã hiệu chuẩn sẵn từ phòng thí nghiệm thủy văn (<em>hydrology lab</em>) → <strong>E</strong>.")}
              ${qBox(900228, 28, "Modelling species-richness regression", "C", "GS. Evans khuyên đặt lịch trao đổi với chuyên gia thống kê của khoa (<em>department statistician</em>) → <strong>C</strong>.")}
              ${qBox(900229, 29, "Surveying commercial rooftop beehives", "F", "Cả hai quyết định bỏ hẳn phần này (<em>drop that part altogether</em>) để tập trung vào côn trùng hoang dã → <strong>F</strong>.")}
              ${qBox(900230, 30, "Submitting ethics and risk checklist", "D", "Phải ký và nộp trước giữa tháng Năm (<em>before mid-May</em>) để tháng Sáu khởi động → <strong>D</strong>.")}
            </div>
          `
        },
        {
          name: "Section 4: Chronobiology and Circadian Rhythms in Shift Work",
          audioUrl: "",
          ttsScript: [
            { speaker: "Lecturer", lang: "en-GB", text: "In this biology seminar, we explore chronobiology—the study of internal biological clocks—and why modern shift work challenges human physiology.", vi: "Chúng ta tìm hiểu sinh học thời gian và lý do làm việc theo ca thách thức sinh lý người." },
            { speaker: "Lecturer", lang: "en-GB", text: "Nearly every cell carries molecular timekeepers synchronized by a master clock in the hypothalamus, which responds primarily to light detected by specialized retinal cells.", vi: "Đồng hồ chủ ở vùng dưới đồi phản ứng chủ yếu với ánh sáng (light) qua tế bào võng mạc." },
            { speaker: "Lecturer", lang: "en-GB", text: "As evening darkness sets in, signals pass to the pineal gland, prompting it to secrete melatonin—the hormone that informs organs across the body that night has begun.", vi: "Bóng tối kích thích tuyến tùng tiết hormone melatonin." },
            { speaker: "Lecturer", lang: "en-GB", text: "Circadian rhythms govern far more than drowsiness. Core body temperature, for example, peaks in the late afternoon and dips to its lowest trough around four in the morning.", vi: "Nhiệt độ lõi cơ thể (temperature) chạm đáy khoảng 4 giờ sáng." },
            { speaker: "Lecturer", lang: "en-GB", text: "Roughly one in five workers in industrial economies now works outside daytime hours. Over years, chronic circadian misalignment raises risks for both cardiovascular and metabolic health.", vi: "Lệch nhịp sinh học mạn tính làm tăng nguy cơ sức khỏe tim mạch và chuyển hóa (metabolic)." },
            { speaker: "Lecturer", lang: "en-GB", text: "Part of the strain stems from meal timing: pancreas sensitivity drops sharply overnight, so eating heavy snacks at three a.m. impairs how efficiently the body processes glucose.", vi: "Ăn bữa nặng lúc 3 giờ sáng làm suy giảm hiệu quả xử lý đường glucose." },
            { speaker: "Lecturer", lang: "en-GB", text: "Turning to occupational safety, hospital audits revealed that diagnostic errors rose significantly more during rapidly rotating shifts than under stable schedules.", vi: "Sai sót chẩn đoán tăng mạnh hơn ở các lịch xoay ca nhanh (rotating shifts)." },
            { speaker: "Lecturer", lang: "en-GB", text: "When rotation is unavoidable, chronobiologists recommend moving shifts clockwise—from morning to afternoon to night—because delaying bedtime speeds up biological recovery.", vi: "Xoay ca chiều thuận giúp tăng tốc quá trình phục hồi sinh học (recovery)." },
            { speaker: "Lecturer", lang: "en-GB", text: "Controlled trials among aviation dispatchers also show that brief scheduled naps lasting twenty minutes restore reaction speed without triggering deep sleep grogginess.", vi: "Giấc ngủ ngắn 20 phút có lịch trình (naps) giúp phục hồi phản xạ mà không gây lờ đờ." },
            { speaker: "Lecturer", lang: "en-GB", text: "Managing light exposure on the journey home matters equally: wearing amber tinted glasses during the morning commute blocks blue wavelengths that would otherwise suppress daytime sleep.", vi: "Đeo kính màu hổ phách (amber) lúc về sáng giúp chặn bước sóng xanh." },
            { speaker: "Lecturer", lang: "en-GB", text: "Looking ahead, smart workplace architects are developing dynamic LED fixtures that automatically adjust their colour spectrum across twenty-four hours to protect staff alertness and long-term wellbeing.", vi: "Đèn LED thông minh tự điều chỉnh quang phổ màu (spectrum) suốt 24 giờ." }
          ],
          html: `
            <div class="question-group-wrapper">
              <div class="context-content">
                <h3>Questions 31–40 • Lecture Note Completion</h3>
                <p>Complete the notes below. Write <strong>ONE WORD ONLY</strong> for each answer.</p>
                <div style="padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:var(--box-sub);margin-top:8px;line-height:1.7;">
                  <strong>CHRONOBIOLOGY &amp; SHIFT WORK PHYSIOLOGY</strong>
                  <p style="margin-top:6px;"><strong>Biological Mechanism</strong></p>
                  <ul style="margin:4px 0 8px 18px;">
                    <li>Master clock in hypothalamus is guided mainly by retinal <strong>[31]</strong> signals</li>
                    <li>Darkness triggers pineal gland release of <strong>[32]</strong></li>
                    <li>Core body <strong>[33]</strong> reaches its daily minimum near 4 a.m.</li>
                  </ul>
                  <p><strong>Health &amp; Safety Consequences</strong></p>
                  <ul style="margin:4px 0 8px 18px;">
                    <li>Long-term misalignment harms cardiovascular and <strong>[34]</strong> health</li>
                    <li>Eating late overnight impairs the processing of <strong>[35]</strong></li>
                    <li>Hospital diagnostic mistakes rose sharply on rapidly <strong>[36]</strong> shifts</li>
                  </ul>
                  <p><strong>Evidence-Based Countermeasures</strong></p>
                  <ul style="margin:4px 0 0 18px;">
                    <li>Forward (clockwise) shift rotation speeds up biological <strong>[37]</strong></li>
                    <li>Planned 20-minute <strong>[38]</strong> restore alertness without grogginess</li>
                    <li>Wearing <strong>[39]</strong> glasses on the morning commute blocks blue light</li>
                    <li>Dynamic workplace LEDs shift their colour <strong>[40]</strong> over 24 hours</li>
                  </ul>
                </div>
              </div>
              ${qBox(900231, 31, "The hypothalamus master clock responds primarily to ________ detected by retinal cells.", "light", "Đồng hồ chủ phản ứng chủ yếu với ánh sáng (<em>responds primarily to <strong>light</strong></em>).")}
              ${qBox(900232, 32, "Evening darkness signals the pineal gland to secrete the hormone ________.", "melatonin", "Tuyến tùng tiết hormone điều hòa giấc ngủ <strong>melatonin</strong>.")}
              ${qBox(900233, 33, "Core body ________ drops to its lowest trough around four in the morning.", "temperature", "Nhiệt độ lõi cơ thể chạm đáy lúc 4 giờ sáng (<em>core body <strong>temperature</strong></em>).")}
              ${qBox(900234, 34, "Chronic shift misalignment increases both cardiovascular and ________ health risks.", "metabolic", "Tăng nguy cơ cho cả sức khỏe tim mạch lẫn chuyển hóa (<em><strong>metabolic</strong> health</em>).")}
              ${qBox(900235, 35, "Eating heavy meals at 3 a.m. reduces how efficiently the body processes ________.", "glucose", "Độ nhạy tụy giảm ban đêm làm giảm khả năng xử lý đường <strong>glucose</strong>.")}
              ${qBox(900236, 36, "Hospital audits linked higher diagnostic error rates to rapidly ________ shifts.", "rotating", "Sai sót tăng cao hơn ở các lịch xoay ca nhanh (<em>rapidly <strong>rotating</strong> shifts</em>).")}
              ${qBox(900237, 37, "Moving shifts forward clockwise accelerates biological ________.", "recovery", "Xoay ca chiều thuận giúp đẩy nhanh phục hồi sinh học (<em>speeds up biological <strong>recovery</strong></em>).")}
              ${qBox(900238, 38, "Brief scheduled ________ of twenty minutes restore reaction speed safely.", "naps", "Giấc ngủ ngắn 20 phút có kế hoạch (<em>scheduled <strong>naps</strong></em> — chú ý số nhiều).")}
              ${qBox(900239, 39, "Wearing ________ tinted glasses on the morning journey home blocks blue light.", "amber", "Kính màu hổ phách (<em><strong>amber</strong> tinted glasses</em>) chắn bước sóng xanh kích thích tỉnh táo.")}
              ${qBox(900240, 40, "Dynamic smart LEDs automatically adjust their colour ________ across 24 hours.", "spectrum", "Đèn LED động tự động chỉnh quang phổ màu (<em>colour <strong>spectrum</strong></em>) theo chu kỳ ngày–đêm.")}
            </div>
          `
        }
      ]
    }
  ];
})(window);
