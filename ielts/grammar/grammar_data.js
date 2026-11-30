/**
 * LinguaPath — IELTS Academic Grammar OER Curriculum (Base 120 Lessons: item_1 .. item_120)
 * 100% nội dung học thuật tự biên soạn chuẩn OER cho cộng đồng học IELTS phi lợi nhuận.
 * Kết hợp cùng grammar_framework_v2.js (item_121 .. item_156) tạo thành giáo trình 5 tầng đầy đủ 156 bài.
 */
(function (root) {
  "use strict";

  function escAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function makeTheoryHtml(mainTitle, sections, tipText) {
    var html = "<h1>" + mainTitle + "</h1><div class=\"contentblock\">";
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      html += "<ol start=\"" + (i + 1) + "\"><li style=\"list-style-type:upper-roman\"><h1><strong>" + s.heading + "</strong></h1></li></ol>";
      html += s.body;
    }
    if (tipText) {
      html += "<p>Lưu ý: " + tipText + "</p>";
    }
    html += "</div>";
    return html;
  }

  function makeExpBlock(ruleSummary, itemsList, tipText) {
    var rows = itemsList.map(function (txt, idx) {
      return "<li><span class=\"g-exp-idx\">" + (idx + 1) + ".</span> " + txt + "</li>";
    }).join("");
    var rich = "<div class=\"g-exp-rich\">" +
      "<p class=\"g-exp-rule\"><strong>Quy tắc trọng tâm:</strong> " + ruleSummary + "</p>" +
      "<div class=\"g-exp-keys\"><div class=\"g-exp-sub\">Đáp án &amp; giải thích chi tiết:</div><ul class=\"g-exp-list\">" + rows + "</ul></div>" +
      (tipText ? "<p class=\"g-exp-tip\"><strong>Mẹo IELTS:</strong> " + tipText + "</p>" : "") +
      "</div>";
    return "<div class=\"g-problem-explanation-wrapper\">" +
      "<a href=\"#gproblemexplanation\" data-toggle=\"collapse\" aria-expanded=\"false\"><span>Giải thích chi tiết đáp án</span></a>" +
      "<div class=\"collapse\" id=\"gproblemexplanation\">" + rich + "</div>" +
      "</div>";
  }

  function makeDropdownProblem(problemId, order, instruction, sentences, ruleSummary, tipText) {
    var liHtml = sentences.map(function (item) {
      var opts = "<option value=\"\" disabled selected></option>" + item.options.map(function (op) {
        return "<option value=\"" + escAttr(op) + "\">" + op + "</option>";
      }).join("");
      var sel = "<select class=\"vocab-select\" data-answer=\"" + escAttr(item.answer) + "\">" + opts + "</select>";
      return "<li>" + item.prompt.replace("___", sel) + "</li>";
    }).join("");
    var expBlock = makeExpBlock(ruleSummary, sentences.map(function (s) {
      return "<strong>" + s.answer + "</strong>" + (s.why ? " — " + s.why : "");
    }), tipText);
    var bodyHtml = "<div><div class=\"g-problem-context\"><p><strong>" + instruction + "</strong></p></div>" +
      "<div class=\"g-problem-data\" data-type=\"dropdown\"><ol start=\"1\">" + liHtml + "</ol></div>" +
      expBlock + "</div>";
    return {
      problemId: problemId,
      order: order,
      contextHtml: "<p><strong>" + instruction + "</strong></p>",
      dataType: "dropdown",
      bodyHtml: bodyHtml
    };
  }

  function makeGapfillProblem(problemId, order, instruction, sentences, ruleSummary, tipText) {
    var liHtml = sentences.map(function (item) {
      var cls = item.wide ? "vocab-input vocab-question vocab-input-sentence" : "vocab-input vocab-question";
      var inp = "<input class=\"" + cls + "\" data-answer=\"" + escAttr(item.answer) + "\" placeholder=\"" + escAttr(item.placeholder || "Nhập đáp án...") + "\">";
      return "<li>" + item.prompt.replace("___", inp) + "</li>";
    }).join("");
    var expBlock = makeExpBlock(ruleSummary, sentences.map(function (s) {
      return "<strong>" + s.answer.split("|")[0] + "</strong>" + (s.why ? " — " + s.why : "");
    }), tipText);
    var bodyHtml = "<div><div class=\"g-problem-context\"><p><strong>" + instruction + "</strong></p></div>" +
      "<div class=\"g-problem-data\" data-type=\"gapfill\"><ol start=\"1\">" + liHtml + "</ol></div>" +
      expBlock + "</div>";
    return {
      problemId: problemId,
      order: order,
      contextHtml: "<p><strong>" + instruction + "</strong></p>",
      dataType: "gapfill",
      bodyHtml: bodyHtml
    };
  }

  function makeErrorProblem(problemId, order, instruction, sentences, ruleSummary, tipText) {
    var liHtml = sentences.map(function (item) {
      var span = "<span class=\"vocab-error\" data-error=\"" + escAttr(item.wrong) + "\">" + item.right + "</span>";
      return "<li>" + item.prompt.replace("___", span) + "</li>";
    }).join("");
    var expBlock = makeExpBlock(ruleSummary, sentences.map(function (s) {
      return "<del>" + s.wrong + "</del> &rarr; <strong>" + s.right + "</strong>" + (s.why ? " — " + s.why : "");
    }), tipText);
    var bodyHtml = "<div><div class=\"g-problem-context\"><p><strong>" + instruction + "</strong></p></div>" +
      "<div class=\"g-problem-data\" data-type=\"error\"><ol start=\"1\">" + liHtml + "</ol></div>" +
      expBlock + "</div>";
    return {
      problemId: problemId,
      order: order,
      contextHtml: "<p><strong>" + instruction + "</strong></p>",
      dataType: "error",
      bodyHtml: bodyHtml
    };
  }

  var ITEMS = [];

  function addTheory(cfg) {
    ITEMS.push({
      id: "item_" + cfg.index,
      index: cfg.index,
      tierId: cfg.tierId,
      band: cfg.band,
      skills: cfg.skills,
      unitTitle: cfg.unitTitle,
      sectionName: cfg.sectionName,
      title: cfg.title,
      isPractice: false,
      notesHtml: cfg.notesHtml,
      questions: []
    });
  }

  function addPractice(cfg) {
    ITEMS.push({
      id: "item_" + cfg.index,
      index: cfg.index,
      tierId: cfg.tierId,
      band: cfg.band,
      skills: cfg.skills,
      unitTitle: cfg.unitTitle,
      sectionName: cfg.sectionName,
      title: cfg.title,
      isPractice: true,
      notesHtml: cfg.notesHtml || "",
      questions: cfg.questions
    });
  }

  var U1 = "[Grammar] Parts of speech - Từ loại";
  var U2 = "[Grammar] Tenses - Thì";
  var U3 = "[Grammar] Clauses - Mệnh đề";
  var U4 = "[Grammar] in Writing - Văn viết";

  // =========================================================================
  // CHƯƠNG 1: PARTS OF SPEECH — TỪ LOẠI (item_1 .. item_29, Tầng 1: 3.5–5.0)
  // =========================================================================

  // --- 1. Tổng quan Từ loại & Cụm từ (item_1 .. item_2) ---
  addTheory({
    index: 1, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Tổng quan từ loại & Cụm từ",
    title: "Lý thuyết: 8 Từ loại & Cấu trúc Cụm từ cốt lõi",
    notesHtml: makeTheoryHtml(
      "Tổng Quan 8 Từ Loại & Cấu Trúc Cụm Từ Trong Tiếng Anh",
      [
        {
          heading: "Hệ thống 8 từ loại nền tảng",
          body: "<table><thead><tr><th>Từ loại</th><th>Chức năng chính</th><th>Ví dụ học thuật</th></tr></thead><tbody>" +
            "<tr><td><strong>Danh từ (Noun)</strong></td><td>Gọi tên người, vật, khái niệm; làm Chủ ngữ (S) hoặc Tân ngữ (O)</td><td><em>policy, research, environment, growth</em></td></tr>" +
            "<tr><td><strong>Đại từ (Pronoun)</strong></td><td>Thay thế danh từ để tránh lặp từ</td><td><em>they, it, which, themselves, everyone</em></td></tr>" +
            "<tr><td><strong>Động từ (Verb)</strong></td><td>Diễn tả hành động hoặc trạng thái; làm trung tâm vị ngữ</td><td><em>expand, remain, implement, decline</em></td></tr>" +
            "<tr><td><strong>Tính từ (Adjective)</strong></td><td>Bổ nghĩa cho danh từ hoặc đứng sau liên động từ (<em>be, become, seem</em>)</td><td><em>sustainable, rapid, affordable, crucial</em></td></tr>" +
            "<tr><td><strong>Trạng từ (Adverb)</strong></td><td>Bổ nghĩa cho động từ, tính từ, trạng từ khác hoặc cả câu</td><td><em>rapidly, significantly, consequently</em></td></tr>" +
            "<tr><td><strong>Giới từ (Preposition)</strong></td><td>Nối danh từ/V-ing chỉ thời gian, nơi chốn, quan hệ logic</td><td><em>in, on, at, during, despite, through</em></td></tr>" +
            "<tr><td><strong>Liên từ (Conjunction)</strong></td><td>Liên kết từ, cụm từ hoặc mệnh đề với nhau</td><td><em>and, but, although, because, whereas</em></td></tr>" +
            "<tr><td><strong>Từ hạn định (Determiner)</strong></td><td>Đứng đầu cụm danh từ xác định phạm vi, số lượng</td><td><em>a, the, this, many, several, their</em></td></tr></tbody></table>"
        },
        {
          heading: "Cấu trúc Cụm Danh từ (Noun Phrase) chuẩn IELTS",
          body: "<p>Khung chuẩn của một cụm danh từ học thuật: <strong>Determiner + Adverb + Adjective + Noun chính + Cụm giới từ / Mệnh đề quan hệ</strong>.</p>" +
            "<ul><li>Ví dụ: <em><strong>the</strong> (Det) <strong>rapidly</strong> (Adv) <strong>growing</strong> (Adj) <strong>urban population</strong> (Head Noun) <strong>in coastal cities</strong> (Prep Phrase).</em></li>" +
            "<li>Khi chia động từ, luôn tìm <strong>Danh từ trung tâm (Head Noun)</strong> đứng trước giới từ <em>of / in / on / with</em>.</li></ul>"
        }
      ],
      "Trong IELTS Reading và Listening (dạng điền từ), xác định trước từ loại cần điền (N/V/Adj/Adv) giúp bạn khoanh vùng đáp án nhanh gấp đôi."
    )
  });

  addPractice({
    index: 2, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Reading"],
    unitTitle: U1, sectionName: "Tổng quan từ loại & Cụm từ",
    title: "Luyện tập: Nhận diện từ loại & Vị trí trong câu",
    questions: [
      makeDropdownProblem(
        "oer_g_2a", 1,
        "Chọn đúng từ loại thích hợp để hoàn thành câu học thuật:",
        [
          { prompt: "Clean public transport brings long-term ___ to metropolitan areas.", options: ["benefits", "beneficial", "beneficially"], answer: "benefits", why: "Sau tính từ long-term cần Danh từ làm tân ngữ (benefits)." },
          { prompt: "The local council plans to ___ the old railway station next year.", options: ["modern", "modernise", "modernisation"], answer: "modernise", why: "Sau 'plans to' cần Động từ nguyên mẫu (modernise)." },
          { prompt: "Renewable energy has become ___ popular among rural households.", options: ["increasing", "increase", "increasingly"], answer: "increasingly", why: "Trước tính từ popular cần Trạng từ bổ nghĩa (increasingly)." },
          { prompt: "Good time management is ___ for university students preparing for exams.", options: ["essential", "essentially", "essence"], answer: "essential", why: "Sau động từ nối 'is' cần Tính từ (essential)." },
          { prompt: "A ___ in plastic packaging can substantially lower ocean waste.", options: ["reduce", "reduction", "reductive"], answer: "reduction", why: "Sau mạo từ 'A' và trước giới từ 'in' cần Danh từ (reduction)." },
          { prompt: "The survey respondents answered the questionnaire very ___.", options: ["honest", "honesty", "honestly"], answer: "honestly", why: "Bổ nghĩa cho động từ thường 'answered' cần Trạng từ (honestly)." }
        ],
        "Vị trí vàng: Det + (Adv) + Adj + Noun; S + V + (O) + Adv; Linking verb (be/become/seem) + Adj; to + V(bare).",
        "Quan sát từ đứng ngay trước và ngay sau chỗ trống là chìa khóa đoán đúng từ loại trong 3 giây."
      ),
      makeGapfillProblem(
        "oer_g_2b", 2,
        "Điền đúng dạng từ (Word Form) của từ trong ngoặc vào chỗ trống:",
        [
          { prompt: "Regular physical activity improves mental ___ (healthy).", answer: "health", why: "Sau tính từ mental cần Danh từ health." },
          { prompt: "The new policy was ___ (success) implemented across twelve provinces.", answer: "successfully", why: "Bổ nghĩa cho phân từ implemented cần Trạng từ successfully." },
          { prompt: "Air quality in the industrial zone has deteriorated ___ (rapid).", answer: "rapidly", why: "Bổ nghĩa cho động từ deteriorated cần Trạng từ rapidly." },
          { prompt: "Public ___ (invest) in primary schools produces strong social returns.", answer: "investment", why: "Sau tính từ Public cần Danh từ investment làm chủ ngữ." },
          { prompt: "This handbook provides ___ (practice) advice for first-time travellers.", answer: "practical", why: "Trước danh từ advice cần Tính từ practical." }
        ],
        "Biến đổi từ loại theo hậu tố chuẩn: Danh từ (-tion, -ment, -ness, -ity), Tính từ (-al, -ful, -ive, -ous), Trạng từ (-ly).",
        "Kiểm tra chính tả khi thêm hậu tố: rapid -> rapidly, practice -> practical."
      )
    ]
  });

  // --- 2. Danh từ (item_3 .. item_5) ---
  addTheory({
    index: 3, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Danh từ (Nouns)",
    title: "Lý thuyết: Danh từ Đếm được, Không đếm được & Số nhiều",
    notesHtml: makeTheoryHtml(
      "Danh Từ Đếm Được, Không Đếm Được & Quy Tắc Số Nhiều",
      [
        {
          heading: "Phân biệt Danh từ Đếm được (Countable) và Không đếm được (Uncountable)",
          body: "<table><thead><tr><th>Tiêu chí</th><th>Đếm được (C)</th><th>Không đếm được (U)</th></tr></thead><tbody>" +
            "<tr><td>Mạo từ a/an &amp; Số đếm</td><td>Có (<em>a student, three reports</em>)</td><td>KHÔNG (sai: <em>an advice, two equipments</em>)</td></tr>" +
            "<tr><td>Hình thức số nhiều</td><td>Thêm -s/-es hoặc bất quy tắc (<em>children, people, men, women, criteria, phenomena</em>)</td><td>Luôn ở dạng số ít, động từ chia số ít (<em>Information <strong>is</strong> vital.</em>)</td></tr>" +
            "<tr><td>Từ đo lường đi kèm</td><td><em>many, few, several, a number of</em></td><td><em>much, little, a great deal of, a piece of</em></td></tr></tbody></table>"
        },
        {
          heading: "15 Danh từ Không đếm được hay ra nhất trong IELTS",
          body: "<ul><li><strong>Nhóm học thuật &amp; dữ liệu:</strong> <em>information, research, evidence, knowledge, advice, news, progress, feedback</em>.</li>" +
            "<li><strong>Nhóm đời sống &amp; vật chất:</strong> <em>equipment, furniture, luggage, baggage, accommodation, traffic, transport, pollution, waste</em>.</li>" +
            "<li><strong>Lưu ý số lớn:</strong> Có số đếm cụ thể phía trước thì KHÔNG thêm -s (<em>three hundred students, two million dollars</em>). Chỉ thêm -s + <em>of</em> khi ước lượng (<em>hundreds of students, millions of dollars</em>).</li></ul>"
        }
      ],
      "Danh từ đếm được số ít không bao giờ đứng trần một mình — phải có mạo từ (a/an/the), từ sở hữu (my/their) hoặc chuyển sang số nhiều."
    )
  });

  addPractice({
    index: 4, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Danh từ (Nouns)",
    title: "Luyện tập: Danh từ Đếm được / Không đếm được & Số lượng",
    questions: [
      makeDropdownProblem(
        "oer_g_4a", 1,
        "Chọn danh từ hoặc động từ chia đúng với loại danh từ trong câu:",
        [
          { prompt: "The university invested in modern laboratory ___ for biology students.", options: ["equipment", "equipments", "an equipment"], answer: "equipment", why: "Equipment luôn là danh từ không đếm được, không dùng a/an hay -s." },
          { prompt: "Over ___ people visited the national museum during the holiday.", options: ["two hundred thousand", "two hundreds thousands", "two hundred thousands"], answer: "two hundred thousand", why: "Có số đếm cụ thể (two) nên không thêm -s vào hundred/thousand." },
          { prompt: "The news about the new scholarship programme ___ very encouraging.", options: ["is", "are", "were"], answer: "is", why: "News tận cùng bằng -s nhưng là danh từ không đếm được -> chia động từ số ít 'is'." },
          { prompt: "Several ___ were interviewed about urban housing shortages.", options: ["people", "peoples", "person"], answer: "people", why: "Several đi với danh từ đếm được số nhiều -> people." },
          { prompt: "The researchers collected reliable ___ before publishing their report.", options: ["evidence", "evidences", "an evidence"], answer: "evidence", why: "Evidence là danh từ không đếm được." },
          { prompt: "___ of commuters rely on suburban trains every weekday.", options: ["Millions", "Million", "Two millions"], answer: "Millions", why: "Ước lượng không có số cụ thể phía trước dùng Millions + of." }
        ],
        "Equipment, evidence, news là danh từ không đếm được (chia động từ số ít). Hundred/thousand/million chỉ thêm -s khi đi với 'of' ở nghĩa ước lượng.",
        "Muốn đếm danh từ không đếm được, dùng cụm đơn vị: a piece of advice / information, an item of furniture."
      )
    ]
  });

  addPractice({
    index: 5, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U1, sectionName: "Danh từ (Nouns)",
    title: "Luyện tập: Sửa lỗi sai Danh từ & Sở hữu cách",
    questions: [
      makeErrorProblem(
        "oer_g_5a", 1,
        "Sửa các lỗi sai phổ biến về danh từ số nhiều, không đếm được và sở hữu cách:",
        [
          { prompt: "Finding affordable ___ near the campus is difficult for newcomers.", wrong: "accommodations", right: "accommodation", why: "Accommodation là danh từ không đếm được trong tiếng Anh chuẩn IELTS (Anh-Anh)." },
          { prompt: "The lecturer gave us very useful ___ on structuring essays.", wrong: "advices", right: "advice", why: "Advice là danh từ không đếm được, không thêm -s." },
          { prompt: "Both ___ of the local primary school attended the safety meeting.", wrong: "childs", right: "children", why: "Số nhiều bất quy tắc của child là children." },
          { prompt: "The ___ has improved steadily over the past semester.", wrong: "student's progresses", right: "student's progress", why: "Progress là danh từ không đếm được." },
          { prompt: "Heavy ___ in the city centre delays public buses every morning.", wrong: "traffics", right: "traffic", why: "Traffic là danh từ không đếm được." },
          { prompt: "Three ___ in the survey reported working from home full time.", wrong: "womans", right: "women", why: "Số nhiều bất quy tắc của woman là women." }
        ],
        "Không thêm -s vào các danh từ không đếm được (accommodation, advice, progress, traffic) và ghi nhớ số nhiều bất quy tắc (children, women, men, criteria).",
        "Gặp danh từ không đếm được trong IELTS Writing Task 2, hãy luôn kiểm tra lại xem mình có lỡ thêm 's' hoặc 'a/an' không."
      )
    ]
  });

  // --- 3. Mạo từ (item_6 .. item_8) ---
  addTheory({
    index: 6, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Mạo từ (Articles)",
    title: "Lý thuyết: Mạo từ a / an / the và Mạo từ rỗng (Ø)",
    notesHtml: makeTheoryHtml(
      "Quy Tắc Sử Dụng Mạo Từ (a / an / the / Ø)",
      [
        {
          heading: "Khi nào dùng a / an (Mạo từ bất định)",
          body: "<ul><li>Dùng trước danh từ <strong>đếm được số ít</strong>, nhắc đến lần đầu hoặc mang nghĩa " +
            "\"một bất kỳ\": <em>a university</em> (phát âm /juː/, phụ âm), <em>an hour</em> (âm câm h), <em>an MBA degree</em> (phát âm /em/).</li>" +
            "<li>Dùng trước nghề nghiệp và đơn vị đo lường: <em>an architect, twice a week, 60 kilometres an hour</em>.</li></ul>"
        },
        {
          heading: "Khi nào dùng the (Mạo từ xác định) vs. Mạo từ rỗng (Ø)",
          body: "<table><thead><tr><th>Dùng THE</th><th>KHÔNG dùng THE (Ø)</th></tr></thead><tbody>" +
            "<tr><td>Đối tượng đã nhắc trước đó hoặc xác định nhờ cụm bổ nghĩa (<em>the book on the desk</em>)</td><td>Danh từ số nhiều / không đếm được mang nghĩa <strong>khái quát chung</strong> (<em>Education is vital. Cars cause pollution.</em>)</td></tr>" +
            "<tr><td>Vật duy nhất: <em>the sun, the internet, the environment, the government</em></td><td>Bữa ăn, môn học, ngôn ngữ, thể thao: <em>have breakfast, study biology, play tennis</em></td></tr>" +
            "<tr><td>So sánh nhất &amp; số thứ tự: <em>the highest rate, the first step</em></td><td>Tên quốc gia đơn lẻ, thành phố, đường phố: <em>Vietnam, Tokyo, Oxford Street</em></td></tr>" +
            "<tr><td>Quốc gia số nhiều / có chữ Republic, Kingdom, States: <em>the UK, the USA, the Netherlands</em></td><td>Địa điểm theo đúng mục đích chính: <em>go to school, in hospital, at university</em></td></tr></tbody></table>"
        }
      ],
      "Lỗi hay gặp nhất ở người học Việt Nam: viết 'The education is important' hoặc bỏ quên 'a' trong 'play an important role'."
    )
  });

  addPractice({
    index: 7, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Mạo từ (Articles)",
    title: "Luyện tập: Chọn và điền Mạo từ chuẩn học thuật",
    questions: [
      makeDropdownProblem(
        "oer_g_7a", 1,
        "Chọn mạo từ phù hợp (Ø nghĩa là không cần mạo từ):",
        [
          { prompt: "She won a scholarship to study at ___ European university.", options: ["a", "an", "the"], answer: "a", why: "European bắt đầu bằng âm /j/ (phụ âm) -> dùng 'a'." },
          { prompt: "___ technology has transformed how young people communicate.", options: ["Ø", "The", "A"], answer: "Ø", why: "Technology là danh từ không đếm được nói chung -> không dùng mạo từ." },
          { prompt: "We waited for almost ___ hour before the workshop began.", options: ["an", "a", "Ø"], answer: "an", why: "Hour có âm 'h' câm, bắt đầu bằng nguyên âm /aʊ/ -> dùng 'an'." },
          { prompt: "Renewable energy recorded ___ highest growth rate in 2023.", options: ["the", "a", "Ø"], answer: "the", why: "Trước so sánh nhất 'highest' luôn dùng 'the'." },
          { prompt: "Solar panels are now widely installed across ___ Netherlands.", options: ["the", "Ø", "a"], answer: "the", why: "Tên quốc gia dạng số nhiều (the Netherlands, the Philippines) dùng 'the'." },
          { prompt: "Public libraries play ___ vital role in promoting lifelong reading.", options: ["a", "an", "Ø"], answer: "a", why: "Cụm cố định: play a + adj + role (role là danh từ đếm được số ít)." }
        ],
        "Chọn a/an dựa vào âm đọc đầu tiên (a European, an hour); dùng Ø với khái niệm chung không đếm được/số nhiều; dùng the trước so sánh nhất và tên nước số nhiều.",
        "Học thuộc cụm cố định IELTS: play a crucial role, have a negative impact on, at the same time, on the other hand."
      )
    ]
  });

  addPractice({
    index: 8, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U1, sectionName: "Mạo từ (Articles)",
    title: "Luyện tập: Sửa lỗi sai Mạo từ trong IELTS Writing",
    questions: [
      makeErrorProblem(
        "oer_g_8a", 1,
        "Phát hiện và sửa lỗi dùng sai/thiếu/thừa mạo từ trong các câu sau:",
        [
          { prompt: "___ plays a central part in reducing social inequality.", wrong: "The education", right: "Education", why: "Nói về giáo dục nói chung không dùng 'The'." },
          { prompt: "He attended ___ in Singapore to learn about urban planning.", wrong: "an university", right: "a university", why: "University phát âm /ˌjuːnɪˈvɜːsəti/ (âm phụ âm /j/) -> a university." },
          { prompt: "Many graduates struggle to find ___ right after finishing college.", wrong: "good job", right: "a good job", why: "Job là danh từ đếm được số ít nên cần mạo từ 'a'." },
          { prompt: "___ has made cross-border collaboration faster than ever.", wrong: "Internet", right: "The internet", why: "The internet là đối tượng duy nhất toàn cầu -> luôn có 'the'." },
          { prompt: "Spending time in ___ helps lower stress levels for city dwellers.", wrong: "the nature", right: "nature", why: "Nature (thiên nhiên nói chung) không đi với 'the'." },
          { prompt: "According to ___ chart, rail travel declined slightly after 2015.", wrong: "a", right: "the", why: "Biểu đồ cụ thể trong đề bài đã xác định -> 'the chart'." }
        ],
        "Không thêm 'the' trước danh từ trừu tượng nói chung (education, nature); không bỏ quên 'a/an' trước danh từ đếm được số ít (a good job).",
        "Trong IELTS Writing Task 1, luôn viết 'the chart / the table / the graph' vì đối tượng đã xác định rõ ngay trên đề."
      )
    ]
  });

  // --- 4. Từ hạn định & Lượng từ (item_9 .. item_11) ---
  addTheory({
    index: 9, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Từ hạn định & Lượng từ",
    title: "Lý thuyết: Lượng từ (some/any, few/little, each/every, both/neither)",
    notesHtml: makeTheoryHtml(
      "Hệ Thống Từ Hạn Định & Lượng Từ (Determiners & Quantifiers)",
      [
        {
          heading: "Lượng từ theo danh từ Đếm được và Không đếm được",
          body: "<table><thead><tr><th>Nhóm</th><th>Đếm được số nhiều</th><th>Không đếm được</th><th>Dùng cho cả hai</th></tr></thead><tbody>" +
            "<tr><td>Số lượng lớn</td><td><em>many, a large number of, numerous</em></td><td><em>much, a great deal of, a large amount of</em></td><td><em>a lot of, plenty of, loads of</em></td></tr>" +
            "<tr><td>Ít (tích cực: có một ít)</td><td><em>a few</em> (một vài)</td><td><em>a little</em> (một chút)</td><td><em>some</em> (khẳng định/mời)</td></tr>" +
            "<tr><td>Rất ít (tiêu cực: hầu như không)</td><td><em>few</em> (rất ít)</td><td><em>little</em> (hầu như không)</td><td><em>any</em> (phủ định/nghi vấn)</td></tr>" +
            "<tr><td>So sánh ít hơn</td><td><strong>fewer</strong> (<em>fewer cars</em>)</td><td><strong>less</strong> (<em>less noise</em>)</td><td><em>more</em></td></tr></tbody></table>"
        },
        {
          heading: "Phân biệt Each / Every / Both / Either / Neither / All",
          body: "<ul><li><strong>Each / Every + N(số ít) + V(số ít):</strong> <em>Each student receives a tablet.</em> (<em>Each of + the + N số nhiều + V số ít</em>).</li>" +
            "<li><strong>Both (cả hai) + N số nhiều + V số nhiều:</strong> <em>Both solutions are feasible.</em></li>" +
            "<li><strong>Either (1 trong 2) / Neither (không cái nào trong 2) + N số ít + V số ít:</strong> <em>Neither option is ideal.</em></li>" +
            "<li><strong>All / Most + N (chung)</strong> vs. <strong>All of / Most of + the/my/these + N (xác định):</strong> Đúng: <em>Most students agree</em> / <em>Most of the students in my class agree</em> (Sai: <em>Most of students</em>).</li></ul>"
        }
      ],
      "Tránh hai lỗi cực phổ biến trong IELTS Writing: dùng 'less' với danh từ đếm được (phải dùng 'fewer') và viết 'most of people' (phải viết 'most people')."
    )
  });

  addPractice({
    index: 10, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Từ hạn định & Lượng từ",
    title: "Luyện tập: Phân biệt few/a few, little/a little, fewer/less",
    questions: [
      makeDropdownProblem(
        "oer_g_10a", 1,
        "Chọn lượng từ phù hợp với danh từ và sắc thái nghĩa của câu:",
        [
          { prompt: "Since the metro opened, ___ commuters drive private cars to work.", options: ["fewer", "less", "little"], answer: "fewer", why: "Commuters là danh từ đếm được số nhiều -> dùng fewer." },
          { prompt: "We still have ___ time left, so we can review our answers carefully.", options: ["a little", "little", "a few"], answer: "a little", why: "Time không đếm được + nghĩa tích cực (vẫn còn một chút đủ để xem lại) -> a little." },
          { prompt: "Unfortunately, ___ residents attended the evening meeting, so it was postponed.", options: ["few", "a few", "little"], answer: "few", why: "Residents đếm được số nhiều + nghĩa tiêu cực (quá ít đến mức phải hoãn) -> few." },
          { prompt: "___ modern cities face pressure from rapid population growth.", options: ["Most", "Most of", "Every"], answer: "Most", why: "Nói chung không có 'the/these' -> Most + N số nhiều (không dùng Most of)." },
          { prompt: "___ candidate submitted a complete portfolio before Friday.", options: ["Each", "Both", "All"], answer: "Each", why: "Candidate là danh từ đếm được số ít -> dùng Each." },
          { prompt: "Neither of the two proposals ___ enough funding to start this year.", options: ["has", "have", "are having"], answer: "has", why: "Neither of + N số nhiều chia động từ số ít trong văn viết trang trọng -> has." }
        ],
        "Fewer + N đếm được số nhiều; less + N không đếm được; a little/a few (đủ dùng) ≠ little/few (hầu như không); Most + N chung ≠ Most of the + N xác định.",
        "Khi viết bài luận, thay 'a lot of' bằng 'a considerable amount of' (U) hoặc 'a large number of' (C) giúp câu trang trọng hơn."
      )
    ]
  });

  addPractice({
    index: 11, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U1, sectionName: "Từ hạn định & Lượng từ",
    title: "Luyện tập: Lượng từ trong câu số liệu & Sửa lỗi sai",
    questions: [
      makeErrorProblem(
        "oer_g_11a", 1,
        "Sửa lỗi dùng sai lượng từ trong các câu IELTS Writing dưới đây:",
        [
          { prompt: "___ young adults prefer reading digital articles to printed newspapers.", wrong: "Most of", right: "Most", why: "Trước danh từ chung không có 'the/these' chỉ dùng Most, không có 'of'." },
          { prompt: "Factories now consume ___ water than they did ten years ago.", wrong: "fewer", right: "less", why: "Water là danh từ không đếm được -> dùng less." },
          { prompt: "A large ___ of tourists visit the coastal reserve every summer.", wrong: "amount", right: "number", why: "Tourists là danh từ đếm được số nhiều -> a large number of." },
          { prompt: "___ student in the laboratory must wear protective glasses.", wrong: "All", right: "Every", why: "Student là danh từ số ít -> Every (hoặc Each), không dùng All." },
          { prompt: "There is very ___ evidence to support that extreme claim.", wrong: "few", right: "little", why: "Evidence là danh từ không đếm được -> very little." }
        ],
        "A number of + N(đếm được số nhiều) ≠ A large amount of + N(không đếm được); Most + N ≠ Most of the + N.",
        "Luôn nhìn danh từ đứng sau lượng từ để kiểm tra xem nó đếm được hay không đếm được."
      )
    ]
  });

  // --- 5. Đại từ (item_12 .. item_14) ---
  addTheory({
    index: 12, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Đại từ (Pronouns)",
    title: "Lý thuyết: Hệ thống Đại từ & Quy tắc Quy chiếu",
    notesHtml: makeTheoryHtml(
      "Hệ Thống Đại Từ & Quy Tắc Quy Chiếu Mạch Lạc",
      [
        {
          heading: "Bảng 5 nhóm Đại từ cốt lõi",
          body: "<table><thead><tr><th>Chủ ngữ (S)</th><th>Tân ngữ (O)</th><th>Tính từ sở hữu (+ N)</th><th>Đại từ sở hữu (không N)</th><th>Đại từ phản thân</th></tr></thead><tbody>" +
            "<tr><td>I / you / he / she / it</td><td>me / you / him / her / it</td><td>my / your / his / her / its</td><td>mine / yours / his / hers / —</td><td>myself / yourself / himself / herself / itself</td></tr>" +
            "<tr><td>we / you / they</td><td>us / you / them</td><td>our / your / their</td><td>ours / yours / theirs</td><td>ourselves / yourselves / themselves</td></tr></tbody></table>"
        },
        {
          heading: "Đại từ Bất định & Phép quy chiếu trong bài viết",
          body: "<ul><li><strong>Đại từ bất định (everyone, somebody, anyone, nobody, nothing, everything):</strong> luôn chia <strong>động từ số ít</strong> (<em>Everyone wants clean air</em>), nhưng khi quy chiếu bằng đại từ sở hữu ở sau có thể dùng <em>their</em> để trung lập giới tính (<em>Everyone should bring their ID</em>).</li>" +
            "<li><strong>Đại từ chỉ định (this/that/these/those):</strong> dùng <em>that of / those of</em> để tránh lặp danh từ khi so sánh (<em>The cost of solar power is lower than <strong>that of</strong> coal</em>).</li>" +
            "<li><strong>Đại từ phản thân:</strong> dùng khi S và O là cùng một đối tượng (<em>Students should motivate <strong>themselves</strong></em>) hoặc nhấn mạnh tự làm (<em>by oneself</em>).</li></ul>"
        }
      ],
      "Phân biệt tuyệt đối: its (của nó, không dấu nháy) ≠ it's (it is / it has); theirs/ours/hers KHÔNG bao giờ có dấu nháy đơn."
    )
  });

  addPractice({
    index: 13, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Đại từ (Pronouns)",
    title: "Luyện tập: Chọn Đại từ đúng chức năng ngữ pháp",
    questions: [
      makeDropdownProblem(
        "oer_g_13a", 1,
        "Chọn đại từ chính xác cho từng ngữ cảnh sau:",
        [
          { prompt: "The research team presented ___ findings at the annual conference.", options: ["their", "theirs", "them"], answer: "their", why: "Trước danh từ findings cần Tính từ sở hữu 'their'." },
          { prompt: "Children learn independence when they solve minor problems by ___.", options: ["themselves", "them", "their"], answer: "themselves", why: "Cụm 'by + đại từ phản thân' mang nghĩa tự mình làm." },
          { prompt: "Our proposal received approval, while ___ still requires revision.", options: ["theirs", "their", "them"], answer: "theirs", why: "Đứng một mình thay cho 'their proposal' cần Đại từ sở hữu 'theirs'." },
          { prompt: "The city expanded ___ subway network to ease downtown congestion.", options: ["its", "it's", "their"], answer: "its", why: "The city số ít -> tính từ sở hữu là 'its' (không có dấu nháy)." },
          { prompt: "Everything in the new campus ___ designed to save electricity.", options: ["is", "are", "were"], answer: "is", why: "Đại từ bất định Everything luôn đi với động từ số ít 'is'." },
          { prompt: "Between you and ___, the deadline seems slightly unrealistic.", options: ["me", "I", "myself"], answer: "me", why: "Sau giới từ 'between' luôn dùng đại từ tân ngữ 'me'." }
        ],
        "Tính từ sở hữu + Danh từ (their findings, its network); Đại từ sở hữu đứng độc lập (theirs); sau giới từ dùng đại từ tân ngữ (between you and me).",
        "Không viết 'it's' khi muốn nói sở hữu của một vật/thành phố/tổ chức."
      )
    ]
  });

  addPractice({
    index: 14, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Reading"],
    unitTitle: U1, sectionName: "Đại từ (Pronouns)",
    title: "Luyện tập: Đại từ bất định & Phép quy chiếu mạch lạc",
    questions: [
      makeGapfillProblem(
        "oer_g_14a", 1,
        "Điền một đại từ phù hợp (this, that, those, it, them, everyone, themselves) vào chỗ trống:",
        [
          { prompt: "Public parks offer shade and quiet spaces, making ___ popular on weekends.", answer: "them", why: "Quy chiếu thay cho 'Public parks' (số nhiều, vị trí tân ngữ) -> them." },
          { prompt: "The average salary in banking exceeds ___ in hospitality.", answer: "that", why: "Thay cho danh từ số ít 'the average salary' -> that." },
          { prompt: "Bus fares in rural counties are generally lower than ___ in capital cities.", answer: "those", why: "Thay cho danh từ số nhiều 'bus fares' -> those." },
          { prompt: "___ in the workshop was asked to share one study habit.", answer: "Everyone|Everybody", why: "Đi với động từ số ít 'was asked' và mang nghĩa tất cả mọi người -> Everyone." },
          { prompt: "Online learners must discipline ___ to avoid constant distractions.", answer: "themselves", why: "Chủ ngữ và tân ngữ cùng chỉ online learners -> đại từ phản thân themselves." }
        ],
        "Dùng that/those để quy chiếu thay danh từ số ít/nhiều trong câu so sánh; dùng it/them khớp đúng số ít/số nhiều với danh từ đứng trước.",
        "Phép quy chiếu chính xác là tiêu chí quan trọng chấm điểm Coherence & Cohesion trong IELTS Writing."
      )
    ]
  });

  // --- 6. Tính từ (item_15 .. item_17) ---
  addTheory({
    index: 15, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Tính từ (Adjectives)",
    title: "Lý thuyết: Tính từ -ed / -ing & Tính từ Phân bậc / Cực hạn",
    notesHtml: makeTheoryHtml(
      "Tính Từ Phân Từ (-ed / -ing) & Tính Từ Phân Bậc / Cực Hạn",
      [
        {
          heading: "Phân biệt Tính từ đuôi -ed và đuôi -ing",
          body: "<ul><li><strong>Tính từ -ed (Bị tác động / Cảm xúc của người):</strong> <em>interested, bored, tired, surprised, motivated, frustrated</em>.<br>Ví dụ: <em>Students felt <strong>motivated</strong> after receiving constructive feedback.</em></li>" +
            "<li><strong>Tính từ -ing (Bản chất vật/việc/người gây ra cảm xúc):</strong> <em>interesting, boring, tiring, surprising, motivating, frustrating</em>.<br>Ví dụ: <em>Long daily commutes can be mentally <strong>tiring</strong>.</em></li></ul>"
        },
        {
          heading: "Tính từ Phân bậc (Gradable) vs. Tính từ Cực hạn (Non-gradable)",
          body: "<table><thead><tr><th>Loại tính từ</th><th>Ví dụ</th><th>Trạng từ đi kèm chuẩn</th></tr></thead><tbody>" +
            "<tr><td><strong>Phân bậc (Gradable)</strong> — có cấp độ tăng giảm</td><td><em>important, cold, big, tired, difficult</em></td><td><em>very, quite, fairly, extremely, slightly</em></td></tr>" +
            "<tr><td><strong>Cực hạn (Non-gradable)</strong> — đã ở mức tối đa</td><td><em>essential, freezing, enormous, exhausted, impossible, unique</em></td><td><em>absolutely, completely, totally, utterly</em> (<strong>KHÔNG</strong> dùng <em>very</em>)</td></tr></tbody></table>"
        }
      ],
      "Trong IELTS Speaking & Writing, viết 'absolutely essential' thay vì 'very essential' ghi điểm tự nhiên ở cả GRA và Lexical Resource."
    )
  });

  addPractice({
    index: 16, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Tính từ (Adjectives)",
    title: "Luyện tập: Phân biệt Tính từ -ed / -ing & Phân bậc / Cực hạn",
    questions: [
      makeDropdownProblem(
        "oer_g_16a", 1,
        "Chọn tính từ hoặc trạng từ bổ nghĩa chính xác:",
        [
          { prompt: "The documentary on marine conservation was deeply ___.", options: ["inspiring", "inspired", "inspire"], answer: "inspiring", why: "Mô tả bản chất bộ phim gây cảm hứng -> đuôi -ing (inspiring)." },
          { prompt: "Many visitors were ___ by the architecture of the ancient library.", options: ["amazed", "amazing", "amaze"], answer: "amazed", why: "Mô tả cảm xúc của du khách -> đuôi -ed (amazed)." },
          { prompt: "Access to clean drinking water is ___ essential for public health.", options: ["absolutely", "very", "fairly"], answer: "absolutely", why: "Essential là tính từ cực hạn -> dùng absolutely, không dùng very." },
          { prompt: "After walking twenty kilometres in the rain, the hikers felt ___.", options: ["exhausted", "exhausting", "exhaust"], answer: "exhausted", why: "Diễn tả cảm giác kiệt sức của người đi bộ -> exhausted." },
          { prompt: "Traffic delays during rush hour can be extremely ___ for commuters.", options: ["frustrating", "frustrated", "frustrate"], answer: "frustrating", why: "Traffic delays là sự việc gây khó chịu -> frustrating." },
          { prompt: "The winter temperatures in northern cities are ___ freezing.", options: ["completely", "very", "slightly"], answer: "completely", why: "Freezing là tính từ cực hạn -> đi với completely/absolutely." }
        ],
        "Đuôi -ed chỉ cảm nhận bên trong của người; đuôi -ing chỉ đặc tính gây cảm giác. Tính từ cực hạn (essential, freezing, exhausted) đi với absolutely/completely.",
        "Tránh nói 'I am boring' (= tôi nhàm chán) khi bạn muốn nói 'I am bored' (= tôi thấy chán)."
      )
    ]
  });

  addPractice({
    index: 17, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U1, sectionName: "Tính từ (Adjectives)",
    title: "Luyện tập: Tính từ với Liên động từ & Cụm danh từ học thuật",
    questions: [
      makeErrorProblem(
        "oer_g_17a", 1,
        "Sửa các lỗi sai về tính từ và trạng từ bổ nghĩa tính từ:",
        [
          { prompt: "The coastal climate feels ___ throughout the dry season.", wrong: "pleasantly", right: "pleasant", why: "Feel là liên động từ -> đi với tính từ pleasant." },
          { prompt: "Learning a second language is ___ vital for global careers.", wrong: "very", right: "absolutely", why: "Vital là tính từ cực hạn -> dùng absolutely thay vì very." },
          { prompt: "Young readers looked ___ during the interactive science show.", wrong: "exciting", right: "excited", why: "Chỉ cảm xúc hào hứng của người xem -> excited." },
          { prompt: "The survey produced ___ results about remote working habits.", wrong: "surprised", right: "surprising", why: "Bản chất của kết quả gây bất ngờ -> surprising." },
          { prompt: "Without clear regulations, noise levels will remain ___.", wrong: "excessively", right: "excessive", why: "Remain là liên động từ -> đi với tính từ excessive." }
        ],
        "Liên động từ (feel, look, seem, remain, stay, become) đi với Tính từ; chọn đúng -ed (cảm xúc) vs. -ing (tính chất).",
        "Kiểm tra danh từ hay động từ đứng trước để quyết định dùng tính từ hay trạng từ."
      )
    ]
  });

  // --- 7. Trạng từ (item_18 .. item_20) ---
  addTheory({
    index: 18, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Trạng từ (Adverbs)",
    title: "Lý thuyết: Cấu tạo, Vị trí & Các cặp Trạng từ dễ nhầm",
    notesHtml: makeTheoryHtml(
      "Trạng Từ: Cấu Tạo, Vị Trí & Những Cặp Từ Dễ Nhầm",
      [
        {
          heading: "Bẫy hình thức: Không phải mọi từ có -ly đều là Trạng từ",
          body: "<ul><li><strong>Tính từ có sẵn đuôi -ly:</strong> <em>friendly, likely, costly, lively, elderly, lonely</em> (KHÔNG dùng làm trạng từ trực tiếp; muốn dùng trạng từ phải viết <em>in a friendly way</em>).</li>" +
            "<li><strong>Trạng từ giữ nguyên dạng giống Tính từ:</strong> <em>fast, hard, late, early, straight, high</em> (KHÔNG có từ <em>fastly</em>).</li>" +
            "<li><strong>Cặp khác hẳn nghĩa khi thêm -ly:</strong> <em>hard</em> (chăm chỉ/mạnh) ≠ <em>hardly</em> (hầu như không); <em>late</em> (muộn) ≠ <em>lately</em> (gần đây); <em>near</em> (gần) ≠ <em>nearly</em> (gần như); <em>high</em> (cao) ≠ <em>highly</em> (rất, đánh giá cao).</li></ul>"
        },
        {
          heading: "Vị trí chuẩn của Trạng từ",
          body: "<ul><li><strong>Trạng từ tần suất</strong> (<em>always, usually, often, rarely, never</em>): trước động từ thường, sau <em>to be</em> và sau trợ động từ đầu tiên (<em>She has rarely missed a class</em>).</li>" +
            "<li><strong>Trạng từ cách thức</strong> (<em>steadily, sharply, effectively</em>): đứng sau động từ hoặc sau tân ngữ (<em>Prices rose <strong>sharply</strong></em> / <em>They solved the issue <strong>effectively</strong></em>).</li>" +
            "<li><strong>Trạng từ nhận xét cả câu</strong> (<em>Clearly, Arguably, Unfortunately, Notably</em>): đứng đầu câu có dấu phẩy ngăn cách.</li></ul>"
        }
      ],
      "Ghi nhớ: 'good' là tính từ, trạng từ tương ứng là 'well' (The system works well — KHÔNG viết works good)."
    )
  });

  addPractice({
    index: 19, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Trạng từ (Adverbs)",
    title: "Luyện tập: Phân biệt Tính từ vs. Trạng từ & Cặp hard/hardly",
    questions: [
      makeDropdownProblem(
        "oer_g_19a", 1,
        "Chọn đúng từ để hoàn thành câu:",
        [
          { prompt: "Because of the fog, drivers could ___ see the road ahead.", options: ["hardly", "hard", "harder"], answer: "hardly", why: "Hardly = hầu như không (mang nghĩa phủ định)." },
          { prompt: "The new electric train travels remarkably ___ between the two hubs.", options: ["fast", "fastly", "fasterly"], answer: "fast", why: "Fast vừa là tính từ vừa là trạng từ; không tồn tại 'fastly'." },
          { prompt: "Online tutoring platforms have expanded rapidly ___.", options: ["lately", "late", "later"], answer: "lately", why: "Lately = gần đây, thường đi với Hiện tại hoàn thành." },
          { prompt: "Volunteering is ___ valued by university admissions committees.", options: ["highly", "high", "height"], answer: "highly", why: "Highly valued = được đánh giá cao." },
          { prompt: "The solar battery performed very ___ during the winter trials.", options: ["well", "good", "goodly"], answer: "well", why: "Bổ nghĩa cho động từ thường 'performed' dùng trạng từ 'well'." },
          { prompt: "The team worked ___ for six months to finish the prototype.", options: ["hard", "hardly", "hardness"], answer: "hard", why: "Work hard = làm việc chăm chỉ." }
        ],
        "Phân biệt hard/hardly, late/lately, high/highly, good/well và nhớ rằng fast không có đuôi -ly.",
        "Tránh dùng phủ định kép với hardly (sai: couldn't hardly see -> đúng: could hardly see)."
      )
    ]
  });

  addPractice({
    index: 20, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Trạng từ (Adverbs)",
    title: "Luyện tập: Trạng từ mô tả xu hướng & mức độ Task 1",
    questions: [
      makeGapfillProblem(
        "oer_g_20a", 1,
        "Chuyển tính từ trong ngoặc sang trạng từ đúng để hoàn thành câu mô tả biểu đồ:",
        [
          { prompt: "Between 2015 and 2020, smartphone sales increased ___ (dramatic).", answer: "dramatically", why: "Tính từ đuôi -ic thêm -ally -> dramatically." },
          { prompt: "Coal consumption fell ___ (steady) over the twenty-year period.", answer: "steadily", why: "Đổi -y thành -ily -> steadily." },
          { prompt: "Tourism revenue recovered ___ (significant) after borders reopened.", answer: "significantly", why: "Thêm -ly -> significantly." },
          { prompt: "Water usage fluctuated ___ (slight) during the first quarter.", answer: "slightly", why: "Thêm -ly -> slightly." },
          { prompt: "Internet penetration rose ___ (sharp) in rural districts.", answer: "sharply", why: "Thêm -ly -> sharply." }
        ],
        "Quy tắc chính tả trạng từ: đuôi -ic -> -ically (dramatically), phụ âm + y -> -ily (steadily).",
        "Kết hợp linh hoạt 'rose dramatically' (V + Adv) với 'saw a dramatic rise' (Adj + N) để nâng band Writing Task 1."
      )
    ]
  });

  // --- 8. Cấu trúc So sánh (item_21 .. item_24) ---
  addTheory({
    index: 21, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Cấu trúc So sánh",
    title: "Lý thuyết: So sánh Bằng, So sánh Hơn & So sánh Nhất",
    notesHtml: makeTheoryHtml(
      "Cấu Trúc So Sánh Bằng, So Sánh Hơn & So Sánh Nhất",
      [
        {
          heading: "Công thức 3 cấp độ so sánh chuẩn",
          body: "<table><thead><tr><th>Loại</th><th>Công thức</th><th>Ví dụ IELTS</th></tr></thead><tbody>" +
            "<tr><td><strong>So sánh bằng</strong></td><td><em>as + adj/adv + as</em> · phủ định: <em>not as/so + adj/adv + as</em></td><td><em>Cycling is <strong>as convenient as</strong> driving for short trips.</em></td></tr>" +
            "<tr><td><strong>So sánh hơn</strong></td><td>Ngắn: <em>adj/adv-er + than</em> · Dài: <em>more/less + adj/adv + than</em></td><td><em>Rail travel is <strong>more reliable than</strong> rural buses.</em></td></tr>" +
            "<tr><td><strong>So sánh nhất</strong></td><td>Ngắn: <em>the + adj/adv-est</em> · Dài: <em>the most/least + adj/adv</em></td><td><em>Hydropower was <strong>the largest</strong> renewable source in 2022.</em></td></tr></tbody></table>"
        },
        {
          heading: "Bất quy tắc & Từ nhấn mạnh mức độ so sánh",
          body: "<ul><li><strong>Bất quy tắc:</strong> <em>good/well &rarr; better &rarr; the best</em>; <em>bad/badly &rarr; worse &rarr; the worst</em>; <em>far &rarr; further/farther &rarr; the furthest</em>; <em>little &rarr; less &rarr; the least</em>.</li>" +
            "<li><strong>Nhấn mạnh So sánh hơn:</strong> dùng <em>much, far, significantly, considerably, slightly, a bit</em> + so sánh hơn (KHÔNG dùng <em>very</em>: sai <em>very higher</em> &rarr; đúng <em>much higher</em>).</li>" +
            "<li><strong>Nhấn mạnh So sánh nhất:</strong> <em>by far the most + adj</em> (<em>Tokyo was <strong>by far the busiest</strong> hub</em>).</li></ul>"
        }
      ],
      "Tuyệt đối tránh lỗi so sánh đôi như 'more cheaper' hay 'most easiest'."
    )
  });

  addTheory({
    index: 22, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Cấu trúc So sánh",
    title: "Lý thuyết: So sánh Kép, Gấp bội & So sánh Song song (that/those of)",
    notesHtml: makeTheoryHtml(
      "So Sánh Nâng Cao Cho IELTS Writing & Speaking",
      [
        {
          heading: "So sánh đồng tiến (Double Comparatives)",
          body: "<ul><li><strong>Công thức:</strong> <em>The + so sánh hơn (+ N) + S1 + V1, the + so sánh hơn (+ N) + S2 + V2.</em></li>" +
            "<li>Ví dụ: <em><strong>The more</strong> cities invest in cycling lanes, <strong>the cleaner</strong> urban air becomes.</em></li>" +
            "<li><strong>Tăng/giảm dần:</strong> <em>more and more popular</em> / <em>increasingly expensive</em> / <em>harder and harder</em>.</li></ul>"
        },
        {
          heading: "So sánh gấp bội & So sánh tương đương đối tượng",
          body: "<ul><li><strong>Gấp bội (Task 1):</strong> <em>twice / three times / half + as + adj/much/many + as</em>.<br>Ví dụ: <em>Household spending on housing was <strong>twice as high as</strong> that on healthcare.</em></li>" +
            "<li><strong>Quy tắc đồng nhất đối tượng so sánh:</strong> luôn so sánh cùng bản chất bằng <em>that of</em> (số ít) hoặc <em>those of</em> (số nhiều).<br>Sai: <em>The literacy rate of Japan is higher than Vietnam.</em><br>Đúng: <em>The literacy rate of Japan is higher than <strong>that of</strong> Vietnam.</em></li></ul>"
        }
      ],
      "Sử dụng thành thạo 'twice as high as' và 'higher than that of...' giúp bài IELTS Task 1 đạt điểm cao ở tiêu chí GRA."
    )
  });

  addPractice({
    index: 23, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Cấu trúc So sánh",
    title: "Luyện tập: Chọn cấu trúc So sánh & Từ nhấn mạnh",
    questions: [
      makeDropdownProblem(
        "oer_g_23a", 1,
        "Chọn phương án so sánh chuẩn xác nhất:",
        [
          { prompt: "Solar energy is now ___ cheaper than it was a decade ago.", options: ["far", "very", "more"], answer: "far", why: "Nhấn mạnh so sánh hơn dùng far/much/significantly, không dùng very hay more." },
          { prompt: "The earlier students start revising, ___ confident they feel in the exam.", options: ["the more", "more", "the most"], answer: "the more", why: "Cấu trúc so sánh đồng tiến: The + so sánh hơn ..., the + so sánh hơn ..." },
          { prompt: "In 2020, wind output was nearly ___ as high as solar output.", options: ["twice", "two times more", "double"], answer: "twice", why: "Cấu trúc gấp bội chuẩn: twice + as + adj + as." },
          { prompt: "Singapore has ___ the highest metro efficiency among the surveyed cities.", options: ["by far", "very", "much"], answer: "by far", why: "Nhấn mạnh so sánh nhất dùng 'by far the + superlative'." },
          { prompt: "The carbon footprint of air travel is larger than ___ of rail travel.", options: ["that", "those", "it"], answer: "that", why: "Thay cho danh từ số ít 'the carbon footprint' -> that." },
          { prompt: "Rural clinics are generally not ___ well equipped as urban hospitals.", options: ["as", "more", "than"], answer: "as", why: "So sánh không bằng: not as/so + adj/adv + as." }
        ],
        "Nhấn mạnh hơn: far/much + adj-er; nhấn mạnh nhất: by far the + adj-est; đồng tiến: The ..., the ...; đồng nhất đối tượng: that of / those of.",
        "Tránh viết 'two times higher than' khi đã có 'as' phía sau — chọn hẳn 'twice as high as' hoặc 'twice higher than' (ưu tiên 'twice as high as')."
      )
    ]
  });

  addPractice({
    index: 24, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U1, sectionName: "Cấu trúc So sánh",
    title: "Luyện tập: Sửa lỗi sai So sánh trong IELTS Writing",
    questions: [
      makeErrorProblem(
        "oer_g_24a", 1,
        "Sửa các lỗi sai cấu trúc so sánh trong câu sau:",
        [
          { prompt: "Digital dictionaries make vocabulary lookup ___ than paper books.", wrong: "more easier", right: "much easier", why: "Không dùng so sánh đôi 'more easier'; dùng 'much easier' (hoặc 'easier')." },
          { prompt: "The average income in Norway is higher than ___ in Portugal.", wrong: "Portugal", right: "that", why: "Cần so sánh thu nhập với thu nhập ('than that in Portugal')." },
          { prompt: "Housing costs rose ___ faster in coastal towns than inland.", wrong: "very", right: "much", why: "Không dùng 'very' trước so sánh hơn 'faster'; dùng 'much/far'." },
          { prompt: "Public libraries are one of ___ peaceful places to study.", wrong: "more", right: "the most", why: "Cấu trúc 'one of the + so sánh nhất + N số nhiều'." },
          { prompt: "The more data analysts examine, ___ accurate their forecasts become.", wrong: "more", right: "the more", why: "So sánh đồng tiến bắt buộc có 'the' ở cả hai vế." }
        ],
        "Tránh 4 lỗi kinh điển: more + adj-er, very + adj-er, thiếu 'the' trong 'one of the most...' & so sánh kép, và so sánh khập khiễng thiếu that/those.",
        "Trong IELTS Task 1, cấu trúc 'one of the most + Adj + N(số nhiều)' luôn đòi hỏi danh từ ở dạng số nhiều."
      )
    ]
  });

  // --- 9. Giới từ (item_25 .. item_27) ---
  addTheory({
    index: 25, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Giới từ (Prepositions)",
    title: "Lý thuyết: Giới từ Thời gian, Nơi chốn & Giới từ Số liệu",
    notesHtml: makeTheoryHtml(
      "Giới Từ Thời Gian, Nơi Chốn & Mô Tả Số Liệu Học Thuật",
      [
        {
          heading: "Tam giác Giới từ Thời gian & Nơi chốn (at — on — in)",
          body: "<table><thead><tr><th>Giới từ</th><th>Thời gian</th><th>Nơi chốn</th></tr></thead><tbody>" +
            "<tr><td><strong>AT</strong> (điểm cụ thể)</td><td>Giờ, thời điểm chính xác: <em>at 8 a.m., at noon, at the weekend, at night</em></td><td>Điểm xác định: <em>at the entrance, at the station, at university</em></td></tr>" +
            "<tr><td><strong>ON</strong> (bề mặt / ngày)</td><td>Thứ, ngày cụ thể: <em>on Monday, on 15 June, on weekdays</em></td><td>Trên bề mặt, đường phố, tầng: <em>on the table, on the second floor</em></td></tr>" +
            "<tr><td><strong>IN</strong> (khoảng / không gian bao quanh)</td><td>Tháng, mùa, năm, thập kỷ: <em>in July, in 2025, in the 1990s, in spring</em></td><td>Thành phố, quốc gia, bên trong: <em>in Hanoi, in Asia, in the library</em></td></tr></tbody></table>"
        },
        {
          heading: "Giới từ quan trọng cho IELTS Task 1 & Mốc thời gian",
          body: "<ul><li><strong>by + mốc thời gian</strong> (muộn nhất trước mốc đó) ≠ <strong>until + mốc</strong> (kéo dài liên tục tới mốc đó).</li>" +
            "<li><strong>during + Danh từ</strong> (<em>during the summer</em>) ≠ <strong>for + khoảng thời gian</strong> (<em>for three months</em>).</li>" +
            "<li><strong>Giới từ số liệu Task 1:</strong> <em>increase <strong>by</strong> 15%</em> (tăng thêm 15%) · <em>increase <strong>to</strong> 80%</em> (tăng lên mức 80%) · <em>stand <strong>at</strong> 40%</em> (ở mức 40%) · <em>peak <strong>at</strong> 95 units</em> (đạt đỉnh tại 95) · <em>account <strong>for</strong> 30%</em> (chiếm 30%).</li></ul>"
        }
      ],
      "Sau MỌI giới từ (in, on, at, of, for, without, despite, by), động từ bắt buộc chia ở dạng V-ing."
    )
  });

  addPractice({
    index: 26, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Giới từ (Prepositions)",
    title: "Luyện tập: Điền Giới từ Thời gian, Nơi chốn & Số liệu Task 1",
    questions: [
      makeGapfillProblem(
        "oer_g_26a", 1,
        "Điền một giới từ thích hợp (at, on, in, by, to, for, during) vào mỗi chỗ trống:",
        [
          { prompt: "Solar electricity production rose from 20% ___ 45% within five years.", answer: "to", why: "From X to Y chỉ điểm bắt đầu và điểm đích." },
          { prompt: "The proportion of online shoppers increased ___ 18% between 2018 and 2022.", answer: "by", why: "Chỉ biên độ tăng thêm dùng 'increase by + mức chênh lệch'." },
          { prompt: "Renewable energy accounted ___ nearly half of total power in 2024.", answer: "for", why: "Cụm cố định: account for = chiếm tỷ trọng." },
          { prompt: "Students must submit their final research drafts ___ Friday afternoon.", answer: "by|on", why: "Hạn chót muộn nhất là thứ Sáu dùng 'by' (hoặc nộp vào ngày thứ Sáu 'on')." },
          { prompt: "Noise complaints peaked ___ 120 cases per month in August.", answer: "at", why: "Peak at + giá trị đạt đỉnh." },
          { prompt: "Tourist arrivals fell sharply ___ the monsoon season.", answer: "during|in", why: "Trong suốt một sự kiện/mùa dùng during (hoặc in)." }
        ],
        "Ghi nhớ bộ giới từ Task 1: rise from X to Y, increase by (biên độ), stand/peak at (mức cố định), account for (chiếm tỷ lệ).",
        "Nhầm 'increase by 50%' với 'increase to 50%' sẽ làm sai lệch hoàn toàn dữ liệu trong IELTS Task 1."
      )
    ]
  });

  addPractice({
    index: 27, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U1, sectionName: "Giới từ (Prepositions)",
    title: "Luyện tập: Sửa lỗi thừa/thiếu Giới từ sau Động từ & Danh từ",
    questions: [
      makeErrorProblem(
        "oer_g_27a", 1,
        "Sửa các lỗi dùng sai, thừa hoặc thiếu giới từ thường gặp:",
        [
          { prompt: "In this essay, I will ___ the impact of remote schooling.", wrong: "discuss about", right: "discuss", why: "Discuss là ngoại động từ, đi thẳng với tân ngữ (không có about)." },
          { prompt: "Many rural schools still ___ up-to-date digital equipment.", wrong: "lack of", right: "lack", why: "Khi lack là động từ, không dùng 'of' (chỉ dùng 'a lack of' khi lack là danh từ)." },
          { prompt: "Governments should ___ the importance of preventive healthcare.", wrong: "emphasise on", right: "emphasise", why: "Emphasise đi trực tiếp với tân ngữ (chỉ dùng 'place emphasis on')." },
          { prompt: "Spending hours online can lead to ___ face-to-face skills.", wrong: "lose", right: "losing", why: "Trong 'lead to', 'to' là giới từ nên động từ theo sau phải ở dạng V-ing (losing)." },
          { prompt: "The programme succeeded ___ reducing plastic waste by a third.", wrong: "on", right: "in", why: "Cấu trúc cố định: succeed in + V-ing." },
          { prompt: "Parents are increasingly concerned ___ children's screen time.", wrong: "for", right: "about", why: "Lo lắng về điều gì dùng 'concerned about'." }
        ],
        "Không thêm giới từ thừa sau discuss, emphasise, lack (V), reach, enter, approach; dùng V-ing sau mọi giới từ kể cả 'lead to / contribute to'.",
        "Phân biệt kỹ: 'lack funding' (động từ) vs. 'a lack of funding' (danh từ)."
      )
    ]
  });

  // --- 10. Liên từ (item_28 .. item_29) ---
  addTheory({
    index: 28, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U1, sectionName: "Liên từ (Conjunctions)",
    title: "Lý thuyết: Liên từ Kết hợp (FANBOYS), Phụ thuộc & Tương quan",
    notesHtml: makeTheoryHtml(
      "Ba Nhóm Liên Từ Cốt Lõi Trong Tiếng Anh",
      [
        {
          heading: "1. Liên từ Kết hợp (Coordinating — FANBOYS)",
          body: "<p><strong>F</strong>or (vì), <strong>A</strong>nd (và), <strong>N</strong>or (cũng không), <strong>B</strong>ut (nhưng), <strong>O</strong>r (hoặc), <strong>Y</strong>et (tuy vậy), <strong>S</strong>o (vì thế).</p>" +
            "<ul><li>Nối 2 mệnh đề độc lập có dấu phẩy đứng trước: <em>Public transport is cheap<strong>, yet</strong> many commuters still prefer cars.</em></li>" +
            "<li>Trong câu phủ định liệt kê 2 đối tượng, dùng <strong>or</strong> thay cho <em>and</em>: <em>The town had no theatre <strong>or</strong> library.</em></li></ul>"
        },
        {
          heading: "2. Liên từ Phụ thuộc & 3. Liên từ Tương quan",
          body: "<ul><li><strong>Phụ thuộc (Subordinating — mở mệnh đề phụ):</strong> <em>because, since, although, even though, whereas, while, unless, until, as soon as, so that</em>.<br><strong>Quy tắc vàng:</strong> Không dùng cả <em>Although</em> và <em>but</em>, hoặc cả <em>Because</em> và <em>so</em> trong cùng một câu!</li>" +
            "<li><strong>Tương quan (Correlative — luôn đi theo cặp):</strong> <em>both ... and</em> · <em>not only ... but also</em> · <em>either ... or</em> · <em>neither ... nor</em> · <em>whether ... or</em>.</li></ul>"
        }
      ],
      "Lỗi 'Although it rained, but we went out' hoặc 'Because he was tired, so he left' bị trừ điểm nặng ở IELTS GRA — chỉ giữ 1 trong 2 liên từ."
    )
  });

  addPractice({
    index: 29, tierId: "t1", band: "3.5–5.0", skills: ["Core", "Writing"],
    unitTitle: U1, sectionName: "Liên từ (Conjunctions)",
    title: "Luyện tập: Chọn Liên từ chuẩn quan hệ logic & Tránh lặp liên từ",
    questions: [
      makeDropdownProblem(
        "oer_g_29a", 1,
        "Chọn liên từ phù hợp nhất về mặt ngữ pháp và ý nghĩa:",
        [
          { prompt: "The island has neither a commercial airport ___ a railway line.", options: ["nor", "or", "and"], answer: "nor", why: "Cặp liên từ tương quan cố định: neither ... nor." },
          { prompt: "___ solar panels require an upfront fee, they lower utility bills long term.", options: ["Although", "Despite", "However"], answer: "Although", why: "Theo sau là mệnh đề đầy đủ S + V -> dùng liên từ Although." },
          { prompt: "Electric vehicles cut urban exhaust, ___ battery recycling remains challenging.", options: ["yet", "although", "because"], answer: "yet", why: "Nối hai mệnh đề độc lập mang nghĩa tương phản sau dấu phẩy -> yet (hoặc but)." },
          { prompt: "The village lacked clean water ___ reliable electricity until 2018.", options: ["or", "and", "nor"], answer: "or", why: "Sau động từ mang nghĩa phủ định/thiếu (lacked / had no), liệt kê dùng 'or'." },
          { prompt: "Students can submit their projects online ___ hand them in at the office.", options: ["or", "nor", "yet"], answer: "or", why: "Đưa ra hai lựa chọn tương đương dùng 'or'." },
          { prompt: "You should check ___ the library is open on public holidays or not.", options: ["whether", "if", "that"], answer: "whether", why: "Cặp cố định: whether ... or not." }
        ],
        "Ghi nhớ cặp tương quan (neither...nor, whether...or not), dùng 'or' trong liệt kê phủ định, và phân biệt liên từ (Although + S + V) với giới từ (Despite + N).",
        "Kết thúc Chương 1 (29 bài): bạn đã làm chủ trọn vẹn nền tảng Từ loại, Mạo từ, So sánh, Giới từ & Liên từ!"
      )
    ]
  });

  // =========================================================================
  // CHƯƠNG 2: TENSES & VERBS — THÌ & ĐỘNG TỪ (item_30 .. item_76, Tầng 2: 4.5–6.0)
  // =========================================================================

  // --- 1. Tổng quan Động từ (item_30 .. item_31) ---
  addTheory({
    index: 30, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Tổng quan Động từ",
    title: "Lý thuyết: Phân loại Động từ & Động từ Trạng thái (Stative Verbs)",
    notesHtml: makeTheoryHtml(
      "Phân Loại Động Từ & Quy Tắc Động Từ Trạng Thái",
      [
        {
          heading: "4 Nhóm Động từ cốt lõi cần nắm chắc",
          body: "<table><thead><tr><th>Nhóm động từ</th><th>Đặc điểm ngữ pháp</th><th>Ví dụ điển hình</th></tr></thead><tbody>" +
            "<tr><td><strong>Ngoại động từ (Transitive)</strong></td><td>BẮT BUỘC có tân ngữ theo sau; chia được bị động</td><td><em>discuss, build, reduce, affect, provide</em></td></tr>" +
            "<tr><td><strong>Nội động từ (Intransitive)</strong></td><td>Không cần tân ngữ trực tiếp; <strong>KHÔNG chia bị động</strong></td><td><em>happen, occur, rise, fall, exist, arrive, consist of</em></td></tr>" +
            "<tr><td><strong>Liên động từ (Linking)</strong></td><td>Nối chủ ngữ với Tính từ hoặc Danh từ bổ ngữ</td><td><em>be, become, seem, appear, remain, stay, feel</em></td></tr>" +
            "<tr><td><strong>Trợ động từ (Auxiliary)</strong></td><td>Hỗ trợ chia thì, phủ định, nghi vấn, bị động</td><td><em>be, do/does/did, have/has/had, modals</em></td></tr></tbody></table>"
        },
        {
          heading: "Động từ Trạng thái (Stative Verbs) — KHÔNG chia thì tiếp diễn",
          body: "<ul><li><strong>Nhận thức &amp; Niềm tin:</strong> <em>know, believe, understand, realise, remember, forget, agree, doubt</em>.</li>" +
            "<li><strong>Sở hữu &amp; Quan hệ:</strong> <em>belong to, own, possess, contain, consist of, include, depend on</em>.</li>" +
            "<li><strong>Cảm xúc &amp; Mong muốn:</strong> <em>prefer, want, need, appreciate, love, hate</em>.</li>" +
            "<li><strong>Ngoại lệ đổi nghĩa:</strong> <em>have</em> (sở hữu: không V-ing) vs. <em>having lunch</em> (hành động: có V-ing); <em>think</em> (cho rằng: không V-ing) vs. <em>thinking about</em> (đang cân nhắc: có V-ing).</li></ul>"
        }
      ],
      "Trong IELTS Writing Task 1, tuyệt đối không viết 'a decline was occurred' hay 'was happened' vì occur và happen là nội động từ."
    )
  });

  addPractice({
    index: 31, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing"],
    unitTitle: U2, sectionName: "Tổng quan Động từ",
    title: "Luyện tập: Phân biệt Stative Verbs & Nội/Ngoại động từ",
    questions: [
      makeDropdownProblem(
        "oer_g_31a", 1,
        "Chọn dạng động từ đúng cho các câu sau:",
        [
          { prompt: "Most economists ___ that renewable investment creates green jobs.", options: ["believe", "are believing", "were believing"], answer: "believe", why: "Believe là động từ trạng thái -> không chia tiếp diễn." },
          { prompt: "The training programme ___ four core modules and a final project.", options: ["consists of", "is consisted of", "is consisting of"], answer: "consists of", why: "Consist of là nội động từ trạng thái -> không chia bị động và không chia tiếp diễn." },
          { prompt: "A sudden drop in coal demand ___ in the third quarter of 2020.", options: ["occurred", "was occurred", "was occurring"], answer: "occurred", why: "Occur là nội động từ, không có thể bị động." },
          { prompt: "I ___ about applying for a postgraduate course in urban design.", options: ["am thinking", "think", "am thought"], answer: "am thinking", why: "Think about = đang cân nhắc (hành động tinh thần tạm thời) -> dùng tiếp diễn." },
          { prompt: "This historical archive ___ to the municipal university.", options: ["belongs", "is belonging", "is belonged"], answer: "belongs", why: "Belong to là nội động từ chỉ sở hữu -> không chia tiếp diễn hay bị động." },
          { prompt: "Despite higher interest rates, consumer spending ___ relatively stable.", options: ["remains", "is remaining", "is remained"], answer: "remains", why: "Remain là liên động từ trạng thái -> chia đơn giản 'remains'." }
        ],
        "Không chia tiếp diễn với stative verbs (believe, belong, consist of, remain); không chia bị động với nội động từ (occur, happen, consist of, belong).",
        "Gặp động từ 'think' hay 'have', hãy xét xem câu đang nói quan điểm/sở hữu (chia đơn) hay hành động đang diễn ra (chia tiếp diễn)."
      )
    ]
  });

  // --- 2. Thì Hiện tại Đơn (item_32 .. item_33) ---
  addTheory({
    index: 32, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Hiện tại Đơn",
    title: "Lý thuyết: Công thức, Cách dùng & Quy tắc -s/-es Hiện tại Đơn",
    notesHtml: makeTheoryHtml(
      "Thì Hiện Tại Đơn (Present Simple)",
      [
        {
          heading: "Công thức & Quy tắc chính tả ngôi thứ 3 số ít",
          body: "<ul><li><strong>Khẳng định:</strong> <em>S + V(bare)</em> (I/You/We/They) · <em>S + V-s/es</em> (He/She/It/N số ít).</li>" +
            "<li><strong>Phủ định / Nghi vấn:</strong> <em>do / does + not + V(bare)</em> · <em>Do / Does + S + V(bare)?</em></li>" +
            "<li><strong>Thêm -es:</strong> động từ tận cùng bằng <em>-s, -sh, -ch, -x, -o, -z</em> (<em>passes, reaches, goes</em>).</li>" +
            "<li><strong>Phụ âm + y &rarr; -ies:</strong> <em>study &rarr; studies, apply &rarr; applies</em> (nhưng nguyên âm + y chỉ thêm -s: <em>plays, stays</em>).</li></ul>"
        },
        {
          heading: "4 Cách dùng trọng tâm trong IELTS",
          body: "<ul><li><strong>Sự thật hiển nhiên &amp; quy luật khoa học:</strong> <em>Water boils at 100 degrees Celsius.</em></li>" +
            "<li><strong>Thói quen, thực trạng hiện nay (Speaking Part 1 &amp; Writing Task 2):</strong> <em>Many urban workers commute by motorbike.</em></li>" +
            "<li><strong>Mô tả biểu đồ KHÔNG có năm hoặc sơ đồ Quy trình (Writing Task 1):</strong> <em>The diagram illustrates how glass bottles are recycled.</em></li>" +
            "<li><strong>Lịch trình cố định:</strong> <em>The morning express train departs at 6:30 a.m.</em></li></ul>"
        }
      ],
      "Trong Writing Task 2, Hiện tại Đơn là thì nền tảng khi phân tích nguyên nhân, hệ quả và quan điểm tổng quát."
    )
  });

  addPractice({
    index: 33, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Hiện tại Đơn",
    title: "Luyện tập: Chia động từ Hiện tại Đơn chuẩn học thuật",
    questions: [
      makeGapfillProblem(
        "oer_g_33a", 1,
        "Chia động từ trong ngoặc ở thì Hiện tại Đơn (lưu ý ngôi số ít và dạng phủ định):",
        [
          { prompt: "The bar chart ___ (compare) household spending across four Asian economies.", answer: "compares", why: "Chủ ngữ số ít 'The bar chart' -> compares." },
          { prompt: "Public libraries ___ (not / charge) residents for borrowing printed books.", answer: "do not charge|don't charge", why: "Chủ ngữ số nhiều 'Public libraries' -> do not / don't charge." },
          { prompt: "Every autumn, migratory birds ___ (fly) south to warmer coastal wetlands.", answer: "fly", why: "Chủ ngữ số nhiều 'migratory birds' -> fly." },
          { prompt: "Excessive screen exposure often ___ (affect) teenagers' sleep quality.", answer: "affects", why: "Chủ ngữ không đếm được 'Excessive screen exposure' -> affects." },
          { prompt: "The university shuttle bus ___ (leave) the main gate every fifteen minutes.", answer: "leaves", why: "Lịch trình cố định + chủ ngữ số ít -> leaves." },
          { prompt: "An effective essay ___ (rely) on clear topic sentences and logical evidence.", answer: "relies", why: "Rely kết thúc bằng phụ âm + y -> relies." }
        ],
        "Ngôi thứ 3 số ít và danh từ không đếm được chia V-s/es; sau do/does luôn dùng động từ nguyên mẫu.",
        "Luôn xác định đúng danh từ chính của chủ ngữ (không bị đánh lừa bởi danh từ số nhiều nằm sau 'of')."
      )
    ]
  });

  // --- 3. Thì Hiện tại Tiếp diễn (item_34 .. item_36) ---
  addTheory({
    index: 34, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Hiện tại Tiếp diễn",
    title: "Lý thuyết: Hiện tại Tiếp diễn & Đối chiếu với Hiện tại Đơn",
    notesHtml: makeTheoryHtml(
      "Thì Hiện Tại Tiếp Diễn (Present Continuous)",
      [
        {
          heading: "Công thức & Quy tắc gấp đôi phụ âm khi thêm -ing",
          body: "<ul><li><strong>Công thức:</strong> <em>am / is / are + V-ing</em>.</li>" +
            "<li><strong>Đổi chính tả:</strong> bỏ <em>-e</em> cuối (<em>make &rarr; making</em>); đổi <em>-ie &rarr; -ying</em> (<em>lie &rarr; lying</em>); gấp đôi phụ âm cuối với từ 1 âm tiết CVC (<em>plan &rarr; planning, stop &rarr; stopping</em>) hoặc trọng âm rơi vào âm tiết cuối (<em>begin &rarr; beginning, prefer &rarr; preferring</em>).</li></ul>"
        },
        {
          heading: "4 Cách dùng chính trong IELTS",
          body: "<ul><li><strong>Hành động đang diễn ra lúc nói / quanh thời điểm hiện tại:</strong> <em>I am currently preparing for the IELTS exam.</em></li>" +
            "<li><strong>Xu hướng đang thay đổi (rất hay dùng trong Writing Task 2 &amp; Speaking Part 3):</strong> <em>Electric vehicles <strong>are becoming</strong> more affordable worldwide.</em></li>" +
            "<li><strong>Tình huống tạm thời:</strong> <em>She usually works in Hue, but she <strong>is staying</strong> in Da Nang this month.</em></li>" +
            "<li><strong>Kế hoạch cá nhân đã chốt sẵn thời gian/địa điểm:</strong> <em>We <strong>are meeting</strong> the project supervisor at 2 p.m. tomorrow.</em></li></ul>"
        }
      ],
      "So sánh nhanh: 'Cities grow fast' (quy luật chung) vs. 'Cities are growing faster than ever' (xu hướng biến đổi đang diễn ra hiện nay)."
    )
  });

  addPractice({
    index: 35, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Hiện tại Tiếp diễn",
    title: "Luyện tập: Phân biệt Hiện tại Đơn và Hiện tại Tiếp diễn",
    questions: [
      makeDropdownProblem(
        "oer_g_35a", 1,
        "Chọn Hiện tại Đơn hoặc Hiện tại Tiếp diễn phù hợp ngữ cảnh:",
        [
          { prompt: "Nowadays, more young professionals ___ to work remotely from coastal towns.", options: ["are choosing", "choose", "are chosen"], answer: "are choosing", why: "Diễn tả xu hướng đang chuyển dịch rõ rệt hiện nay ('Nowadays, more...')." },
          { prompt: "I ___ why the committee delayed the infrastructure proposal.", options: ["do not understand", "am not understanding", "not understand"], answer: "do not understand", why: "Understand là stative verb -> dùng Hiện tại Đơn." },
          { prompt: "My sister usually cycles to school, but this week she ___ the bus due to rain.", options: ["is taking", "takes", "take"], answer: "is taking", why: "Tình huống tạm thời chỉ trong tuần này ('this week')." },
          { prompt: "Carbon dioxide ___ heat in the Earth's lower atmosphere.", options: ["traps", "is trapping", "trap"], answer: "traps", why: "Sự thật khoa học hiển nhiên -> Hiện tại Đơn." },
          { prompt: "Right now, city engineers ___ a new flood barrier along the river.", options: ["are building", "build", "builds"], answer: "are building", why: "Dấu hiệu 'Right now' -> Hiện tại Tiếp diễn." },
          { prompt: "How much ___ a monthly metro pass cost in your city?", options: ["does", "is", "do"], answer: "does", why: "Cost là động từ thường, chủ ngữ số ít -> trợ động từ does." }
        ],
        "Hiện tại Đơn: sự thật, thói quen, stative verbs. Hiện tại Tiếp diễn: đang diễn ra, tạm thời, xu hướng biến đổi.",
        "Tránh viết 'Is it cost...?' — luôn dùng 'Does it cost...?' khi có động từ thường."
      )
    ]
  });

  addPractice({
    index: 36, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U2, sectionName: "Thì Hiện tại Tiếp diễn",
    title: "Luyện tập: Sửa lỗi Hiện tại Đơn/Tiếp diễn & Cấu trúc There is/are",
    questions: [
      makeErrorProblem(
        "oer_g_36a", 1,
        "Sửa các lỗi sai chia thì Hiện tại và cấu trúc There is/are:",
        [
          { prompt: "Many residents ___ that public green spaces need better maintenance.", wrong: "are agreeing", right: "agree", why: "Agree là động từ trạng thái -> không chia tiếp diễn." },
          { prompt: "___ several compelling reasons why urban cycling is gaining popularity.", wrong: "There is", right: "There are", why: "Danh từ đứng sau là 'several compelling reasons' (số nhiều) -> There are." },
          { prompt: "In some rural districts, ___ enough childcare centres for working parents.", wrong: "don't have", right: "there aren't", why: "Diễn tả sự tồn tại trong tiếng Anh dùng 'There is / There are', không dùng 'have' vô chủ ngữ." },
          { prompt: "Online retail ___ rapidly, while small local bookshops face steep rents.", wrong: "expand", right: "is expanding", why: "Xu hướng đang diễn ra với chủ ngữ số ít -> is expanding." },
          { prompt: "She currently ___ a master's degree in environmental engineering.", wrong: "pursue", right: "is pursuing", why: "Dấu hiệu 'currently' -> Hiện tại Tiếp diễn is pursuing." }
        ],
        "Dùng 'There is + N(ít/U)' và 'There are + N(nhiều)' thay cho lỗi dịch từng chữ 'In Vietnam have...'; không chia tiếp diễn với stative verbs.",
        "Trong IELTS Writing, 'There is/are' chuẩn xác sẽ thay thế hoàn toàn lỗi 'In my city has many parks'."
      )
    ]
  });

  // --- 4. Thì Quá khứ Đơn (item_37 .. item_38) ---
  addTheory({
    index: 37, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Quá khứ Đơn",
    title: "Lý thuyết: Quá khứ Đơn, Động từ Bất quy tắc & Used to",
    notesHtml: makeTheoryHtml(
      "Thì Quá Khứ Đơn (Past Simple) & Cấu Trúc Used To",
      [
        {
          heading: "Công thức & Dấu hiệu nhận biết",
          body: "<ul><li><strong>Khẳng định:</strong> <em>S + V2 / V-ed</em> (riêng <em>to be</em>: <em>was / were</em>).</li>" +
            "<li><strong>Phủ định / Nghi vấn:</strong> <em>S + did not (didn't) + V(bare)</em> · <em>Did + S + V(bare)?</em></li>" +
            "<li><strong>Dấu hiệu bắt buộc dùng Quá khứ Đơn:</strong> <em>yesterday, last year, in 2010, two decades ago, between 1995 and 2005, when I was a child</em>.</li></ul>"
        },
        {
          heading: "Động từ Bất quy tắc hay ra nhất IELTS Task 1 & Cấu trúc Used to",
          body: "<ul><li><strong>Task 1:</strong> <em>rise &rarr; rose</em> · <em>fall &rarr; fell</em> · <em>grow &rarr; grew</em> · <em>spend &rarr; spent</em> · <em>begin &rarr; began</em> · <em>choose &rarr; chose</em> · <em>see &rarr; saw</em> · <em>lead &rarr; led</em>.</li>" +
            "<li><strong>Used to + V(bare):</strong> thói quen/trạng thái trong quá khứ nhưng <strong>nay không còn nữa</strong> (<em>People <strong>used to read</strong> printed maps before GPS</em>). Phủ định: <em>didn't use to + V</em>.</li>" +
            "<li><strong>Phân biệt:</strong> <em>be / get used to + V-ing/N</em> = quen với việc gì ở hiện tại/quá khứ (khác hẳn <em>used to + V</em>).</li></ul>"
        }
      ],
      "Khi biểu đồ IELTS Task 1 ghi năm đã khép lại (ví dụ 2000–2020), toàn bộ bài mô tả phải chia nhất quán ở Quá khứ Đơn (hoặc Quá khứ Hoàn thành cho mốc 'by 2020')."
    )
  });

  addPractice({
    index: 38, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Quá khứ Đơn",
    title: "Luyện tập: Chia Quá khứ Đơn cho Số liệu Task 1 & Kể chuyện Speaking",
    questions: [
      makeGapfillProblem(
        "oer_g_38a", 1,
        "Chia động từ trong ngoặc sang thì Quá khứ Đơn chính xác:",
        [
          { prompt: "Between 2005 and 2015, wind electricity output ___ (rise) fourfold.", answer: "rose", why: "Quá khứ bất quy tắc của rise là rose (không phải rised)." },
          { prompt: "Household spending on print newspapers ___ (fall) steadily after 2010.", answer: "fell", why: "Quá khứ bất quy tắc của fall là fell." },
          { prompt: "Local commuters ___ (not / have) access to a subway line before 2018.", answer: "did not have|didn't have", why: "Phủ định Quá khứ Đơn: did not / didn't + V(bare)." },
          { prompt: "The municipality ___ (spend) 40 million dollars upgrading coastal bridges in 2019.", answer: "spent", why: "Quá khứ của spend là spent." },
          { prompt: "Three decades ago, families ___ (use) to write letters instead of sending emails.", answer: "used", why: "Thói quen quá khứ nay không còn: used to + V." },
          { prompt: "When the factory ___ (begin) using solar roofs, utility bills dropped immediately.", answer: "began", why: "Quá khứ của begin là began." }
        ],
        "Thuộc lòng dạng V2 bất quy tắc tần suất cao trong Task 1: rise -> rose, fall -> fell, spend -> spent, begin -> began, grow -> grew.",
        "Tránh lỗi 'didn't went' hay 'didn't rose' — sau did/didn't, động từ luôn trở về nguyên mẫu."
      )
    ]
  });

  // --- 5. Thì Quá khứ Tiếp diễn (item_39 .. item_41) ---
  addTheory({
    index: 39, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking"],
    unitTitle: U2, sectionName: "Thì Quá khứ Tiếp diễn",
    title: "Lý thuyết: Quá khứ Tiếp diễn & Kết hợp When / While",
    notesHtml: makeTheoryHtml(
      "Thì Quá Khứ Tiếp Diễn (Past Continuous) & Mạch Kể Chuyện",
      [
        {
          heading: "Công thức & 3 Tình huống sử dụng chính",
          body: "<ul><li><strong>Công thức:</strong> <em>was / were + V-ing</em>.</li>" +
            "<li><strong>1. Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ:</strong> <em>At 9 p.m. last night, I <strong>was revising</strong> my speaking notes.</em></li>" +
            "<li><strong>2. Hành động nền đang diễn ra thì bị hành động khác cắt ngang:</strong> <em>While we <strong>were walking</strong> through the old quarter, a sudden storm <strong>broke out</strong>.</em></li>" +
            "<li><strong>3. Hai hành động diễn ra song song trong quá khứ:</strong> <em>While the lecturer <strong>was explaining</strong> the chart, students <strong>were taking</strong> notes.</em></li></ul>"
        },
        {
          heading: "Phân biệt nhanh When vs. While",
          body: "<ul><li><strong>While + QKTD (hành động dài làm nền)</strong>, <em>S + QKĐ (hành động ngắn xen vào)</em>.</li>" +
            "<li><strong>When + QKĐ (hành động xen vào)</strong>, <em>S + QKTD (hành động đang diễn ra)</em>.</li></ul>"
        }
      ],
      "Trong IELTS Speaking Part 2 (kể lại một kỷ niệm), dùng Quá khứ Tiếp diễn để mở bối cảnh câu chuyện giúp bài nói tự nhiên và giàu ngữ pháp hơn."
    )
  });

  addPractice({
    index: 40, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking"],
    unitTitle: U2, sectionName: "Thì Quá khứ Tiếp diễn",
    title: "Luyện tập: Kết hợp Quá khứ Đơn & Quá khứ Tiếp diễn",
    questions: [
      makeDropdownProblem(
        "oer_g_40a", 1,
        "Chọn đúng thì Quá khứ Đơn hoặc Quá khứ Tiếp diễn:",
        [
          { prompt: "While I ___ for the morning ferry, I met a former university classmate.", options: ["was waiting", "waited", "am waiting"], answer: "was waiting", why: "Hành động nền đang diễn ra sau 'While' -> Quá khứ Tiếp diễn." },
          { prompt: "The fire alarm ___ while the students were taking their mock test.", options: ["rang", "was ringing", "rings"], answer: "rang", why: "Hành động ngắn bất ngờ cắt ngang -> Quá khứ Đơn (rang)." },
          { prompt: "At this time yesterday, the volunteers ___ trees along the riverbank.", options: ["were planting", "planted", "have planted"], answer: "were planting", why: "Mốc giờ cụ thể trong quá khứ ('At this time yesterday') -> QKTD." },
          { prompt: "While the engineers were testing the turbine, the analysts ___ the output data.", options: ["were recording", "recorded", "record"], answer: "were recording", why: "Hai hành động dài diễn ra song song -> cả hai dùng QKTD." },
          { prompt: "I dropped my notebook as I ___ off the crowded tram.", options: ["was getting", "got", "get"], answer: "was getting", why: "Hành động đang diễn ra lúc làm rơi sổ -> was getting." }
        ],
        "Hành động đang diễn ra làm nền chia was/were + V-ing; hành động ngắn bất ngờ cắt ngang chia Quá khứ Đơn (V2/ed).",
        "Gặp động từ trạng thái (know, want, understand) trong ngữ cảnh quá khứ, vẫn chia Quá khứ Đơn chứ không chia QKTD."
      )
    ]
  });

  addPractice({
    index: 41, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking", "Mistakes"],
    unitTitle: U2, sectionName: "Thì Quá khứ Tiếp diễn",
    title: "Luyện tập: Tổng ôn Động từ & 4 Thì Cơ bản (Hiện tại – Quá khứ)",
    questions: [
      makeErrorProblem(
        "oer_g_41a", 1,
        "Rà soát và sửa lỗi chia thì trong đoạn câu tổng ôn 4 thì cơ bản:",
        [
          { prompt: "Between 2000 and 2010, railway ticket prices ___ sharply across Europe.", wrong: "rised", right: "rose", why: "Quá khứ bất quy tắc của rise là rose." },
          { prompt: "Nowadays, online courses ___ millions of adult learners to retrain.", wrong: "are enable", right: "enable", why: "Không ghép 'are' với động từ nguyên mẫu 'enable'; dùng 'enable' (hoặc 'are enabling')." },
          { prompt: "When the power cut occurred, the lab team ___ an important experiment.", wrong: "conducted", right: "was conducting", why: "Hành động đang diễn ra lúc mất điện -> was conducting." },
          { prompt: "She didn't ___ to drink coffee, but now she drinks two cups daily.", wrong: "used", right: "use", why: "Sau trợ động từ didn't dùng nguyên mẫu 'use' (didn't use to)." },
          { prompt: "Most citizens ___ that cleaner streets improve community wellbeing.", wrong: "are knowing", right: "know", why: "Know là động từ trạng thái -> không chia tiếp diễn." }
        ],
        "Không ghép to be + V nguyên mẫu (are enable); nhớ 'didn't use to'; dùng đúng V2 bất quy tắc và stative verbs.",
        "Hoàn thành Mốc 1 Ngữ pháp (item_1..41): bạn đã vững chắc Từ loại + 4 thì Hiện tại & Quá khứ!"
      )
    ]
  });

  // --- 6. Thì Hiện tại Hoàn thành (item_42 .. item_44) ---
  addTheory({
    index: 42, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Hiện tại Hoàn thành",
    title: "Lý thuyết: Hiện tại Hoàn thành & Đối chiếu với Quá khứ Đơn",
    notesHtml: makeTheoryHtml(
      "Thì Hiện Tại Hoàn Thành (Present Perfect) vs. Quá Khứ Đơn",
      [
        {
          heading: "Công thức & 4 Chức năng cốt lõi",
          body: "<ul><li><strong>Công thức:</strong> <em>have / has + V3/ed</em>.</li>" +
            "<li><strong>1. Bắt đầu trong quá khứ và kéo dài tới hiện tại:</strong> <em>since + mốc thời gian</em> (<em>since 2015</em>) · <em>for + khoảng thời gian</em> (<em>for ten years</em>).</li>" +
            "<li><strong>2. Trải nghiệm sống (không nêu rõ thời điểm):</strong> <em>ever, never, twice, several times</em>.</li>" +
            "<li><strong>3. Hành động vừa xảy ra / có kết quả thấy rõ ở hiện tại:</strong> <em>just, already, yet, recently, so far, over the past decade</em>.</li>" +
            "<li><strong>4. Xu hướng từ quá khứ đến nay (IELTS Writing Task 2 mở bài):</strong> <em>In recent decades, remote work <strong>has reshaped</strong> office culture.</em></li></ul>"
        },
        {
          heading: "Đối chiếu dứt khoát: Present Perfect vs. Past Simple",
          body: "<table><thead><tr><th>Present Perfect (have/has + V3)</th><th>Past Simple (V2/ed)</th></tr></thead><tbody>" +
            "<tr><td>Khoảng thời gian <strong>chưa khép lại</strong>: <em>since 2018, over the last five years, so far, recently</em></td><td>Mốc thời gian <strong>đã chấm dứt</strong>: <em>in 2018, yesterday, last month, five years ago</em></td></tr>" +
            "<tr><td>Nhấn mạnh kết quả còn ảnh hưởng đến hôm nay</td><td>Chỉ kể lại sự kiện đã khép lại trong quá khứ</td></tr></tbody></table>"
        }
      ],
      "TUYỆT ĐỐI KHÔNG dùng Hiện tại Hoàn thành với mốc thời gian quá khứ đã đóng kín như 'in 2015' hay 'last year'!"
    )
  });

  addPractice({
    index: 43, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Hiện tại Hoàn thành",
    title: "Luyện tập: Chia Hiện tại Hoàn thành với since, for, already, yet",
    questions: [
      makeGapfillProblem(
        "oer_g_43a", 1,
        "Hoàn thành câu với Hiện tại Hoàn thành hoặc giới từ thời gian (since / for / yet / already):",
        [
          { prompt: "Urban air monitoring ___ (become) far more accurate over the past decade.", answer: "has become", why: "'Over the past decade' nối quá khứ với hiện tại -> has become." },
          { prompt: "The coastal university has offered free online courses ___ 2019.", answer: "since", why: "2019 là mốc thời gian bắt đầu -> since." },
          { prompt: "Solar battery prices ___ (drop) dramatically in recent years.", answer: "have dropped", why: "Chủ ngữ số nhiều 'prices' + 'in recent years' -> have dropped." },
          { prompt: "She has worked as an environmental consultant ___ more than eight years.", answer: "for", why: "'more than eight years' là khoảng thời gian -> for." },
          { prompt: "The council has not approved the new stadium budget ___.", answer: "yet", why: "Cuối câu phủ định Hiện tại Hoàn thành dùng 'yet'." },
          { prompt: "Several Nordic nations ___ (achieve) high recycling rates so far.", answer: "have achieved", why: "Dấu hiệu 'so far' -> have achieved." }
        ],
        "Dùng have/has + V3 với since (+ mốc), for (+ khoảng), over the past decade, in recent years, so far, yet (cuối câu phủ định/nghi vấn).",
        "Cụm mở bài kinh điển Writing Task 2: 'In recent years, X has become increasingly prevalent...'"
      )
    ]
  });

  addPractice({
    index: 44, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U2, sectionName: "Thì Hiện tại Hoàn thành",
    title: "Luyện tập: Phân biệt Present Perfect vs. Past Simple",
    questions: [
      makeDropdownProblem(
        "oer_g_44a", 1,
        "Chọn đúng thì Present Perfect hay Past Simple dựa vào dấu hiệu thời gian:",
        [
          { prompt: "The city ___ its first electric bus fleet in 2017.", options: ["launched", "has launched", "had launched"], answer: "launched", why: "Mốc quá khứ cụ thể 'in 2017' -> Past Simple." },
          { prompt: "Since 2017, electric buses ___ noise pollution along major avenues.", options: ["have reduced", "reduced", "reduce"], answer: "have reduced", why: "'Since 2017' kéo dài tới hiện tại -> Present Perfect." },
          { prompt: "Two years ago, our department ___ an open-access digital library.", options: ["created", "has created", "creates"], answer: "created", why: "Có 'ago' luôn dùng Past Simple." },
          { prompt: "Up to now, over 40,000 learners ___ the free grammar course.", options: ["have completed", "completed", "complete"], answer: "have completed", why: "'Up to now' nối tới hiện tại -> Present Perfect." },
          { prompt: "Did you visit the maritime museum when you ___ in Sydney last summer?", options: ["were", "have been", "are"], answer: "were", why: "Có 'last summer' -> Past Simple 'were'." },
          { prompt: "Advances in medicine ___ average life expectancy worldwide.", options: ["have extended", "extended in 1990", "extending"], answer: "have extended", why: "Sự thay đổi kéo dài đến hiện tại, không nêu mốc quá khứ đóng -> Present Perfect." }
        ],
        "Mốc thời gian đã đóng (in 2017, two years ago, last summer) -> Past Simple; khoảng mở tới hiện tại (since 2017, up to now, recently) -> Present Perfect.",
        "Phân biệt cặp 'has gone to' (đã đi và chưa về) vs. 'has been to' (đã từng tới và về rồi)."
      )
    ]
  });

  // --- 7. Thì Hiện tại Hoàn thành Tiếp diễn (item_45 .. item_47) ---
  addTheory({
    index: 45, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking", "Writing"],
    unitTitle: U2, sectionName: "Thì Hiện tại Hoàn thành Tiếp diễn",
    title: "Lý thuyết: Hiện tại Hoàn thành Tiếp diễn vs. Hiện tại Hoàn thành",
    notesHtml: makeTheoryHtml(
      "Thì Hiện Tại Hoàn Thành Tiếp Diễn (Present Perfect Continuous)",
      [
        {
          heading: "Công thức & So sánh trực tiếp với Hiện tại Hoàn thành",
          body: "<table><thead><tr><th>Tiêu chí</th><th>HTHT Tiếp diễn (have/has been + V-ing)</th><th>HTHT Đơn (have/has + V3)</th></tr></thead><tbody>" +
            "<tr><td>Trọng tâm</td><td>Nhấn mạnh <strong>quá trình liên tục, thời lượng</strong> (<em>How long?</em>)</td><td>Nhấn mạnh <strong>kết quả, số lượng hoàn tất</strong> (<em>How many / How much?</em>)</td></tr>" +
            "<tr><td>Ví dụ đối chiếu</td><td><em>She <strong>has been writing</strong> essays all morning.</em> (nhấn quá trình)</td><td><em>She <strong>has written</strong> three essays this week.</em> (nhấn số lượng = 3)</td></tr>" +
            "<tr><td>Động từ trạng thái</td><td>KHÔNG dùng với <em>know, own, belong, believe</em></td><td>LUÔN dùng HTHT Đơn (<em>I <strong>have known</strong> him for ten years</em>)</td></tr></tbody></table>"
        }
      ],
      "Trong IELTS Speaking Part 1 ('How long have you been studying English?'), trả lời bằng Present Perfect Continuous ('I have been learning English for...') ghi điểm tự nhiên rất cao."
    )
  });

  addPractice({
    index: 46, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking"],
    unitTitle: U2, sectionName: "Thì Hiện tại Hoàn thành Tiếp diễn",
    title: "Luyện tập: Chọn HTHT Đơn hay HTHT Tiếp diễn",
    questions: [
      makeDropdownProblem(
        "oer_g_46a", 1,
        "Chọn thì thích hợp giữa Present Perfect và Present Perfect Continuous:",
        [
          { prompt: "Marine biologists ___ coral recovery in this bay for six consecutive months.", options: ["have been monitoring", "have monitored three", "are monitoring since"], answer: "have been monitoring", why: "Nhấn mạnh quá trình liên tục suốt 6 tháng -> Present Perfect Continuous." },
          { prompt: "So far this year, the team ___ four peer-reviewed articles.", options: ["has published", "has been publishing", "published"], answer: "has published", why: "Có số lượng kết quả cụ thể ('four articles') -> Present Perfect." },
          { prompt: "I ___ my university mentor since my first semester.", options: ["have known", "have been knowing", "knew"], answer: "have known", why: "Know là động từ trạng thái -> chỉ dùng Present Perfect." },
          { prompt: "The streets are wet because it ___ heavily all afternoon.", options: ["has been raining", "has rained", "rained"], answer: "has been raining", why: "Hành động diễn ra liên tục suốt buổi chiều để lại dấu vết hiện tại -> has been raining." },
          { prompt: "How many pages of the report ___ you read so far?", options: ["have", "have been", "did"], answer: "have", why: "Câu hỏi 'How many' hỏi kết quả -> Present Perfect (have you read)." }
        ],
        "How long / all morning / liên tục -> have/has been + V-ing; How many / số lượng cụ thể / stative verbs -> have/has + V3.",
        "Một số động từ chỉ cư trú/nghề nghiệp (live, work, teach) có thể dùng cả hai thì với nghĩa gần tương đương."
      )
    ]
  });

  addPractice({
    index: 47, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U2, sectionName: "Thì Hiện tại Hoàn thành Tiếp diễn",
    title: "Luyện tập: Điền động từ & Sửa lỗi nhóm Hiện tại Hoàn thành",
    questions: [
      makeGapfillProblem(
        "oer_g_47a", 1,
        "Chia động từ trong ngoặc ở HTHT hoặc HTHT Tiếp diễn cho phù hợp:",
        [
          { prompt: "Local volunteers ___ (plant) native mangroves along the coast all week.", answer: "have been planting", why: "Quá trình liên tục 'all week' -> have been planting." },
          { prompt: "They ___ (already / plant) more than two thousand saplings.", answer: "have already planted", why: "Nhấn mạnh kết quả số lượng cụ thể (2,000 cây) -> have already planted." },
          { prompt: "How long ___ (you / wait) for the airport shuttle?", answer: "have you been waiting", why: "Hỏi thời lượng hành động đang kéo dài -> have you been waiting." },
          { prompt: "This family ___ (own) the community bookshop since 1985.", answer: "has owned", why: "Own là động từ trạng thái -> has owned." },
          { prompt: "Scientists ___ (not / find) a low-cost replacement for aviation fuel yet.", answer: "have not found|haven't found", why: "Phủ định có 'yet' -> have not / haven't found." }
        ],
        "Kiểm tra hai điều kiện trước khi chọn V-ing: (1) Có phải stative verb không? (2) Câu đang hỏi quá trình (all week / how long) hay số lượng hoàn tất?",
        "Đừng quên trợ động từ 'been' trong công thức have/has + been + V-ing."
      )
    ]
  });

  // --- 8. Thì Quá khứ Hoàn thành (item_48 .. item_50) ---
  addTheory({
    index: 48, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Quá khứ Hoàn thành",
    title: "Lý thuyết: Quá khứ Hoàn thành — Trục thời gian Trước quá khứ",
    notesHtml: makeTheoryHtml(
      "Thì Quá Khứ Hoàn Thành (Past Perfect: had + V3/ed)",
      [
        {
          heading: "Nguyên tắc trục thời gian 'Quá khứ của Quá khứ'",
          body: "<ul><li><strong>Công thức:</strong> <em>S + had + V3/ed</em> (phủ định: <em>hadn't + V3/ed</em>).</li>" +
            "<li><strong>Cách dùng cốt lõi:</strong> Diễn tả hành động xảy ra và hoàn tất <strong>TRƯỚC</strong> một hành động hoặc thời điểm khác trong quá khứ.<br><em>Xảy ra trước &rarr; <strong>had + V3</strong></em> · <em>Xảy ra sau &rarr; <strong>Quá khứ Đơn (V2/ed)</strong></em>.</li>" +
            "<li><strong>Liên từ &amp; mốc thường gặp:</strong> <em>by the time + QKĐ, before + QKĐ, after + QKHT, by + năm quá khứ (by 2010)</em>.</li></ul>"
        },
        {
          heading: "Ứng dụng ăn điểm IELTS Writing Task 1 & Speaking",
          body: "<ul><li><strong>Task 1:</strong> <em>By 2015, solar capacity <strong>had overtaken</strong> coal in three regions.</em></li>" +
            "<li><strong>Speaking Part 2:</strong> <em>Before I moved to Hanoi, I <strong>had never lived</strong> away from my parents.</em></li></ul>"
        }
      ],
      "Gặp 'By + năm trong quá khứ' (ví dụ By 2010), dùng Past Perfect (had + V3) sẽ diễn đạt cực kỳ chính xác mốc hoàn tất trước năm đó."
    )
  });

  addPractice({
    index: 49, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking", "Writing"],
    unitTitle: U2, sectionName: "Thì Quá khứ Hoàn thành",
    title: "Luyện tập: Phối hợp Quá khứ Hoàn thành và Quá khứ Đơn",
    questions: [
      makeDropdownProblem(
        "oer_g_49a", 1,
        "Chọn đúng thì Quá khứ Đơn hoặc Quá khứ Hoàn thành theo thứ tự thời gian:",
        [
          { prompt: "By the time the train arrived, most passengers ___ their tickets online.", options: ["had booked", "booked", "have booked"], answer: "had booked", why: "Đặt vé xảy ra TRƯỚC lúc tàu đến -> had booked." },
          { prompt: "After the council ___ pedestrian lanes, downtown shops saw more foot traffic.", options: ["had built", "builds", "has built"], answer: "had built", why: "Xây làn đi bộ xảy ra trước kết quả lượng khách tăng -> had built." },
          { prompt: "She felt nervous during the interview because she ___ abroad before.", options: ["had never worked", "never works", "has never worked"], answer: "had never worked", why: "Kinh nghiệm tính tới trước buổi phỏng vấn trong quá khứ -> had never worked." },
          { prompt: "When I reached the lecture hall, the keynote speaker ___ already started.", options: ["had", "has", "was"], answer: "had", why: "Diễn giả đã bắt đầu trước khi tôi tới -> had already started." },
          { prompt: "Once the students had submitted their drafts, the tutor ___ individual feedback.", options: ["provided", "had provided", "provides"], answer: "provided", why: "Hành động xảy ra sau (nhận xét) chia Quá khứ Đơn -> provided." }
        ],
        "Luôn xác định sự kiện nào xảy ra trước (had + V3) và sự kiện nào xảy ra sau (V2/ed).",
        "Không dùng 'has/have + V3' trong câu chuyện đã nằm hoàn toàn ở mốc quá khứ."
      )
    ]
  });

  addPractice({
    index: 50, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing"],
    unitTitle: U2, sectionName: "Thì Quá khứ Hoàn thành",
    title: "Luyện tập: Mô tả mốc 'By + năm quá khứ' trong IELTS Task 1",
    questions: [
      makeGapfillProblem(
        "oer_g_50a", 1,
        "Chia động từ trong ngoặc ở Quá khứ Hoàn thành để hoàn thành câu IELTS Task 1:",
        [
          { prompt: "By 2010, mobile phone ownership ___ (reach) nearly 85% of adult residents.", answer: "had reached", why: "Mốc 'By 2010' trong quá khứ -> had reached." },
          { prompt: "By the end of the decade, public library loans ___ (fall) by a quarter.", answer: "had fallen", why: "V3 của fall là fallen -> had fallen." },
          { prompt: "Before the bridge opened in 2014, ferry ridership ___ (grow) to 12,000 daily trips.", answer: "had grown", why: "V3 của grow là grown -> had grown." },
          { prompt: "By 2018, renewable sources ___ (overtake) oil as the second largest fuel.", answer: "had overtaken", why: "V3 của overtake là overtaken -> had overtaken." },
          { prompt: "By the time the census concluded, the suburban population ___ (double).", answer: "had doubled", why: "Hoàn tất trước thời điểm cuộc điều tra kết thúc -> had doubled." }
        ],
        "Cấu trúc 'By + năm quá khứ, S + had + V3/ed' giúp đa dạng hóa thì trong bài IELTS Writing Task 1 thay vì chỉ lặp lại Quá khứ Đơn.",
        "Thuộc kỹ phân từ V3: fall -> fallen, grow -> grown, rise -> risen, overtake -> overtaken."
      )
    ]
  });

  // --- 9. Thì Quá khứ Hoàn thành Tiếp diễn (item_51 .. item_52) ---
  addTheory({
    index: 51, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking"],
    unitTitle: U2, sectionName: "Thì Quá khứ Hoàn thành Tiếp diễn",
    title: "Lý thuyết: Quá khứ Hoàn thành Tiếp diễn (had been + V-ing)",
    notesHtml: makeTheoryHtml(
      "Thì Quá Khứ Hoàn Thành Tiếp Diễn (Past Perfect Continuous)",
      [
        {
          heading: "Công thức & Điểm khác biệt với QKHT Đơn",
          body: "<ul><li><strong>Công thức:</strong> <em>S + had been + V-ing</em>.</li>" +
            "<li><strong>Cách dùng 1 (Nhấn thời lượng trước mốc quá khứ):</strong> <em>They <strong>had been researching</strong> the vaccine for four years before it won approval.</em></li>" +
            "<li><strong>Cách dùng 2 (Nguyên nhân của trạng thái quá khứ):</strong> <em>The runners were exhausted because they <strong>had been training</strong> in humid heat.</em></li>" +
            "<li><strong>Phân biệt với QKTD:</strong> QKTD (<em>was waiting</em>) chỉ tả hành động đang diễn ra tại mốc đó; QKHTTD (<em>had been waiting for an hour</em>) nhấn mạnh khoảng thời gian đã kéo dài <strong>từ trước đó cho đến mốc quá khứ</strong>.</li></ul>"
        }
      ],
      "Gặp 'for + khoảng thời gian' đi cùng mốc sự kiện trong quá khứ (before / when + QKĐ), hãy ưu tiên had been + V-ing."
    )
  });

  addPractice({
    index: 52, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking"],
    unitTitle: U2, sectionName: "Thì Quá khứ Hoàn thành Tiếp diễn",
    title: "Luyện tập: Chia Quá khứ Hoàn thành & Quá khứ Hoàn thành Tiếp diễn",
    questions: [
      makeGapfillProblem(
        "oer_g_52a", 1,
        "Chia động từ trong ngoặc sang Quá khứ Hoàn thành Tiếp diễn (had been + V-ing):",
        [
          { prompt: "The commuters were frustrated because they ___ (wait) for forty minutes in the rain.", answer: "had been waiting", why: "Nguyên nhân kéo dài trước trạng thái 'were frustrated' -> had been waiting." },
          { prompt: "She ___ (study) architecture for three years before she won the exchange grant.", answer: "had been studying", why: "Thời lượng 3 năm trước mốc 'won' -> had been studying." },
          { prompt: "His eyes were tired because he ___ (read) microfilm archives all afternoon.", answer: "had been reading", why: "Quá trình kéo dài suốt buổi chiều trước khi mỏi mắt -> had been reading." },
          { prompt: "How long ___ (the engineers / test) the bridge before it opened?", answer: "had the engineers been testing", why: "Câu hỏi thời lượng trước mốc quá khứ -> had the engineers been testing." },
          { prompt: "They ___ (not / pay) close attention, so they missed the platform announcement.", answer: "had not been paying|hadn't been paying", why: "Phủ định quá trình kéo dài trước lúc lỡ thông báo." }
        ],
        "Had been + V-ing diễn tả quá trình liên tục kéo dài đến một mốc trong quá khứ (hoặc vừa chấm dứt để lại dấu vết ở quá khứ).",
        "Nhớ rằng động từ trạng thái (know, belong) vẫn chia Quá khứ Hoàn thành Đơn (had known), không chia had been knowing."
      )
    ]
  });

  // --- 10. Tương lai Đơn & Tương lai Gần (item_53 .. item_55) ---
  addTheory({
    index: 53, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking", "Writing"],
    unitTitle: U2, sectionName: "Thì Tương lai Đơn & Tương lai Gần",
    title: "Lý thuyết: Phân biệt Will, Be going to & Hiện tại Tiếp diễn cho Tương lai",
    notesHtml: makeTheoryHtml(
      "Phân Biệt Will, Be Going To & Hiện Tại Tiếp Diễn Cho Tương Lai",
      [
        {
          heading: "Bảng so sánh 3 cấu trúc tương lai cốt lõi",
          body: "<table><thead><tr><th>Cấu trúc</th><th>Tình huống dùng chính</th><th>Ví dụ chuẩn</th></tr></thead><tbody>" +
            "<tr><td><strong>Will + V</strong></td><td>Quyết định tức thì ngay lúc nói; lời hứa/đề nghị; dự đoán theo quan điểm cá nhân (<em>I think, probably</em>)</td><td><em>The phone is ringing — I<strong>'ll answer</strong> it.</em><br><em>Electric cars <strong>will probably dominate</strong> sales.</em></td></tr>" +
            "<tr><td><strong>Be going to + V</strong></td><td>Kế hoạch/ý định đã chuẩn bị từ trước; dự đoán có <strong>bằng chứng thấy rõ ở hiện tại</strong></td><td><em>Look at those dark clouds — it <strong>is going to rain</strong>.</em><br><em>The council <strong>is going to renovate</strong> the library.</em></td></tr>" +
            "<tr><td><strong>Present Continuous</strong></td><td>Lịch hẹn/sắp xếp cố định đã chốt thời gian, địa điểm hoặc vé</td><td><em>We <strong>are flying</strong> to Da Nang at 7 a.m. tomorrow.</em></td></tr></tbody></table>"
        },
        {
          heading: "Quy tắc vàng trong Mệnh đề Thời gian & Điều kiện",
          body: "<p>Sau các liên từ <em>when, as soon as, until, before, after, by the time, if, unless</em> chỉ tương lai, <strong>KHÔNG dùng will</strong> — dùng thì <strong>Hiện tại Đơn</strong> (hoặc Hiện tại Hoàn thành).</p>" +
            "<ul><li>Đúng: <em>I will email you <strong>as soon as the results arrive</strong>.</em> (Sai: <em>...as soon as the results will arrive</em>).</li></ul>"
        }
      ],
      "Trong IELTS Speaking Part 3 (dự đoán tương lai), kết hợp will / may / might với trạng từ mức độ (definitely, probably, likely) tạo độ tự nhiên rất cao."
    )
  });

  addPractice({
    index: 54, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking"],
    unitTitle: U2, sectionName: "Thì Tương lai Đơn & Tương lai Gần",
    title: "Luyện tập: Chọn Will, Be going to hay Hiện tại Đơn",
    questions: [
      makeDropdownProblem(
        "oer_g_54a", 1,
        "Chọn hình thức tương lai phù hợp nhất với từng ngữ cảnh:",
        [
          { prompt: "Your bag looks really heavy. Wait a moment — I ___ carry it for you.", options: ["will", "am going to", "am carrying"], answer: "will", why: "Đề nghị giúp đỡ / quyết định tức thì ngay lúc nói -> will." },
          { prompt: "Look at the steep rise in fuel prices — airfares ___ increase this summer.", options: ["are going to", "will probably have", "increase"], answer: "are going to", why: "Dự đoán dựa trên bằng chứng rõ ràng ở hiện tại -> are going to." },
          { prompt: "We will launch the mobile app as soon as the final test ___.", options: ["finishes", "will finish", "finished"], answer: "finishes", why: "Trong mệnh đề thời gian sau 'as soon as' dùng Hiện tại Đơn, không dùng will." },
          { prompt: "Next semester, I ___ enrol in an evening data analysis workshop; I've already paid the fee.", options: ["am going to", "will suddenly", "enrols"], answer: "am going to", why: "Dự định đã chuẩn bị và lên kế hoạch từ trước -> am going to." },
          { prompt: "I promise I ___ send you the revised summary before noon.", options: ["will", "am going to", "sent"], answer: "will", why: "Lời hứa ('I promise') luôn dùng will." }
        ],
        "Will cho quyết định tức thì/lời hứa; be going to cho kế hoạch sẵn/dự đoán có bằng chứng; Hiện tại Đơn trong mệnh đề thời gian (when, as soon as, until).",
        "Gặp 'Look at...' kèm dấu hiệu hiện tại hầu như luôn chọn 'be going to'."
      )
    ]
  });

  addPractice({
    index: 55, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Thì Tương lai Đơn & Tương lai Gần",
    title: "Luyện tập: Vị trí Trạng từ Dự đoán & Mệnh đề Thời gian Tương lai",
    questions: [
      makeErrorProblem(
        "oer_g_55a", 1,
        "Sửa các lỗi sai vị trí trạng từ dự đoán và lỗi dùng will trong mệnh đề thời gian:",
        [
          { prompt: "Printed textbooks ___ disappear completely in the next decade.", wrong: "won't probably", right: "probably won't", why: "Trong câu phủ định, probably/definitely đặt TRƯỚC won't (probably won't)." },
          { prompt: "The train will depart as soon as all passengers ___ on board.", wrong: "will get", right: "get", why: "Sau 'as soon as' không dùng will -> dùng Hiện tại Đơn 'get'." },
          { prompt: "Remote working ___ remain popular among software engineers.", wrong: "definitely will", right: "will definitely", why: "Trong câu khẳng định, trạng từ đứng SAU will (will definitely)." },
          { prompt: "Wait in the lobby until the coordinator ___ your name.", wrong: "will call", right: "calls", why: "Sau 'until' chỉ tương lai dùng Hiện tại Đơn 'calls'." },
          { prompt: "Scientists ___ find cleaner battery materials within ten years.", wrong: "probably will", right: "will probably", why: "Khẳng định: will + probably/definitely + V." }
        ],
        "Vị trí trạng từ chắc chắn: Khẳng định -> will definitely/probably + V; Phủ định -> definitely/probably + won't + V.",
        "Luôn đặt 'probably / definitely' trước 'won't' (probably won't) nhưng sau 'will' (will probably)."
      )
    ]
  });

  // --- 11. Tương lai Tiếp diễn, Tương lai Hoàn thành & Dự báo (item_56 .. item_59) ---
  addTheory({
    index: 56, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Tương lai Tiếp diễn & Tương lai Hoàn thành",
    title: "Lý thuyết: Tương lai Tiếp diễn & Tương lai Hoàn thành",
    notesHtml: makeTheoryHtml(
      "Tương Lai Tiếp Diễn (will be V-ing) & Tương Lai Hoàn Thành (will have V3)",
      [
        {
          heading: "So sánh công thức và dấu hiệu nhận biết",
          body: "<table><thead><tr><th>Thì</th><th>Công thức</th><th>Dấu hiệu &amp; Cách dùng</th></tr></thead><tbody>" +
            "<tr><td><strong>Tương lai Tiếp diễn</strong></td><td><em>will be + V-ing</em></td><td>Hành động <strong>đang diễn ra</strong> tại một thời điểm tương lai: <em>at this time tomorrow, at 10 a.m. next Monday, in ten years' time</em>.<br>Ví dụ: <em>At 9 a.m. tomorrow, candidates <strong>will be taking</strong> the Listening test.</em></td></tr>" +
            "<tr><td><strong>Tương lai Hoàn thành</strong></td><td><em>will have + V3/ed</em></td><td>Hành động <strong>hoàn tất TRƯỚC</strong> một mốc tương lai: <em>by 2035, by the end of this year, by the time + HTĐ</em>.<br>Ví dụ: <em>By 2035, solar output <strong>will have surpassed</strong> coal generation.</em></td></tr></tbody></table>"
        }
      ],
      "Trong IELTS Writing Task 1 có năm tương lai (2030, 2040, 2050), dùng 'By 2040, X will have risen to...' là điểm cộng lớn cho tiêu chí GRA."
    )
  });

  addTheory({
    index: 57, tierId: "t2", band: "4.5–6.0", skills: ["Writing", "Reading"],
    unitTitle: U2, sectionName: "Tương lai Tiếp diễn & Tương lai Hoàn thành",
    title: "Lý thuyết: Cấu trúc Dự báo Số liệu Tương lai trong IELTS Task 1",
    notesHtml: makeTheoryHtml(
      "Ngôn Ngữ Dự Báo Học Thuật (Future Projections — Task 1)",
      [
        {
          heading: "Thay thế 'will' bằng 5 cấu trúc dự báo chuẩn Band 7.0+",
          body: "<ul><li><strong>1. S + be projected / forecast / expected / predicted + to V:</strong><br><em>Urban energy demand <strong>is projected to climb</strong> by 25% by 2040.</em></li>" +
            "<li><strong>2. It is estimated / anticipated that + S + will + V:</strong><br><em><strong>It is anticipated that</strong> electric vehicles <strong>will account for</strong> 60% of sales.</em></li>" +
            "<li><strong>3. S + be likely / set / poised + to V:</strong><br><em>Coastal tourism <strong>is likely to recover</strong> steadily over the next five years.</em></li>" +
            "<li><strong>4. Projections / Forecasts indicate that + S + will + V:</strong><br><em>Official <strong>forecasts indicate that</strong> coal consumption <strong>will fall</strong> below 10%.</em></li>" +
            "<li><strong>5. S + be due to V / be about to V:</strong> dùng cho sự kiện theo lịch trình sắp xảy ra (<em>The new terminal <strong>is due to open</strong> in May</em>).</li></ul>"
        }
      ],
      "Không bao giờ chỉ viết 'will' từ đầu đến cuối bài Task 1 tương lai — hãy xen kẽ 'is projected to', 'is forecast to' và 'will have + V3'."
    )
  });

  addPractice({
    index: 58, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Tương lai Tiếp diễn & Tương lai Hoàn thành",
    title: "Luyện tập: Chia Tương lai Tiếp diễn & Tương lai Hoàn thành",
    questions: [
      makeGapfillProblem(
        "oer_g_58a", 1,
        "Chia động từ trong ngoặc ở Tương lai Tiếp diễn (will be V-ing) hoặc Tương lai Hoàn thành (will have V3):",
        [
          { prompt: "By 2035, the city ___ (replace) all diesel buses with electric models.", answer: "will have replaced", why: "Mốc hoàn tất 'By 2035' -> Tương lai Hoàn thành." },
          { prompt: "This time next week, our class ___ (present) our research posters in the hall.", answer: "will be presenting", why: "Hành động đang diễn ra tại mốc 'This time next week' -> will be presenting." },
          { prompt: "By the time you arrive at the conference, the opening panel ___ (finish).", answer: "will have finished", why: "Hoàn tất trước mốc tương lai 'By the time + HTĐ' -> will have finished." },
          { prompt: "At 3 p.m. tomorrow, the engineers ___ (inspect) the northern wind farm.", answer: "will be inspecting", why: "Giờ cụ thể trong tương lai -> will be inspecting." },
          { prompt: "By the end of the century, global renewable share ___ (grow) substantially.", answer: "will have grown", why: "Mốc 'By the end of...' + V3 của grow là grown -> will have grown." }
        ],
        "At this time tomorrow / At + giờ tương lai -> will be V-ing; By + mốc tương lai / By the time + HTĐ -> will have + V3.",
        "Nhớ viết đầy đủ 3 từ trợ động từ + phân từ trong Tương lai Hoàn thành: will + have + V3."
      )
    ]
  });

  addPractice({
    index: 59, tierId: "t2", band: "4.5–6.0", skills: ["Writing"],
    unitTitle: U2, sectionName: "Tương lai Tiếp diễn & Tương lai Hoàn thành",
    title: "Luyện tập: Viết câu Dự báo Số liệu Tương lai IELTS Task 1",
    questions: [
      makeDropdownProblem(
        "oer_g_59a", 1,
        "Chọn cấu trúc dự báo tương lai đúng ngữ pháp cho IELTS Writing Task 1:",
        [
          { prompt: "According to the chart, wind energy ___ to reach 40% of total power by 2040.", options: ["is projected", "projects", "is projecting"], answer: "is projected", why: "Dùng thể bị động dự báo: S + is projected/forecast/expected + to V." },
          { prompt: "___ that household water consumption will decline marginally after 2030.", options: ["It is anticipated", "There is anticipated", "It anticipates"], answer: "It is anticipated", why: "Cấu trúc chủ ngữ giả bị động: It is anticipated/estimated that + S + will V." },
          { prompt: "The high-speed rail link ___ open to passengers next autumn.", options: ["is due to", "is due for", "due to"], answer: "is due to", why: "Lịch trình đã ấn định: be due to + V(bare)." },
          { prompt: "By 2050, the elderly proportion of the population ___ doubled.", options: ["will have", "is projected", "will be"], answer: "will have", why: "Đằng sau có phân từ 'doubled' và mốc 'By 2050' -> will have doubled." },
          { prompt: "Official forecasts indicate ___ rail passenger numbers will rise steadily.", options: ["that", "to", "what"], answer: "that", why: "Indicate + that + mệnh đề đầy đủ S + V." }
        ],
        "Đa dạng hóa câu dự báo Task 1 bằng: be projected/forecast/expected to V, It is estimated that + will V, be due to V, và will have + V3.",
        "Không viết 'The chart is projected to rise' — chủ ngữ phải là ĐỐI TƯỢNG SỐ LIỆU ('Wind energy is projected to rise')."
      )
    ]
  });

  // --- 12. Tổng ôn 12 Thì (item_60 .. item_62) ---
  addTheory({
    index: 60, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Tổng ôn Hệ thống 12 Thì",
    title: "Lý thuyết: Bản đồ Trục thời gian 12 Thì & Quy tắc Phối hợp Thì",
    notesHtml: makeTheoryHtml(
      "Bản Đồ 12 Thì Tiếng Anh & Nguyên Tắc Phối Hợp Thì Chuẩn IELTS",
      [
        {
          heading: "Ma trận 3 Thời điểm × 4 Thể (Aspects)",
          body: "<table><thead><tr><th>Thể</th><th>Hiện tại</th><th>Quá khứ</th><th>Tương lai</th></tr></thead><tbody>" +
            "<tr><td><strong>Đơn (Simple)</strong></td><td><em>V(s/es)</em> — thói quen, sự thật</td><td><em>V2/ed</em> — mốc quá khứ đã đóng</td><td><em>will + V</em> — dự đoán, quyết định</td></tr>" +
            "<tr><td><strong>Tiếp diễn (Continuous)</strong></td><td><em>am/is/are + V-ing</em> — đang diễn ra, xu hướng</td><td><em>was/were + V-ing</em> — hành động nền quá khứ</td><td><em>will be + V-ing</em> — đang diễn ra tại mốc TL</td></tr>" +
            "<tr><td><strong>Hoàn thành (Perfect)</strong></td><td><em>have/has + V3</em> — quá khứ nối hiện tại</td><td><em>had + V3</em> — trước mốc quá khứ</td><td><em>will have + V3</em> — trước mốc tương lai</td></tr>" +
            "<tr><td><strong>HT Tiếp diễn</strong></td><td><em>have/has been V-ing</em> — quá trình tới nay</td><td><em>had been V-ing</em> — quá trình tới mốc QK</td><td><em>will have been V-ing</em> — quá trình tới mốc TL</td></tr></tbody></table>"
        },
        {
          heading: "4 Quy tắc Phối hợp Thì bất di bất dịch",
          body: "<ul><li><strong>Hiện tại + Hiện tại / Tương lai:</strong> <em>When demand <strong>rises</strong>, prices <strong>increase / will increase</strong>.</em></li>" +
            "<li><strong>Quá khứ + Quá khứ:</strong> <em>While we <strong>were travelling</strong>, we <strong>met</strong> locals who <strong>had lived</strong> there for decades.</em></li>" +
            "<li><strong>Since + Quá khứ Đơn &rarr; vế chính Hiện tại Hoàn thành:</strong> <em>Sales <strong>have doubled</strong> since the store <strong>opened</strong> in 2021.</em></li>" +
            "<li><strong>By + năm quá khứ &rarr; had V3</strong> | <strong>By + năm tương lai &rarr; will have V3</strong>.</li></ul>"
        }
      ],
      "Trước khi viết bất kỳ đoạn IELTS nào, hãy liếc ngay mốc năm/thời gian trên đề để khóa trục thì chính xác từ câu đầu tiên."
    )
  });

  addPractice({
    index: 61, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Reading"],
    unitTitle: U2, sectionName: "Tổng ôn Hệ thống 12 Thì",
    title: "Luyện tập: Phối hợp 12 Thì trong đoạn văn học thuật",
    questions: [
      makeDropdownProblem(
        "oer_g_61a", 1,
        "Chọn thì thích hợp nhất cho mạch thời gian của từng câu sau:",
        [
          { prompt: "Since the new metro line opened in 2021, road accidents ___ by 30%.", options: ["have fallen", "fell", "had fallen"], answer: "have fallen", why: "Cấu trúc cố định: Since + Quá khứ Đơn -> mệnh đề chính Hiện tại Hoàn thành." },
          { prompt: "By 2015, digital streaming ___ CD sales in most European markets.", options: ["had overtaken", "has overtaken", "overtakes"], answer: "had overtaken", why: "Mốc quá khứ 'By 2015' -> Quá khứ Hoàn thành." },
          { prompt: "Currently, municipal planners ___ several flood-resilient parks along the bay.", options: ["are designing", "designed", "had designed"], answer: "are designing", why: "Dấu hiệu 'Currently' -> Hiện tại Tiếp diễn." },
          { prompt: "By 2040, automation ___ many routine warehouse jobs.", options: ["will have transformed", "has transformed", "transformed"], answer: "will have transformed", why: "Mốc tương lai 'By 2040' -> Tương lai Hoàn thành." },
          { prompt: "Before she joined the research institute, she ___ biology for six years.", options: ["had been teaching", "has been teaching", "teaches"], answer: "had been teaching", why: "Thời lượng 6 năm liên tục trước mốc quá khứ 'joined' -> QKHT Tiếp diễn." },
          { prompt: "Once the committee approves the grant, fieldwork ___ immediately.", options: ["will begin", "began", "had begun"], answer: "will begin", why: "Mệnh đề phụ 'Once + HTĐ' chỉ tương lai -> mệnh đề chính chia will + V." }
        ],
        "Khóa chặt 4 cặp thời gian: Since + QKĐ <-> HTHT; By + QK <-> QKHT; By + TL <-> TLHT; Once/When + HTĐ <-> Tương lai.",
        "Luôn kiểm tra xem mệnh đề phụ đang neo ở mốc Quá khứ, Hiện tại hay Tương lai trước khi chia vế chính."
      )
    ]
  });

  addPractice({
    index: 62, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U2, sectionName: "Tổng ôn Hệ thống 12 Thì",
    title: "Luyện tập: Sửa lỗi chia sai Thì trong bài IELTS thực tế",
    questions: [
      makeErrorProblem(
        "oer_g_62a", 1,
        "Tìm và sửa lỗi sai chia thì trong các câu viết mô phỏng lỗi thí sinh IELTS:",
        [
          { prompt: "In 2019, international student enrolments ___ a record high.", wrong: "have reached", right: "reached", why: "Mốc quá khứ đóng 'In 2019' phải dùng Quá khứ Đơn (reached)." },
          { prompt: "Since the bridge was built, commuters ___ thirty minutes each morning.", wrong: "saved", right: "have saved", why: "Có 'Since + QKĐ' -> mệnh đề chính chia Hiện tại Hoàn thành (have saved)." },
          { prompt: "By 2035, renewable power ___ over half of domestic electricity.", wrong: "has supplied", right: "will have supplied", why: "Mốc tương lai 'By 2035' -> Tương lai Hoàn thành." },
          { prompt: "While I was studying in Canberra, I ___ a part-time library job.", wrong: "have found", right: "found", why: "Sự kiện xen vào trong mạch quá khứ -> Quá khứ Đơn 'found'." },
          { prompt: "When the government ___ solar roofs, more families will install them.", wrong: "will subsidise", right: "subsidises", why: "Không dùng will trong mệnh đề bắt đầu bằng When -> Hiện tại Đơn 'subsidises'." }
        ],
        "Tránh 3 lỗi mất điểm GRA phổ biến nhất: dùng HTHT với năm quá khứ cụ thể, dùng QKĐ với 'Since', và đặt 'will' ngay sau 'When/If'.",
        "Đọc lại toàn bài viết chỉ để soát động từ và dấu hiệu thời gian trong 2 phút cuối sẽ giúp tăng ít nhất 0.5 điểm GRA."
      )
    ]
  });

  // --- 13. Động từ Khuyết thiếu (item_63 .. item_67) ---
  addTheory({
    index: 63, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Động từ Khuyết thiếu (Modal Verbs)",
    title: "Lý thuyết: Modal Verbs chỉ Khả năng, Xin phép & Lời khuyên",
    notesHtml: makeTheoryHtml(
      "Động Từ Khuyết Thiếu: Khả Năng, Xin Phép & Khuyên Bảo",
      [
        {
          heading: "Quy tắc hình thức chung của Modal Verbs",
          body: "<ul><li>Luôn đi trực tiếp với <strong>V nguyên mẫu không to</strong> (trừ <em>ought to, have to, be able to</em>).</li>" +
            "<li>Không thêm <em>-s/-ed/-ing</em> và không mượn trợ động từ <em>do/does/did</em>.</li></ul>"
        },
        {
          heading: "Sắc thái chuẩn IELTS cho Khả năng & Khuyến nghị",
          body: "<table><thead><tr><th>Chức năng</th><th>Modal Verbs</th><th>Lưu ý sử dụng</th></tr></thead><tbody>" +
            "<tr><td><strong>Khả năng / Năng lực</strong></td><td><em>can, could, be able to</em></td><td>Thành công 1 lần cụ thể trong quá khứ dùng <strong>was/were able to</strong> hoặc <em>managed to</em> (không dùng <em>could</em> khẳng định).</td></tr>" +
            "<tr><td><strong>Khả năng xảy ra (Hedging)</strong></td><td><em>may, might, could</em></td><td>Dùng cực hiệu quả trong Writing Task 2 để giảm độ cực đoan: <em>High rents <strong>may discourage</strong> young families.</em></td></tr>" +
            "<tr><td><strong>Khuyên bảo / Giải pháp</strong></td><td><em>should, ought to, had better</em></td><td><em>Governments <strong>should prioritise</strong> affordable public transit.</em> (<em>had better</em> hàm ý cảnh báo hệ quả xấu nếu không làm).</td></tr></tbody></table>"
        }
      ],
      "Phân biệt: 'could' nói khả năng chung trong quá khứ (She could swim at age five) vs. 'was able to / managed to' nói việc vượt qua khó khăn 1 lần cụ thể (She managed to pass the exam despite illness)."
    )
  });

  addTheory({
    index: 64, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Động từ Khuyết thiếu (Modal Verbs)",
    title: "Lý thuyết: Nghĩa vụ & Cấm đoán (must / have to / mustn't / don't have to)",
    notesHtml: makeTheoryHtml(
      "Phân Biệt Must, Have To, Mustn't & Don't Have To",
      [
        {
          heading: "Sự khác biệt sống còn giữa Thể Khẳng định và Thể Phủ định",
          body: "<table><thead><tr><th>Cấu trúc</th><th>Ý nghĩa chính xác</th><th>Ví dụ đối chiếu</th></tr></thead><tbody>" +
            "<tr><td><strong>must + V</strong></td><td>Bắt buộc từ chủ quan người nói / quy định trang trọng</td><td><em>Passengers <strong>must</strong> fasten their seatbelts.</em></td></tr>" +
            "<tr><td><strong>have to + V</strong></td><td>Bắt buộc do hoàn cảnh/luật lệ bên ngoài (chia được ở mọi thì: <em>had to, will have to</em>)</td><td><em>Applicants <strong>have to</strong> submit transcripts before May.</em></td></tr>" +
            "<tr><td><strong>mustn't + V</strong></td><td><strong>CẤM TUYỆT ĐỐI</strong> (không được phép làm)</td><td><em>Visitors <strong>mustn't</strong> touch the fragile manuscripts.</em></td></tr>" +
            "<tr><td><strong>don't have to / needn't + V</strong></td><td><strong>KHÔNG CẦN THIẾT</strong> (tự chọn, làm cũng được không làm cũng sao)</td><td><em>Students <strong>don't have to</strong> wear uniforms on Fridays.</em></td></tr></tbody></table>"
        }
      ],
      "Bẫy kinh điển trong IELTS: nhầm 'mustn't' (cấm đoán) với 'don't have to' (không bắt buộc). Ngoài ra, quá khứ của must (nghĩa vụ) luôn dùng 'had to'."
    )
  });

  addTheory({
    index: 65, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking", "Writing"],
    unitTitle: U2, sectionName: "Động từ Khuyết thiếu (Modal Verbs)",
    title: "Lý thuyết: Modal Hoàn thành (must / can't / might / should + have + V3)",
    notesHtml: makeTheoryHtml(
      "Modal Hoàn Thành (Modal + have + V3): Suy Đoán & Đánh Giá Quá Khứ",
      [
        {
          heading: "6 Công thức suy luận quá khứ ăn điểm Band 7.0+",
          body: "<table><thead><tr><th>Cấu trúc</th><th>Sắc thái nghĩa</th><th>Ví dụ</th></tr></thead><tbody>" +
            "<tr><td><strong>must have + V3</strong></td><td>Chắc hẳn đã xảy ra (suy luận logic gần như chắc chắn)</td><td><em>The streets are flooded; it <strong>must have rained</strong> all night.</em></td></tr>" +
            "<tr><td><strong>can't / couldn't have + V3</strong></td><td>Chắc chắn KHÔNG thể đã xảy ra</td><td><em>He <strong>can't have missed</strong> the deadline — he emailed it yesterday.</em></td></tr>" +
            "<tr><td><strong>may / might / could have + V3</strong></td><td>Có thể đã xảy ra (không chắc chắn)</td><td><em>Early settlers <strong>might have migrated</strong> due to prolonged drought.</em></td></tr>" +
            "<tr><td><strong>should have + V3</strong></td><td>Lẽ ra nên làm (nhưng thực tế đã không làm — tiếc nuối/phê bình)</td><td><em>Planners <strong>should have expanded</strong> drainage systems earlier.</em></td></tr>" +
            "<tr><td><strong>shouldn't have + V3</strong></td><td>Lẽ ra không nên làm (nhưng đã lỡ làm)</td><td><em>The firm <strong>shouldn't have ignored</strong> early safety warnings.</em></td></tr>" +
            "<tr><td><strong>needn't have + V3</strong></td><td>Đã làm rồi nhưng thực ra không cần thiết (khác <em>didn't need to V</em> = không cần nên đã không làm)</td><td><em>You <strong>needn't have printed</strong> the slides — we have a projector.</em></td></tr></tbody></table>"
        }
      ],
      "Chú ý: Không dùng 'mustn't have V3' để suy luận phủ định — phải dùng 'can't have V3'!"
    )
  });

  addPractice({
    index: 66, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Động từ Khuyết thiếu (Modal Verbs)",
    title: "Luyện tập: Chọn Modal Verbs cho Nghĩa vụ, Cấm đoán & Khả năng",
    questions: [
      makeDropdownProblem(
        "oer_g_66a", 1,
        "Chọn động từ khuyết thiếu phù hợp nhất với ý nghĩa câu:",
        [
          { prompt: "Attendance at the orientation tour is optional, so you ___ join if you are busy.", options: ["don't have to", "mustn't", "can't"], answer: "don't have to", why: "Optional (tự chọn) -> không bắt buộc (don't have to), không phải cấm (mustn't)." },
          { prompt: "Drivers ___ use handheld mobile phones while operating a vehicle.", options: ["mustn't", "don't have to", "needn't"], answer: "mustn't", why: "Hành vi bị luật cấm tuyệt đối -> mustn't." },
          { prompt: "Although the storm damaged the bridge, engineers ___ reopen one lane by evening.", options: ["were able to", "could", "must"], answer: "were able to", why: "Thành công vượt khó 1 lần cụ thể trong quá khứ -> were able to (không dùng could)." },
          { prompt: "Last year, small retailers ___ adapt quickly to online delivery platforms.", options: ["had to", "must", "have to"], answer: "had to", why: "Nghĩa vụ ở quá khứ ('Last year') dùng had to." },
          { prompt: "Raising parking fees ___ encourage more commuters to switch to rail transit.", options: ["may", "must to", "ought"], answer: "may", why: "Diễn đạt khả năng thận trọng (hedging) + V nguyên mẫu -> may." }
        ],
        "Mustn't = cấm; don't have to = không cần; thành công 1 lần quá khứ = was/were able to; nghĩa vụ quá khứ = had to.",
        "Lưu ý 'ought to' luôn phải có 'to', còn 'should / must / may / might' tuyệt đối không có 'to'."
      )
    ]
  });

  addPractice({
    index: 67, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking", "Writing"],
    unitTitle: U2, sectionName: "Động từ Khuyết thiếu (Modal Verbs)",
    title: "Luyện tập: Thực hành Modal Hoàn thành (Modal + have + V3)",
    questions: [
      makeDropdownProblem(
        "oer_g_67a", 1,
        "Chọn cấu trúc Modal + have + V3 phù hợp với lập luận trong câu:",
        [
          { prompt: "All the library lights are off and the doors are locked; everyone ___ gone home.", options: ["must have", "can't have", "should have"], answer: "must have", why: "Suy luận logic gần như chắc chắn dựa vào dấu hiệu đèn tắt, cửa khóa -> must have." },
          { prompt: "She was in Tokyo all week, so you ___ seen her at the campus café yesterday.", options: ["can't have", "mustn't have", "needn't have"], answer: "can't have", why: "Suy đoán phủ định chắc chắn không thể xảy ra dùng can't have (không dùng mustn't have)." },
          { prompt: "Authorities ___ invested in underground drainage before the rainy season began.", options: ["should have", "must have", "needn't have"], answer: "should have", why: "Phê bình điều lẽ ra nên làm trong quá khứ nhưng đã không làm -> should have." },
          { prompt: "We ___ brought extra umbrellas because the weather stayed sunny all afternoon.", options: ["needn't have", "didn't need to", "can't have"], answer: "needn't have", why: "Thực tế đã mang theo nhưng hóa ra không cần thiết -> needn't have + V3." },
          { prompt: "Archaeologists suggest the settlement ___ collapsed after a prolonged drought.", options: ["might have", "mustn't have", "should have"], answer: "might have", why: "Giả thuyết khoa học có khả năng đã xảy ra -> might have." }
        ],
        "Must have V3 (chắc hẳn đã) · can't have V3 (chắc chắn không thể đã) · might have V3 (có thể đã) · should have V3 (lẽ ra nên) · needn't have V3 (đã làm nhưng không cần).",
        "Modal + have + V3 là công cụ cực mạnh cho IELTS Speaking Part 3 khi bình luận quyết định lịch sử hoặc sai lầm trong quá khứ."
      )
    ]
  });

  // --- 14. Dạng thức Động từ (item_68 .. item_72) ---
  addTheory({
    index: 68, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Dạng thức Động từ (V-ing / to-V)",
    title: "Lý thuyết: Danh động từ (V-ing), Nguyên mẫu có to (to-V) & Không to",
    notesHtml: makeTheoryHtml(
      "Phân Nhóm Động Từ Theo V-ing, to-V & V-bare",
      [
        {
          heading: "3 Nhóm Động từ bắt buộc thuộc lòng cho IELTS",
          body: "<table><thead><tr><th>Mẫu cấu trúc</th><th>Động từ / Cụm tiêu biểu</th><th>Ví dụ chuẩn</th></tr></thead><tbody>" +
            "<tr><td><strong>+ V-ing (Gerund)</strong></td><td><em>enjoy, avoid, consider, suggest, recommend, finish, mind, postpone, admit, deny, risk, practise, keep, be worth, look forward to, be used to, object to</em></td><td><em>Experts <strong>suggest reducing</strong> single-use plastics.</em><br><em>I <strong>look forward to receiving</strong> your reply.</em></td></tr>" +
            "<tr><td><strong>+ to-V (Infinitive)</strong></td><td><em>decide, plan, hope, manage, refuse, afford, fail, promise, tend, appear, agree, aim, struggle, offer, choose</em></td><td><em>Young families often <strong>struggle to afford</strong> city housing.</em></td></tr>" +
            "<tr><td><strong>+ O + to-V</strong> vs. <strong>+ O + V-bare</strong></td><td><strong>+ O + to-V:</strong> <em>allow, enable, encourage, force, persuade, advise, warn, require</em><br><strong>+ O + V-bare:</strong> <em>let, make, help (+ bare/to-V)</em></td><td><em>Grants <strong>enable students to attend</strong> college.</em><br><em>Strict rules <strong>make factories cut</strong> emissions.</em></td></tr></tbody></table>"
        }
      ],
      "Bẫy cực hay sai: 'suggest/recommend' KHÔNG bao giờ đi với 'sb + to V'! Hãy viết 'suggest + V-ing' hoặc 'suggest that S (should) + V'."
    )
  });

  addTheory({
    index: 69, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U2, sectionName: "Dạng thức Động từ (V-ing / to-V)",
    title: "Lý thuyết: 6 Động từ Đổi nghĩa giữa V-ing và to-V",
    notesHtml: makeTheoryHtml(
      "6 Động Từ Đổi Hẳn Nghĩa Khi Đi Với V-ing vs. to-V",
      [
        {
          heading: "Bảng đối chiếu nghĩa sắc nét",
          body: "<table><thead><tr><th>Động từ</th><th>+ V-ing</th><th>+ to-V</th></tr></thead><tbody>" +
            "<tr><td><strong>remember / forget</strong></td><td>Nhớ / quên <strong>việc đã xảy ra</strong> trong quá khứ (<em>I remember locking the gate.</em>)</td><td>Nhớ / quên <strong>phải làm việc sắp tới</strong> (<em>Remember to lock the gate!</em>)</td></tr>" +
            "<tr><td><strong>stop</strong></td><td>Dừng hẳn việc đang làm (<em>He stopped smoking last year.</em>)</td><td>Dừng lại để làm việc khác (<em>We stopped to buy water.</em>)</td></tr>" +
            "<tr><td><strong>try</strong></td><td>Thử nghiệm một cách giải quyết (<em>Try restarting the router.</em>)</td><td>Cố gắng nỗ lực làm việc khó (<em>She tried to pass Band 8.0.</em>)</td></tr>" +
            "<tr><td><strong>regret</strong></td><td>Hối hận việc đã làm trong quá khứ (<em>I regret leaving so early.</em>)</td><td>Lấy làm tiếc phải thông báo tin xấu (<em>We regret to inform you...</em>)</td></tr>" +
            "<tr><td><strong>mean</strong></td><td>Đồng nghĩa với / đòi hỏi kết quả (<em>Expanding rail means cutting traffic.</em>)</td><td>Có ý định làm gì (<em>I didn't mean to interrupt.</em>)</td></tr></tbody></table>"
        }
      ],
      "Mẹo nhớ nhanh: V-ing thường gắn với hành động đã xảy ra / đang thực hiện / trải nghiệm; to-V thường hướng tới mục tiêu / nhiệm vụ phía trước."
    )
  });

  addPractice({
    index: 70, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing"],
    unitTitle: U2, sectionName: "Dạng thức Động từ (V-ing / to-V)",
    title: "Luyện tập: Chọn V-ing, to-V hay V-bare sau Động từ cốt lõi",
    questions: [
      makeDropdownProblem(
        "oer_g_70a", 1,
        "Chọn đúng dạng thức động từ (V-ing / to-V / V-bare):",
        [
          { prompt: "Remote work enables employees ___ more time with their families.", options: ["to spend", "spending", "spend"], answer: "to spend", why: "Enable + O + to V." },
          { prompt: "To protect wetlands, planners should avoid ___ roads across marshland.", options: ["building", "to build", "build"], answer: "building", why: "Avoid luôn đi với V-ing." },
          { prompt: "Strict congestion charges make drivers ___ public transport alternatives.", options: ["consider", "to consider", "considering"], answer: "consider", why: "Make + O + V(bare) ở thể chủ động." },
          { prompt: "Many graduates are looking forward to ___ their first full-time role.", options: ["starting", "start", "started"], answer: "starting", why: "'to' trong look forward to là giới từ -> đi với V-ing." },
          { prompt: "Low-income households often struggle ___ rising electricity tariffs.", options: ["to pay", "paying", "pay"], answer: "to pay", why: "Struggle + to V = chật vật để làm gì." },
          { prompt: "The council decided to postpone ___ the sports complex until 2027.", options: ["constructing", "to construct", "construct"], answer: "constructing", why: "Postpone luôn đi với V-ing." }
        ],
        "Avoid / postpone / look forward to + V-ing; enable / struggle + to-V; make / let + O + V-bare.",
        "Lưu ý: ở thể bị động, 'be made' phải thêm 'to': Drivers are made to pay a fee."
      )
    ]
  });

  addPractice({
    index: 71, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking", "Writing"],
    unitTitle: U2, sectionName: "Dạng thức Động từ (V-ing / to-V)",
    title: "Luyện tập: Động từ đổi nghĩa (remember, stop, try, regret, mean)",
    questions: [
      makeDropdownProblem(
        "oer_g_71a", 1,
        "Đọc kỹ ngữ cảnh để chọn đúng V-ing hay to-V cho động từ đổi nghĩa:",
        [
          { prompt: "Please remember ___ your student card before entering the exam room.", options: ["to bring", "bringing", "bring"], answer: "to bring", why: "Nhắc nhở nhiệm vụ cần làm sắp tới -> remember to V." },
          { prompt: "After driving for three hours, we stopped ___ some fresh air at a rest area.", options: ["to get", "getting", "get"], answer: "to get", why: "Dừng xe lại để làm việc khác (hít thở không khí) -> stop to V." },
          { prompt: "If your essay feels repetitive, try ___ key verbs with academic nouns.", options: ["replacing", "to replace", "replace"], answer: "replacing", why: "Thử áp dụng một mẹo/giải pháp xem có hiệu quả không -> try + V-ing." },
          { prompt: "Choosing an early flight usually means ___ up before five o'clock.", options: ["waking", "to wake", "wake"], answer: "waking", why: "Mean + V-ing = đồng nghĩa với việc phải / kéo theo việc." },
          { prompt: "We regret ___ you that the Saturday seminar has been cancelled.", options: ["to inform", "informing", "inform"], answer: "to inform", why: "Mẫu thư trang trọng thông báo tin không vui -> regret to inform." },
          { prompt: "He clearly remembers ___ the coastal museum when he was ten years old.", options: ["visiting", "to visit", "visit"], answer: "visiting", why: "Nhớ lại kỷ niệm đã xảy ra trong quá khứ -> remember + V-ing." }
        ],
        "Remember/regret + V-ing (quá khứ) ≠ to-V (nhiệm vụ/thông báo); stop + V-ing (bỏ hẳn) ≠ to-V (dừng để làm việc khác); try + V-ing (thử cách) ≠ to-V (cố gắng).",
        "Trong câu bị động của need: 'The roof needs repairing' = 'The roof needs to be repaired'."
      )
    ]
  });

  addPractice({
    index: 72, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Writing", "Mistakes"],
    unitTitle: U2, sectionName: "Dạng thức Động từ (V-ing / to-V)",
    title: "Luyện tập: Sửa lỗi V-ing / to-V sau Suggest, Prevent & Giới từ",
    questions: [
      makeErrorProblem(
        "oer_g_72a", 1,
        "Sửa các lỗi sai mẫu động từ cực phổ biến trong IELTS Writing:",
        [
          { prompt: "Environmentalists suggest ___ single-use plastic bags in supermarkets.", wrong: "to ban", right: "banning", why: "Suggest đi với V-ing (hoặc that S + V), không dùng suggest + to V." },
          { prompt: "Better street lighting can prevent burglars ___ breaking into shops.", wrong: "to", right: "from", why: "Cấu trúc chuẩn: prevent + sb/sth + from + V-ing." },
          { prompt: "Many residents are accustomed to ___ public buses every weekday.", wrong: "ride", right: "riding", why: "Be accustomed to / be used to + V-ing." },
          { prompt: "The charity lets local artists ___ their paintings in the lobby free of charge.", wrong: "to display", right: "display", why: "Let + O + V(bare), không có to." },
          { prompt: "Instead of ___ new highways, cities should upgrade commuter trains.", wrong: "build", right: "building", why: "Instead of là cụm giới từ -> bắt buộc dùng V-ing." }
        ],
        "Suggest + V-ing; prevent sb from + V-ing; be used/accustomed to + V-ing; instead of + V-ing; let/make + O + V-bare.",
        "Tránh viết 'suggest governments to...' — hãy đổi thành 'suggest that governments (should) + V' hoặc 'recommend + V-ing'."
      )
    ]
  });

  // --- 15. Cụm Động từ (item_73 .. item_76) ---
  addTheory({
    index: 73, tierId: "t2", band: "4.5–6.0", skills: ["Core", "Speaking", "Listening"],
    unitTitle: U2, sectionName: "Cụm Động từ (Phrasal Verbs)",
    title: "Lý thuyết: Cấu trúc Cụm Động từ (Tách được, Không tách & 3 thành phần)",
    notesHtml: makeTheoryHtml(
      "Cấu Trúc Ngữ Pháp Của Cụm Động Từ (Phrasal Verbs)",
      [
        {
          heading: "3 Nhóm cấu trúc cần phân biệt để không đặt sai vị trí Tân ngữ",
          body: "<table><thead><tr><th>Loại Phrasal Verb</th><th>Quy tắc vị trí Tân ngữ</th><th>Ví dụ đúng vs. sai</th></tr></thead><tbody>" +
            "<tr><td><strong>1. Ngoại động từ Tách được</strong> (<em>turn off, give up, set up, carry out, put off</em>)</td><td>Danh từ đặt giữa hoặc sau đều được; <strong>Đại từ (it/them) BẮT BUỘC đặt ở giữa</strong>.</td><td>Đúng: <em>turn the light off</em> / <em>turn <strong>it</strong> off</em>.<br>Sai: <em>turn off it</em>.</td></tr>" +
            "<tr><td><strong>2. Không tách được</strong> (<em>look after, deal with, run into, look into</em>)</td><td>Tân ngữ luôn đứng SAU giới từ, kể cả đại từ.</td><td>Đúng: <em>deal with <strong>it</strong></em> (Sai: <em>deal it with</em>).</td></tr>" +
            "<tr><td><strong>3. 3 thành phần</strong> (<em>cut down on, come up with, keep up with, put up with</em>)</td><td>Không tách; tân ngữ luôn đứng cuối cụm.</td><td><em>We must <strong>cut down on</strong> plastic waste.</em></td></tr></tbody></table>"
        }
      ],
      "Quy tắc dễ nhớ nhất: với cụm tách được (turn on, look up, fill in, hand in), khi tân ngữ là it / them / him / her, luôn kẹp vào giữa động từ và tiểu từ!"
    )
  });

  addTheory({
    index: 74, tierId: "t2", band: "4.5–6.0", skills: ["Speaking", "Listening", "Writing"],
    unitTitle: U2, sectionName: "Cụm Động từ (Phrasal Verbs)",
    title: "Lý thuyết: Bộ Cụm Động từ Cốt lõi & Từ Học thuật Tương đương",
    notesHtml: makeTheoryHtml(
      "Chuyển Đổi Phrasal Verbs (Speaking) ↔ Động Từ Học Thuật (Writing)",
      [
        {
          heading: "Bảng đối chiếu thực chiến 4 kỹ năng IELTS",
          body: "<table><thead><tr><th>Phrasal Verb (Tự nhiên ở Speaking/Listening)</th><th>Nghĩa tiếng Việt</th><th>Động từ Học thuật tương đương (Writing)</th></tr></thead><tbody>" +
            "<tr><td><strong>carry out</strong> (a survey / research)</td><td>Tiến hành, thực hiện</td><td><em>conduct / perform</em></td></tr>" +
            "<tr><td><strong>cut down on</strong> (sugar / emissions)</td><td>Cắt giảm</td><td><em>reduce / curtail</em></td></tr>" +
            "<tr><td><strong>put off</strong> (a decision / meeting)</td><td>Trì hoãn</td><td><em>postpone / delay</em></td></tr>" +
            "<tr><td><strong>come up with</strong> (a solution / plan)</td><td>Nghĩ ra, đề xuất</td><td><em>devise / propose</em></td></tr>" +
            "<tr><td><strong>bring about</strong> (social change)</td><td>Gây ra, mang lại</td><td><em>cause / generate</em></td></tr>" +
            "<tr><td><strong>look into</strong> (a complaint / problem)</td><td>Điều tra, xem xét</td><td><em>investigate / examine</em></td></tr>" +
            "<tr><td><strong>deal with</strong> (challenges / waste)</td><td>Xử lý, đối phó</td><td><em>address / tackle</em></td></tr>" +
            "<tr><td><strong>run out of</strong> (fossil fuels / time)</td><td>Cạn kiệt</td><td><em>exhaust / deplete</em></td></tr>" +
            "<tr><td><strong>set up</strong> (a business / charity)</td><td>Thành lập, thiết lập</td><td><em>establish / found</em></td></tr>" +
            "<tr><td><strong>turn down</strong> (an offer / request)</td><td>Từ chối</td><td><em>reject / decline</em></td></tr></tbody></table>"
        }
      ],
      "Dùng đúng 2–3 Phrasal Verbs tự nhiên trong Speaking Part 1–3 giúp tăng điểm Lexical Resource (idiomatic language), còn trong Writing nên ưu tiên động từ đơn học thuật."
    )
  });

  addPractice({
    index: 75, tierId: "t2", band: "4.5–6.0", skills: ["Speaking", "Listening", "Core"],
    unitTitle: U2, sectionName: "Cụm Động từ (Phrasal Verbs)",
    title: "Luyện tập: Chọn Cụm Động từ đúng ngữ cảnh & vị trí đại từ",
    questions: [
      makeDropdownProblem(
        "oer_g_75a", 1,
        "Chọn cụm động từ chính xác cho từng câu sau:",
        [
          { prompt: "Doctors advise patients to ___ processed sugar to lower health risks.", options: ["cut down on", "put up with", "run out of"], answer: "cut down on", why: "Cut down on = cắt giảm tiêu thụ." },
          { prompt: "The research team will ___ a nationwide survey on commuting habits.", options: ["carry out", "turn down", "put off"], answer: "carry out", why: "Carry out a survey = tiến hành khảo sát." },
          { prompt: "The committee had to ___ the outdoor festival until Sunday due to heavy rain.", options: ["put off", "bring about", "look after"], answer: "put off", why: "Put off = trì hoãn (postpone)." },
          { prompt: "If you don't know this academic term, please ___ in the dictionary.", options: ["look it up", "look up it", "look into it"], answer: "look it up", why: "Look up tách được, nên đại từ 'it' bắt buộc đứng giữa -> look it up." },
          { prompt: "Young entrepreneurs managed to ___ an affordable recycling app.", options: ["come up with", "run out of", "give up on"], answer: "come up with", why: "Come up with = nghĩ ra sáng kiến/giải pháp." },
          { prompt: "Municipal engineers are trying to ___ the sudden drop in water pressure.", options: ["look into", "set up", "turn down"], answer: "look into", why: "Look into = điều tra nguyên nhân." }
        ],
        "Ghi nhớ nghĩa cốt lõi của các cụm động từ tần suất cao và đặt đại từ (it/them) vào giữa cụm động từ tách được.",
        "Một số cụm như 'carry out', 'bring about', 'account for', 'point out' đủ trang trọng để dùng ngay cả trong IELTS Writing."
      )
    ]
  });

  addPractice({
    index: 76, tierId: "t2", band: "4.5–6.0", skills: ["Writing", "Core"],
    unitTitle: U2, sectionName: "Cụm Động từ (Phrasal Verbs)",
    title: "Luyện tập: Nâng cấp Phrasal Verbs sang Động từ Học thuật Writing",
    questions: [
      makeGapfillProblem(
        "oer_g_76a", 1,
        "Điền 1 động từ học thuật tương đương (establish, investigate, postpone, address, reject) khớp đúng thì của câu:",
        [
          { prompt: "The university decided to ___ (= set up) a scholarship fund for rural students.", answer: "establish", why: "Set up = establish (thành lập)." },
          { prompt: "Local authorities must ___ (= deal with) traffic congestion before building new malls.", answer: "address|tackle", why: "Deal with a problem = address / tackle." },
          { prompt: "Regulators promised to ___ (= look into) the cause of the river pollution.", answer: "investigate|examine", why: "Look into = investigate / examine." },
          { prompt: "The board chose to ___ (= turn down) the proposal due to its environmental cost.", answer: "reject|decline", why: "Turn down an offer/proposal = reject / decline." },
          { prompt: "Severe storms forced organisers to ___ (= put off) the coastal marathon.", answer: "postpone|delay", why: "Put off = postpone / delay." }
        ],
        "Trong IELTS Writing Task 2, thay thế cụm động từ thân mật bằng động từ học thuật đơn âm/đa âm chuẩn xác giúp nâng sắc thái trang trọng (Formal Register).",
        "Hoàn thành Chương 2 (item_30..76): bạn đã nắm trọn 12 Thì, Modals, V-ing/to-V và Phrasal Verbs!"
      )
    ]
  });

  // =========================================================================
  // CHƯƠNG 3: CLAUSES — MỆNH ĐỀ & CÂU PHỨC (item_77 .. item_99, Tầng 3: 5.5–6.5)
  // =========================================================================

  // --- 1. Tổng quan Mệnh đề & Phân loại Câu (item_77 .. item_79) ---
  addTheory({
    index: 77, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Speaking", "Reading"],
    unitTitle: U3, sectionName: "Tổng quan Mệnh đề & Câu",
    title: "Lý thuyết: Mệnh đề Độc lập, Phụ thuộc & 4 Loại Câu chuẩn IELTS",
    notesHtml: makeTheoryHtml(
      "Mệnh Đề Độc Lập, Phụ Thuộc & 4 Cấu Trúc Câu Ăn Điểm GRA",
      [
        {
          heading: "4 Loại câu từ Band 5.5 lên Band 7.5+",
          body: "<table><thead><tr><th>Loại câu</th><th>Cấu tạo</th><th>Ví dụ IELTS</th></tr></thead><tbody>" +
            "<tr><td><strong>1. Câu đơn (Simple)</strong></td><td>1 mệnh đề độc lập (<em>1 cặp S + V chính</em>)</td><td><em>Public libraries provide free digital access.</em></td></tr>" +
            "<tr><td><strong>2. Câu ghép (Compound)</strong></td><td>2 mệnh đề độc lập nối bằng <em>, FANBOYS</em> hoặc dấu <em>;</em></td><td><em>Rents have surged<strong>, so</strong> young workers move to suburbs.</em></td></tr>" +
            "<tr><td><strong>3. Câu phức (Complex)</strong></td><td>1 mệnh đề chính + ≥ 1 mệnh đề phụ (<em>although, because, which, if, that</em>)</td><td><em><strong>Although</strong> tuition fees rose, university enrolments remained steady.</em></td></tr>" +
            "<tr><td><strong>4. Câu phức ghép</strong></td><td>≥ 2 mệnh đề độc lập + ≥ 1 mệnh đề phụ</td><td><em><strong>While</strong> online courses save time, some learners lose focus<strong>, so</strong> tutors schedule live reviews.</em></td></tr></tbody></table>"
        },
        {
          heading: "2 Lỗi cấu trúc câu nặng nhất làm rớt điểm Band 6.0",
          body: "<ul><li><strong>Câu cụt (Sentence Fragment):</strong> viết mệnh đề phụ đứng trơ trọi không có mệnh đề chính (Sai: <em>Because urban traffic is worsening.</em> &rarr; Đúng: <em>Because urban traffic is worsening, planners are expanding metro lines.</em>).</li>" +
            "<li><strong>Nối câu sai bằng dấu phẩy (Comma Splice / Run-on):</strong> ghép 2 mệnh đề độc lập chỉ bằng dấu phẩy (Sai: <em>Solar power is clean, it lowers energy bills.</em> &rarr; Đúng: <em>Solar power is clean<strong>, and</strong> it lowers energy bills</em> hoặc <em>...clean<strong>; moreover,</strong> it...</em>).</li></ul>"
        }
      ],
      "Giám khảo IELTS chấm GRA Band 7.0+ đòi hỏi bài viết phải phối hợp tự nhiên cả câu đơn ngắn gọn lẫn nhiều câu phức chính xác."
    )
  });

  addPractice({
    index: 78, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Mistakes"],
    unitTitle: U3, sectionName: "Tổng quan Mệnh đề & Câu",
    title: "Luyện tập: Phân biệt Câu ghép – Câu phức & Sửa lỗi Fragment / Comma Splice",
    questions: [
      makeDropdownProblem(
        "oer_g_78a", 1,
        "Chọn phương án nối mệnh đề đúng ngữ pháp (không mắc lỗi Fragment hay Comma Splice):",
        [
          { prompt: "Public parks improve mental health___ they also cool densely built neighbourhoods.", options: ["; furthermore,", ", furthermore,", "furthermore"], answer: "; furthermore,", why: "Nối hai mệnh đề độc lập bằng trạng từ liên kết cần dấu chấm phẩy (; furthermore,)." },
          { prompt: "___ remote work cuts daily commuting, some employees report feeling isolated.", options: ["Although", "Despite", "However"], answer: "Although", why: "Mở mệnh đề phụ có S + V phía sau và nối bằng dấu phẩy -> liên từ phụ thuộc Although." },
          { prompt: "The new ferry route is faster___ ticket prices are still slightly high.", options: [", yet", ", however", "yet,"], answer: ", yet", why: "Yet là liên từ FANBOYS nên nối 2 mệnh đề độc lập với dấu phẩy đứng trước (, yet)." },
          { prompt: "Because coastal erosion threatens rural roads___ local councils are planting mangroves.", options: [",", ", so", ";"], answer: ",", why: "Đã có liên từ phụ thuộc 'Because' ở đầu câu -> chỉ dùng dấu phẩy (,), tuyệt đối không thêm 'so'." },
          { prompt: "The library extended its evening hours___ students could revise after work.", options: ["so that", "in order to", "because of"], answer: "so that", why: "Phía sau là mệnh đề đầy đủ 'students could revise' -> so that." }
        ],
        "Hai mệnh đề độc lập nối bằng [, + FANBOYS] hoặc [; + trạng từ liên kết,]; mệnh đề phụ mở bằng Although/Because chỉ nối bằng dấu phẩy (không thêm but/so).",
        "Kiểm tra nhanh Comma Splice: nếu che dấu phẩy đi mà cả hai vế đều đứng thành câu trọn vẹn được, bạn đang thiếu liên từ hoặc dấu chấm phẩy!"
      )
    ]
  });

  addPractice({
    index: 79, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Speaking"],
    unitTitle: U3, sectionName: "Tổng quan Mệnh đề & Câu",
    title: "Luyện tập: Nâng cấp câu đơn thành câu phức chuẩn Band 7.0",
    questions: [
      makeGapfillProblem(
        "oer_g_79a", 1,
        "Điền liên từ phụ thuộc phù hợp nhất (whereas, unless, since, until, even though) để ghép thành câu phức hoàn chỉnh:",
        [
          { prompt: "Urban centres attract young graduates, ___ rural towns often face an ageing workforce.", answer: "whereas|while", why: "Tương phản trực tiếp giữa hai đối tượng (đô thị vs. nông thôn) -> whereas / while." },
          { prompt: "Air pollution will not decline significantly ___ cities curb private car dependency.", answer: "unless", why: "Unless = If ... not (trừ phi các thành phố hạn chế xe cá nhân)." },
          { prompt: "___ public funding is limited, hospitals must prioritise preventive programmes.", answer: "Since|Because|As", why: "Nêu nguyên nhân ở đầu câu phức -> Since / Because / As." },
          { prompt: "The museum stayed closed to visitors ___ the roof repairs were completed.", answer: "until", why: "Kéo dài trạng thái cho tới mốc hoàn tất -> until." },
          { prompt: "___ electric scooters are convenient, unregulated parking creates hazards for pedestrians.", answer: "Even though|Although|Though", why: "Nhượng bộ giữa mặt tích cực và hạn chế -> Even though / Although." }
        ],
        "Sử dụng đa dạng whereas (đối lập), unless (điều kiện phủ định), since/as (nguyên nhân), even though (nhượng bộ) giúp nâng điểm Grammatical Range rõ rệt.",
        "Đặt mệnh đề phụ (Although/Whereas/Since...) lên đầu câu nhớ luôn có dấu phẩy kết thúc mệnh đề phụ."
      )
    ]
  });

  // --- 2. Mệnh đề Quan hệ (item_80 .. item_84) ---
  addTheory({
    index: 80, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Speaking", "Reading"],
    unitTitle: U3, sectionName: "Mệnh đề Quan hệ",
    title: "Lý thuyết: Đại từ & Trạng từ Quan hệ (who / which / that / whose / where / when)",
    notesHtml: makeTheoryHtml(
      "Đại Từ & Trạng Từ Quan Hệ (Relative Pronouns & Adverbs)",
      [
        {
          heading: "Bảng tra nhanh chức năng từng đại từ quan hệ",
          body: "<table><thead><tr><th>Từ quan hệ</th><th>Thay thế cho</th><th>Ví dụ chuẩn</th></tr></thead><tbody>" +
            "<tr><td><strong>who / whom</strong></td><td>Người (<em>who</em> làm S/O; <em>whom</em> làm O trang trọng hoặc đứng sau giới từ)</td><td><em>Researchers <strong>who</strong> study climate patterns warn of rising tides.</em></td></tr>" +
            "<tr><td><strong>which</strong></td><td>Vật, sự việc (làm S hoặc O)</td><td><em>The policy <strong>which</strong> parliament passed takes effect in July.</em></td></tr>" +
            "<tr><td><strong>that</strong></td><td>Người hoặc vật (chỉ dùng trong mệnh đề <strong>xác định — không dấu phẩy</strong>)</td><td><em>This is the cleanest energy source <strong>that</strong> we have tested.</em></td></tr>" +
            "<tr><td><strong>whose + N</strong></td><td>Sở hữu (của người hoặc của vật/tổ chức)</td><td><em>Cities <strong>whose</strong> public transit is reliable experience less gridlock.</em></td></tr>" +
            "<tr><td><strong>where / when / why</strong></td><td>Nơi chốn (= <em>in/at which</em>), Thời gian (= <em>on/in which</em>), Lý do (= <em>for which</em>)</td><td><em>The district <strong>where</strong> I grew up has changed completely.</em></td></tr></tbody></table>"
        }
      ],
      "Phân biệt where vs. which: sau 'where' là mệnh đề ĐẦY ĐỦ (the city where I live); nếu động từ phía sau còn thiếu tân ngữ/chủ ngữ thì phải dùng 'which' (the city which I visited / the city which lies on the coast)."
    )
  });

  addTheory({
    index: 81, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Reading"],
    unitTitle: U3, sectionName: "Mệnh đề Quan hệ",
    title: "Lý thuyết: Mệnh đề Quan hệ Xác định vs. Không xác định & ', which'",
    notesHtml: makeTheoryHtml(
      "Mệnh Đề Quan Hệ Xác Định vs. Không Xác Định & Sentential ', which'",
      [
        {
          heading: "So sánh Defining vs. Non-defining Relative Clauses",
          body: "<table><thead><tr><th>Tiêu chí</th><th>Xác định (Defining)</th><th>Không xác định (Non-defining)</th></tr></thead><tbody>" +
            "<tr><td>Dấu phẩy</td><td><strong>KHÔNG</strong> có dấu phẩy</td><td><strong>BẮT BUỘC</strong> có dấu phẩy ngăn cách</td></tr>" +
            "<tr><td>Dùng <em>that</em>?</td><td>Có thể dùng <em>that</em> thay <em>who/which</em></td><td><strong>TUYỆT ĐỐI KHÔNG</strong> dùng <em>that</em></td></tr>" +
            "<tr><td>Lược bỏ đại từ làm O?</td><td>Được phép (<em>the book [that] I read</em>)</td><td><strong>KHÔNG</strong> được phép lược bỏ</td></tr>" +
            "<tr><td>Ví dụ</td><td><em>Students <strong>who practise daily</strong> improve faster.</em></td><td><em>Hanoi<strong>, which is the capital of Vietnam,</strong> has a rich history.</em></td></tr></tbody></table>"
        },
        {
          heading: "Vũ khí Band 7.5+ Writing: ', which + V(số ít)' thay thế cả mệnh đề",
          body: "<p>Đặt <strong>, which + động từ số ít</strong> ngay sau một mệnh đề hoàn chỉnh để bình luận hệ quả của cả sự việc đó:</p>" +
            "<ul><li><em>Factories discharge untreated waste into rivers<strong>, which threatens</strong> local fisheries.</em></li>" +
            "<li><em>Tuition grants reduce financial pressure<strong>, which allows</strong> low-income students to focus on study.</em></li></ul>"
        }
      ],
      "Trong mệnh đề có dấu phẩy (, which / , who), tuyệt đối không bao giờ dùng 'that'."
    )
  });

  addTheory({
    index: 82, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Reading"],
    unitTitle: U3, sectionName: "Mệnh đề Quan hệ",
    title: "Lý thuyết: Rút gọn Mệnh đề Quan hệ (V-ing / V3-ed / to-V) & Giới từ + which",
    notesHtml: makeTheoryHtml(
      "Rút Gọn Mệnh Đề Quan Hệ & Cấu Trúc Giới Từ + Whom / Which",
      [
        {
          heading: "3 Cách Rút gọn Mệnh đề Quan hệ giúp câu súc tích chuẩn học thuật",
          body: "<ul><li><strong>1. Nghĩa Chủ động &rarr; V-ing:</strong><br><em>Commuters <strong>who live</strong> in outer suburbs...</em> &rarr; <em>Commuters <strong>living</strong> in outer suburbs face longer journeys.</em></li>" +
            "<li><strong>2. Nghĩa Bị động &rarr; V3/ed:</strong><br><em>The data <strong>which was collected</strong> in 2023...</em> &rarr; <em>The data <strong>collected</strong> in 2023 reveals a steady rise.</em></li>" +
            "<li><strong>3. Sau the first / the last / the only / so sánh nhất &rarr; to-V (hoặc to be V3):</strong><br><em>Finland was the first country <strong>to adopt</strong> this digital curriculum.</em></li></ul>"
        },
        {
          heading: "Cấu trúc trang trọng: Giới từ + which / whom",
          body: "<ul><li>Khi đưa giới từ lên trước đại từ quan hệ, <strong>KHÔNG</strong> dùng <em>that</em> hay <em>who</em> — chỉ dùng <strong>which</strong> (vật) và <strong>whom</strong> (người).</li>" +
            "<li>Ví dụ: <em>The rate <strong>at which</strong> glaciers melt is accelerating.</em> / <em>The committee <strong>to whom</strong> the report was sent approved the grant.</em></li>" +
            "<li><strong>Lượng từ + of + which/whom:</strong> <em>We surveyed 500 graduates, <strong>most of whom</strong> worked in technology.</em></li></ul>"
        }
      ],
      "Lỗi cực hay gặp: viết 'We surveyed 500 students, most of them worked...' (Comma Splice!) -> sửa thành ', most of whom worked...' hoặc tách thành câu mới."
    )
  });

  addPractice({
    index: 83, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Reading"],
    unitTitle: U3, sectionName: "Mệnh đề Quan hệ",
    title: "Luyện tập: Chọn Đại từ Quan hệ & Phân biệt Defining vs. Non-defining",
    questions: [
      makeDropdownProblem(
        "oer_g_83a", 1,
        "Chọn đại từ hoặc trạng từ quan hệ chính xác cho từng câu:",
        [
          { prompt: "Copenhagen, ___ is renowned for cycling infrastructure, keeps emissions low.", options: ["which", "that", "where"], answer: "which", why: "Mệnh đề quan hệ không xác định (có dấu phẩy) làm chủ ngữ cho 'is' -> chỉ dùng which." },
          { prompt: "Universities ___ libraries stay open 24 hours attract nocturnal learners.", options: ["whose", "which", "who"], answer: "whose", why: "Chỉ sở hữu (thư viện của các trường đại học) -> whose + N." },
          { prompt: "Many workers skip lunch breaks, ___ often reduces afternoon concentration.", options: ["which", "that", "what"], answer: "which", why: "Thay thế hệ quả của cả mệnh đề đứng trước sau dấu phẩy -> ', which'." },
          { prompt: "The coastal village ___ my grandparents lived now features a modern harbour.", options: ["where", "which", "that"], answer: "where", why: "'my grandparents lived' đã đủ nghĩa (lived in the village) -> trạng từ nơi chốn where." },
          { prompt: "The coastal village ___ we visited last August has become a marine reserve.", options: ["which", "where", "when"], answer: "which", why: "Động từ 'visited' cần tân ngữ trực tiếp (visited the village) -> đại từ which (hoặc that)." },
          { prompt: "The report analysed twelve cities, half of ___ had introduced congestion zones.", options: ["which", "them", "that"], answer: "which", why: "Sau dấu phẩy nối cùng một câu dùng lượng từ + of + which (không dùng 'of them')." }
        ],
        "Có dấu phẩy không dùng 'that'; sở hữu dùng 'whose + N'; thay cả mệnh đề dùng ', which + V(ít)'; kiểm tra động từ thiếu tân ngữ hay không để chọn 'which' vs. 'where'.",
        "Đặt thử giới từ 'in/at' vào cuối mệnh đề phụ: nếu khớp nghĩa ('lived in it'), chọn 'where'; nếu không ('visited it'), chọn 'which'."
      )
    ]
  });

  addPractice({
    index: 84, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Mistakes"],
    unitTitle: U3, sectionName: "Mệnh đề Quan hệ",
    title: "Luyện tập: Rút gọn Mệnh đề Quan hệ & Sửa lỗi thừa đại từ",
    questions: [
      makeErrorProblem(
        "oer_g_84a", 1,
        "Sửa các lỗi sai về rút gọn mệnh đề quan hệ và lặp đại từ tân ngữ:",
        [
          { prompt: "The solar panels ___ on school rooftops generate clean electricity all year.", wrong: "installing", right: "installed", why: "Tấm pin mặt trời ĐƯỢC lắp đặt (bị động) -> rút gọn bằng V3/ed 'installed'." },
          { prompt: "The housing policy which the council announced ___ yesterday drew wide praise.", wrong: "announced it", right: "announced", why: "Đã có đại từ quan hệ 'which' làm tân ngữ -> không lặp lại đại từ 'it' (Resumptive Pronoun)." },
          { prompt: "Commuters ___ more than two hours daily often suffer from chronic fatigue.", wrong: "travelled", right: "travelling", why: "Commuters chủ động di chuyển -> rút gọn bằng V-ing 'travelling'." },
          { prompt: "Norway was one of the earliest nations ___ electric ferry networks.", wrong: "adopting", right: "to adopt", why: "Sau so sánh nhất ('the earliest') rút gọn bằng to-V -> to adopt." },
          { prompt: "Renewable energy, ___ creates thousands of skilled jobs, is expanding rapidly.", wrong: "that", right: "which", why: "Mệnh đề quan hệ không xác định (có dấu phẩy) tuyệt đối không dùng 'that'." }
        ],
        "Rút gọn chủ động -> V-ing; bị động -> V3/ed; sau the first/only/so sánh nhất -> to-V; không lặp tân ngữ (it/them) khi đã có which/that.",
        "Rút gọn mệnh đề quan hệ là cách nhanh nhất để nâng câu Task 1 & Task 2 lên phong cách học thuật cô đọng."
      )
    ]
  });

  // --- 3. Câu Điều kiện (item_85 .. item_89) ---
  addTheory({
    index: 85, tierId: "t3", band: "5.5–6.5", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U3, sectionName: "Câu Điều kiện (Conditionals)",
    title: "Lý thuyết: Câu Điều kiện Loại 0, Loại 1 & Unless / Provided that / In case",
    notesHtml: makeTheoryHtml(
      "Câu Điều Kiện Loại 0, Loại 1 & Các Liên Từ Thay Thế If",
      [
        {
          heading: "Công thức Loại 0 và Loại 1",
          body: "<table><thead><tr><th>Loại</th><th>Công thức</th><th>Cách dùng &amp; Ví dụ</th></tr></thead><tbody>" +
            "<tr><td><strong>Loại 0</strong> (Quy luật)</td><td><em>If + HTĐ, HTĐ</em></td><td>Sự thật khoa học, kết quả tất yếu: <em>If temperatures <strong>rise</strong>, polar ice <strong>melts</strong>.</em></td></tr>" +
            "<tr><td><strong>Loại 1</strong> (Có thật ở TL)</td><td><em>If + HTĐ, will / can / may / should + V</em></td><td>Tình huống hoàn toàn có thể xảy ra: <em>If cities <strong>subsidise</strong> buses, congestion <strong>will ease</strong>.</em></td></tr></tbody></table>"
        },
        {
          heading: "4 Liên từ điều kiện ăn điểm IELTS thay cho 'If'",
          body: "<ul><li><strong>Unless = If ... not (Trừ phi):</strong> <em>Traffic will worsen <strong>unless</strong> rail capacity expands.</em> (KHÔNG dùng phủ định thêm ngay sau <em>unless</em>).</li>" +
            "<li><strong>Provided (that) / As long as (Miễn là):</strong> <em>Remote work boosts output <strong>provided that</strong> communication stays clear.</em></li>" +
            "<li><strong>In case + S + V (Phòng khi):</strong> hành động làm TRƯỚC để dự phòng (<em>Carry a raincoat <strong>in case</strong> it rains</em> — khác với <em>if</em>).</li></ul>"
        }
      ],
      "KHÔNG bao giờ đặt 'will' ngay trong mệnh đề 'If / Unless / Provided that'!"
    )
  });

  addTheory({
    index: 86, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Speaking"],
    unitTitle: U3, sectionName: "Câu Điều kiện (Conditionals)",
    title: "Lý thuyết: Câu Điều kiện Loại 2 & Loại 3 (Giả định Hiện tại & Quá khứ)",
    notesHtml: makeTheoryHtml(
      "Câu Điều Kiện Loại 2 & Loại 3 — Giả Định Không Có Thật",
      [
        {
          heading: "Đối chiếu Loại 2 (Hiện tại/Tương lai) vs. Loại 3 (Quá khứ)",
          body: "<table><thead><tr><th>Loại</th><th>Mệnh đề If</th><th>Mệnh đề chính</th><th>Ví dụ học thuật</th></tr></thead><tbody>" +
            "<tr><td><strong>Loại 2</strong><br>(Không thật ở hiện tại / giả thuyết ít khả năng)</td><td><em>If + S + V2/ed</em><br>(<em>to be</em> dùng <strong>were</strong> cho mọi ngôi)</td><td><em>S + would / could / might + V(bare)</em></td><td><em>If governments <strong>invested</strong> more in rail, air quality <strong>would improve</strong>.</em></td></tr>" +
            "<tr><td><strong>Loại 3</strong><br>(Không thật ở quá khứ — hối tiếc / phân tích lịch sử)</td><td><em>If + S + had + V3/ed</em></td><td><em>S + would / could / might + have + V3/ed</em></td><td><em>If planners <strong>had preserved</strong> the wetlands, the town <strong>would have avoided</strong> severe flooding.</em></td></tr></tbody></table>"
        }
      ],
      "Trong IELTS Writing Task 2, câu điều kiện Loại 2 giúp lập luận giả định thuyết phục ('If tuition were completely free, universities might face overcrowding'). Tuyệt đối không đặt 'would' trong mệnh đề If!"
    )
  });

  addPractice({
    index: 87, tierId: "t3", band: "5.5–6.5", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U3, sectionName: "Câu Điều kiện (Conditionals)",
    title: "Luyện tập: Chia động từ Câu Điều kiện Loại 0, 1, 2, 3",
    questions: [
      makeDropdownProblem(
        "oer_g_87a", 1,
        "Chọn đúng dạng động từ cho từng loại câu điều kiện:",
        [
          { prompt: "If households separate organic waste, municipal landfills ___ less methane.", options: ["produce", "produced", "would have produced"], answer: "produce", why: "Quy luật khoa học luôn đúng (Loại 0) -> Hiện tại Đơn 'produce'." },
          { prompt: "If the council builds dedicated bike lanes, more pupils ___ to school safely.", options: ["will cycle", "would cycle", "cycled"], answer: "will cycle", why: "Mệnh đề If ở Hiện tại Đơn ('builds') -> Điều kiện Loại 1: will cycle." },
          { prompt: "If I ___ in charge of urban design, I would plant trees along every avenue.", options: ["were", "am", "will be"], answer: "were", why: "Điều kiện Loại 2 giả định hiện tại (vế chính 'would plant') -> dùng 'were'." },
          { prompt: "If the company ___ safety checks earlier, the recall would not have happened.", options: ["had tightened", "tightened", "would tighten"], answer: "had tightened", why: "Vế chính 'would not have happened' -> Điều kiện Loại 3: had + V3." },
          { prompt: "Young artists could reach wider audiences if public galleries ___ free entry.", options: ["offered", "offer", "had offered"], answer: "offered", why: "Vế chính 'could reach' (Loại 2) -> mệnh đề If chia Quá khứ Đơn 'offered'." },
          { prompt: "She would have caught the early express if her alarm ___ on time.", options: ["had rung", "rang", "rings"], answer: "had rung", why: "Điều kiện Loại 3 (would have caught) -> had + V3 (had rung)." }
        ],
        "Loại 0: HTĐ – HTĐ; Loại 1: HTĐ – will V; Loại 2: QKĐ (were) – would V; Loại 3: had V3 – would have V3.",
        "Luôn đối chiếu vế đã chia sẵn để xác định ngay loại câu điều kiện."
      )
    ]
  });

  addPractice({
    index: 88, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Reading"],
    unitTitle: U3, sectionName: "Câu Điều kiện (Conditionals)",
    title: "Luyện tập: Phân biệt Unless, Provided that, As long as & In case",
    questions: [
      makeDropdownProblem(
        "oer_g_88a", 1,
        "Chọn liên từ điều kiện phù hợp nhất về ngữ nghĩa:",
        [
          { prompt: "Coastal towns will face recurring floods ___ stronger sea walls are constructed.", options: ["unless", "if", "provided that"], answer: "unless", why: "Unless = trừ phi (nếu không xây đê biển thì sẽ ngập)." },
          { prompt: "Students may borrow rare journals ___ they read them inside the archive room.", options: ["provided that", "unless", "in case"], answer: "provided that", why: "Provided that = với điều kiện là / miễn là." },
          { prompt: "Back up your research files on an external drive ___ your laptop breaks down.", options: ["in case", "unless", "as long as"], answer: "in case", why: "In case = phòng khi (làm trước để dự phòng sự cố)." },
          { prompt: "Online learning works effectively ___ students have stable internet access.", options: ["as long as", "unless", "in case of"], answer: "as long as", why: "As long as = miễn là (đi kèm mệnh đề S + V)." },
          { prompt: "Keep emergency contact numbers near the entrance ___ a power failure.", options: ["in case of", "in case", "unless"], answer: "in case of", why: "Theo sau là cụm danh từ 'a power failure' -> dùng giới từ 'in case of'." }
        ],
        "Unless (= if not), provided that / as long as (= miễn là), in case + S + V (= phòng khi), in case of + N.",
        "Tránh dùng 'unless + not' (ví dụ sai: unless they don't act -> đúng: unless they act)."
      )
    ]
  });

  addPractice({
    index: 89, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Mistakes"],
    unitTitle: U3, sectionName: "Câu Điều kiện (Conditionals)",
    title: "Luyện tập: Sửa lỗi Câu Điều kiện trong bài luận IELTS",
    questions: [
      makeErrorProblem(
        "oer_g_89a", 1,
        "Phát hiện và sửa các lỗi sai kinh điển trong câu điều kiện:",
        [
          { prompt: "If governments ___ heavier taxes on fossil fuels, green energy would grow faster.", wrong: "would impose", right: "imposed", why: "Không đặt 'would' trong mệnh đề If; Loại 2 dùng Quá khứ Đơn 'imposed'." },
          { prompt: "Air quality will not improve unless factories ___ filtering their exhaust.", wrong: "do not start", right: "start", why: "Unless đã mang nghĩa phủ định -> không dùng phủ định kép 'do not start'." },
          { prompt: "If the hospital ___ more nurses last year, waiting times would have fallen.", wrong: "hired", right: "had hired", why: "Vế chính là 'would have fallen' (Loại 3) -> mệnh đề If phải dùng had + V3." },
          { prompt: "If public transport ___ reliable tomorrow, commuters will leave cars at home.", wrong: "will be", right: "is", why: "Không dùng 'will' trong mệnh đề If Loại 1 -> dùng Hiện tại Đơn 'is'." },
          { prompt: "If I ___ you, I would compare tuition costs before choosing a university.", wrong: "am", right: "were", why: "Mẫu khuyên bảo chuẩn Loại 2: If I were you, I would..." }
        ],
        "Ba quy tắc bất di bất dịch: (1) Không đặt will/would sau If, (2) Không dùng phủ định kép sau Unless, (3) Khớp cặp thì Loại 1 / Loại 2 / Loại 3.",
        "Bạn có thể học thêm đảo ngữ câu điều kiện (Should/Were/Had...) ở Bài 149–150 Tầng 5 để nâng lên Band 8.0+."
      )
    ]
  });

  // --- 4. Câu Gián tiếp / Tường thuật (item_90 .. item_93) ---
  addTheory({
    index: 90, tierId: "t3", band: "5.5–6.5", skills: ["Core", "Writing", "Speaking"],
    unitTitle: U3, sectionName: "Câu Gián tiếp (Reported Speech)",
    title: "Lý thuyết: Quy tắc Lùi thì, Đổi đại từ & Trạng ngữ trong Câu Gián tiếp",
    notesHtml: makeTheoryHtml(
      "Câu Gián Tiếp (Reported Speech): Quy Tắc Lùi Thì & Chuyển Đổi",
      [
        {
          heading: "Bảng lùi 1 bậc thì khi động từ tường thuật ở Quá khứ (said / told / stated)",
          body: "<table><thead><tr><th>Trực tiếp</th><th>Gián tiếp (Lùi thì)</th><th>Trạng ngữ thời gian / nơi chốn</th></tr></thead><tbody>" +
            "<tr><td>Hiện tại Đơn / Tiếp diễn</td><td>Quá khứ Đơn / Tiếp diễn</td><td><em>now &rarr; then · today &rarr; that day</em></td></tr>" +
            "<tr><td>Quá khứ Đơn / HTHT</td><td>Quá khứ Hoàn thành (<em>had + V3</em>)</td><td><em>yesterday &rarr; the day before / the previous day</em></td></tr>" +
            "<tr><td><em>will / can / may / must</em></td><td><em>would / could / might / had to</em></td><td><em>tomorrow &rarr; the next/following day · here &rarr; there</em></td></tr></tbody></table>"
        },
        {
          heading: "Khi nào KHÔNG cần lùi thì?",
          body: "<ul><li>Động từ tường thuật ở <strong>Hiện tại</strong> (<em>Scientists <strong>argue</strong> that... / The report <strong>shows</strong> that...</em>).</li>" +
            "<li>Nội dung tường thuật là <strong>chân lý hiển nhiên</strong> hoặc <strong>vẫn còn đúng ở hiện tại</strong> (<em>The lecturer explained that sound travels slower than light</em>).</li>" +
            "<li><strong>Phân biệt say vs. tell:</strong> <em>say (to sb) that...</em> (KHÔNG viết <em>say me</em>) · <em>tell + sb + that...</em> (LUÔN có tân ngữ người sau <em>tell</em>).</li></ul>"
        }
      ],
      "Trong IELTS Writing Task 2, bạn thường tường thuật quan điểm xã hội ở Hiện tại ('Critics contend that...', 'Supporters claim that...') nên không cần lùi thì."
    )
  });

  addTheory({
    index: 91, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Speaking"],
    unitTitle: U3, sectionName: "Câu Gián tiếp (Reported Speech)",
    title: "Lý thuyết: Tường thuật Câu hỏi & Động từ Tường thuật Học thuật",
    notesHtml: makeTheoryHtml(
      "Tường Thuật Câu Hỏi & Hệ Thống Động Từ Tường Thuật (Reporting Verbs)",
      [
        {
          heading: "Tường thuật Câu hỏi — Tuyệt đối KHÔNG đảo trợ động từ",
          body: "<ul><li><strong>Câu hỏi Yes/No:</strong> <em>asked + (sb) + <strong>if / whether</strong> + S + V</em>.<br><em>\"Are you free?\" &rarr; He asked me <strong>whether I was</strong> free.</em></li>" +
            "<li><strong>Câu hỏi Wh-:</strong> <em>asked + (sb) + <strong>Wh-word</strong> + S + V</em>.<br><em>\"Where does the bus stop?\" &rarr; She asked <strong>where the bus stopped</strong>.</em> (Sai: <em>...where did the bus stop</em>).</li></ul>"
        },
        {
          heading: "4 Khuôn mẫu Động từ Tường thuật học thuật (Band 7.0+)",
          body: "<ul><li><strong>Verb + to-V:</strong> <em>agree, offer, promise, refuse, threaten</em> (<em>The firm <strong>promised to cut</strong> waste.</em>)</li>" +
            "<li><strong>Verb + sb + to-V:</strong> <em>advise, encourage, remind, warn, urge, persuade</em> (<em>Doctors <strong>urge residents to exercise</strong>.</em>)</li>" +
            "<li><strong>Verb + V-ing / Prep + V-ing:</strong> <em>admit, deny, suggest, recommend, apologise for, insist on, accuse sb of</em>.</li>" +
            "<li><strong>Verb + that + S + V:</strong> <em>argue, claim, contend, maintain, point out, acknowledge, confirm</em>.</li></ul>"
        }
      ],
      "Dùng đa dạng động từ tường thuật (contend, acknowledge, urge, warn) thay vì lặp đi lặp lại 'say' và 'think' giúp bài Writing ghi điểm rất cao."
    )
  });

  addPractice({
    index: 92, tierId: "t3", band: "5.5–6.5", skills: ["Core", "Speaking"],
    unitTitle: U3, sectionName: "Câu Gián tiếp (Reported Speech)",
    title: "Luyện tập: Chuyển đổi Câu Trần thuật & Câu Hỏi sang Gián tiếp",
    questions: [
      makeDropdownProblem(
        "oer_g_92a", 1,
        "Chọn vế câu tường thuật đúng ngữ pháp và trật tự từ:",
        [
          { prompt: "The tour guide asked the visitors ___ they had visited the citadel before.", options: ["whether", "that", "did"], answer: "whether", why: "Tường thuật câu hỏi Yes/No dùng if hoặc whether + S + V." },
          { prompt: "The examiner asked me where ___ during my secondary school years.", options: ["I had lived", "had I lived", "did I live"], answer: "I had lived", why: "Câu hỏi tường thuật giữ trật tự trần thuật S + V (không đảo trợ động từ)." },
          { prompt: "The spokesperson ___ journalists that the subway would open in October.", options: ["told", "said", "spoke"], answer: "told", why: "Có tân ngữ người 'journalists' đi liền phía sau -> dùng told (không dùng said + sb)." },
          { prompt: "She said she ___ submit the environmental audit the following week.", options: ["would", "will", "shall"], answer: "would", why: "Động từ tường thuật ở quá khứ ('said') + 'the following week' -> lùi will thành would." },
          { prompt: "My supervisor asked me why ___ the previous seminar.", options: ["I had missed", "did I miss", "I miss"], answer: "I had missed", why: "Trật tự S + V và lùi thì Quá khứ Đơn thành Quá khứ Hoàn thành (had missed)." }
        ],
        "Câu hỏi gián tiếp luôn dùng trật tự S + V (không đảo do/does/did); tell + sb + that ≠ say + that; lùi thì khi động từ tường thuật ở quá khứ.",
        "Tránh dùng dấu chấm hỏi (?) ở cuối câu tường thuật ('He asked where I lived.')."
      )
    ]
  });

  addPractice({
    index: 93, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Speaking"],
    unitTitle: U3, sectionName: "Câu Gián tiếp (Reported Speech)",
    title: "Luyện tập: Cấu trúc Động từ Tường thuật Học thuật (Reporting Verbs)",
    questions: [
      makeDropdownProblem(
        "oer_g_93a", 1,
        "Chọn đúng cấu trúc theo sau các động từ tường thuật học thuật:",
        [
          { prompt: "Health officials strongly urge citizens ___ sugary beverages.", options: ["to limit", "limiting", "limit"], answer: "to limit", why: "Urge + sb + to V." },
          { prompt: "The factory director initially denied ___ untreated water into the canal.", options: ["releasing", "to release", "release"], answer: "releasing", why: "Deny + V-ing = phủ nhận đã làm gì." },
          { prompt: "The urban planner advised the council ___ the historic railway bridge.", options: ["to preserve", "preserving", "preserve"], answer: "to preserve", why: "Advise + sb + to V (khi không có tân ngữ người mới dùng advise + V-ing)." },
          { prompt: "Critics accused the airline of ___ hidden baggage charges.", options: ["imposing", "to impose", "impose"], answer: "imposing", why: "Accuse + sb + of + V-ing." },
          { prompt: "The committee apologised for ___ the scholarship announcement.", options: ["delaying", "to delay", "delayed"], answer: "delaying", why: "Apologise for + V-ing." },
          { prompt: "Several economists maintain ___ targeted tax breaks stimulate innovation.", options: ["that", "to", "what"], answer: "that", why: "Maintain + that + S + V = giữ vững quan điểm rằng." }
        ],
        "Nhớ 4 mẫu động từ tường thuật: urge/advise/warn + sb + to-V; deny/admit/suggest + V-ing; accuse of / apologise for + V-ing; maintain/contend/argue + that + S + V.",
        "Phân biệt advise + V-ing (không có tân ngữ) vs. advise + sb + to V (có tân ngữ người)."
      )
    ]
  });

  // --- 5. Câu Bị động (item_94 .. item_99) ---
  addTheory({
    index: 94, tierId: "t3", band: "5.5–6.5", skills: ["Core", "Writing", "Reading"],
    unitTitle: U3, sectionName: "Câu Bị động (Passive Voice)",
    title: "Lý thuyết: Công thức Bị động theo Thì & Modals (và Ngoại lệ Nội động từ)",
    notesHtml: makeTheoryHtml(
      "Câu Bị Động (Passive Voice): Khung Công Thức Chuẩn",
      [
        {
          heading: "Công thức cốt lõi: S + BE (chia theo thì) + V3/ed (+ by Agent)",
          body: "<table><thead><tr><th>Thì / Cấu trúc</th><th>Chủ động</th><th>Bị động</th></tr></thead><tbody>" +
            "<tr><td>Hiện tại Đơn / Quá khứ Đơn</td><td><em>collects / collected</em></td><td><em>am/is/are + V3</em> · <em>was/were + V3</em></td></tr>" +
            "<tr><td>Tiếp diễn (HT / QK)</td><td><em>is building / was building</em></td><td><em>is/are <strong>being</strong> + V3</em> · <em>was/were <strong>being</strong> + V3</em></td></tr>" +
            "<tr><td>Hoàn thành (HT / QK)</td><td><em>has built / had built</em></td><td><em>has/have <strong>been</strong> + V3</em> · <em>had <strong>been</strong> + V3</em></td></tr>" +
            "<tr><td>Modal Verbs &amp; Future</td><td><em>will / must / can + V</em></td><td><em>will / must / can + <strong>be</strong> + V3</em></td></tr></tbody></table>"
        },
        {
          heading: "3 Lưu ý quan trọng để không mất điểm oan",
          body: "<ul><li><strong>KHÔNG chia bị động Nội động từ:</strong> <em>happen, occur, appear, disappear, rise, fall, exist, remain, consist of</em> (Sai: <em>was happened</em>).</li>" +
            "<li><strong>Lược bỏ 'by people / by someone / by them'</strong> khi tác nhân không quan trọng hoặc đã rõ ngữ cảnh.</li>" +
            "<li><strong>Phân biệt by (tác nhân) vs. with (công cụ/nguyên liệu):</strong> <em>The beans are crushed <strong>by</strong> a roller</em> vs. <em>The mixture is heated <strong>with</strong> steam</em>.</li></ul>"
        }
      ],
      "Trong mọi dạng bị động, phải kiểm tra đủ 2 yếu tố: động từ 'be' chia đúng thì/ngôi VÀ phân từ quá khứ V3/ed."
    )
  });

  addTheory({
    index: 95, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Reading"],
    unitTitle: U3, sectionName: "Câu Bị động (Passive Voice)",
    title: "Lý thuyết: Bị động Khách quan (Task 2) & Bị động Quy trình (Task 1 Process)",
    notesHtml: makeTheoryHtml(
      "Ứng Dụng Bị Động Học Thuật: Task 1 Process & Task 2 Khách Quan",
      [
        {
          heading: "1. Bị động Khách quan (Impersonal Passive) — IELTS Writing Task 2",
          body: "<p>Dùng với các động từ nhận định: <em>believe, argue, consider, claim, estimate, widely accept</em>.</p>" +
            "<ul><li><strong>Mẫu 1:</strong> <em>It is widely argued / believed / estimated that + S + V...</em><br>Ví dụ: <em><strong>It is widely acknowledged that</strong> early childhood education shapes lifelong learning.</em></li>" +
            "<li><strong>Mẫu 2 (Nâng cao):</strong> <em>S + is/are believed / thought / expected + <strong>to V</strong></em> (hiện tại/tương lai) hoặc <em><strong>to have + V3</strong></em> (quá khứ).<br>Ví dụ: <em>Ancient traders <strong>are thought to have crossed</strong> this desert two millennia ago.</em></li></ul>"
        },
        {
          heading: "2. Bị động Quy trình (Process Diagrams — IELTS Writing Task 1)",
          body: "<p>Trong sơ đồ sản xuất/tái chế (nhân tạo), trọng tâm là <strong>sản phẩm/nguyên liệu</strong> chứ không phải công nhân &rarr; dùng Hiện tại Đơn Bị động kết hợp từ nối trình tự (<em>First, Next, Subsequently, Once + S + has been V3, Finally</em>):</p>" +
            "<ul><li><em>First, used plastic bottles <strong>are collected</strong> and <strong>sorted</strong> by colour. Once they <strong>have been washed</strong>, the bottles <strong>are shredded</strong> into tiny flakes.</em></li></ul>"
        }
      ],
      "Lưu ý ngoại lệ Process tự nhiên (vòng đời ếch, chu trình mưa): chủ thể tự vận động nên dùng Chủ động ('Eggs hatch into tadpoles'), không ép sang Bị động!"
    )
  });

  addPractice({
    index: 96, tierId: "t3", band: "5.5–6.5", skills: ["Core", "Writing"],
    unitTitle: U3, sectionName: "Câu Bị động (Passive Voice)",
    title: "Luyện tập: Chia Câu Bị động theo Thì & Modal Verbs",
    questions: [
      makeGapfillProblem(
        "oer_g_96a", 1,
        "Chia động từ trong ngoặc ở thể Bị động đúng thì và ngôi:",
        [
          { prompt: "Over 500 electric charging stations ___ (install) across the city since 2022.", answer: "have been installed", why: "Chủ ngữ số nhiều + 'since 2022' -> Hiện tại Hoàn thành Bị động: have been installed." },
          { prompt: "A new pedestrian bridge ___ (currently / build) across the eastern canal.", answer: "is currently being built|currently is being built", why: "Dấu hiệu 'currently' -> Hiện tại Tiếp diễn Bị động: is currently being built." },
          { prompt: "Industrial wastewater must ___ (treat) thoroughly before entering local rivers.", answer: "be treated", why: "Sau modal 'must' -> be + V3 (be treated)." },
          { prompt: "The historic observatory ___ (construct) in 1894 by local stonemasons.", answer: "was constructed", why: "Mốc quá khứ 'in 1894' + chủ ngữ số ít -> was constructed." },
          { prompt: "By next June, all printed records ___ (digitise) for public access.", answer: "will have been digitised|will have been digitized", why: "Mốc tương lai 'By next June' -> Tương lai Hoàn thành Bị động." }
        ],
        "Bị động = be (chia đúng thì/ngôi/modal) + V3/ed: is being V3 (tiếp diễn), have been V3 (hoàn thành), modal + be + V3.",
        "Chú ý 'being' trong bị động tiếp diễn và 'been' trong bị động hoàn thành."
      )
    ]
  });

  addPractice({
    index: 97, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Reading"],
    unitTitle: U3, sectionName: "Câu Bị động (Passive Voice)",
    title: "Luyện tập: Bị động Khách quan (Impersonal Passive)",
    questions: [
      makeDropdownProblem(
        "oer_g_97a", 1,
        "Chọn cấu trúc Bị động Khách quan chính xác cho IELTS Writing Task 2:",
        [
          { prompt: "___ that prolonged noise exposure increases stress hormones.", options: ["It is widely accepted", "There is widely accepted", "It widely accepts"], answer: "It is widely accepted", why: "Cấu trúc chuẩn: It is + adv + V3 + that + mệnh đề." },
          { prompt: "Urban trees are believed ___ summer street temperatures by up to three degrees.", options: ["to lower", "lowering", "that they lower"], answer: "to lower", why: "Mẫu 2 (chủ ngữ cụ thể): S + are believed + to V." },
          { prompt: "Early Polynesian navigators are thought ___ stars to cross the Pacific.", options: ["to have used", "to use now", "using"], answer: "to have used", why: "Hành động xảy ra trong quá khứ trước thời điểm nhận định -> to have + V3." },
          { prompt: "The new metro extension is expected ___ daily road traffic by 20%.", options: ["to cut", "cutting", "to be cutting by"], answer: "to cut", why: "Be expected + to V (nghĩa chủ động đối với tác động của tuyến metro)." },
          { prompt: "In 2019, three local hospitals ___ additional emergency grants.", options: ["were awarded", "awarded to", "was awarded"], answer: "were awarded", why: "Bị động động từ 2 tân ngữ ('award sb sth') với chủ ngữ số nhiều -> were awarded." }
        ],
        "Hai khung vàng Impersonal Passive: (1) It is widely argued/believed that + S + V; (2) S + is/are thought to V (hiện tại/TL) hoặc to have V3 (quá khứ).",
        "Bị động khách quan giúp lập luận IELTS Writing Task 2 tránh lặp 'Many people think that...' quá nhiều lần."
      )
    ]
  });

  addPractice({
    index: 98, tierId: "t3", band: "5.5–6.5", skills: ["Writing"],
    unitTitle: U3, sectionName: "Câu Bị động (Passive Voice)",
    title: "Luyện tập: Viết câu Bị động mô tả Sơ đồ Quy trình (Task 1 Process)",
    questions: [
      makeGapfillProblem(
        "oer_g_98a", 1,
        "Hoàn thành các bước trong quy trình tái chế giấy bằng Hiện tại Đơn hoặc Hiện tại Hoàn thành Bị động:",
        [
          { prompt: "First, waste paper from offices and homes ___ (collect) by recycling trucks.", answer: "is collected", why: "Waste paper không đếm được -> is collected." },
          { prompt: "Next, the collected paper ___ (sort) manually to remove staples and plastic covers.", answer: "is sorted", why: "Hiện tại Đơn Bị động cho quy trình -> is sorted." },
          { prompt: "Once the sheets ___ (wash) with warm water and soap, ink particles separate from the fibres.", answer: "have been washed|are washed", why: "Sau 'Once' diễn tả bước đã xong trước bước tiếp theo -> have been washed (hoặc are washed)." },
          { prompt: "Subsequently, the wet pulp ___ (press) between heated rollers to squeeze out moisture.", answer: "is pressed", why: "Pulp không đếm được -> is pressed." },
          { prompt: "Finally, the dried sheets ___ (cut) into standard sizes and packaged for delivery.", answer: "are cut", why: "Sheets số nhiều + V3 của cut là cut -> are cut." }
        ],
        "Mô tả quy trình sản xuất: dùng Hiện tại Đơn Bị động (is/are + V3) xen kẽ 'Once + S + has/have been + V3' để tăng tính mạch lạc và đa dạng cấu trúc.",
        "Luôn kiểm tra danh từ vật liệu đếm được số nhiều (bottles -> are) hay không đếm được (paper, pulp, glass -> is)."
      )
    ]
  });

  addPractice({
    index: 99, tierId: "t3", band: "5.5–6.5", skills: ["Writing", "Mistakes", "Core"],
    unitTitle: U3, sectionName: "Câu Bị động (Passive Voice)",
    title: "Luyện tập: Tổng ôn & Sửa lỗi Chương 3 (Quan hệ, Điều kiện, Gián tiếp, Bị động)",
    questions: [
      makeErrorProblem(
        "oer_g_99a", 1,
        "Rà soát và sửa 6 lỗi tổng hợp thuộc 4 chủ điểm Chương 3:",
        [
          { prompt: "A rapid drop in bicycle theft ___ after secure racks were installed.", wrong: "was occurred", right: "occurred", why: "Occur là nội động từ, không chia bị động." },
          { prompt: "Solar farms, ___ require open sunny land, are often built in arid regions.", wrong: "that", right: "which", why: "Mệnh đề quan hệ không xác định sau dấu phẩy không dùng 'that'." },
          { prompt: "She asked the librarian where ___ the historical atlas.", wrong: "could she find", right: "she could find", why: "Câu hỏi gián tiếp giữ trật tự S + V." },
          { prompt: "If schools ___ coding earlier, graduates would adapt to tech jobs more smoothly.", wrong: "would teach", right: "taught", why: "Không đặt 'would' trong mệnh đề If Loại 2." },
          { prompt: "The report ___ by the environmental agency last month sparked public debate.", wrong: "publishing", right: "published", why: "Báo cáo ĐƯỢC xuất bản (bị động) -> rút gọn V3 'published'." },
          { prompt: "Our team interviewed eighty nurses, most of ___ praised the flexible shift system.", wrong: "them", right: "whom", why: "Sau dấu phẩy nối cùng một câu chỉ người dùng 'most of whom'." }
        ],
        "Ôn trọn 4 trụ cột Chương 3: Nội động từ không bị động, Quan hệ có phẩy dùng which/whom, Câu hỏi gián tiếp giữ S+V, Không đặt would sau If.",
        "Hoàn thành Chương 3 (item_77..99): bạn đã sẵn sàng bước sang Chương 4 Ngữ pháp Học thuật Writing!"
      )
    ]
  });

  // =========================================================================
  // CHƯƠNG 4: GRAMMAR IN WRITING — VĂN VIẾT HỌC THUẬT (item_100 .. item_120, Tầng 4: 6.0–7.5)
  // =========================================================================

  // --- 1. Liên kết Ý & Tương phản (item_100 .. item_103) ---
  addTheory({
    index: 100, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Reading"],
    unitTitle: U4, sectionName: "Liên kết Ý & Mạch lạc Văn bản",
    title: "Lý thuyết: Hệ thống Từ nối Học thuật & Quy chiếu Mạch lạc (Cohesion)",
    notesHtml: makeTheoryHtml(
      "Hệ Thống Từ Nối Học Thuật & Phép Quy Chiếu (Coherence & Cohesion)",
      [
        {
          heading: "Phân biệt 3 Loại Từ nối để đặt đúng dấu câu",
          body: "<table><thead><tr><th>Loại từ nối</th><th>Ví dụ tiêu biểu</th><th>Quy tắc dấu câu &amp; Cấu trúc</th></tr></thead><tbody>" +
            "<tr><td><strong>1. Liên từ Phụ thuộc</strong></td><td><em>although, whereas, while, because, since, unless</em></td><td>Theo sau là <strong>Mệnh đề S + V</strong>. Đứng đầu câu thì có dấu phẩy giữa 2 vế.</td></tr>" +
            "<tr><td><strong>2. Giới từ / Cụm giới từ</strong></td><td><em>despite, in spite of, due to, owing to, because of, regarding</em></td><td>Theo sau là <strong>Danh từ / Cụm N / V-ing</strong> (KHÔNG đi thẳng với S + V).</td></tr>" +
            "<tr><td><strong>3. Trạng từ Liên kết</strong></td><td><em>however, nevertheless, moreover, furthermore, therefore, consequently</em></td><td>Đứng đầu câu mới (<em>... . However, ...</em>) hoặc sau dấu chấm phẩy (<em>...; however, ...</em>).</td></tr></tbody></table>"
        },
        {
          heading: "Phép quy chiếu nâng cao: 'This + Danh từ bao quát' (Summary Nouns)",
          body: "<p>Thay vì viết mơ hồ <em>'This causes problems'</em>, dùng <strong>This / Such + Danh từ khái quát</strong> (<em>This trend, This policy, Such measures, This phenomenon</em>) giúp tăng mạnh điểm Cohesion Band 7.5+:</p>" +
            "<ul><li><em>More commuters are switching to electric bicycles. <strong>This shift</strong> has eased morning gridlock in central districts.</em></li></ul>"
        }
      ],
      "Lạm dụng 'Firstly, Secondly, Moreover, Furthermore' ở mọi câu sẽ làm bài viết trở nên máy móc (mechanical cohesion — kẹt ở Band 6.0). Hãy xen kẽ mệnh đề phụ và 'This + Noun'."
    )
  });

  addTheory({
    index: 101, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Reading"],
    unitTitle: U4, sectionName: "Liên kết Ý & Mạch lạc Văn bản",
    title: "Lý thuyết: Diễn đạt Tương phản & Nhượng bộ (Although / Whereas / Despite / However)",
    notesHtml: makeTheoryHtml(
      "Cấu Trúc Tương Phản & Nhượng Bộ Chuẩn Band 7.0–8.0",
      [
        {
          heading: "4 Khuôn mẫu đối lập dùng linh hoạt trong Task 1 & Task 2",
          body: "<ul><li><strong>Although / Even though + S + V, S + V:</strong> nhượng bộ 2 mặt cùng một chủ thể.<br><em><strong>Although</strong> underground rail is expensive to build, it carries far more passengers than highways.</em></li>" +
            "<li><strong>Whereas / While + S1 + V1, S2 + V2:</strong> so sánh đối lập 2 đối tượng/nhóm số liệu khác nhau.<br><em><strong>Whereas</strong> wind power tripled in Denmark, coal usage declined sharply.</em></li>" +
            "<li><strong>Despite / In spite of + Noun / V-ing / the fact that + S + V:</strong><br><em><strong>Despite</strong> heavy initial outlay, solar roofs pay for themselves within six years.</em><br>(TUYỆT ĐỐI KHÔNG viết <em>Despite of</em>!)</li>" +
            "<li><strong>In contrast, / By contrast, / On the other hand, / Nevertheless,:</strong> mở câu tương phản mới hoặc đứng sau dấu chấm phẩy (;).</li></ul>"
        }
      ],
      "Dùng 'On the other hand' chỉ để chuyển sang mặt đối lập của CÙNG vấn đề (không dùng để liệt kê thêm ý cùng chiều)."
    )
  });

  addPractice({
    index: 102, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Liên kết Ý & Mạch lạc Văn bản",
    title: "Luyện tập: Chọn Từ nối đúng loại (Liên từ vs. Giới từ vs. Trạng từ)",
    questions: [
      makeDropdownProblem(
        "oer_g_102a", 1,
        "Chọn từ nối khớp đúng cấu trúc ngữ pháp phía sau:",
        [
          { prompt: "___ strict noise regulations, late-night construction still disturbs nearby residents.", options: ["Despite", "Although", "However"], answer: "Despite", why: "Theo sau là cụm danh từ 'strict noise regulations' -> giới từ Despite." },
          { prompt: "___ public bicycles are cheap to rent, many hills discourage casual riders.", options: ["Although", "In spite of", "Despite"], answer: "Although", why: "Theo sau là mệnh đề đầy đủ S + V -> liên từ Although." },
          { prompt: "Oil output fell by 12% in 2022; ___, natural gas supply climbed marginally.", options: ["by contrast", "whereas", "despite"], answer: "by contrast", why: "Đứng giữa dấu chấm phẩy (;) và dấu phẩy (,) -> trạng từ/cụm trạng từ liên kết 'by contrast'." },
          { prompt: "___ urban schools enjoy high-speed fibre, many mountain classrooms still lack bandwidth.", options: ["Whereas", "However", "In spite of"], answer: "Whereas", why: "Nối hai mệnh đề đối lập trực tiếp trong cùng 1 câu -> liên từ Whereas." },
          { prompt: "In spite of ___ a modest budget, the rural clinic expanded maternal care.", options: ["having", "it had", "have"], answer: "having", why: "Sau giới từ 'In spite of' dùng V-ing (having) hoặc cụm danh từ." },
          { prompt: "Tourism brings vital income to islands. ___, uncontrolled growth can harm coral reefs.", options: ["Nevertheless", "Although", "Despite"], answer: "Nevertheless", why: "Mở đầu câu mới có dấu phẩy ngăn cách -> trạng từ liên kết Nevertheless." }
        ],
        "Despite / In spite of + N/V-ing; Although / Whereas + S + V; However / Nevertheless / By contrast đứng sau dấu chấm (.) hoặc chấm phẩy (;) và theo sau bởi dấu phẩy (,).",
        "Muốn đưa mệnh đề S + V sau 'Despite', luôn chèn cụm 'the fact that': Despite the fact that costs rose..."
      )
    ]
  });

  addPractice({
    index: 103, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Mistakes"],
    unitTitle: U4, sectionName: "Liên kết Ý & Mạch lạc Văn bản",
    title: "Luyện tập: Sửa lỗi Từ nối & Comma Splice trong bài luận Task 2",
    questions: [
      makeErrorProblem(
        "oer_g_103a", 1,
        "Sửa các lỗi dùng sai từ nối và dấu câu cực phổ biến trong IELTS Writing:",
        [
          { prompt: "___ the high installation cost, rooftop solar panels remain popular.", wrong: "Despite of", right: "Despite", why: "Chỉ có 'Despite' hoặc 'In spite of' — tuyệt đối không có 'Despite of'." },
          { prompt: "Online lectures offer flexibility___ many students still prefer seminar debates.", wrong: ", however,", right: "; however,", why: "Sửa lỗi Comma Splice: đặt dấu chấm phẩy (;) trước 'however' khi nối 2 mệnh đề độc lập." },
          { prompt: "___ traffic congestion is severe, planners are widening pedestrian zones.", wrong: "Despite", right: "Although", why: "'traffic congestion is severe' là mệnh đề S + V -> dùng liên từ Although." },
          { prompt: "Although tuition fees increased___ university applications did not decline.", wrong: ", but", right: ",", why: "Không dùng đồng thời 'Although' và 'but' trong cùng 1 câu." },
          { prompt: "Smart sensors monitor water leaks accurately. ___ reduces municipal waste dramatically.", wrong: "This", right: "This technology", why: "Thêm danh từ khái quát ('This technology') giúp phép quy chiếu rõ ràng, học thuật hơn." }
        ],
        "Xóa bỏ hoàn toàn 4 lỗi trừ điểm nặng: 'Despite of', ', however,', 'Although ... but', và 'Despite + S + V'.",
        "Mỗi khi viết 'however / therefore / moreover', hãy kiểm tra ngay xem phía trước nó là dấu chấm (.) hay dấu chấm phẩy (;)."
      )
    ]
  });

  // --- 2. Nguyên nhân – Kết quả & Mục đích (item_104 .. item_106) ---
  addTheory({
    index: 104, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Reading"],
    unitTitle: U4, sectionName: "Quan hệ Nguyên nhân – Kết quả & Mục đích",
    title: "Lý thuyết: Cấu trúc Nguyên nhân – Hệ quả & Chỉ Mục đích Học thuật",
    notesHtml: makeTheoryHtml(
      "Diễn Đạt Nguyên Nhân – Kết Quả & Mục Đích Chuẩn IELTS Writing",
      [
        {
          heading: "Phân tầng cấu trúc Nguyên nhân – Kết quả",
          body: "<table><thead><tr><th>Chiều quan hệ</th><th>Cấu trúc học thuật</th><th>Ví dụ chuẩn</th></tr></thead><tbody>" +
            "<tr><td><strong>Dẫn Nguyên nhân (+ Mệnh đề)</strong></td><td><em>because / since / as + S + V</em></td><td><em><strong>Since</strong> land is scarce, developers build taller towers.</em></td></tr>" +
            "<tr><td><strong>Dẫn Nguyên nhân (+ Cụm N)</strong></td><td><em>due to / owing to / because of / as a result of + N/V-ing</em></td><td><em>Flights were delayed <strong>due to</strong> dense coastal fog.</em></td></tr>" +
            "<tr><td><strong>Động từ Nguyên nhân &rarr; Kết quả</strong></td><td><em>lead to / result in / cause / trigger / give rise to + Kết quả</em></td><td><em>Poor insulation <strong>results in</strong> higher winter heating bills.</em></td></tr>" +
            "<tr><td><strong>Động từ Kết quả &larr; Nguyên nhân</strong></td><td><em>result from / stem from / arise from + Nguyên nhân</em></td><td><em>Many respiratory illnesses <strong>stem from</strong> fine urban dust.</em></td></tr>" +
            "<tr><td><strong>Trạng từ Kết quả</strong></td><td><em>Therefore, / Consequently, / As a result, / Thus,</em></td><td><em>Funding fell; <strong>consequently,</strong> two rural branches closed.</em></td></tr></tbody></table>"
        },
        {
          heading: "Cấu trúc Chỉ Mục đích (Purpose)",
          body: "<ul><li><strong>to / in order (not) to / so as (not) to + V(bare):</strong> dùng khi cùng chủ ngữ (<em>Cities plant trees <strong>in order to</strong> shade pavements</em>).</li>" +
            "<li><strong>so that / in order that + S + can/could/will/may + V:</strong> dùng khi khác chủ ngữ hoặc muốn nhấn mạnh khả năng (<em>Subtitles are added <strong>so that</strong> learners can follow fast speech</em>).</li></ul>"
        }
      ],
      "Cực kỳ chú ý chiều mũi tên: 'result IN + hậu quả' ngược hoàn toàn với 'result FROM + nguyên nhân'!"
    )
  });

  addPractice({
    index: 105, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Quan hệ Nguyên nhân – Kết quả & Mục đích",
    title: "Luyện tập: Phân biệt Because/Due to, Result in/from & So that/In order to",
    questions: [
      makeDropdownProblem(
        "oer_g_105a", 1,
        "Chọn cấu trúc Nguyên nhân – Kết quả hoặc Mục đích chính xác:",
        [
          { prompt: "Prolonged drought often ___ lower crop yields and higher food prices.", options: ["results in", "results from", "stems from"], answer: "results in", why: "Nguyên nhân (drought) -> kết quả (lower yields): dùng results in / leads to." },
          { prompt: "Much of the river's pollution ___ untreated agricultural runoff.", options: ["stems from", "results in", "triggers"], answer: "stems from", why: "Kết quả (pollution) bắt nguồn từ nguyên nhân (runoff) -> stems from / results from." },
          { prompt: "The outdoor concert was moved indoors ___ sudden thunderstorms.", options: ["owing to", "because", "therefore"], answer: "owing to", why: "Theo sau là cụm danh từ 'sudden thunderstorms' -> giới từ owing to / due to." },
          { prompt: "The council widened footpaths ___ pedestrians could walk safely at dusk.", options: ["so that", "in order to", "due to"], answer: "so that", why: "Theo sau là mệnh đề đầy đủ có chủ ngữ khác ('pedestrians could walk') -> so that." },
          { prompt: "Schools provide free breakfasts ___ improve concentration during morning lessons.", options: ["in order to", "so that", "owing to"], answer: "in order to", why: "Theo sau là động từ nguyên mẫu 'improve' -> in order to." },
          { prompt: "Battery costs dropped by half; ___, electric scooters became far more accessible.", options: ["consequently", "because of", "resulting in"], answer: "consequently", why: "Sau dấu chấm phẩy và trước dấu phẩy mở mệnh đề kết quả -> consequently." }
        ],
        "Result in / lead to + Kết quả ≠ result from / stem from + Nguyên nhân; due to / owing to + N ≠ because / since + S + V; in order to + V ≠ so that + S + V.",
        "Tránh viết 'The reason is because...' — hãy viết chuẩn là 'The reason is that...'."
      )
    ]
  });

  addPractice({
    index: 106, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Quan hệ Nguyên nhân – Kết quả & Mục đích",
    title: "Luyện tập: Hoàn thiện câu lập luận Nguyên nhân – Hệ quả Task 2",
    questions: [
      makeGapfillProblem(
        "oer_g_106a", 1,
        "Điền 1–3 từ thích hợp (due to, result in, stem from, in order not to, consequently) để hoàn thành chuỗi lập luận:",
        [
          { prompt: "Excessive dependence on private vehicles can ___ severe air pollution.", answer: "result in|lead to", why: "Sau modal 'can' + kết quả -> result in / lead to." },
          { prompt: "Many urban housing shortages ___ rapid rural-to-urban migration.", answer: "stem from|result from", why: "Chủ ngữ là hậu quả (shortages), tân ngữ là nguyên nhân (migration) -> stem from / result from." },
          { prompt: "The ferry service was suspended ___ strong coastal winds.", answer: "due to|owing to|because of", why: "Cụm danh từ nguyên nhân 'strong coastal winds' -> due to / owing to / because of." },
          { prompt: "Reviewers anonymise essays ___ bias their grading decisions.", answer: "in order not to|so as not to", why: "Mục đích phủ định + V nguyên mẫu: in order not to / so as not to." },
          { prompt: "Tuition subsidies were doubled; ___, enrolments among low-income youth surged.", answer: "consequently|therefore", why: "Trạng từ liên kết chỉ hệ quả giữa dấu ; và dấu , -> consequently / therefore." }
        ],
        "Phối hợp động từ nhân quả (result in / stem from) với trạng từ hệ quả (consequently) tạo chuỗi lập luận mạch lạc đạt điểm cao Task Response & Cohesion.",
        "Đừng quên 'not' đặt TRƯỚC 'to' trong mục đích phủ định: in order NOT to / so as NOT to."
      )
    ]
  });

  // --- 3. Danh từ hóa (item_107 .. item_109) ---
  addTheory({
    index: 107, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Reading"],
    unitTitle: U4, sectionName: "Danh từ hóa (Nominalisation)",
    title: "Lý thuyết: Kỹ thuật Danh từ hóa nâng cấp Văn viết lên Band 7.5+",
    notesHtml: makeTheoryHtml(
      "Kỹ Thuật Danh Từ Hóa (Nominalisation) Trong IELTS Writing",
      [
        {
          heading: "Danh từ hóa là gì và tại sao giám khảo đánh giá cực cao?",
          body: "<p><strong>Danh từ hóa</strong> là chuyển động từ hoặc tính từ sang <strong>Cụm Danh từ học thuật</strong> giúp câu văn khách quan hơn, cô đọng hơn và mở đường cho câu phức giàu thông tin:</p>" +
            "<table><thead><tr><th>Văn phong nói (Band 5.5–6.0)</th><th>Văn phong Danh từ hóa (Band 7.5+)</th></tr></thead><tbody>" +
            "<tr><td><em>Because cities grow quickly, housing gets expensive.</em></td><td><em><strong>Rapid urban expansion</strong> has driven up housing costs.</em></td></tr>" +
            "<tr><td><em>Governments spend more on roads than on trains.</em></td><td><em><strong>Public expenditure on roads</strong> exceeds <strong>investment in rail</strong>.</em></td></tr>" +
            "<tr><td><em>People fail to recycle, so waste increases.</em></td><td><em><strong>The failure to recycle</strong> contributes to <strong>a rise in landfill waste</strong>.</em></td></tr>" +
            "<tr><td><em>It is difficult to find clean water in dry regions.</em></td><td><em><strong>The difficulty of securing clean water</strong> persists in arid regions.</em></td></tr></tbody></table>"
        },
        {
          heading: "Các cặp biến đổi tần suất cao nhất IELTS",
          body: "<ul><li><em>spend &rarr; expenditure / spending</em> · <em>reduce &rarr; reduction</em> · <em>fail &rarr; failure</em> · <em>construct &rarr; construction</em> · <em>consume &rarr; consumption</em> · <em>grow &rarr; growth</em> · <em>develop &rarr; development</em> · <em>rely &rarr; reliance</em> · <em>solve &rarr; solution</em> · <em>difficult &rarr; difficulty</em> · <em>important &rarr; importance</em> · <em>popular &rarr; popularity</em>.</li></ul>"
        }
      ],
      "Kết hợp Danh từ hóa với cụm giới từ (a reduction IN emissions, the construction OF bridges, reliance ON fossil fuels) là dấu ấn đặc trưng của bài viết Band 7.5+."
    )
  });

  addPractice({
    index: 108, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Danh từ hóa (Nominalisation)",
    title: "Luyện tập: Biến đổi Động từ & Tính từ sang Danh từ Học thuật",
    questions: [
      makeGapfillProblem(
        "oer_g_108a", 1,
        "Chuyển từ trong ngoặc sang Danh từ học thuật chính xác để hoàn thành câu:",
        [
          { prompt: "A sharp ___ (reduce) in single-use packaging lowered municipal landfill costs.", answer: "reduction", why: "Reduce (V) -> reduction (N) + in." },
          { prompt: "Government ___ (spend) on renewable grids doubled between 2018 and 2024.", answer: "spending|expenditure", why: "Spend (V) -> spending / expenditure (N)." },
          { prompt: "Heavy ___ (rely) on imported fuel leaves economies vulnerable to price shocks.", answer: "reliance|dependence", why: "Rely (V) -> reliance (N) + on." },
          { prompt: "The ___ (construct) of the coastal tunnel took nearly five years.", answer: "construction", why: "Construct (V) -> construction (N) + of." },
          { prompt: "The ___ (fail) to maintain rural roads isolated several farming villages.", answer: "failure", why: "Fail (V) -> failure (N) + to V." },
          { prompt: "Rising electricity ___ (consume) during heatwaves strains outdated power lines.", answer: "consumption", why: "Consume (V) -> consumption (N)." }
        ],
        "Học thuộc cả danh từ và giới từ đi kèm: reduction in, reliance on, construction of, failure to V, expenditure on.",
        "Kiểm tra mạo từ và số ít/nhiều khi danh từ hóa: 'a sharp reduction', 'heavy reliance', 'the construction of'."
      )
    ]
  });

  addPractice({
    index: 109, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Danh từ hóa (Nominalisation)",
    title: "Luyện tập: Nâng cấp câu văn nói sang câu Danh từ hóa Band 7.5",
    questions: [
      makeDropdownProblem(
        "oer_g_109a", 1,
        "Chọn phiên bản Danh từ hóa cô đọng và chuẩn ngữ pháp nhất cho mỗi ý sau:",
        [
          { prompt: "Ý gốc: 'Because oil prices rose steeply, bus fares went up.' &rarr; ___ led to higher bus fares.", options: ["A steep rise in oil prices", "Steeply rising oil prices was", "Rise steeply of oil prices"], answer: "A steep rise in oil prices", why: "Cụm danh từ chuẩn: A + Adj + N + in + đối tượng." },
          { prompt: "Ý gốc: 'People communicate instantly online, which changes how teams work.' &rarr; ___ has reshaped teamwork.", options: ["Instant online communication", "Communicate instantly online", "The instant communicate online"], answer: "Instant online communication", why: "Biến động từ communicate thành danh từ communication + tính từ instant." },
          { prompt: "Ý gốc: 'Cities are becoming more popular, so rents rise.' &rarr; ___ has pushed up urban rents.", options: ["The growing popularity of cities", "Cities popular growth", "Growing popular in cities"], answer: "The growing popularity of cities", why: "Popular (Adj) -> popularity (N): The growing popularity of cities." },
          { prompt: "Ý gốc: 'Scientists discovered clean battery tech, which boosted EV sales.' &rarr; ___ boosted EV sales.", options: ["The discovery of clean battery technology", "Discover clean battery technology", "Clean battery technology discovered"], answer: "The discovery of clean battery technology", why: "Discover (V) -> The discovery of + N." },
          { prompt: "Ý gốc: 'Students find it hard to focus when notifications ping.' &rarr; Constant notifications increase ___.", options: ["students' difficulty in focusing", "students difficult focus", "the difficult to focus"], answer: "students' difficulty in focusing", why: "Difficult (Adj) -> difficulty (N) + in + V-ing." }
        ],
        "Quy trình Danh từ hóa 3 bước: (1) Đổi V/Adj trung tâm thành Noun, (2) Đổi Adv thành Adj đứng trước Noun, (3) Dùng động từ mạnh nối với hệ quả (led to / boosted / reshaped).",
        "Không cần danh từ hóa mọi câu — áp dụng 3–4 câu đắt giá trong bài Task 2 là đủ tạo độ học thuật ấn tượng mà vẫn dễ đọc."
      )
    ]
  });

  // --- 4. Tổ chức Thông tin & Nhấn mạnh (item_110 .. item_111) ---
  addTheory({
    index: 110, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Reading"],
    unitTitle: U4, sectionName: "Tổ chức Thông tin & Nhấn mạnh",
    title: "Lý thuyết: Mạch Thông tin Cũ → Mới, Chủ ngữ giả It & Trọng tâm Câu",
    notesHtml: makeTheoryHtml(
      "Tổ Chức Thông Tin (Information Flow) & Nhấn Mạnh Trọng Tâm",
      [
        {
          heading: "Nguyên tắc 'Given → New' (Thông tin cũ đặt đầu câu, thông tin mới đặt cuối câu)",
          body: "<ul><li>Trong tiếng Anh học thuật, người đọc kỳ vọng đầu câu tiếp nối <strong>ý vừa nhắc ở câu trước</strong>, còn cuối câu giới thiệu <strong>ý mới quan trọng nhất</strong>.</li>" +
            "<li>Ví dụ mạch lạc: <em>Urban trees absorb carbon dioxide and filter fine dust. <strong>This natural filtration</strong> significantly lowers asthma rates among children.</em></li></ul>"
        },
        {
          heading: "Chủ ngữ giả 'It' & Cấu trúc nhấn mạnh (Fronting / Cleft)",
          body: "<ul><li><strong>Tránh chủ ngữ mệnh đề dài cồng kềnh bằng 'It':</strong><br>Thay vì: <em>To expand underground metro networks across dense districts is costly.</em><br>Hãy viết: <em><strong>It is costly to expand</strong> underground metro networks across dense districts.</em></li>" +
            "<li><strong>Đảo trọng tâm nhẹ bằng Câu chẻ:</strong> <em><strong>What</strong> distinguishes effective schools <strong>is</strong> ongoing teacher training.</em> / <em><strong>It is</strong> affordability<strong>, rather than</strong> speed<strong>, that</strong> motivates most rail passengers.</em></li></ul>"
        }
      ],
      "Chủ ngữ giả 'It is + Adj + (for sb) + to V' và 'What + S + V + is...' giúp câu văn cân đối, tránh lỗi chủ ngữ quá dài nặng đầu."
    )
  });

  addPractice({
    index: 111, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Tổ chức Thông tin & Nhấn mạnh",
    title: "Luyện tập: Tổ chức câu mạch lạc với Chủ ngữ giả It & Câu nhấn mạnh",
    questions: [
      makeDropdownProblem(
        "oer_g_111a", 1,
        "Chọn cấu trúc tổ chức câu và nhấn mạnh chuẩn xác nhất:",
        [
          { prompt: "___ essential for local councils to publish transparent budget reports.", options: ["It is", "There is", "That is"], answer: "It is", why: "Chủ ngữ giả It đi với tính từ + for sb + to V: It is essential for ... to V." },
          { prompt: "___ matters most in early literacy is daily reading aloud with parents.", options: ["What", "That", "Which"], answer: "What", why: "Câu chẻ Wh-cleft nhấn mạnh trọng tâm: What + V + is..." },
          { prompt: "It is consistent daily practice, rather than last-minute cramming, ___ builds fluency.", options: ["that", "what", "whom"], answer: "that", why: "Câu chẻ It-cleft: It is [X] + that + V." },
          { prompt: "The main reason ___ solar adoption surged was a sharp drop in panel prices.", options: ["why", "because", "what"], answer: "why", why: "Cụm chuẩn: The reason why + S + V + is/was... (không viết 'The reason because')." },
          { prompt: "Many small towns struggle to attract doctors. ___ has prompted mobile clinic trials.", options: ["This shortage", "It", "There"], answer: "This shortage", why: "Nối tiếp thông tin cũ bằng 'This + danh từ tóm tắt' rõ nghĩa hơn hẳn đại từ 'It' mơ hồ." }
        ],
        "It is + Adj + (for sb) + to V; What + S + V + is...; It is [X] that...; The reason why... is that...; This + Summary Noun.",
        "Tránh dùng 'There is important to...' — luôn dùng 'It is important to...'."
      )
    ]
  });

  // --- 5. Thể hiện Lập trường & Văn phong Khách quan (item_112 .. item_114) ---
  addTheory({
    index: 112, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Speaking"],
    unitTitle: U4, sectionName: "Lập trường & Văn phong Khách quan",
    title: "Lý thuyết: Lập trường Khách quan (Stance), Trạng từ câu & Độ trang trọng",
    notesHtml: makeTheoryHtml(
      "Thể Hiện Lập Trường Học Thuật (Academic Stance & Formal Register)",
      [
        {
          heading: "4 Công cụ thể hiện quan điểm sắc bén mà vẫn khách quan",
          body: "<ul><li><strong>1. Trạng từ đánh giá cả câu (Stance Adverbs):</strong> <em>Clearly, Arguably, Undoubtedly, Predictably, Unfortunately, Notably</em>.<br><em><strong>Arguably,</strong> universal preschool delivers the highest return on public funding.</em></li>" +
            "<li><strong>2. Tránh tuyệt đối hóa (All / Always / Never / Definitely proves):</strong> thay bằng ngôn ngữ thận trọng (<em>tend to, appear to, often, in many cases, is likely to</em>).</li>" +
            "<li><strong>3. Tránh đại từ thân mật 'you / guys / stuff / kids' trong Writing Task 2:</strong> đổi sang <em>individuals, citizens, young people, children, factors</em>.</li>" +
            "<li><strong>4. Chuẩn từ loại giới tính &amp; mô tả:</strong> dùng <strong>female / male</strong> làm tính từ trước danh từ (<em>female engineers</em> — không viết <em>women engineers</em>); dùng <strong>women / men</strong> làm danh từ độc lập.</li></ul>"
        }
      ],
      "Ghi nhớ: 'invaluable' nghĩa là VÔ GIÁ (cực kỳ quý giá), KHÔNG phải vô nghĩa; và KHÔNG tồn tại từ 'unvaluable'!"
    )
  });

  addPractice({
    index: 113, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Lập trường & Văn phong Khách quan",
    title: "Luyện tập: Chọn từ loại & sắc thái lập trường học thuật",
    questions: [
      makeDropdownProblem(
        "oer_g_113a", 1,
        "Chọn từ có sắc thái học thuật và từ loại chính xác:",
        [
          { prompt: "___, rural clinics still lack sufficient diagnostic scanners.", options: ["Unfortunately", "Unfortunate", "Unfortunateness"], answer: "Unfortunately", why: "Trạng từ đánh giá cả câu đứng đầu câu trước dấu phẩy -> Unfortunately." },
          { prompt: "Mentorship programmes provide ___ guidance for first-generation university students.", options: ["invaluable", "unvaluable", "valueless"], answer: "invaluable", why: "Invaluable = vô cùng quý giá (không tồn tại 'unvaluable'; valueless = vô giá trị)." },
          { prompt: "The proportion of ___ graduates in engineering rose from 24% to 38%.", options: ["female", "women", "girls"], answer: "female", why: "Đứng trước danh từ 'graduates' làm tính từ bổ nghĩa -> female." },
          { prompt: "Higher fuel taxes ___ to encourage commuters to switch to shared transit.", options: ["tend", "always force", "definitely makes"], answer: "tend", why: "Tend to + V diễn đạt xu hướng khách quan, tránh tuyệt đối hóa." },
          { prompt: "Early nutrition is ___ important for cognitive development in primary school.", options: ["vitally", "vital", "vitality"], answer: "vitally", why: "Trước tính từ 'important' cần trạng từ mức độ 'vitally'." }
        ],
        "Trạng từ đầu câu (Unfortunately, Arguably) + dấu phẩy; female/male + N vs. women/men (N); invaluable = vô giá; tend to = xu hướng khách quan.",
        "Tránh dùng 'girls/boys' khi biểu đồ Task 1 nói về người trưởng thành — dùng 'women/men' hoặc 'female/male respondents'."
      )
    ]
  });

  addPractice({
    index: 114, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Mistakes"],
    unitTitle: U4, sectionName: "Lập trường & Văn phong Khách quan",
    title: "Luyện tập: Sửa lỗi từ loại & văn phong trong bài luận Task 2",
    questions: [
      makeErrorProblem(
        "oer_g_114a", 1,
        "Sửa các lỗi sai từ loại và văn phong học thuật trong các câu sau:",
        [
          { prompt: "There is a clear ___ between short-term training and lifelong education.", wrong: "different", right: "difference", why: "Sau mạo từ 'a' và tính từ 'clear' cần danh từ 'difference'." },
          { prompt: "Community libraries offer ___ support to elderly citizens learning digital skills.", wrong: "unvaluable", right: "invaluable", why: "Từ đúng mang nghĩa vô cùng quý giá là 'invaluable'." },
          { prompt: "The chart compares employment rates among ___ workers across five countries.", wrong: "women", right: "female", why: "Trước danh từ 'workers' dùng tính từ 'female'." },
          { prompt: "Urban traffic ___ makes it difficult for students to sleep peacefully.", wrong: "noisy", right: "noise", why: "Cần danh từ 'noise' làm chủ ngữ (traffic noise)." },
          { prompt: "Balanced diets help young people stay ___ and mentally alert.", wrong: "health", right: "healthy", why: "Sau liên động từ 'stay' cần tính từ 'healthy'." }
        ],
        "Kiểm soát chặt cặp N/Adj hay nhầm trong văn viết: difference/different, noise/noisy, silence/silent, health/healthy, female/women.",
        "Đọc nhẩm cụm chủ ngữ và vị ngữ giúp phát hiện ngay lỗi nhầm tính từ thành danh từ."
      )
    ]
  });

  // --- 6. Từ vựng Ngữ pháp Dễ nhầm (item_115 .. item_117) ---
  addTheory({
    index: 115, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Reading"],
    unitTitle: U4, sectionName: "Động từ & Danh từ Dễ nhầm lẫn",
    title: "Lý thuyết: Bộ Động từ & Danh từ hay nhầm nhất trong IELTS Writing",
    notesHtml: makeTheoryHtml(
      "Phân Biệt Động Từ & Danh Từ Dễ Nhầm Trong IELTS Writing",
      [
        {
          heading: "1. Các nhóm Động từ dễ dùng sai ngữ cảnh",
          body: "<table><thead><tr><th>Nhóm từ</th><th>Cách phân biệt chuẩn</th></tr></thead><tbody>" +
            "<tr><td><strong>learn / study / know / enrol in</strong></td><td><em>study</em> + môn học/nghiên cứu (<em>study economics</em>) · <em>learn (about)</em> + kỹ năng/kiến thức mới · <em>know</em> = biết sẵn · <em>enrol in</em> = đăng ký khóa học.</td></tr>" +
            "<tr><td><strong>indicate / illustrate / show vs. tell</strong></td><td>Mô tả biểu đồ Task 1 dùng <strong>illustrate, indicate, demonstrate, show</strong> (KHÔNG viết <em>The chart tells...</em>; <em>tell</em> dùng cho kể chuyện / nói với ai).</td></tr>" +
            "<tr><td><strong>solve / resolve / prevent / repair</strong></td><td><em>solve/resolve</em> a problem/dispute (giải quyết vấn đề) · <em>prevent</em> (ngăn không cho xảy ra) · <em>repair/fix</em> (sửa đồ vật hư hỏng).</td></tr>" +
            "<tr><td><strong>rise / raise / arise</strong></td><td><em>rise</em> (nội ĐT: tự tăng) · <em>raise + O</em> (ngoại ĐT: làm tăng cái gì) · <em>arise</em> (nội ĐT: vấn đề nảy sinh).</td></tr></tbody></table>"
        },
        {
          heading: "2. Các cặp Danh từ Đếm được vs. Không đếm được hay nhầm",
          body: "<ul><li><strong>work (U)</strong> = công việc/lao động nói chung (<em>look for work</em>) ≠ <strong>a job / jobs (C)</strong> = vị trí nghề nghiệp cụ thể (<em>create new jobs</em>).</li>" +
            "<li><strong>travel (U)</strong> = việc đi lại nói chung (<em>air travel</em>) ≠ <strong>a trip / journey (C)</strong> = chuyến đi cụ thể (<em>a business trip</em>).</li>" +
            "<li><strong>advertising (U)</strong> = ngành/hoạt động quảng cáo ≠ <strong>an advertisement / advertisements (C)</strong> = mẩu quảng cáo cụ thể.</li>" +
            "<li><strong>economic</strong> (thuộc kinh tế: <em>economic growth</em>) ≠ <strong>economical</strong> (tiết kiệm, ít tốn kém: <em>an economical car</em>).</li></ul>"
        }
      ],
      "Trong IELTS Writing Task 1, viết 'The graph illustrates...' thay vì 'The graph tells...' và dùng đúng 'rose' vs. 'raised' giúp tránh ngay lỗi từ vựng cơ bản."
    )
  });

  addPractice({
    index: 116, tierId: "t4", band: "6.0–7.5", skills: ["Writing"],
    unitTitle: U4, sectionName: "Động từ & Danh từ Dễ nhầm lẫn",
    title: "Luyện tập: Chọn Động từ học thuật chính xác cho Task 1 & Task 2",
    questions: [
      makeDropdownProblem(
        "oer_g_116a", 1,
        "Chọn động từ đúng sắc thái nghĩa và ngữ pháp:",
        [
          { prompt: "The line graph ___ changes in household energy sources from 1990 to 2020.", options: ["illustrates", "tells", "speaks"], answer: "illustrates", why: "Mô tả biểu đồ dùng illustrate / show / indicate, không dùng tell." },
          { prompt: "Vaccination campaigns help ___ outbreaks of infectious diseases.", options: ["prevent", "repair", "fix"], answer: "prevent", why: "Prevent = ngăn ngừa trước khi dịch bệnh bùng phát." },
          { prompt: "Several technical problems ___ during the first week of online testing.", options: ["arose", "raised", "rose up"], answer: "arose", why: "Arise (V2: arose) = vấn đề nảy sinh." },
          { prompt: "The central bank decided to ___ interest rates to slow inflation.", options: ["raise", "rise", "arise"], answer: "raise", why: "Có tân ngữ 'interest rates' -> ngoại động từ raise." },
          { prompt: "More working adults are choosing to ___ evening vocational courses.", options: ["enrol in", "know about", "tell"], answer: "enrol in", why: "Enrol in a course = đăng ký theo học khóa học." },
          { prompt: "Open dialogue can help communities ___ disputes over land use peacefully.", options: ["resolve", "repair", "prevent from"], answer: "resolve", why: "Resolve a dispute/conflict = giải quyết tranh chấp." }
        ],
        "Illustrate/indicate (biểu đồ); raise + O ≠ rise (tự tăng) ≠ arise (vấn đề nảy sinh); prevent (ngăn ngừa) ≠ resolve (giải quyết) ≠ repair (sửa chữa).",
        "Kiểm tra xem phía sau động từ có tân ngữ trực tiếp không để phân biệt rise (không O) và raise (+ O)."
      )
    ]
  });

  addPractice({
    index: 117, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Mistakes"],
    unitTitle: U4, sectionName: "Động từ & Danh từ Dễ nhầm lẫn",
    title: "Luyện tập: Phân biệt Danh từ dễ nhầm (work/job, travel/trip, advertising)",
    questions: [
      makeDropdownProblem(
        "oer_g_117a", 1,
        "Chọn danh từ hoặc tính từ chính xác khớp với ngữ pháp câu:",
        [
          { prompt: "The new solar plant is expected to create over 600 skilled ___.", options: ["jobs", "works", "work"], answer: "jobs", why: "Sau số đếm '600' cần danh từ đếm được số nhiều -> jobs." },
          { prompt: "Affordable air ___ has connected regional cities across Southeast Asia.", options: ["travel", "trip", "journeys"], answer: "travel", why: "Không có mạo từ a/an + động từ số ít 'has' -> danh từ không đếm được 'travel'." },
          { prompt: "Online ___ plays a decisive role in shaping teenagers' buying habits.", options: ["advertising", "advertisement", "advertisements"], answer: "advertising", why: "Động từ số ít 'plays' không có mạo từ -> danh từ không đếm được 'advertising' (ngành/hoạt động quảng cáo)." },
          { prompt: "Hybrid buses are more ___ to operate over long urban routes.", options: ["economical", "economic", "economy"], answer: "economical", why: "Economical = tiết kiệm nhiên liệu/chi phí (còn economic = thuộc về nền kinh tế)." },
          { prompt: "We booked a three-day ___ to the national geopark during spring break.", options: ["trip", "travel", "travelling"], answer: "trip", why: "Có mạo từ 'a' chỉ chuyến đi cụ thể -> a three-day trip." },
          { prompt: "Children are exposed to hundreds of digital ___ every week.", options: ["advertisements", "advertising", "advertise"], answer: "advertisements", why: "'hundreds of' đi với danh từ đếm được số nhiều -> advertisements." }
        ],
        "Work / travel / advertising là danh từ không đếm được; job / trip / advertisement là danh từ đếm được; economic (kinh tế) ≠ economical (tiết kiệm).",
        "Để ý mạo từ 'a/an', số đếm, hoặc động từ số ít/nhiều ngay cạnh chỗ trống để chọn đúng dạng đếm được hay không đếm được."
      )
    ]
  });

  // --- 7. Dấu câu & Chính tả Học thuật (item_118 .. item_120) ---
  addTheory({
    index: 118, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Mistakes"],
    unitTitle: U4, sectionName: "Dấu câu & Chính tả Học thuật",
    title: "Lý thuyết: Dấu phẩy, Chấm phẩy (;), Hai chấm (:) & Dấu nháy đơn (Apostrophe)",
    notesHtml: makeTheoryHtml(
      "Quy Tắc Dấu Câu Chuẩn Trong IELTS Writing",
      [
        {
          heading: "4 Dấu câu quyết định điểm Punctuation trong tiêu chí GRA",
          body: "<table><thead><tr><th>Dấu câu</th><th>Quy tắc dùng chuẩn</th><th>Ví dụ đúng</th></tr></thead><tbody>" +
            "<tr><td><strong>Dấu phẩy (,)</strong></td><td>Sau mệnh đề phụ đầu câu; sau trạng từ chuyển ý; kẹp mệnh đề quan hệ không xác định; trước FANBOYS nối 2 mệnh đề độc lập.</td><td><em>Although costs rose<strong>,</strong> demand remained strong.</em></td></tr>" +
            "<tr><td><strong>Chấm phẩy (;)</strong></td><td>Nối 2 mệnh đề độc lập có quan hệ nghĩa chặt chẽ (đặc biệt trước <em>however, therefore, moreover</em>).</td><td><em>Rail is punctual<strong>;</strong> however, tickets cost more.</em></td></tr>" +
            "<tr><td><strong>Hai chấm (:)</strong></td><td>Đứng sau 1 mệnh đề hoàn chỉnh để mở danh sách liệt kê hoặc lời giải thích.</td><td><em>Cities face two urgent issues<strong>:</strong> traffic and housing.</em></td></tr>" +
            "<tr><td><strong>Nháy đơn (')</strong></td><td>Chỉ dùng cho <strong>Sở hữu cách</strong> (<em>students' needs</em>) và <strong>Rút gọn</strong> (<em>it's = it is</em>). <strong>KHÔNG</strong> dùng <em>'s</em> để tạo số nhiều!</td><td>Đúng: <em>the 1990s, NGOs, its impact</em>.<br>Sai: <em>1990's, NGO's, it's impact</em>.</td></tr></tbody></table>"
        }
      ],
      "Trong IELTS Academic Writing, nên viết đầy đủ không rút gọn (do not, cannot, it is) để giữ văn phong trang trọng và tránh nhầm lẫn dấu nháy đơn."
    )
  });

  addPractice({
    index: 119, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Mistakes"],
    unitTitle: U4, sectionName: "Dấu câu & Chính tả Học thuật",
    title: "Luyện tập: Sửa lỗi Dấu câu & Dấu nháy đơn (Apostrophe)",
    questions: [
      makeErrorProblem(
        "oer_g_119a", 1,
        "Phát hiện và sửa lỗi sai dấu nháy đơn và dấu câu trong các câu học thuật sau:",
        [
          { prompt: "The university expanded ___ online archive during the pandemic.", wrong: "it's", right: "its", why: "Tính từ sở hữu của tổ chức/vật là 'its' (không có dấu nháy)." },
          { prompt: "During the ___, home computers became common in middle-class households.", wrong: "1990's", right: "1990s", why: "Thập kỷ số nhiều chỉ thêm -s, không dùng dấu nháy 's." },
          { prompt: "Several local ___ collaborated to restore the coastal wetland.", wrong: "NGO's", right: "NGOs", why: "Số nhiều của chữ viết tắt thêm -s trực tiếp (NGOs), không có dấu nháy." },
          { prompt: "That research proposal is ___, not ours.", wrong: "her's", right: "hers", why: "Đại từ sở hữu hers / ours / theirs / yours KHÔNG bao giờ có dấu nháy." },
          { prompt: "Many ___ parents attended the evening career guidance forum.", wrong: "student's", right: "students'", why: "Phía trước có 'Many' (nhiều học sinh) -> sở hữu cách số nhiều đặt dấu nháy sau s: students'." },
          { prompt: "Electric ferries are quiet___ they also cut harbour pollution.", wrong: ", moreover,", right: "; moreover,", why: "Nối hai mệnh đề độc lập bằng trạng từ liên kết phải dùng dấu chấm phẩy (; moreover,)." }
        ],
        "Không dùng 's cho số nhiều (1990s, NGOs); không thêm dấu nháy vào its/hers/theirs; sở hữu cách số nhiều tận cùng -s đặt dấu nháy sau s (students').",
        "Chỉ mất 30 giây rà soát riêng từ 'its / it's' và các chữ kết thúc bằng 's trong bài viết sẽ giúp bạn loại bỏ lỗi dấu câu đáng tiếc."
      )
    ]
  });

  addPractice({
    index: 120, tierId: "t4", band: "6.0–7.5", skills: ["Writing", "Mistakes"],
    unitTitle: U4, sectionName: "Dấu câu & Chính tả Học thuật",
    title: "Luyện tập: Tổng rà soát 10 lỗi Chính tả Học thuật IELTS hay sai nhất",
    questions: [
      makeErrorProblem(
        "oer_g_120a", 1,
        "Sửa các lỗi chính tả cực phổ biến khiến thí sinh mất điểm IELTS Writing & Listening:",
        [
          { prompt: "The national ___ announced new subsidies for green public housing.", wrong: "goverment", right: "government", why: "Chính tả đúng có chữ 'n': gov-ern-ment." },
          { prompt: "Protecting the natural ___ requires cross-border policy coordination.", wrong: "enviroment", right: "environment", why: "Chính tả đúng có chữ 'n': en-vi-ron-ment." },
          { prompt: "Affordable student ___ near the city centre remains in short supply.", wrong: "acomodation", right: "accommodation", why: "Có 2 chữ 'c' và 2 chữ 'm': ac-com-mo-da-tion." },
          { prompt: "___, many employees combine office days with remote home sessions.", wrong: "Nowdays", right: "Nowadays", why: "Viết đủ 3 phần: now-a-days (Nowadays)." },
          { prompt: "Small ___ often struggle to compete with multinational e-commerce chains.", wrong: "busineses", right: "businesses", why: "Business có 1 's' giữa và 2 's' cuối -> số nhiều: businesses." },
          { prompt: "Public health campaigns deliver lasting ___ for ageing societies.", wrong: "benifits", right: "benefits", why: "Viết đúng là ben-e-fits (chữ 'e', không phải 'i')." },
          { prompt: "Strict rules limit misleading ___ aimed at young children.", wrong: "advertisments", right: "advertisements", why: "Giữ nguyên chữ 'e' trước -ment: advertise + ments -> advertisements." },
          { prompt: "Train ___ appreciated the quieter carriages and clearer timetables.", wrong: "passangers", right: "passengers", why: "Viết đúng là pass-en-gers (chữ 'e', không phải 'a')." }
        ],
        "8 từ học thuật hay viết sai nhất cần thuộc mặt chữ: government, environment, accommodation, nowadays, businesses, benefits, advertisements, passengers.",
        "Hoàn thành trọn vẹn 120 bài nền tảng–học thuật! Hãy tiếp tục 36 bài Tầng 1–5 nâng cao (item_121..156) để đạt chuẩn GRA Band 8.0–8.5+!"
      )
    ]
  });

  root.STUDY4_GRAMMAR_DATA = ITEMS;
  root.LP_GRAMMAR_BASE_DATA = ITEMS;
  if (typeof module !== "undefined" && module.exports) module.exports = ITEMS;
})(typeof window !== "undefined" ? window : globalThis);
