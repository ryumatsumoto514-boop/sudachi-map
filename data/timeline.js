/* Bản đồ Rời Tổ (Vietnam edition) — data/timeline.js (PLAN; was 巣立ちマップ v3 LEARN-DATA)
 * Timelines used by #/plan. SM.data.timeline holds groups from TWO tracks — always filter by `track`:
 *
 *  track:'leaving'  anchored to "Ngày rời tổ / Leaving day" (SM.state.leaveDate):
 *     m     = months before (-) / after (+) the leaving day
 *     title = what this period is about,  sub = one kind line (optional)
 *     short = the station name on the desktop roadmap (≤ 2 short lines, | = the one line-break point)
 *     tasks = [{ id, en, vi (the long line, fallback), p:[program ids], paths:['study'|'work'] (optional: only shown
 *                for that path), href:'#/…' (optional) + hrefLabel:{en,vi} }]
 *     task contract (all optional, plan.js falls back to the long en/vi line):
 *                title:{en,vi} (short, verb-first) · why:{en,vi} (one sentence) ·
 *                who:'staff'|'teacher'|'school'|'city'(UBND xã/phường)|'police'(Công an xã/phường)|'bank'|'self'|'org'
 *                say:{en,vi} (one spoken line, only where asking someone is the task)
 *                due:{kind:'offset',days,from:'leave'} | {kind:'text',en,vi} (only where an official rule gives one)
 *                src:{org,url,checked} (+ optional src2, same shape) — VN edition: every task whose why/due states a fact (an age, a law, a date,
 *                     an amount) carries the page that fact was checked on. Advice-only tasks have no src.
 *     Task keys stored in SM.state.done are 'tl:<m>:<id>' (see js/views/plan.js).
 *
 *  track:'junior'   the "vào lớp 10 / into grade 10" timeline for lower-secondary students (SM.isJunior()).
 *     NOT anchored to the leaving day — it follows the Vietnamese school year (September → May; the grade-10 entrance
 *     exam around May–June, grade 10 starts in early September). Junior groups have NO `m`.
 *     id     = stable group id ('j12', 'j3-autumn', …) — done key: 'jr:<id>:<taskId>'
 *     seq    = display order (0…)
 *     grade  = 'jhs12' (lớp 6–8) | 'jhs3' (lớp 9) | 'hs1' (lớp 10, the year after)
 *     months = calendar months this group covers, e.g. [9,10,11,12]; null = any time. Months 9–12 belong to the
 *              calendar year in which that school year starts; 1–8 to the next one (see juniorGroups in plan.js).
 *     when   = {en,vi} short label for the period
 *     title, sub (optional), tasks = same contract as above.
 *
 *  SM.data.timelineTrack('leaving'|'junior') returns that track's groups in display order.
 *  Content checked 2026-12-08. Who runs centres since 1 March 2025: the Ministry of Health (social protection and
 *  children, Nghị định 42/2025/NĐ-CP) — the reader only ever meets "cô chú ở trung tâm", so tasks say "staff".
 *  Program ids in `p` are the ids GOV/NGO are asked to use (notes-vn/PLAN.md); ids that do not exist are dropped. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var C = '2026-12-08';
  /* the pages each fact was checked on */
  var S = {
    d335: { org: 'Nghị định 335/2026/NĐ-CP (Điều 5, 6, 23) — Công báo', url: 'https://congbaocdn.chinhphu.vn/180507251028987904/2026/9/4/470340-1787910774_v1_1788515197_signed.pdf', checked: C },
    cccd: { org: 'Cổng TTĐT Chính phủ — Luật Căn cước 2023, Điều 19, 21', url: 'https://xaydungchinhsach.chinhphu.vn/theo-quy-dinh-cua-luat-can-cuoc-do-tuoi-nao-phai-cap-doi-the-can-cuoc-119240126151601927.htm', checked: C },
    vneid: { org: 'Công an tỉnh Khánh Hòa — Nghị định 69/2024/NĐ-CP', url: 'https://congan.khanhhoa.gov.vn/vi/cap-tai-khoan-dinh-danh-dien-tu-muc-do-02-can-cuoc-dien-tu-cho-cong-dan-viet-nam-thuc-hien-tai-cap-2', checked: C },
    sim: { org: 'LuatVietnam — Nghị định 163/2024/NĐ-CP, Điều 17', url: 'https://luatvietnam.vn/tin-van-ban-moi/co-the-dung-tai-khoan-vneid-muc-do-2-de-dang-ky-sim-chinh-chu-tu-24-12-2024-186-100580-article.html', checked: C },
    bank: { org: 'LuatVietnam — Thông tư 17/2024/TT-NHNN, Điều 16 khoản 3', url: 'https://luatvietnam.vn/tin-van-ban-moi/3-truong-hop-khong-duoc-mo-tai-khoan-thanh-toan-online-tu-01-10-2024-186-98469-article.html', checked: C },
    acct: { org: 'Bộ Công an', url: 'https://bocongan.gov.vn/bai-viet/hai-phong-canh-bao-thu-doan-loi-keo-hoc-sinh-sinh-vien-mo-tai-khoan-ngan-hang-tiep-tay-cho-toi-pham-1773113453', checked: C },
    khaisinh: { org: 'UBND xã Bình An (Đồng Nai) — Cổng Dịch vụ công quốc gia', url: 'https://binhan.dongnai.gov.vn/vi/news/cai-cach-hanh-chinh/huong-dan-xin-cap-ban-sao-giay-khai-sinh-trich-luc-ho-tich-truc-tuyen-tren-cong-dich-vu-cong-quoc-gia-1746.html', checked: C },
    tamtru: { org: 'Công an tỉnh Thái Nguyên — Luật Cư trú 2020, Điều 27', url: 'https://congan.thainguyen.gov.vn/index.php/tin-tuc/pho-bien-giao-duc-phap-luat/huong-dan-thuc-hien-cac-thu-tuc-cu-tru-6537.html', checked: C },
    cutruApp: { org: 'Công an tỉnh Khánh Hòa', url: 'https://congan.khanhhoa.gov.vn/vi/huong-dan-dang-ky-thuong-tru-tam-tru-tren-ung-dung-vneid', checked: C },
    bhxh: { org: 'UBND xã Trị An (Đồng Nai) — Công văn 1804/BHXH-QLT', url: 'https://trian.dongnai.gov.vn/vi/news/thong-tin-tuyen-truyen/su-dung-ma-dinh-danh-ca-nhan-thay-cho-ma-so-bhxh-187.html', checked: C },
    bhyt: { org: 'Trung tâm PVHCC Nghệ An — Luật số 51/2024/QH15', url: 'https://hcc.nghean.gov.vn/tin-tong-hop/tu-1-7-2025-them-4-truong-hop-duoc-ho-tro-muc-dong-bhyt-1836.html', checked: C },
    lao: { org: 'Trung tâm DVVL Vĩnh Phúc — Bộ luật Lao động 2019', url: 'https://www.vieclamvinhphuc.gov.vn/quyen-loi-cua-nguoi-lao-dong-duoi-18-tuoi-duoc-quy-dinh-the-nao', checked: C },
    hocphi: { org: 'Cổng TTĐT Hà Tĩnh — Nghị định 238/2025/NĐ-CP', url: 'https://hatinh.gov.vn/vi/bai-viet/nhieu-chinh-sach-giao-duc-moi-ap-dung-tu-nam-hoc-2025-2026', checked: C },
    vay: { org: 'Cổng TTĐT Hà Tĩnh — Quyết định 50/2026/QĐ-TTg', url: 'https://hatinh.gov.vn/vi/bai-viet/sinh-vien-kho-khan-duoc-vay-toi-da-8-trieu-dong-moi-thang-tu-2027', checked: C },
    dh: { org: 'Báo Hà Tĩnh — kế hoạch tuyển sinh 2026 của Bộ GD&ĐT', url: 'https://baohatinh.vn/tv/4-moc-tuyen-sinh-2026-thi-sinh-can-ghi-nho-34190.html', checked: C },
    ts10: { org: 'Tuổi Trẻ — tuyển sinh lớp 10 TP.HCM 2026', url: 'https://tuoitre.vn/cach-dang-ky-thi-vao-lop-10-o-tp-hcm-tren-cong-tuyen-sinh-truc-tuyen-20260421175825097.htm', checked: C }
  };

  SM.data.timeline = [
    {
      track: 'leaving',
      m: -12,
      title: { en: 'Start talking about life after care', vi: 'Bắt đầu nói về cuộc sống sau khi rời tổ' },
      short: { en: 'Start|talking', vi: 'Bắt đầu|trò chuyện' },
      sub: { en: 'Still early, and that is good. Talking early opens more doors.', vi: 'Còn sớm, và như vậy là tốt. Nói sớm thì có nhiều đường hơn.' },
      tasks: [
        { id: 'talk', en: 'Talk with staff or a teacher about what you want after leaving', vi: 'Nói với cô chú hoặc thầy cô về điều bạn muốn sau khi rời tổ', p: [],
          title: { en: 'Talk about life after leaving', vi: 'Nói về cuộc sống sau khi rời tổ' },
          why: { en: 'The earlier you talk, the more time there is to sort out papers, school and a place to live.', vi: 'Nói càng sớm, càng có thời gian lo giấy tờ, việc học và chỗ ở.' },
          who: 'staff',
          say: { en: 'I’d like to talk about what I want after I leave. Can we set a time?', vi: 'Con muốn nói về việc sau khi rời trung tâm. Mình hẹn một buổi được không ạ?' } },
        { id: 'until', en: 'Ask until when you can stay, and whether studying lets you stay longer', vi: 'Hỏi bạn được ở đến khi nào, và nếu đi học thì có được ở lâu hơn không', p: ['vn-nuoi-duong-tai-co-so', 'vn-tro-cap-khi-dang-hoc'],
          title: { en: 'Ask until when you can stay', vi: 'Hỏi được ở đến khi nào' },
          why: { en: 'In a state centre, care usually ends at 16. If you keep studying without a break (school, vocational school, college or a first degree), you can stay until you finish.', vi: 'Ở trung tâm của Nhà nước, thường đến 16 tuổi thì thôi. Nếu bạn học liên tục (phổ thông, học nghề, cao đẳng hay đại học văn bằng thứ nhất), bạn được ở đến khi học xong.' },
          who: 'staff',
          say: { en: 'Until when can I stay here? If I keep studying, can I stay longer?', vi: 'Con được ở đây đến khi nào ạ? Nếu con học tiếp thì có được ở lâu hơn không?' },
          src: S.d335 },
        { id: 'cccd', en: 'Check you have your citizen ID card (căn cước), and that it is valid', vi: 'Kiểm tra bạn đã có thẻ căn cước và thẻ còn hạn', p: ['vn-the-can-cuoc'],
          title: { en: 'Check your citizen ID card', vi: 'Kiểm tra thẻ căn cước' },
          why: { en: 'Everyone 14 or older must have a căn cước card, and you change it at 25; almost every step after leaving asks for it.', vi: 'Từ đủ 14 tuổi phải có thẻ căn cước, và đổi thẻ khi đủ 25 tuổi; gần như việc gì sau khi rời tổ cũng cần thẻ này.' },
          who: 'police',
          say: { en: 'I’d like to apply for my căn cước card. What do I need to bring?', vi: 'Cháu muốn làm thẻ căn cước. Cháu cần mang theo gì ạ?' },
          src: S.cccd }
      ]
    },
    {
      track: 'leaving',
      m: -10,
      title: { en: 'Get your papers in your own hands', vi: 'Giữ giấy tờ của chính bạn' },
      short: { en: 'Your|papers', vi: 'Giấy tờ|của bạn' },
      sub: { en: 'Papers in your own name are the key to everything else.', vi: 'Giấy tờ đứng tên bạn là chìa khóa cho mọi việc sau này.' },
      tasks: [
        { id: 'where', en: 'Ask staff where your papers are kept (birth certificate, ID card, school records, health insurance card)', vi: 'Hỏi cô chú giấy tờ của bạn đang để ở đâu (giấy khai sinh, căn cước, học bạ, thẻ BHYT)', p: [],
          title: { en: 'Ask where your papers are', vi: 'Hỏi giấy tờ của bạn ở đâu' },
          why: { en: 'You will need the originals when you leave, so find out now what exists and what is missing.', vi: 'Khi rời tổ bạn sẽ cần bản gốc, nên hỏi ngay xem có gì và còn thiếu gì.' },
          who: 'staff',
          say: { en: 'Where are my birth certificate, ID card and school records kept? Is anything missing?', vi: 'Giấy khai sinh, căn cước và học bạ của con để ở đâu ạ? Có thiếu giấy nào không ạ?' } },
        { id: 'khaisinh', en: 'Get copies of your birth certificate (bản sao trích lục khai sinh)', vi: 'Xin bản sao trích lục khai sinh', p: [],
          title: { en: 'Get birth certificate copies', vi: 'Xin bản sao giấy khai sinh' },
          why: { en: 'Schools and offices ask for a copy; you can request one online on the National Public Service Portal, usually the same day.', vi: 'Trường và cơ quan hay đòi bản sao; bạn xin được trên Cổng Dịch vụ công quốc gia, thường có trong ngày.' },
          who: 'city',
          say: { en: 'I’d like copies of my birth certificate extract. How many can I get?', vi: 'Cháu muốn xin bản sao trích lục khai sinh. Cháu xin được mấy bản ạ?' },
          src: S.khaisinh },
        { id: 'sim', en: 'Make sure your phone SIM is registered in your own name, matching your ID card', vi: 'Đảm bảo SIM điện thoại đứng tên bạn, khớp với thẻ căn cước', p: [],
          title: { en: 'Put your SIM in your own name', vi: 'Đăng ký SIM chính chủ' },
          why: { en: 'A SIM is registered with your ID card; from 15 you can do it yourself, and a VNeID account needs a SIM in your own name.', vi: 'SIM được đăng ký bằng giấy tờ tùy thân; từ đủ 15 tuổi bạn tự đăng ký được, và muốn làm VNeID thì phải có SIM chính chủ.' },
          who: 'org',
          say: { en: 'I’d like this SIM registered in my own name. Here is my căn cước card.', vi: 'Em muốn đăng ký SIM này chính chủ. Đây là thẻ căn cước của em.' },
          src: S.sim },
        { id: 'vneid', en: 'Get a level-2 VNeID account at the commune police', vi: 'Làm tài khoản VNeID mức độ 2 ở công an xã/phường', p: ['vn-the-can-cuoc'],
          title: { en: 'Get a level-2 VNeID account', vi: 'Làm VNeID mức độ 2' },
          why: { en: 'It is free at the commune police, you need your card and a SIM in your own name, and later you can register where you live from the app.', vi: 'Làm miễn phí ở công an xã/phường, cần thẻ căn cước và SIM chính chủ; sau này bạn đăng ký nơi ở ngay trên ứng dụng.' },
          who: 'police',
          say: { en: 'I’d like a level-2 electronic ID account (VNeID).', vi: 'Cháu muốn đăng ký tài khoản định danh điện tử mức độ 2 ạ.' },
          src: S.vneid }
      ]
    },
    {
      track: 'leaving',
      m: -8,
      title: { en: 'Study on, or start work', vi: 'Học tiếp hay đi làm' },
      short: { en: 'Study|or work', vi: 'Học tiếp|hay đi làm' },
      sub: { en: 'Not decided yet? Fine. There is support on either road.', vi: 'Chưa quyết cũng không sao. Đường nào cũng có hỗ trợ.' },
      tasks: [
        { id: 'path', en: 'Talk with a teacher about university, college, vocational school or work', vi: 'Nói với thầy cô về đại học, cao đẳng, học nghề hay đi làm', p: [],
          title: { en: 'Talk through your options', vi: 'Bàn về con đường của bạn' },
          why: { en: 'Each road has its own dates and papers; knowing early means no rushed choice in summer.', vi: 'Mỗi con đường có ngày và giấy tờ riêng; biết sớm thì mùa hè không phải chọn vội.' },
          who: 'teacher',
          say: { en: 'Could we talk about which road suits me: university, vocational school or work?', vi: 'Thầy/cô có thể nói giúp em đường nào hợp với em: đại học, học nghề hay đi làm không ạ?' } },
        { id: 'nguyenvong', en: 'Find out when to register your university choices online', vi: 'Tìm hiểu khi nào đăng ký nguyện vọng đại học trên mạng', p: [], paths: ['study'],
          title: { en: 'Know the university choice dates', vi: 'Biết ngày đăng ký nguyện vọng' },
          why: { en: 'Choices go in online on the Ministry of Education’s system in early July, after the graduation exam results.', vi: 'Nguyện vọng đăng ký trực tuyến trên hệ thống của Bộ GD&ĐT vào đầu tháng 7, sau khi có điểm thi tốt nghiệp.' },
          who: 'teacher',
          say: { en: 'When and where do I register my university choices this year?', vi: 'Năm nay em đăng ký nguyện vọng đại học khi nào và ở đâu ạ?' },
          due: { kind: 'text', en: 'Ministry schedule (2026: 2–14 July)', vi: 'Theo lịch Bộ GD&ĐT (năm 2026: 2–14/7)' },
          src: S.dh },
        { id: 'nghe', en: 'Ask about vocational school and which fees you would not pay', vi: 'Hỏi về trường nghề và những khoản học phí bạn được miễn', p: ['vn-mien-hoc-phi-dai-hoc-nghe'], paths: ['study', 'work'],
          title: { en: 'Ask about vocational school', vi: 'Hỏi về học nghề' },
          why: { en: 'Orphans with no one to support them do not pay tuition at intermediate or college level (Decree 238/2025).', vi: 'Người mồ côi không nơi nương tựa được miễn học phí khi học trung cấp, cao đẳng (Nghị định 238/2025).' },
          who: 'school',
          say: { en: 'I grew up in care. Am I exempt from tuition here, and what papers do you need?', vi: 'Em lớn lên ở trung tâm. Em có được miễn học phí không, và cần giấy tờ gì ạ?' },
          src: S.hocphi },
        { id: 'u18', en: 'If you will work before 18: know the rules that protect you', vi: 'Nếu đi làm trước 18 tuổi: biết các quy định bảo vệ bạn', p: [], paths: ['work'],
          title: { en: 'Know your rights under 18', vi: 'Biết quyền của bạn khi dưới 18' },
          why: { en: 'Under 18 you work at most 8 hours a day and 40 a week, never in bars or dance halls, and the employer needs your guardian’s agreement.', vi: 'Dưới 18 tuổi chỉ làm tối đa 8 giờ một ngày, 40 giờ một tuần, không làm ở quán bar, vũ trường, và chủ phải có sự đồng ý của người giám hộ.' },
          who: 'self',
          src: S.lao }
      ]
    },
    {
      track: 'leaving',
      m: -6,
      title: { en: 'Plan your money after leaving', vi: 'Tính chuyện tiền sau khi rời tổ' },
      short: { en: 'Money|plan', vi: 'Kế hoạch|tiền' },
      sub: { en: 'Rough numbers are fine. Gaps can often be filled with support.', vi: 'Tính đại khái là được. Phần thiếu thường có hỗ trợ bù vào.' },
      tasks: [
        { id: 'trocap', en: 'Ask whether your monthly social allowance continues while you study', vi: 'Hỏi trợ cấp xã hội hằng tháng có tiếp tục khi bạn đi học không', p: ['vn-tro-cap-khi-dang-hoc'], paths: ['study'],
          title: { en: 'Ask if your allowance continues', vi: 'Hỏi trợ cấp có tiếp tục không' },
          why: { en: 'If you got the allowance before 16 and keep studying without a break, it goes on until you finish (810,000 VND a month or more).', vi: 'Nếu bạn đã nhận trợ cấp trước 16 tuổi và vẫn học liên tục, trợ cấp được tiếp tục đến khi học xong (ít nhất 810.000 đồng/tháng).' },
          who: 'staff',
          say: { en: 'If I go on studying, does my monthly social allowance continue? What papers do I need?', vi: 'Nếu con học tiếp thì trợ cấp xã hội hằng tháng có tiếp tục không ạ? Cần giấy tờ gì ạ?' },
          src: S.d335 },
        { id: 'hotro24', en: 'Not studying? Ask what help you get with going home and finding work', vi: 'Không học tiếp? Hỏi bạn được giúp gì khi trở về địa phương và tìm việc', p: ['vn-roi-trung-tam-hoa-nhap'], paths: ['work'],
          title: { en: 'Ask about support after leaving', vi: 'Hỏi hỗ trợ sau khi rời tổ' },
          why: { en: 'If you are 16+ and not studying, the centre helps you go back to the commune where you lived before. That commune must take you in and help you find work and settle. The law sets no amount of money, so ask what is really on offer.', vi: 'Nếu bạn từ 16 tuổi và không học tiếp, trung tâm giúp bạn trở về xã, phường nơi bạn ở trước đây. Xã, phường đó phải tiếp nhận và giúp bạn tìm việc, ổn định cuộc sống. Luật không ghi số tiền cụ thể, nên hãy hỏi rõ được giúp gì.' },
          who: 'staff',
          say: { en: 'When I leave, who at the commune will help me with work and a place to live? Can we contact them before I go?', vi: 'Khi con rời trung tâm, ở xã ai sẽ giúp con việc làm và chỗ ở ạ? Mình liên hệ trước khi con đi được không ạ?' },
          src: S.d335 },
        { id: 'month', en: 'Work out a month of money with the money tool', vi: 'Tính tiền một tháng bằng công cụ tính tiền', p: [], href: '#/tools/money', hrefLabel: { en: 'Open the money tool', vi: 'Mở công cụ tính tiền' },
          title: { en: 'Work out one month of money', vi: 'Tính tiền một tháng' },
          why: { en: 'Adding up rent, food, transport and phone shows how much you need each month and where the gap is.', vi: 'Cộng tiền nhà, ăn, đi lại và điện thoại, bạn sẽ thấy mỗi tháng cần bao nhiêu và thiếu ở đâu.' },
          who: 'self' },
        { id: 'bank', en: 'Open a bank account in your own name, at the counter', vi: 'Mở tài khoản ngân hàng đứng tên bạn, tại quầy', p: [],
          title: { en: 'Open your own bank account', vi: 'Mở tài khoản ngân hàng' },
          why: { en: 'Wages, allowances and loans are paid into an account; under 18 you cannot open one online, so go to the counter with your card.', vi: 'Lương, trợ cấp và tiền vay đều chuyển vào tài khoản; dưới 18 tuổi không mở online được, nên mang thẻ căn cước ra quầy.' },
          who: 'bank',
          say: { en: 'I’d like to open a payment account in my own name. What do I need?', vi: 'Em muốn mở tài khoản thanh toán đứng tên em. Em cần những gì ạ?' },
          src: S.bank }
      ]
    },
    {
      track: 'leaving',
      m: -4,
      title: { en: 'Start looking for a place to live', vi: 'Bắt đầu tìm chỗ ở' },
      short: { en: 'Find a|place', vi: 'Tìm|chỗ ở' },
      sub: { en: 'Look at more than one option before you pay anything.', vi: 'Xem nhiều chỗ trước khi đưa tiền.' },
      tasks: [
        { id: 'options', en: 'Compare options: relatives, a school dorm, a shared room, a work dorm', vi: 'So sánh: ở với người thân, ký túc xá, phòng ở ghép, nhà ở công ty', p: [],
          title: { en: 'Compare your housing options', vi: 'So sánh các chỗ ở' },
          why: { en: 'Cost, rules and how safe it feels differ a lot; staff often know which places others used before.', vi: 'Giá, nội quy và cảm giác an toàn khác nhau nhiều; cô chú thường biết chỗ nào các anh chị trước đã ở.' },
          who: 'staff',
          say: { en: 'Which kind of place suits me? Do you know places others moved to?', vi: 'Chỗ ở nào hợp với con ạ? Cô chú có biết chỗ các anh chị trước đã ở không ạ?' } },
        { id: 'ktx', en: 'Ask your school whether you can get a dorm place, and whether care leavers get priority', vi: 'Hỏi trường bạn có được ở ký túc xá không, và người từ trung tâm có được ưu tiên không', p: [], paths: ['study'],
          title: { en: 'Ask about a school dorm', vi: 'Hỏi chỗ ở ký túc xá' },
          why: { en: 'A dorm is usually the cheapest and safest first home; places are limited, so ask before term starts.', vi: 'Ký túc xá thường là chỗ ở đầu tiên rẻ và an toàn; chỗ có hạn nên hỏi trước khi vào năm học.' },
          who: 'school',
          say: { en: 'I grew up in a children’s home. Can I get a dorm place, and is there priority?', vi: 'Em lớn lên ở trung tâm. Em có được ở ký túc xá không, có được ưu tiên không ạ?' } },
        { id: 'visit', en: 'See the room yourself, with someone you trust, before paying a deposit', vi: 'Tự đến xem phòng, đi cùng người bạn tin, trước khi đặt cọc', p: [],
          title: { en: 'See the room before a deposit', vi: 'Xem phòng trước khi đặt cọc' },
          why: { en: 'Online photos can be old or fake; seeing it yourself protects your deposit.', vi: 'Ảnh trên mạng có thể cũ hoặc giả; tự đi xem giúp bạn giữ tiền cọc.' },
          who: 'self' }
      ]
    },
    {
      track: 'leaving',
      m: -3,
      title: { en: 'Stop and check before you sign', vi: 'Dừng lại, đọc kỹ trước khi ký' },
      short: { en: 'Read the|contract', vi: 'Đọc kỹ|hợp đồng' },
      sub: { en: 'A signature is a promise. Read it with someone first.', vi: 'Chữ ký là một lời hứa. Đọc cùng ai đó trước đã.' },
      tasks: [
        { id: 'hopdong', en: 'Ask for a written rental contract (hợp đồng thuê nhà) and read it with staff', vi: 'Xin hợp đồng thuê nhà bằng giấy và đọc cùng cô chú', p: [], href: '#/tools/check', hrefLabel: { en: 'Contract check', vi: 'Kiểm tra hợp đồng' },
          title: { en: 'Read the rental contract', vi: 'Đọc kỹ hợp đồng thuê nhà' },
          why: { en: 'A written contract with the rent, the deposit and the notice to leave is also what you show when you register where you live.', vi: 'Hợp đồng ghi rõ tiền nhà, tiền cọc và báo trước khi chuyển đi; đây cũng là giấy bạn dùng khi đăng ký tạm trú.' },
          who: 'staff',
          say: { en: 'Before I sign, could you read this contract with me?', vi: 'Trước khi con ký, cô chú đọc hợp đồng này cùng con được không ạ?' },
          src: S.cutruApp },
        { id: 'nolend', en: 'Never lend, rent out or sell your ID card, SIM or bank account', vi: 'Không cho mượn, cho thuê hay bán thẻ căn cước, SIM, tài khoản ngân hàng', p: [],
          title: { en: 'Never lend your account or SIM', vi: 'Không cho mượn tài khoản, SIM' },
          why: { en: 'Criminals pay students for accounts to move scam money; the account holder can be fined or prosecuted.', vi: 'Kẻ xấu trả tiền để thuê tài khoản của học sinh, sinh viên để chuyển tiền lừa đảo; người đứng tên có thể bị phạt hoặc bị truy cứu hình sự.' },
          who: 'self',
          src: S.acct },
        { id: 'hdld', en: 'If you start a job: ask for a written labour contract and keep a copy', vi: 'Nếu đi làm: xin hợp đồng lao động bằng giấy và giữ một bản', p: [], paths: ['work'],
          title: { en: 'Get your work contract in writing', vi: 'Xin hợp đồng lao động' },
          why: { en: 'Your contract says your pay, hours and insurance; your ID number is now also your social insurance number.', vi: 'Hợp đồng ghi lương, giờ làm và bảo hiểm; số căn cước của bạn nay cũng là mã số bảo hiểm xã hội.' },
          who: 'org',
          say: { en: 'Could I have the labour contract in writing, with a copy for me? Do you pay social insurance?', vi: 'Em xin hợp đồng lao động bằng giấy và một bản cho em được không ạ? Công ty có đóng bảo hiểm xã hội không ạ?' },
          src: S.bhxh }
      ]
    },
    {
      track: 'leaving',
      m: -2,
      title: { en: 'Get ready to move', vi: 'Chuẩn bị chuyển đi' },
      short: { en: 'Get ready|to move', vi: 'Chuẩn bị|chuyển đi' },
      sub: { en: 'Ask about the free ways first.', vi: 'Hỏi những cách không tốn tiền trước.' },
      tasks: [
        { id: 'do', en: 'Ask the centre or a support group for basic household things', vi: 'Hỏi trung tâm hoặc tổ chức hỗ trợ xin đồ dùng cơ bản', p: [],
          title: { en: 'Ask for basic household things', vi: 'Xin đồ dùng cơ bản' },
          why: { en: 'Bedding, a fan or a rice cooker add up; ask what can be passed on before you buy.', vi: 'Chăn màn, quạt, nồi cơm cộng lại cũng tốn; hỏi xem có đồ cho lại không trước khi mua.' },
          who: 'org',
          say: { en: 'I’m moving out soon. Is there anything you can pass on to me?', vi: 'Em sắp chuyển ra ở riêng. Có đồ gì cho lại em được không ạ?' } },
        { id: 'folder', en: 'Put copies of your papers in one folder, and photos of them on your phone', vi: 'Gom bản sao giấy tờ vào một bìa hồ sơ, và chụp ảnh lưu trong điện thoại', p: [],
          title: { en: 'Keep your papers in one folder', vi: 'Gom giấy tờ vào một bìa' },
          why: { en: 'Birth certificate, ID card, school records and diploma in one place means no running back to the centre.', vi: 'Giấy khai sinh, căn cước, học bạ, bằng tốt nghiệp ở một chỗ thì không phải chạy về trung tâm.' },
          who: 'self' },
        { id: 'contacts', en: 'Save the numbers you may need: staff, a friend, and the SOS lines in this app', vi: 'Lưu các số có thể cần: cô chú, một người bạn, và các số trong nút Khẩn cấp', p: [],
          title: { en: 'Save your help contacts', vi: 'Lưu số điện thoại khi cần' },
          why: { en: 'With the numbers already in your phone, you can call straight away on a bad night.', vi: 'Có sẵn số trong điện thoại thì lúc khó khăn bạn gọi được ngay.' },
          who: 'self' }
      ]
    },
    {
      track: 'leaving',
      m: -1,
      title: { en: 'Paperwork for the move', vi: 'Giấy tờ khi chuyển nơi ở' },
      short: { en: 'Moving|papers', vi: 'Giấy tờ|chuyển nhà' },
      sub: { en: 'Two things matter most: health insurance and where you are registered.', vi: 'Hai việc quan trọng nhất: bảo hiểm y tế và nơi bạn đăng ký cư trú.' },
      tasks: [
        { id: 'bhyt', en: 'Ask what happens to your free health insurance card (BHYT) when you leave', vi: 'Hỏi thẻ bảo hiểm y tế (BHYT) miễn phí của bạn sẽ ra sao khi rời tổ', p: ['vn-the-bhyt-mien-phi'],
          title: { en: 'Ask about your health insurance', vi: 'Hỏi về thẻ BHYT' },
          why: { en: 'In the centre you get a card because you are cared for there; after leaving, students join the school’s insurance, which the state helps pay.', vi: 'Ở trung tâm bạn được cấp thẻ vì đang được nuôi dưỡng; khi rời đi, nếu đi học bạn tham gia BHYT học sinh, sinh viên, Nhà nước hỗ trợ một phần.' },
          who: 'staff',
          say: { en: 'After I leave, until when is my BHYT card valid, and what do I do next?', vi: 'Sau khi con rời trung tâm, thẻ BHYT của con dùng đến khi nào, rồi con phải làm gì ạ?' },
          src: S.bhyt, src2: S.d335 },
        { id: 'cutru', en: 'Find out where you will register your residence (thường trú / tạm trú)', vi: 'Tìm hiểu bạn sẽ đăng ký cư trú (thường trú / tạm trú) ở đâu', p: [],
          title: { en: 'Plan your residence registration', vi: 'Tính việc đăng ký cư trú' },
          why: { en: 'Living 30 days or more outside your registered commune means registering tạm trú; you need proof of the place, such as the rental contract.', vi: 'Sống từ 30 ngày trở lên ngoài xã, phường nơi thường trú thì phải đăng ký tạm trú; cần giấy chứng minh chỗ ở, như hợp đồng thuê nhà.' },
          who: 'staff',
          say: { en: 'Where am I registered as living now, and what do I need to register at my new place?', vi: 'Hiện con đang đăng ký thường trú ở đâu ạ, và đến chỗ mới con cần giấy gì để đăng ký ạ?' },
          src: S.tamtru },
        { id: 'mienhp', en: 'If you will study: get the papers for tuition exemption ready', vi: 'Nếu đi học: chuẩn bị giấy tờ xin miễn học phí', p: ['vn-mien-hoc-phi-dai-hoc-nghe'], paths: ['study'],
          title: { en: 'Prepare tuition exemption papers', vi: 'Chuẩn bị hồ sơ miễn học phí' },
          why: { en: 'Students aged 16–22 on a monthly social allowance pay no tuition for a first university degree; the school needs proof of the allowance.', vi: 'Người học 16–22 tuổi đang hưởng trợ cấp xã hội hằng tháng được miễn học phí đại học văn bằng thứ nhất; trường cần giấy chứng minh trợ cấp.' },
          who: 'staff',
          say: { en: 'Could I have a copy of the decision on my social allowance for the tuition exemption?', vi: 'Con xin bản sao quyết định hưởng trợ cấp xã hội để làm hồ sơ miễn học phí được không ạ?' },
          src: S.hocphi }
      ]
    },
    {
      track: 'leaving',
      m: 0,
      title: { en: 'Your leaving day', vi: 'Ngày rời tổ' },
      sub: { en: 'This is the start. Anything left undone can still be done later.', vi: 'Đây là điểm bắt đầu. Việc gì chưa xong vẫn làm sau được.' },
      tasks: [
        { id: 'originals', en: 'Take your original papers with you: ID card, birth certificate, school records, BHYT card', vi: 'Mang theo giấy tờ gốc: căn cước, giấy khai sinh, học bạ, thẻ BHYT', p: [],
          title: { en: 'Take your original papers', vi: 'Mang theo giấy tờ gốc' },
          why: { en: 'They are yours; getting them sent later is slow and they can go missing.', vi: 'Đó là giấy tờ của bạn; gửi sau thì chậm và dễ thất lạc.' },
          who: 'staff',
          say: { en: 'Could you give me my original papers today, please?', vi: 'Hôm nay cô chú đưa con giữ giấy tờ gốc được không ạ?' } },
        { id: 'bienban', en: 'Ask for a copy of the decision that ends your care (quyết định dừng chăm sóc)', vi: 'Xin một bản quyết định dừng chăm sóc, nuôi dưỡng', p: ['vn-roi-trung-tam-hoa-nhap'],
          title: { en: 'Ask for the paper that ends your care', vi: 'Xin quyết định dừng chăm sóc' },
          why: { en: 'The head of the centre decides in writing when your care ends. A copy helps when you ask the commune, a school or a bank for support later.', vi: 'Giám đốc trung tâm ra quyết định khi việc chăm sóc bạn kết thúc. Giữ một bản giúp bạn khi sau này xin hỗ trợ ở xã, ở trường hay ngân hàng.' },
          who: 'staff',
          say: { en: 'Could I have a copy of the decision that ends my care here?', vi: 'Con xin một bản quyết định dừng chăm sóc, nuôi dưỡng của con được không ạ?' },
          src: S.d335 },
        { id: 'checkin', en: 'Agree with staff when you will next call or visit', vi: 'Hẹn với cô chú lần tới sẽ gọi điện hoặc ghé thăm', p: [],
          title: { en: 'Set a day to check in', vi: 'Hẹn ngày gọi lại' },
          why: { en: 'A date already set makes it easy to reach out, even if things are hard.', vi: 'Có sẵn một ngày hẹn thì dễ liên lạc hơn, kể cả khi đang gặp khó.' },
          who: 'staff',
          say: { en: 'Can I call you in a month to say how I’m doing?', vi: 'Một tháng nữa con gọi kể cô chú nghe con thế nào được không ạ?' } }
      ]
    },
    {
      track: 'leaving',
      m: 1,
      title: { en: 'Your first month', vi: 'Tháng đầu tiên' },
      short: { en: 'First|month', vi: 'Tháng|đầu tiên' },
      sub: { en: 'Register where you live first. The rest can wait a little.', vi: 'Đăng ký nơi ở trước. Việc khác chậm một chút cũng được.' },
      tasks: [
        { id: 'dangky', en: 'Register your residence at the new place (VNeID app or commune police)', vi: 'Đăng ký cư trú ở chỗ mới (ứng dụng VNeID hoặc công an xã, phường)', p: [],
          title: { en: 'Register where you live', vi: 'Đăng ký cư trú ở chỗ mới' },
          why: { en: 'Since March 2025 you can register tạm trú or thường trú in the VNeID app; attach the rental contract and form CT01.', vi: 'Từ tháng 3/2025 bạn đăng ký tạm trú, thường trú được trên ứng dụng VNeID; kèm hợp đồng thuê nhà và tờ khai CT01.' },
          who: 'police',
          say: { en: 'I’ve just moved here and want to register my temporary residence. What do I need?', vi: 'Cháu mới chuyển đến và muốn đăng ký tạm trú. Cháu cần những giấy gì ạ?' },
          src: S.cutruApp },
        { id: 'vay', en: 'Studying? Ask about a student loan from the Vietnam Bank for Social Policies', vi: 'Đang đi học? Hỏi về vay vốn sinh viên ở Ngân hàng Chính sách xã hội', p: ['vn-vay-von-hoc-sinh-sinh-vien'], paths: ['study'],
          title: { en: 'Ask about a student loan', vi: 'Hỏi vay vốn sinh viên' },
          why: { en: 'From 1 January 2027 orphaned students can borrow up to 8 million VND a month, and borrow themselves if no relative can.', vi: 'Từ 1/1/2027 sinh viên mồ côi được vay tối đa 8 triệu đồng/tháng, và tự đứng tên vay nếu không có người thân đủ điều kiện.' },
          who: 'bank',
          say: { en: 'I’m an orphaned student. Can I borrow myself, and what papers does the school need to give me?', vi: 'Em là sinh viên mồ côi. Em có tự vay được không, và trường cần xác nhận giấy gì cho em ạ?' },
          src: S.vay },
        { id: 'nophs', en: 'Hand in your tuition exemption papers at school', vi: 'Nộp hồ sơ miễn học phí ở trường', p: ['vn-mien-hoc-phi-dai-hoc-nghe'], paths: ['study'],
          title: { en: 'Hand in exemption papers', vi: 'Nộp hồ sơ miễn học phí' },
          why: { en: 'The exemption is not automatic; the school checks your papers before it stops charging you.', vi: 'Việc miễn học phí không tự có; trường phải xem hồ sơ rồi mới thôi thu tiền.' },
          who: 'school',
          say: { en: 'I’d like to apply for the tuition exemption. What is the deadline?', vi: 'Em muốn nộp hồ sơ miễn học phí. Hạn nộp là khi nào ạ?' },
          due: { kind: 'text', en: 'By your school’s own deadline', vi: 'Theo hạn của trường' } },
        { id: 'days', en: 'Put payday, rent day and allowance day in your calendar', vi: 'Ghi ngày nhận lương, ngày đóng tiền nhà và ngày nhận trợ cấp vào lịch', p: [],
          title: { en: 'Put payday and rent day in', vi: 'Ghi ngày lương, ngày tiền nhà' },
          why: { en: 'Seeing when money comes in and goes out stops the shock of rent day with an empty account.', vi: 'Thấy rõ ngày tiền vào, tiền ra thì không bị bất ngờ hết tiền đúng ngày đóng tiền nhà.' },
          who: 'self' }
      ]
    },
    {
      track: 'leaving',
      m: 3,
      title: { en: 'Are you OK?', vi: 'Bạn có ổn không?' },
      short: { en: 'Are you|OK?', vi: 'Bạn|ổn không?' },
      sub: { en: 'Stumbling is normal. Asking early keeps more options open.', vi: 'Vấp ngã là chuyện bình thường. Hỏi sớm thì còn nhiều đường.' },
      tasks: [
        { id: 'tien', en: 'Short on money? Tell the centre or the commune office early', vi: 'Thiếu tiền? Báo sớm cho trung tâm hoặc UBND xã, phường', p: ['vn-tro-cap-khi-dang-hoc', 'vn-roi-trung-tam-hoa-nhap'],
          title: { en: 'Short on money? Ask early', vi: 'Thiếu tiền thì hỏi sớm' },
          why: { en: 'Support you may still be owed, or local help, is easier to sort out before rent is overdue.', vi: 'Khoản hỗ trợ bạn có thể vẫn được nhận, hay giúp đỡ ở địa phương, dễ lo hơn khi chưa nợ tiền nhà.' },
          who: 'city',
          say: { en: 'I left a children’s home recently and I can’t cover rent. Is there support I can ask for?', vi: 'Cháu mới rời trung tâm và không đủ tiền nhà. Cháu có thể xin hỗ trợ gì không ạ?' } },
        { id: 'viec', en: 'Work feels wrong? Check your hours and pay against your contract', vi: 'Thấy công việc không ổn? So giờ làm và lương với hợp đồng', p: [], paths: ['work'],
          title: { en: 'Check your hours and pay', vi: 'Kiểm tra giờ làm và lương' },
          why: { en: 'Under 18 the limit is 8 hours a day and 40 a week; long unpaid hours are a reason to ask for help.', vi: 'Dưới 18 tuổi chỉ làm tối đa 8 giờ một ngày, 40 giờ một tuần; làm quá giờ mà không được trả là lý do để hỏi giúp đỡ.' },
          who: 'org',
          say: { en: 'I’d like advice about my workplace. Is this allowed?', vi: 'Em muốn hỏi về chỗ làm của em. Như vậy có đúng luật không ạ?' },
          src: S.lao },
        { id: 'noi', en: 'Don’t carry it alone. Pick a day to talk to someone', vi: 'Đừng ôm một mình. Chọn một ngày để nói chuyện với ai đó', p: [], href: '#/find/cat/consult', hrefLabel: { en: 'Find someone to talk to', vi: 'Tìm nơi trò chuyện' },
          title: { en: 'Pick a day to talk to someone', vi: 'Chọn ngày nói chuyện với ai đó' },
          why: { en: 'Talking before things pile up is easier than after; it does not have to be well put.', vi: 'Nói ra trước khi mọi chuyện dồn lại thì dễ hơn; không cần nói hay.' },
          who: 'self' }
      ]
    },
    {
      track: 'leaving',
      m: 6,
      title: { en: 'Think ahead', vi: 'Nghĩ về chặng tiếp theo' },
      short: { en: 'Think|ahead', vi: 'Chặng|tiếp theo' },
      sub: { en: 'Changing course is allowed, at any point.', vi: 'Đổi hướng lúc nào cũng được.' },
      tasks: [
        { id: 'doihuong', en: 'Want to change jobs or study again? Ask about vocational training', vi: 'Muốn đổi việc hay học lại? Hỏi về học nghề', p: ['vn-mien-hoc-phi-dai-hoc-nghe'],
          title: { en: 'Ask about changing course', vi: 'Hỏi về việc đổi hướng' },
          why: { en: 'Orphans with no one to support them do not pay tuition at intermediate or college level, so learning a trade is still open.', vi: 'Người mồ côi không nơi nương tựa được miễn học phí trung cấp, cao đẳng, nên học nghề vẫn là một đường.' },
          who: 'school',
          say: { en: 'I’d like to learn a trade. When do courses start, and is tuition free for me?', vi: 'Em muốn học nghề. Khi nào khóa mới bắt đầu, và em có được miễn học phí không ạ?' },
          src: S.hocphi },
        { id: 'bhytcheck', en: 'Check your health insurance card is still valid', vi: 'Kiểm tra thẻ BHYT của bạn còn hạn', p: ['vn-the-bhyt-mien-phi'],
          title: { en: 'Check your insurance card', vi: 'Kiểm tra thẻ BHYT còn hạn' },
          why: { en: 'Without a valid card you pay the full hospital bill, so check the date before you get ill.', vi: 'Không có thẻ còn hạn thì đi viện phải trả hết tiền, nên xem hạn thẻ trước khi bị ốm.' },
          who: 'self' },
        { id: 'cccd25', en: 'Note when you turn 25: that is when you change your ID card', vi: 'Ghi nhớ năm bạn đủ 25 tuổi: lúc đó phải đổi thẻ căn cước', p: ['vn-the-can-cuoc'],
          title: { en: 'Note your ID card change at 25', vi: 'Nhớ đổi căn cước khi đủ 25' },
          why: { en: 'The card must be changed at 25; a card made within the two years before that stays valid until 40.', vi: 'Phải đổi thẻ khi đủ 25 tuổi; thẻ làm trong vòng 2 năm trước đó thì dùng được đến 40 tuổi.' },
          who: 'self',
          src: S.cccd }
      ]
    },

    /* ================================================================ track: junior (lớp 6–9 → vào lớp 10) */
    {
      track: 'junior', id: 'j12', seq: 0, grade: 'jhs12', months: null,
      when: { en: 'Grades 6–8', vi: 'Lớp 6–8' },
      title: { en: 'Good to know now', vi: 'Biết sớm thì tốt' },
      short: { en: 'Good to|know', vi: 'Biết|sớm' },
      sub: { en: 'The earlier you know how grade 10 works, the calmer you will be.', vi: 'Biết sớm chuyện vào lớp 10, bạn sẽ bình tĩnh hơn.' },
      tasks: [
        { id: 'talk', en: 'Talk with staff about what you would like to do after grade 9', vi: 'Nói với cô chú về điều bạn muốn làm sau lớp 9', p: [],
          title: { en: 'Talk about after grade 9', vi: 'Nói về chuyện sau lớp 9' },
          why: { en: 'Upper secondary (THPT), continuing education or vocational school: knowing the roads early takes the pressure off.', vi: 'THPT, giáo dục thường xuyên hay học nghề: biết sớm các đường đi thì đỡ áp lực.' },
          who: 'staff',
          say: { en: 'After grade 9, what roads are there for me?', vi: 'Học xong lớp 9, con có những đường nào ạ?' } },
        { id: 'free', en: 'Know that public school tuition is free', vi: 'Biết rằng trường công lập được miễn học phí', p: ['vn-mien-hoc-phi-cong-lap'],
          title: { en: 'Public school tuition is free', vi: 'Trường công lập miễn học phí' },
          why: { en: 'Pupils at public primary and secondary schools do not pay tuition (Decree 238/2025); other fees can still apply.', vi: 'Học sinh trường công lập từ tiểu học đến THPT được miễn học phí (Nghị định 238/2025); các khoản khác vẫn có thể phải đóng.' },
          who: 'self',
          src: S.hocphi },
        { id: 'cccd14', en: 'When you turn 14, apply for your citizen ID card with staff', vi: 'Khi đủ 14 tuổi, đi làm thẻ căn cước cùng cô chú', p: ['vn-the-can-cuoc'],
          title: { en: 'Get your ID card at 14', vi: 'Làm căn cước khi đủ 14 tuổi' },
          why: { en: 'From 14 everyone must have a căn cước card, and you will need it for the grade-10 exam and later.', vi: 'Từ đủ 14 tuổi ai cũng phải có thẻ căn cước, và bạn sẽ cần nó khi thi vào lớp 10 và sau này.' },
          who: 'staff',
          say: { en: 'I turn 14 soon. When can we go and apply for my căn cước card?', vi: 'Con sắp đủ 14 tuổi. Khi nào mình đi làm thẻ căn cước ạ?' },
          src: S.cccd }
      ]
    },
    {
      track: 'junior', id: 'j3-autumn', seq: 1, grade: 'jhs3', months: [9, 10, 11, 12],
      when: { en: 'Grade 9, Sep–Dec', vi: 'Lớp 9, tháng 9–12' },
      title: { en: 'Pick a direction', vi: 'Chọn hướng đi' },
      short: { en: 'Pick a|direction', vi: 'Chọn|hướng đi' },
      sub: { en: 'You don’t need a final answer yet, just a direction.', vi: 'Chưa cần câu trả lời cuối cùng, chỉ cần một hướng.' },
      tasks: [
        { id: 'huong', en: 'Talk with your teacher about THPT, continuing education or vocational school', vi: 'Nói với thầy cô về THPT, giáo dục thường xuyên hay học nghề', p: [],
          title: { en: 'Talk with your teacher', vi: 'Nói chuyện với thầy cô' },
          why: { en: 'Your teacher knows your marks and which schools are realistic for you.', vi: 'Thầy cô biết điểm của bạn và trường nào vừa sức với bạn.' },
          who: 'teacher',
          say: { en: 'Which schools are realistic for me for grade 10?', vi: 'Với điểm của em, em nên đăng ký vào trường nào ạ?' } },
        { id: 'papers', en: 'Check your birth certificate and school records are in order', vi: 'Kiểm tra giấy khai sinh và học bạ đầy đủ, đúng', p: [],
          title: { en: 'Check your papers early', vi: 'Kiểm tra giấy tờ sớm' },
          why: { en: 'A wrong name or date takes time to fix; a birth certificate copy can be requested online, usually the same day.', vi: 'Sai tên hay ngày sinh thì sửa mất thời gian; bản sao giấy khai sinh xin được trên mạng, thường có trong ngày.' },
          who: 'staff',
          say: { en: 'Could we check my birth certificate and school records before the exam registration?', vi: 'Mình xem lại giấy khai sinh và học bạ của con trước khi đăng ký thi được không ạ?' },
          src: S.khaisinh }
      ]
    },
    {
      track: 'junior', id: 'j3-spring', seq: 2, grade: 'jhs3', months: [1, 2, 3],
      when: { en: 'Grade 9, Jan–Mar', vi: 'Lớp 9, tháng 1–3' },
      title: { en: 'Know the exam', vi: 'Tìm hiểu kỳ thi' },
      short: { en: 'Know the|exam', vi: 'Tìm hiểu|kỳ thi' },
      sub: { en: 'Each province sets its own exam. Find out yours.', vi: 'Mỗi tỉnh, thành tổ chức thi riêng. Tìm hiểu nơi bạn ở.' },
      tasks: [
        { id: 'plan', en: 'Find your province’s grade-10 admission plan when it comes out', vi: 'Tìm kế hoạch tuyển sinh lớp 10 của tỉnh, thành khi được công bố', p: [],
          title: { en: 'Find your province’s plan', vi: 'Tìm kế hoạch tuyển sinh lớp 10' },
          why: { en: 'The Department of Education sets the subjects and dates; in Ho Chi Minh City in 2026 the exam was maths, literature and a foreign language.', vi: 'Sở GD&ĐT quyết định môn thi và lịch thi; năm 2026 TP.HCM thi Toán, Ngữ văn và Ngoại ngữ.' },
          who: 'teacher',
          say: { en: 'Has the grade-10 admission plan come out? Which subjects are in the exam?', vi: 'Đã có kế hoạch tuyển sinh lớp 10 chưa ạ? Thi những môn nào ạ?' },
          src: S.ts10 },
        { id: 'study', en: 'Ask staff about free extra classes or help with revision', vi: 'Hỏi cô chú về lớp học thêm miễn phí hoặc người kèm ôn thi', p: [],
          title: { en: 'Ask for revision help', vi: 'Hỏi người kèm ôn thi' },
          why: { en: 'Volunteers and teachers sometimes tutor for free; asking early gives more weeks of help.', vi: 'Có khi tình nguyện viên, thầy cô kèm miễn phí; hỏi sớm thì được kèm lâu hơn.' },
          who: 'staff',
          say: { en: 'Is there anyone who could help me revise for the grade-10 exam?', vi: 'Có ai kèm con ôn thi vào lớp 10 được không ạ?' } }
      ]
    },
    {
      track: 'junior', id: 'j3-exam', seq: 3, grade: 'jhs3', months: [4, 5, 6],
      when: { en: 'Grade 9, Apr–Jun', vi: 'Lớp 9, tháng 4–6' },
      title: { en: 'Register and sit the exam', vi: 'Đăng ký và đi thi' },
      short: { en: 'Register|and sit', vi: 'Đăng ký|và đi thi' },
      sub: { en: 'Registration windows are short. Put the dates in your calendar.', vi: 'Thời gian đăng ký rất ngắn. Ghi ngày vào lịch.' },
      tasks: [
        { id: 'dangky', en: 'Register your school choices on time', vi: 'Đăng ký nguyện vọng đúng hạn', p: [],
          title: { en: 'Register your choices on time', vi: 'Đăng ký nguyện vọng đúng hạn' },
          why: { en: 'Registration is often online and open only a few days; in Ho Chi Minh City in 2026 it was one week in April, with up to 3 regular choices.', vi: 'Thường đăng ký trực tuyến và chỉ mở vài ngày; năm 2026 TP.HCM mở một tuần trong tháng 4, được đăng ký tối đa 3 nguyện vọng thường.' },
          who: 'teacher',
          say: { en: 'When does registration open and close, and can you check my choices with me?', vi: 'Khi nào mở và đóng đăng ký ạ? Thầy/cô xem giúp em các nguyện vọng được không ạ?' },
          due: { kind: 'text', en: 'Your province’s dates (HCMC 2026: 22–28 April)', vi: 'Theo lịch của tỉnh, thành (TP.HCM 2026: 22–28/4)' },
          src: S.ts10 },
        { id: 'examday', en: 'Ask what to bring on exam day, and plan the way there', vi: 'Hỏi ngày thi cần mang gì, và tính đường đi đến điểm thi', p: [],
          title: { en: 'Get ready for exam day', vi: 'Chuẩn bị cho ngày thi' },
          why: { en: 'Missing a paper or arriving late can cost you the exam; staff can help you get there.', vi: 'Quên giấy tờ hay đến muộn có thể mất buổi thi; cô chú có thể đưa bạn đi.' },
          who: 'staff',
          say: { en: 'Could someone take me to the exam centre, and what do I need to bring?', vi: 'Có ai đưa con đến điểm thi được không ạ, và con cần mang gì ạ?' } },
        { id: 'nghe', en: 'Thinking of vocational school? Know that tuition is free after grade 9', vi: 'Muốn học nghề? Biết rằng học trung cấp sau lớp 9 được miễn học phí', p: ['vn-mien-hoc-phi-trung-cap-sau-lop-9'],
          title: { en: 'Vocational school after grade 9', vi: 'Học nghề sau lớp 9' },
          why: { en: 'Students who finish grade 9 and go on to intermediate level pay no tuition (Decree 238/2025).', vi: 'Học sinh tốt nghiệp THCS học tiếp lên trung cấp được miễn học phí (Nghị định 238/2025).' },
          who: 'school',
          say: { en: 'If I go to vocational school after grade 9, which fees do I still pay?', vi: 'Nếu em học trung cấp sau lớp 9 thì em còn phải đóng những khoản nào ạ?' },
          src: S.hocphi }
      ]
    },
    {
      track: 'junior', id: 'j3-summer', seq: 4, grade: 'jhs3', months: [7, 8],
      when: { en: 'Summer after grade 9', vi: 'Hè sau lớp 9' },
      title: { en: 'Results and enrolment', vi: 'Kết quả và nhập học' },
      short: { en: 'Results|and enrol', vi: 'Kết quả|nhập học' },
      sub: { en: 'Passed or not, there is a next step. Don’t miss the enrolment deadline.', vi: 'Đỗ hay chưa đỗ đều có bước tiếp. Đừng lỡ hạn nhập học.' },
      tasks: [
        { id: 'xacnhan', en: 'Check your result and confirm enrolment by the deadline', vi: 'Xem kết quả và xác nhận nhập học đúng hạn', p: [],
          title: { en: 'Confirm enrolment on time', vi: 'Xác nhận nhập học đúng hạn' },
          why: { en: 'A place not confirmed in time can go to someone else; the date is in your school’s notice.', vi: 'Không xác nhận kịp thì có thể mất chỗ; hạn có trong thông báo của trường.' },
          who: 'teacher',
          say: { en: 'By when do I have to confirm enrolment, and how?', vi: 'Em phải xác nhận nhập học trước ngày nào, và làm thế nào ạ?' },
          due: { kind: 'text', en: 'By the date in your school’s notice', vi: 'Theo hạn trong thông báo của trường' } },
        { id: 'hoso', en: 'Prepare the enrolment file the school asks for', vi: 'Chuẩn bị hồ sơ nhập học theo yêu cầu của trường', p: [],
          title: { en: 'Prepare the enrolment file', vi: 'Chuẩn bị hồ sơ nhập học' },
          why: { en: 'Usually school records and a birth certificate copy; ask the school for its exact list.', vi: 'Thường có học bạ và bản sao giấy khai sinh; hỏi trường danh sách cụ thể.' },
          who: 'school',
          say: { en: 'What exactly goes in the enrolment file?', vi: 'Hồ sơ nhập học gồm những giấy gì ạ?' } },
        { id: 'planb', en: 'Not the result you hoped for? Ask about other schools or vocational options', vi: 'Kết quả chưa như mong muốn? Hỏi về trường khác hoặc học nghề', p: [],
          title: { en: 'Ask about a plan B', vi: 'Hỏi về hướng khác' },
          why: { en: 'Continuing education centres and vocational schools take students later in summer; there is still a way to study.', vi: 'Trung tâm giáo dục thường xuyên và trường nghề còn nhận học sinh vào cuối hè; vẫn còn đường để học.' },
          who: 'staff',
          say: { en: 'I didn’t get my choice. Which schools can I still apply to?', vi: 'Con không đỗ nguyện vọng. Con còn nộp vào trường nào được ạ?' } }
      ]
    },
    {
      track: 'junior', id: 'h1-autumn', seq: 5, grade: 'hs1', months: [9, 10, 11, 12],
      when: { en: 'Grade 10, Sep–Dec', vi: 'Lớp 10, tháng 9–12' },
      title: { en: 'Settle into grade 10', vi: 'Làm quen với lớp 10' },
      short: { en: 'Settle|in', vi: 'Làm quen|lớp 10' },
      sub: { en: 'New school, new forms. Ask once, and it gets easier.', vi: 'Trường mới, giấy tờ mới. Hỏi một lần là quen.' },
      tasks: [
        { id: 'bhyt', en: 'Show your current health insurance card when school collects student insurance', vi: 'Đưa thẻ BHYT đang có khi trường thu BHYT học sinh', p: ['vn-the-bhyt-mien-phi'],
          title: { en: 'Sort out your health insurance', vi: 'Hỏi về thẻ BHYT ở trường' },
          why: { en: 'Students join health insurance at school, which the state helps pay; if you already have a card, ask whether you still need to buy one.', vi: 'Học sinh tham gia BHYT ở trường, Nhà nước hỗ trợ một phần; nếu đã có thẻ, hỏi xem có phải mua nữa không.' },
          who: 'school',
          say: { en: 'I already have a BHYT card from the centre. Do I still need the student one?', vi: 'Em đã có thẻ BHYT của trung tâm. Em có phải mua BHYT học sinh nữa không ạ?' },
          src: S.bhyt },
        { id: 'phi', en: 'Ask which school fees you still pay, and which can be waived', vi: 'Hỏi những khoản nào vẫn phải đóng, khoản nào được miễn', p: ['vn-mien-hoc-phi-cong-lap'],
          title: { en: 'Ask about other school fees', vi: 'Hỏi về các khoản phí khác' },
          why: { en: 'Tuition is free at public schools, but uniforms, books and other fees are not always covered.', vi: 'Trường công lập miễn học phí, nhưng đồng phục, sách và các khoản khác không phải lúc nào cũng được miễn.' },
          who: 'school',
          say: { en: 'I live in a children’s home. Which fees can be waived for me?', vi: 'Em đang ở trung tâm. Em được miễn những khoản nào ạ?' },
          src: S.hocphi },
        { id: 'adult', en: 'Tell one teacher you trust where you live, so they can help', vi: 'Cho một thầy cô bạn tin biết bạn đang sống ở đâu, để họ giúp được', p: [],
          title: { en: 'Have one teacher who knows', vi: 'Có một thầy cô hiểu bạn' },
          why: { en: 'One adult at school who knows your situation can step in early when something goes wrong.', vi: 'Có một người lớn ở trường biết hoàn cảnh của bạn thì khi có chuyện, họ giúp được sớm.' },
          who: 'self' }
      ]
    }
  ];

  /* helper: one track in display order ('leaving' sorted by m, 'junior' by seq) */
  SM.data.timelineTrack = function (track) {
    track = track || 'leaving';
    return (SM.data.timeline || []).filter(function (g) { return (g.track || 'leaving') === track; })
      .sort(function (a, b) { return track === 'junior' ? (a.seq - b.seq) : (a.m - b.m); });
  };
})();
