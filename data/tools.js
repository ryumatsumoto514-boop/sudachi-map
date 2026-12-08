/* Bản đồ Rời Tổ (Vietnam edition) — data/tools.js (owner: LEARN)
 *   SM.data.scripts  : phone / counter scripts       (#/tools/script)
 *   SM.data.checks   : contract & offer check         (#/tools/check)
 *   SM.data.sim      : money calculator, living alone (#/tools/money) — also read by learnCalc.budget (keep keys)
 *   SM.data.simJr    : pocket money & part-time pay, grades 6–12 (#/tools/money, mode "jr")
 * Extra: SM.data.scriptTips, SM.data.checkScenes, SM.data.checkInfo.
 * Every text object is {vi, en}. Program links use ids from data/programs-vn-*.js or data/sos.js lines; the views
 * skip any id that does not exist.
 * Scripts are Vietnamese only on purpose: they are read aloud at a counter or on the phone in Vietnam. The young
 * person says "em" and calls staff "anh/chị" (or "thầy/cô" for teachers), the usual polite form.
 * All facts were checked on 2026-12-08 against the pages named next to them.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var CHECKED = '2026-12-08';
  function t(vi, en) { return { vi: vi, en: en }; }
  /* trim a trailing full stop / comma so the template can add its own */
  function c(v) { return String(v == null ? '' : v).trim().replace(/[.,;:!]+$/, ''); }
  function open(mode, phone, visit) { return mode === 'visit' ? visit : phone; }

  var SRC = {
    blld: { org: 'Bộ luật Lao động 2019 (văn bản hợp nhất 125/VBHN-VPQH)', url: 'https://static3.luatvietnam.vn/uploaded/vietlawfile/2025/9/s_125_vbhn_vpqh_2025_110925084034.pdf' },
    civilMinor: { org: 'LuatVietnam — Điều 21 Bộ luật Dân sự', url: 'https://luatvietnam.vn/dan-su/nang-luc-hanh-vi-dan-su-cua-nguoi-chua-thanh-nien-568-93299-article.html' },
    accCase: { org: 'Bộ Công an', url: 'https://bocongan.gov.vn/bai-viet/cong-an-tinh-khanh-hoa-xu-phat-125-trieu-dong-truong-hop-cho-muon-tai-khoan-ngan-hang-1792658594' },
    scam: { org: 'Bộ Công an', url: 'https://bocongan.gov.vn/bai-viet/canh-bao-thu-doan-lua-dao-bat-coc-online-nham-vao-nguoi-tre-1793524412' },
    deposit: { org: 'LuatVietnam — Điều 328 Bộ luật Dân sự', url: 'https://luatvietnam.vn/dan-su/doi-lai-tien-dat-coc-khi-chu-tro-khong-chiu-tra-568-35604-article.html' },
    abroadWarn: { org: 'VietnamPlus (TTXVN)', url: 'https://en.vietnamplus.vn/vietnam-warns-citizens-against-suspicious-online-job-offers-abroad-post342811.vnp' }
  };

  /* ===================================================================== scripts
   * fields: [{ k, label:{vi,en}, def (example value, Vietnamese), hint? }]
   * tpl(f, o) -> string. o.mode = 'phone' | 'visit'. A line wholly in ( ) is a "help phrase", a line with ?
   * is a question — the view styles them differently. Field `ten` is pre-filled with a program's name.
   * jr: true = written for grades 6–9 (listed first for them). */
  SM.data.scripts = {
    chinhsach: {
      label: t('Hỏi UBND xã/phường về một chính sách hỗ trợ', 'Ask the commune or ward office about a program'),
      short: t('Hỏi về chính sách', 'Ask about a program'),
      icon: 'document',
      modes: true,
      fields: [
        { k: 'ten', label: t('Tên chính sách', 'Program name'), def: 'trợ cấp xã hội hằng tháng' },
        { k: 'hoancanh', label: t('Hoàn cảnh của bạn', 'Your situation'), def: '16 tuổi, sắp rời trung tâm bảo trợ, tháng 9 em đi học nghề', hint: t('Nói khi nào bạn rời nơi đang ở, và bạn đi học hay đi làm', 'When you leave, and whether you will study or work') },
        { k: 'can', label: t('Điều bạn muốn biết nhất', 'What you most want to know'), def: 'em có được hỗ trợ tiền thuê nhà không' }
      ],
      tpl: function (f, o) {
        return open(o.mode,
          'Chào anh/chị, em gọi để hỏi về ' + c(f.ten) + ' ạ.',
          'Chào anh/chị, em đến để hỏi về ' + c(f.ten) + ' ạ.') +
          '\n\nEm ' + c(f.hoancanh) + '.\nEm muốn biết ' + c(f.can) + '.' +
          '\n\nEm có thuộc diện được hưởng không ạ?\nEm cần những giấy tờ gì, và làm theo các bước nào ạ?' +
          '\n\n(Anh/chị nói chậm giúp em, em ghi lại ạ)\n(Anh/chị nhắc lại giúp em được không ạ)\n(Cho em xin tên của anh/chị ạ)';
      }
    },

    tuvan: {
      label: t('Gọi đường dây tư vấn lần đầu', 'Call a helpline for the first time'),
      short: t('Tư vấn lần đầu', 'First call to a helpline'),
      icon: 'heart',
      modes: true,
      fields: [
        { k: 'chuyen', label: t('Điều bạn muốn nói', 'What you want to talk about'), def: 'chuyện tiền bạc khi sống một mình', hint: t('Nói đại khái là được. "Em thấy lo lo" cũng được', 'Rough is fine') },
        { k: 'mong', label: t('Bạn mong họ làm gì', 'What you would like'), def: 'nghe em kể trước đã' }
      ],
      tpl: function (f, o) {
        return open(o.mode,
          'Em gọi lần đầu ạ.\nEm muốn được tư vấn về ' + c(f.chuyen) + '.',
          'Em đến lần đầu ạ.\nEm muốn được tư vấn về ' + c(f.chuyen) + '.') +
          '\nEm có thể nói không rõ lắm, anh/chị nghe em được không ạ?' +
          '\n\nEm mong anh/chị ' + c(f.mong) + '.' +
          '\n\n(Em không nói tên có được không ạ)\n(Cho em một chút để suy nghĩ)\n(Hôm nay em dừng ở đây, em liên lạc lại sau được không ạ)';
      }
    },

    nguoilon: {
      jr: true,
      label: t('Nói với thầy cô hoặc cô chú ở trung tâm: em muốn nói chuyện', 'Ask a teacher or carer for a talk'),
      short: t('Nói với người lớn', 'Talk to an adult'),
      icon: 'users',
      modes: false,
      fields: [
        { k: 'ai', label: t('Người bạn muốn nói', 'Who'), def: 'cô', hint: t('Thầy cô chủ nhiệm, cô chú ở trung tâm, thầy cô tư vấn học đường…', 'Class teacher, care worker, school counsellor') },
        { k: 'chuyen', label: t('Chuyện gì', 'What about'), def: 'tiền học lớp 10', hint: t('Nói đại khái là được', 'Rough is fine') }
      ],
      tpl: function (f) {
        var ai = c(f.ai) || 'cô';
        return 'Thưa ' + ai + ', ' + ai + ' cho em xin ít phút được không ạ?\nEm có chuyện về ' + c(f.chuyen) + ' muốn nói.' +
          '\n\nEm có thể nói không rõ lắm, ' + ai + ' nghe em được không ạ?' +
          '\n\n(Không cần ngay bây giờ đâu ạ, lúc nào rảnh mình nói chuyện)\n(Nếu phải kể cho người khác, xin báo trước với em ạ)';
      }
    },

    lop10: {
      jr: true,
      label: t('Hỏi thầy cô về chi phí học lớp 10 và hỗ trợ', 'Ask a teacher about upper-secondary costs'),
      short: t('Chi phí lớp 10', 'Grade 10 costs'),
      icon: 'school',
      modes: false,
      fields: [
        { k: 'truong', label: t('Trường bạn muốn vào', 'School you want'), def: 'trường THPT công lập gần nhà' },
        { k: 'lo', label: t('Điều bạn lo', 'What worries you'), def: 'tiền đóng lúc nhập học và chi phí hằng tháng' }
      ],
      tpl: function (f) {
        return 'Thưa thầy/cô, em muốn hỏi một chuyện ạ.\nEm muốn vào ' + c(f.truong) + '.\nEm lo về ' + c(f.lo) + '.' +
          '\n\nNgoài học phí, em cần đóng những khoản nào, khoảng bao nhiêu ạ?\nEm có thuộc diện được hỗ trợ chi phí học tập không ạ?\nBảo hiểm y tế học sinh của em ai đóng, em cần làm gì ạ?\nEm cần làm gì, trước ngày nào ạ?' +
          '\n\n(Thầy/cô ghi hạn chót ra giấy giúp em ạ)\n(Thầy/cô giải thích cùng với cô chú ở trung tâm giúp em ạ)';
      }
    },

    thuephong: {
      label: t('Hỏi chủ nhà hoặc môi giới về một phòng trọ', 'Ask a landlord or agent about a room'),
      short: t('Tìm phòng trọ', 'Find a room'),
      icon: 'home-heart',
      modes: true,
      fields: [
        { k: 'phong', label: t('Phòng bạn tìm', 'What you are looking for'), def: 'phòng trọ khoảng 2 triệu một tháng, gần chỗ làm' },
        { k: 've', label: t('Nói thêm về bạn', 'About you'), def: 'mới đi làm và ở một mình' }
      ],
      tpl: function (f, o) {
        return open(o.mode, 'Chào anh/chị, em thấy tin cho thuê phòng nên gọi hỏi ạ.', 'Chào anh/chị, em đến hỏi thuê phòng ạ.') +
          '\nEm đang tìm ' + c(f.phong) + '.\nEm ' + c(f.ve) + '.' +
          '\n\nTiền cọc là bao nhiêu, và khi nào em được nhận lại cọc ạ?\nĐiện, nước tính giá bao nhiêu một số, một khối ạ?\nMình có làm hợp đồng thuê bằng giấy không ạ?\nAnh/chị có giúp em đăng ký tạm trú không ạ?' +
          '\n\n(Cho em xem phòng trước rồi mới đặt cọc ạ)\n(Hôm nay em chưa quyết, em hỏi ý kiến người lớn rồi báo lại ạ)';
      }
    },

    timviec: {
      label: t('Lần đầu đến Trung tâm dịch vụ việc làm', 'First visit to a public employment centre'),
      short: t('Tìm việc', 'Job support'),
      icon: 'briefcase',
      modes: true,
      fields: [
        { k: 'tuoi', label: t('Tuổi và hoàn cảnh', 'Age and situation'), def: '18 tuổi, vừa học xong lớp 12' },
        { k: 'muon', label: t('Bạn muốn gì', 'What you want'), def: 'tìm việc có chỗ ở, hoặc học nghề' }
      ],
      tpl: function (f, o) {
        return open(o.mode, 'Chào anh/chị, em muốn được tư vấn tìm việc, em gọi hỏi trước ạ.', 'Chào anh/chị, em đến lần đầu, em muốn được tư vấn tìm việc ạ.') +
          '\nEm ' + c(f.tuoi) + '.\nEm muốn ' + c(f.muon) + '.' +
          '\n\nEm có cần đặt lịch trước không ạ?\nEm cần mang giấy tờ gì ạ?\nTư vấn ở đây có mất phí không ạ?' +
          '\n\n(Hôm nay em chỉ hỏi thôi có được không ạ)';
      }
    },

    hocphi: {
      label: t('Hỏi thầy cô về học bổng, miễn giảm học phí và vay vốn', 'Ask a teacher about scholarships, fee exemption and loans'),
      short: t('Học phí và vay vốn', 'Fees and loans'),
      icon: 'school',
      modes: false,
      fields: [
        { k: 'dinh', label: t('Dự định của bạn', 'Your plan'), def: 'học cao đẳng nghề điều dưỡng' },
        { k: 'lo', label: t('Điều bạn lo', 'What worries you'), def: 'học phí và tiền sinh hoạt khi ở một mình' }
      ],
      tpl: function (f) {
        return 'Thưa thầy/cô, em muốn hỏi một chuyện ạ.\nEm định ' + c(f.dinh) + '.\nEm lo về ' + c(f.lo) + '.' +
          '\n\nEm lớn lên ở cơ sở bảo trợ xã hội, em có thuộc diện được miễn, giảm học phí không ạ?\nVay vốn học sinh, sinh viên ở Ngân hàng Chính sách xã hội thì làm ở đâu, cần giấy tờ gì ạ?\nCó học bổng nào em nên nộp sớm không ạ?' +
          '\n\n(Thầy/cô ghi hạn chót ra giấy giúp em ạ)';
      }
    },

    tamtru: {
      label: t('Đăng ký tạm trú ở Công an xã/phường', 'Register temporary residence at the police station'),
      short: t('Đăng ký tạm trú', 'Register your address'),
      icon: 'document',
      modes: false,
      fields: [
        { k: 'ngay', label: t('Ngày chuyển đến', 'Moving day'), def: '1/9' },
        { k: 'noi', label: t('Chỗ ở mới', 'New address'), def: 'phòng trọ số 12, hẻm 5' }
      ],
      tpl: function (f) {
        return 'Chào anh/chị, em mới chuyển đến ở từ ngày ' + c(f.ngay) + '.\nEm ở ' + c(f.noi) + '.\nEm muốn đăng ký tạm trú ạ.' +
          '\n\nEm cần mang giấy tờ gì ạ?\nEm có thể đăng ký trên ứng dụng VNeID không ạ?\nChủ nhà có cần ký giấy gì không ạ?' +
          '\n\n(Nếu hôm nay chưa làm được, cho em biết lần sau cần mang gì ạ)';
      }
    }
  };

  SM.data.scriptTips = [
    t('Trước khi gọi, chuẩn bị màn hình này, giấy và bút', 'Have this screen, paper and a pen ready'),
    t('Nhiều nơi cho bạn hỏi mà không cần nói tên', 'You can often ask without giving your name'),
    t('Cứ nói: "Anh/chị nói chậm giúp em, em ghi lại"', 'It is OK to ask them to speak slowly'),
    t('Nghe không rõ thì nói "anh/chị nhắc lại giúp em". Bao nhiêu lần cũng được', '"Could you say that again?" — as many times as you need'),
    t('Cuối cùng, hỏi tên người tiếp bạn và việc cần làm tiếp theo', 'At the end, ask their name and what to do next'),
    t('Nếu hồi hộp, nhờ thầy cô hoặc cô chú ngồi cạnh', 'If you are nervous, ask an adult to sit with you')
  ];

  /* ===================================================================== contract & offer check
   * w = weight. crime = could make YOU part of a crime (lending accounts, "just pass it on" jobs).
   * minor = only shown to under-18s. Scenes: jrRank orders them for grades 6–9 (lower = first). */
  SM.data.checkScenes = [
    { key: 'room', label: t('Thuê phòng, hợp đồng phải trả tiền', 'Rooms and paid contracts'), icon: 'home-heart', jrRank: 4 },
    { key: 'work', label: t('Việc làm, làm thêm', 'Jobs'), icon: 'briefcase', jrRank: 3 },
    { key: 'net', label: t('Mạng, game, mua sắm', 'Online, games and shopping'), icon: 'globe', jrRank: 1 },
    { key: 'sns', label: t('Lời mời kiếm tiền, mạng xã hội', 'Money offers and social media'), icon: 'alert', jrRank: 2 }
  ];

  SM.data.checks = [
    { k: 'voi', scene: 'room', w: 2, t: t('Họ hối bạn "quyết ngay hôm nay", "chỉ còn hôm nay thôi"', 'They push you to decide today') },
    { k: 'giay', scene: 'room', w: 3, t: t('Không có hợp đồng bằng giấy, hoặc không đưa giấy biên nhận tiền cọc', 'No written contract, or no receipt for the deposit') },
    { k: 'cocTruoc', scene: 'room', w: 3, t: t('Họ bảo chuyển tiền cọc qua mạng trước khi bạn được xem phòng', 'They want a deposit sent online before you have seen the room') },
    { k: 'matCoc', scene: 'room', w: 1, t: t('Hợp đồng ghi "trả phòng sớm thì mất hết cọc" mà không ai giải thích', 'The contract says you lose the whole deposit if you leave early, and nobody explained it') },
    { k: 'vay', scene: 'room', w: 2, t: t('Họ bảo bạn đi vay (app vay, thẻ tín dụng) để trả', 'They told you to borrow (a loan app, a credit card) to pay') },
    { k: 'khac', scene: 'work', w: 1, t: t('Công việc hay tiền lương khác với lúc đầu họ nói', 'The job or pay is different from what you were told') },
    { k: 'giuGiay', scene: 'work', w: 3, t: t('Chủ giữ bản chính căn cước, bằng cấp của bạn, hoặc bắt nộp tiền cọc để được nhận việc', 'The employer keeps your original ID or diplomas, or wants a deposit for the job') },
    { k: 'khongHD', scene: 'work', w: 2, t: t('Làm từ 1 tháng trở lên mà không có hợp đồng lao động bằng văn bản', 'Working a month or more without a written labour contract') },
    { k: 'phat', scene: 'work', w: 2, t: t('Đi trễ, làm hỏng hay muốn nghỉ thì bị phạt tiền, trừ lương, giữ lương', 'They fine you, cut or hold back your pay when you are late, break something or want to quit') },
    { k: 'nuocNgoai', scene: 'work', w: 4, t: t('Được mời đi làm nước ngoài "việc nhẹ lương cao", được lo hết vé, không cần ngoại ngữ', 'An "easy job, high pay" abroad, tickets paid, no language needed') },
    { k: 'chuyenHo', scene: 'work', w: 4, crime: true, t: t('Được trả nhiều tiền "chỉ để nhận hộ", "chuyển hộ" tiền hay hàng', 'Paid a lot "just to receive or pass on" money or parcels') },
    { k: 'mienPhi', scene: 'net', w: 3, t: t('Lúc đầu nói "miễn phí", sau lại đòi trả tiền hoặc đòi số thẻ', 'It said "free", then asked you to pay or for your card number') },
    { k: 'otp', scene: 'net', w: 4, t: t('Có người xin mã OTP, mật khẩu, hoặc bảo bạn cài ứng dụng lạ, bấm đường link lạ', 'Someone asks for an OTP or password, or to install an app or tap a link') },
    { k: 'game', scene: 'net', w: 2, t: t('Mua bán vật phẩm, tài khoản game với người lạ', 'Buying or selling game items or accounts with a stranger') },
    { k: 'giau', scene: 'net', w: 1, minor: true, t: t('Nạp game hoặc mua hàng trên mạng mà giấu người lớn', 'Paying in games or shopping online without telling your carers') },
    { k: 'lai', scene: 'sns', w: 3, t: t('"Chắc chắn có lãi", "đầu tư ít lời nhiều", "rủ bạn bè vào được hoa hồng"', '"Guaranteed profit", "small stake, big return" or "invite friends to earn"') },
    { k: 'taiKhoan', scene: 'sns', w: 4, crime: true, t: t('Được nhờ hoặc trả tiền để mở, cho mượn, bán tài khoản ngân hàng, SIM, ví điện tử mang tên bạn', 'Asked or paid to open, lend or sell a bank account, SIM or e-wallet in your name') },
    { k: 'congAn', scene: 'sns', w: 4, t: t('Người gọi tự xưng công an, tòa án, bảo bạn giữ bí mật, gọi video "làm việc" hoặc chuyển tiền', 'A caller says they are police or a court, tells you to keep it secret, to join a video "interview" or to send money') },
    { k: 'nguoiLa', scene: 'sns', w: 1, t: t('Lời mời đến từ mạng xã hội, ứng dụng hẹn hò hay người lạ', 'It came from social media, a dating app or a stranger') }
  ];

  /* junior: true = shown first for grades 6–9; adult: true = hidden for them.
     ids = program ids (data/programs-vn-*.js); src = the page the fact comes from. */
  SM.data.checkInfo = [
    { junior: true,
      title: t('Dưới 18 tuổi: có giao dịch cần người lớn đồng ý', 'Under 18: some deals need your guardian’s consent'),
      body: t('Theo Bộ luật Dân sự (Điều 21), dưới 15 tuổi bạn chỉ tự làm được những việc mua bán nhỏ hằng ngày hợp với tuổi. Từ đủ 15 đến dưới 18 tuổi bạn tự làm được nhiều việc hơn, nhưng giao dịch về nhà đất, xe và tài sản phải đăng ký thì cần người đại diện đồng ý. Ai ép bạn ký hay chuyển tiền, hãy nói ngay với người lớn.',
        'Under the Civil Code (Article 21), under 15 you can only make small everyday purchases that suit your age. From 15 to under 18 you can do more, but deals about land, housing, vehicles and other registered property need your legal representative’s consent. If anyone pushes you to sign or send money, tell an adult now.'),
      ids: ['vn-tong-dai-111', 'vn-tro-giup-phap-ly'], src: SRC.civilMinor },
    { title: t('Chủ không được giữ giấy tờ hay đòi tiền cọc', 'An employer may not keep your papers or take a deposit'),
      body: t('Bộ luật Lao động (Điều 17) cấm người sử dụng lao động giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ của bạn, bắt bạn nộp tiền hay tài sản để bảo đảm, hoặc bắt làm việc để trừ nợ. Điều 127 cấm phạt tiền, cắt lương thay cho kỷ luật. Làm từ 1 tháng trở lên thì hợp đồng phải bằng văn bản (Điều 14).',
        'The Labour Code (Article 17) bans employers from keeping your original ID or diplomas, from taking money or property as a guarantee, and from making you work to pay off a debt. Article 127 bans fines and pay cuts as punishment. A job of a month or more needs a written contract (Article 14).'),
      ids: ['vn-tro-giup-phap-ly', 'vn-trung-tam-dich-vu-viec-lam'], src: SRC.blld },
    { adult: true,
      title: t('Muốn nghỉ việc: báo trước là đủ', 'Quitting a job: give notice'),
      body: t('Bạn có quyền tự nghỉ, chỉ cần báo trước: ít nhất 3 ngày làm việc nếu hợp đồng dưới 12 tháng, 30 ngày nếu hợp đồng 12–36 tháng, 45 ngày nếu không xác định thời hạn. Không cần báo trước nếu bị trả lương thiếu hay trễ, bị ngược đãi, đánh đập, quấy rối (Điều 35 Bộ luật Lao động). Bị dọa "bồi thường", hãy hỏi trợ giúp pháp lý.',
        'You may quit on your own with notice: at least 3 working days on a contract under 12 months, 30 days on 12–36 months, 45 days with no end date. No notice is needed if you are not paid in full or on time, or are abused, beaten or harassed (Labour Code, Article 35). If they threaten you with "damages", ask free legal aid.'),
      ids: ['vn-tro-giup-phap-ly', 'vn-trung-tam-dich-vu-viec-lam'], src: SRC.blld },
    { title: t('Không cho mượn, bán tài khoản, SIM', 'Never lend or sell an account or SIM'),
      body: t('Mua, bán, cho thuê, cho mượn tài khoản ngân hàng có thể bị phạt đến 200 triệu đồng (Nghị định 340/2025/NĐ-CP), nặng thì bị xử lý hình sự. Tiền lừa đảo chảy qua tài khoản mang tên bạn thì bạn phải giải trình. Lỡ làm rồi, hãy báo ngân hàng khóa tài khoản và đến công an xã/phường càng sớm càng tốt.',
        'Buying, selling, renting out or lending a bank account can be fined up to 200 million VND (Decree 340/2025), and serious cases are crimes. If scam money passes through an account in your name, you must explain it. If you already did it, ask the bank to lock the account and go to the local police as soon as you can.'),
      ids: ['vn-tro-giup-phap-ly'], src: SRC.accCase },
    { title: t('Công an không gọi điện bắt chuyển tiền', 'Police never ask for money by phone'),
      body: t('Bộ Công an cảnh báo: công an không làm việc qua điện thoại hay gọi video, không bắt giữ bí mật, không yêu cầu chuyển tiền hay thuê phòng khách sạn để "làm việc". Gặp cuộc gọi như vậy, hãy cúp máy và nói với người lớn hoặc gọi 113.',
        'The Ministry of Public Security warns: police do not deal with you by phone or video call, never ask you to keep it secret, to send money or to check into a hotel "for questioning". Hang up and tell an adult, or call 113.'),
      ids: ['vn-tong-dai-111'], src: SRC.scam },
    { adult: true,
      title: t('Tiền cọc thuê phòng', 'Room deposits'),
      body: t('Tiền cọc theo Điều 328 Bộ luật Dân sự: nếu bạn bỏ không thuê thì mất cọc; nếu chủ nhà không cho thuê như đã hẹn thì phải trả lại cọc và một khoản bằng tiền cọc, trừ khi hai bên thỏa thuận khác. Vì vậy hãy đọc kỹ điều khoản về cọc và giữ giấy biên nhận.',
        'Under Article 328 of the Civil Code: if you back out, you lose the deposit; if the landlord backs out, they return it plus the same amount again, unless you agreed otherwise. Read the deposit terms and keep the receipt.'),
      ids: ['vn-tro-giup-phap-ly'], src: SRC.deposit },
    { adult: true,
      title: t('"Việc nhẹ lương cao" ở nước ngoài', '"Easy job, high pay" abroad'),
      body: t('Bộ Ngoại giao cảnh báo nhiều người bị lừa sang nước ngoài làm "việc nhẹ lương cao" rồi bị ép làm việc cho các nhóm lừa đảo. Đi làm nước ngoài hợp pháp phải qua doanh nghiệp được cấp phép và có hợp đồng rõ ràng. Nếu ai đó lo hết vé và hối bạn đi ngay, đó là dấu hiệu nguy hiểm.',
        'The Ministry of Foreign Affairs warns that many people are tricked abroad by "easy job, high pay" offers and forced to work for scam gangs. Legal work abroad goes through a licensed company with a clear contract. Someone who pays all your tickets and rushes you is a danger sign.'),
      ids: ['vn-tong-dai-111'], src: SRC.abroadWarn }
  ];

  /* ===================================================================== money calculator: living alone
   * Presets = the four minimum-wage regions (vùng I–IV) of Nghị định 293/2025/NĐ-CP (from 2026-01-01; the region is
   * set by where the EMPLOYER operates, by commune/ward). Vietnam has no official statistic of rents for one person
   * by city, so every cost line starts at 0 and the person types their own, except food:
   *
   * income (example) = the region's monthly minimum wage minus the worker's 10.5% insurance (BHXH 8% + BHYT 1.5% +
   *   BHTN 1%, Luật BHXH 2024 / Luật Việc làm), rounded down to 1,000 VND. Not a statistic: a floor for full-time work.
   *     I 5,310,000 → 4,752,000 · II 4,730,000 → 4,233,000 · III 4,140,000 → 3,705,000 · IV 3,700,000 → 3,311,000
   * food = 1,400,000 VND — Cục Thống kê (NSO), Khảo sát mức sống dân cư 2024: spending on food and drink "gần 1,4 triệu
   *   đồng" per person per month (national; NSO gives no split by region). Average spending was about 3.0 million
   *   (urban 3.8, rural 2.5) per person per month — shown in the note, not used as a preset.
   *   https://nso.gov.vn/tin-tuc-thong-ke/2025/05/thong-cao-bao-chi-ket-qua-khao-sat-muc-song-dan-cu-nam-2024/
   * regionsByPref: which regions occur in each of the 34 provinces (Phụ lục of Nghị định 293/2025, by commune).
   *   The view starts on the highest region of the person's province; the person can switch.
   * data/learn.js learnCalc.budget reads presets + expenses: keep the keys. */
  SM.data.sim = {
    sources: {
      wage: { org: t('Chính phủ', 'Government of Viet Nam'), name: t('Nghị định 293/2025/NĐ-CP về lương tối thiểu', 'Decree 293/2025 on minimum wages'), year: 2026,
        url: 'https://static3.luatvietnam.vn/uploaded/others/2025/11/11/nghi_dinh-293-2025-nd-cp_1111074354.pdf', checked: CHECKED,
        basis: t('lương tối thiểu tháng của vùng, trừ 10,5% bảo hiểm bắt buộc người lao động đóng', 'the region’s monthly minimum wage minus the worker’s 10.5% compulsory insurance') },
      living: { org: t('Cục Thống kê', 'National Statistics Office'), name: t('Khảo sát mức sống dân cư', 'Household Living Standards Survey'), year: 2024,
        url: 'https://nso.gov.vn/tin-tuc-thong-ke/2025/05/thong-cao-bao-chi-ket-qua-khao-sat-muc-song-dan-cu-nam-2024/', checked: CHECKED,
        basis: t('chi cho ăn uống bình quân 1 người 1 tháng, cả nước: gần 1,4 triệu đồng', 'average spending on food and drink per person per month, whole country: about 1.4 million VND') }
    },
    /* Nghị định 293/2025/NĐ-CP, Điều 3 (VND). month = per month, hour = per hour. */
    minWage: {
      I: { month: 5310000, hour: 25500, from: '2026-01-01' },
      II: { month: 4730000, hour: 22700, from: '2026-01-01' },
      III: { month: 4140000, hour: 20000, from: '2026-01-01' },
      IV: { month: 3700000, hour: 17800, from: '2026-01-01' }
    },
    regionsByPref: {
      '01': ['I', 'II'], '79': ['I', 'II', 'III'], '31': ['I', 'II', 'III'], '22': ['I', 'II', 'III', 'IV'], '75': ['I', 'II', 'III', 'IV'], '80': ['I', 'II', 'III', 'IV'],
      '15': ['II', 'III', 'IV'], '19': ['II', 'III', 'IV'], '24': ['II', 'III', 'IV'], '25': ['II', 'III', 'IV'], '33': ['II', 'III', 'IV'], '37': ['II', 'III', 'IV'],
      '38': ['II', 'III', 'IV'], '40': ['II', 'III', 'IV'], '44': ['II', 'III', 'IV'], '46': ['II', 'III', 'IV'], '48': ['II', 'III', 'IV'], '56': ['II', 'III', 'IV'],
      '68': ['II', 'III', 'IV'], '82': ['II', 'III', 'IV'], '86': ['II', 'III', 'IV'], '91': ['II', 'III', 'IV'], '92': ['II', 'III', 'IV'], '96': ['II', 'III', 'IV'],
      '04': ['III', 'IV'], '08': ['III', 'IV'], '11': ['III', 'IV'], '12': ['III', 'IV'], '14': ['III', 'IV'], '20': ['III', 'IV'], '42': ['III', 'IV'],
      '51': ['III', 'IV'], '52': ['III', 'IV'], '66': ['III', 'IV']
    },
    presets: {
      r1: { region: 'I', label: t('Vùng I', 'Region I'), income: 4752000, rent: 0, food: 1400000, util: 0, phone: 0, trans: 0, ins: 0, other: 0, fun: 0, stat: { minWage: 5310000 } },
      r2: { region: 'II', label: t('Vùng II', 'Region II'), income: 4233000, rent: 0, food: 1400000, util: 0, phone: 0, trans: 0, ins: 0, other: 0, fun: 0, stat: { minWage: 4730000 } },
      r3: { region: 'III', label: t('Vùng III', 'Region III'), income: 3705000, rent: 0, food: 1400000, util: 0, phone: 0, trans: 0, ins: 0, other: 0, fun: 0, stat: { minWage: 4140000 } },
      r4: { region: 'IV', label: t('Vùng IV', 'Region IV'), income: 3311000, rent: 0, food: 1400000, util: 0, phone: 0, trans: 0, ins: 0, other: 0, fun: 0, stat: { minWage: 3700000 } }
    },
    defaultPreset: 'r1',   // when the person has no area (the view picks by answers.area first)
    defaults: { scholarship: 0 },
    expenses: [
      { k: 'rent', label: t('Tiền thuê phòng', 'Rent'), hint: t('Hỏi chủ nhà xem điện nước có tính riêng không', 'Ask whether electricity and water are extra'), max: 15000000, step: 50000, tone: 'housing' },
      { k: 'food', label: t('Ăn uống', 'Food'), max: 6000000, step: 50000, tone: 'money', src: 'living' },
      { k: 'util', label: t('Điện, nước', 'Electricity & water'), short: t('Điện, nước', 'Utilities'), hint: t('Phòng trọ thường tính giá điện do chủ nhà đặt', 'Rooms often charge a landlord’s own power price'), max: 3000000, step: 50000, tone: 'work' },
      { k: 'phone', label: t('Điện thoại, mạng', 'Phone & internet'), short: t('Điện thoại', 'Phone'), max: 1000000, step: 10000, tone: 'education' },
      { k: 'trans', label: t('Đi lại', 'Transport'), hint: t('Xăng xe máy, xe buýt, gửi xe', 'Motorbike fuel, bus, parking'), max: 3000000, step: 50000, tone: 'procedures' },
      { k: 'ins', label: t('Bảo hiểm y tế tự mua', 'Health insurance (if you buy it)'), short: t('Bảo hiểm', 'Insurance'), hint: t('Đi làm có hợp đồng thì công ty đã trừ trong lương', 'With a job contract it is already taken from your pay'), max: 1000000, step: 10000, tone: 'consult' },
      { k: 'other', label: t('Khác', 'Other'), hint: t('Đồ dùng, quần áo, thuốc men', 'Goods, clothes, medicine'), max: 5000000, step: 50000, tone: 'neutral' },
      { k: 'fun', label: t('Giải trí, bạn bè', 'Fun & friends'), hint: t('Cà phê, đi chơi, game. Dễ cắt giảm nhất', 'Coffee, going out, games — the easiest to trim'), max: 5000000, step: 50000, tone: 'neutral' }
    ],
    incomes: [
      { k: 'income', label: t('Lương, tiền làm thêm (thực nhận)', 'Take-home pay'), hint: t('Sau khi trừ bảo hiểm. Số có sẵn là lương tối thiểu vùng trừ 10,5%', 'After insurance. The example is the regional minimum wage minus 10.5%'), max: 40000000, step: 50000, lesson: 'phieu-luong-bao-hiem' },
      { k: 'scholarship', label: t('Học bổng, trợ cấp, người thân gửi', 'Scholarship, allowance, family support'), max: 10000000, step: 50000 }
    ],
    lessons: ['ngan-sach-thang', 'phieu-luong-bao-hiem', 'thue-phong-dat-coc'],
    note: t('Thu nhập có sẵn là ví dụ tính từ lương tối thiểu vùng. Ăn uống là số trung bình cả nước của Cục Thống kê (năm 2024, bình quân một người chi tiêu khoảng 3 triệu đồng/tháng: thành thị 3,8 triệu, nông thôn 2,5 triệu). Việt Nam chưa có thống kê chính thức về tiền thuê phòng của người ở một mình, nên các dòng khác để 0: hãy nhập số của bạn.',
      'The example income comes from the regional minimum wage. Food is the national average from the National Statistics Office (in 2024 one person spent about 3 million VND a month on average: 3.8 million in towns, 2.5 million in the countryside). There is no official statistic on rent for people living alone, so the other lines start at 0: type your own.')
  };

  /* ===================================================================== money calculator: pocket money & part-time pay
   * Grades 6–12. Example numbers only (not statistics) — the reader changes them.
   * Facts used (Bộ luật Lao động 2019): under 15 — only light work from a set list, with a written contract signed
   * also by the legal representative, max 4 h/day and 20 h/week, no overtime or night work (Điều 145–146); 15 to
   * under 18 — max 8 h/day and 40 h/week (Điều 146). Hourly minimum wage by region: SM.data.sim.minWage. */
  SM.data.simJr = {
    presets: {
      thcs: { label: t('Lớp 6–9', 'Grades 6–9'), allowance: 200000, gift: 100000, baito: 0, snack: 150000, phone: 0, trans: 0, fun: 50000, school: 50000, game: 0 },
      thpt: { label: t('Lớp 10–12, có làm thêm', 'Grades 10–12, part-time job'), allowance: 300000, gift: 100000, baito: 800000, snack: 400000, phone: 100000, trans: 200000, fun: 300000, school: 150000, game: 100000 }
    },
    defaultPreset: 'thcs',
    defaults: {},
    incomes: [
      { k: 'allowance', label: t('Tiền tiêu vặt', 'Pocket money'), max: 2000000, step: 10000 },
      { k: 'gift', label: t('Tiền lì xì, quà (chia theo tháng)', 'Lucky money & gifts (per month)'), hint: t('Tổng cả năm chia cho 12', 'A year’s total ÷ 12'), max: 2000000, step: 10000 },
      { k: 'baito', label: t('Tiền làm thêm', 'Part-time pay'), hint: t('Dưới 15 tuổi chỉ được làm việc nhẹ, tối đa 4 giờ/ngày', 'Under 15: only light work, 4 hours a day at most'), max: 5000000, step: 10000, wageCalc: true }
    ],
    expenses: [
      { k: 'snack', label: t('Ăn vặt, ăn sáng', 'Snacks & breakfast'), short: t('Ăn uống', 'Food'), max: 3000000, step: 10000 },
      { k: 'phone', label: t('Tiền điện thoại (phần bạn tự trả)', 'Phone (your share)'), short: t('Điện thoại', 'Phone'), max: 500000, step: 10000 },
      { k: 'trans', label: t('Đi lại', 'Getting around'), max: 1000000, step: 10000 },
      { k: 'fun', label: t('Quần áo, đi chơi', 'Clothes & fun'), max: 2000000, step: 10000 },
      { k: 'school', label: t('Sách vở, đồ dùng học tập', 'Books & school things'), short: t('Học tập', 'School'), max: 1000000, step: 10000 },
      { k: 'game', label: t('Nạp game, mua trong app', 'Games & in-app'), short: t('Game', 'Games'), max: 1000000, step: 10000 }
    ],
    // example hours for the wage box; the hourly amount comes from SM.data.sim.minWage[region].hour
    wage: { region: 'I', hours: 4, days: 8 },
    goal: 1000000,
    lessons: ['duoi-18-di-lam', 'nap-game', 'tiet-kiem-lai-suat'],
    programs: ['vn-mien-hoc-phi-cong-lap', 'vn-ho-tro-chi-phi-hoc-tap'],
    note: t('Các số là ví dụ. Hãy đổi thành số của bạn. Dưới 15 tuổi chỉ được làm việc nhẹ, có hợp đồng ký cùng người đại diện, tối đa 4 giờ/ngày, 20 giờ/tuần; từ 15 đến dưới 18 tuổi tối đa 8 giờ/ngày, 40 giờ/tuần (Bộ luật Lao động, Điều 145–146).',
      'These are example numbers. Change them to your own. Under 15: light work only, with a contract also signed by your legal representative, 4 hours a day and 20 a week at most; from 15 to under 18: 8 hours a day and 40 a week at most (Labour Code, Articles 145–146).')
  };
})();
