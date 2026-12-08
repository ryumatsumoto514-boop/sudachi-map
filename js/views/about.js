/* 巣立ちマップ v4 — js/views/about.js (HOME; v7 area section: SYSTEM)
   About (#/about): who makes this, 中学生のみなさんへ, まなぶ, listing standards, how info is checked,
   privacy, disclaimer, contact, map data and credits. VISUAL-SPEC §7.11.
   v5 (SPEC-v5 Part B: fewer words on screen, full detail kept): h1 (rises) + a one-line lead, the `about-team`
   illustration, a 2×2 numbers grid (num-xl, rolling like a station board), the 最終確認 date, then the contents
   as numbered ruled rows. Every section = its head + ONE short lead line + the structured part (lists, steps,
   facts as tags) + the long explanation folded behind 「くわしく」 (<details>, so it opens with no JS and is found
   by in-page search). Safety lines (erase, shared device, すぐ閉じる, 110/119) are never folded.
   The page ends with the full lockup, whose green line draws once — the same signature as home's colophon.
   First screen first (MOTION-SPEC §6 rule 4): the sections render after the transition, into the same place.
   Fully bilingual. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.views = SM.views || {};

  function t(k, v) { return SM.t ? SM.t(k, v) : k; }
  function esc(s) { return SM.esc ? SM.esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L(o) { return SM.L ? SM.L(o) : (o && (o.vi || o.en)) || o || ''; }
  function ic(n, c) { return SM.icon ? SM.icon(n, c) : ''; }
  function en() { try { return SM.lang() === 'en'; } catch (e) { return false; } }
  function arrow(dir) {
    if (SM.ui && SM.ui.arrow) return SM.ui.arrow(dir);
    return '<span class="arrow" aria-hidden="true">' + ({ d: '↓', l: '←' }[dir] || '→') + '</span>';
  }
  function reduced() { try { return !!(SM.motion && SM.motion.reduced && SM.motion.reduced()); } catch (e) { return false; } }
  function illus(name, o) {
    try { return SM.illus && SM.illus.has && SM.illus.has(name) ? SM.illus(name, o) : ''; } catch (e) { return ''; }
  }

  var SITE = 'https://www.economixjp.org/';
  var MAPLIBRE_URL = 'https://github.com/maplibre/maplibre-gl-js';

  SM.strings && SM.strings({
    'about.title': { en: 'About', vi: 'Giới thiệu' },
    'about.h1': { en: 'About Leaving the Nest Map', vi: 'Về Bản đồ Rời Tổ' },
    'about.lead': { en: 'Who makes this guide, and how we choose what goes in it.', vi: 'Ai làm trang này, và chúng tôi chọn thông tin như thế nào.' },
    'about.indep': { en: 'This is an independent guide. It is not a government service, and it is not run by any centre, village or home.', vi: 'Đây là trang hướng dẫn độc lập. Đây không phải dịch vụ của nhà nước, cũng không do trung tâm, làng trẻ hay mái ấm nào điều hành.' },
    'about.toc': { en: 'On this page', vi: 'Trong trang này' },
    'about.more': { en: 'More', vi: 'Xem thêm' },
    'about.nav.who': { en: 'Who we are', vi: 'Chúng tôi là ai' },
    'about.nav.junior': { en: 'For younger readers', vi: 'Cho bạn nhỏ tuổi hơn' },
    'about.nav.learn': { en: 'Learn — money basics', vi: 'Học — tiền bạc cơ bản' },
    'about.nav.rules': { en: 'What we list', vi: 'Chúng tôi đưa gì lên' },
    'about.nav.area': { en: 'Where it covers', vi: 'Phạm vi' },
    'about.nav.check': { en: 'Sources and checking', vi: 'Nguồn và cách kiểm tra' },
    'about.nav.privacy': { en: 'Privacy', vi: 'Quyền riêng tư' },
    'about.nav.disclaimer': { en: 'Disclaimer', vi: 'Lưu ý' },
    'about.nav.contact': { en: 'Contact', vi: 'Liên hệ' },
    'about.nav.credits': { en: 'Credits', vi: 'Ghi công' },

    'about.statsLabel': { en: 'This guide in numbers', vi: 'Trang này qua các con số' },
    'about.stat.total': { en: 'Programs listed', vi: 'Hỗ trợ đang có' },
    'about.stat.free': { en: 'Never paid back', vi: 'Không phải trả lại' },
    'about.stat.pref': { en: 'Run by a province or city', vi: 'Của tỉnh, thành phố' },
    'about.stat.lessons': { en: 'Money lessons', vi: 'Bài học về tiền' },
    'about.stat.date': { en: 'Last checked', vi: 'Kiểm tra lần cuối' },
    'about.unit': { en: '', vi: '' },
    'about.unitLesson': { en: '', vi: '' },

    'about.who.h': { en: 'Who makes this', vi: 'Ai làm trang này' },
    'about.who.lead': { en: 'Economix JP, a group of high-school students in Tokyo, Japan.', vi: 'Economix JP, một nhóm học sinh trung học phổ thông ở Tokyo (Nhật Bản).' },
    'about.who.tags': { en: 'Run by students · Free, no ads · Mistakes fixed fast', vi: 'Do học sinh thực hiện · Miễn phí, không quảng cáo · Sai là sửa ngay' },
    'about.who.p1': { en: 'Leaving the Nest Map is made by Economix JP, an organisation run by high-school students in Tokyo. Economix JP works to bring money knowledge (financial literacy) to young people.', vi: 'Bản đồ Rời Tổ do Economix JP làm. Đây là một tổ chức do học sinh trung học phổ thông ở Tokyo điều hành, mang kiến thức về tiền bạc (giáo dục tài chính) đến với người trẻ.' },
    'about.who.p2': { en: 'We first made this map for young people leaving care in Japan. This Vietnam edition uses the same app, with every program, hotline and amount replaced by information we found on Vietnamese official pages and on the sites of the organisations themselves.', vi: 'Lúc đầu chúng tôi làm bản đồ này cho các bạn trẻ rời nơi chăm sóc ở Nhật Bản. Phiên bản Việt Nam dùng cùng ứng dụng, nhưng mọi hỗ trợ, số điện thoại và số tiền đều được thay bằng thông tin chúng tôi tìm thấy trên các trang chính thức của Việt Nam và trang của chính các tổ chức.' },
    'about.who.p3': { en: 'We are not social workers or lawyers. If we find a mistake, we fix it. Every program page shows its source and the date we checked it.', vi: 'Chúng tôi không phải cán bộ xã hội hay luật sư. Thấy sai là chúng tôi sửa. Mỗi trang hỗ trợ đều ghi nguồn và ngày chúng tôi kiểm tra.' },
    'about.who.link': { en: 'Economix JP website', vi: 'Trang web của Economix JP' },

    'about.junior.h': { en: 'For younger readers', vi: 'Cho bạn nhỏ tuổi hơn' },
    'about.junior.lead': { en: 'You can use this from grade 6. You will find:', vi: 'Bạn có thể dùng từ lớp 6. Ở đây có:' },
    'about.junior.note': { en: 'Pick your grade in question 1: you then see only what fits your age.', vi: 'Chọn lớp của bạn ở câu hỏi 1: bạn sẽ chỉ thấy những gì hợp với tuổi mình.' },
    'about.junior.p1': { en: 'If you live in a centre, a children’s village, a home or with a foster family and you are in grades 6–9, answer the questions to see the support you can use now, and what you will need for grade 10 and after.', vi: 'Nếu bạn đang sống ở trung tâm, làng trẻ, mái ấm hay với gia đình nhận chăm sóc và đang học lớp 6–9, hãy trả lời các câu hỏi để xem những hỗ trợ dùng được ngay, và những gì bạn sẽ cần khi lên lớp 10 trở đi.' },
    'about.junior.l1': { en: 'Help with school costs and the grade-10 entrance year', vi: 'Hỗ trợ tiền học và năm thi vào lớp 10' },
    'about.junior.l2': { en: 'Places to talk about bullying, school or home — 111 is free, day and night', vi: 'Nơi để kể chuyện bị bắt nạt, chuyện trường, chuyện nhà — gọi 111 miễn phí, cả ngày lẫn đêm' },
    'about.junior.l3': { en: 'A to-do list for your grade-10 year', vi: 'Danh sách việc cần làm cho năm vào lớp 10' },
    'about.junior.p2': { en: 'Things only for adults (for example loans) are hidden while you say you are 12–14.', vi: 'Khi bạn chọn tuổi 12–14, những mục chỉ dành cho người lớn (ví dụ vay vốn) sẽ được ẩn đi.' },
    'about.junior.btn': { en: 'Answer the questions', vi: 'Trả lời câu hỏi' },

    'about.learn.h': { en: 'Learn — money basics', vi: 'Học — tiền bạc cơ bản' },
    'about.learn.lead': { en: 'Short money lessons, 2–3 minutes each, with quizzes and calculators.', vi: 'Những bài học ngắn về tiền, mỗi bài 2–3 phút, có câu đố và công cụ tính.' },
    'about.learn.tags': { en: 'Grants vs loans · Interest · Take-home pay · Contracts · Rent', vi: 'Tiền hỗ trợ và tiền vay · Lãi suất · Lương thực nhận · Hợp đồng · Tiền thuê nhà' },
    'about.learn.p1': { en: 'Economix JP exists to bring money knowledge to young people. “Learn” explains, in short lessons, what is good to know before you leave: grants and loans, interest, take-home pay, contracts and rent.', vi: 'Economix JP được lập ra để mang kiến thức về tiền bạc đến người trẻ. Phần “Học” giải thích bằng những bài ngắn những điều nên biết trước khi rời tổ: tiền hỗ trợ và tiền vay, lãi suất, lương thực nhận, hợp đồng và tiền thuê nhà.' },
    'about.learn.p2': { en: 'Numbers and rules in the lessons are checked on official pages, and each lesson lists its sources. Your progress is saved only on this device.', vi: 'Số liệu và quy định trong bài học được kiểm tra trên trang chính thức, và mỗi bài đều ghi nguồn. Tiến độ học chỉ được lưu trên máy này.' },
    'about.learn.srcH': { en: 'Main sources for lessons', vi: 'Nguồn chính của bài học' },
    'about.learn.btn': { en: 'Open Learn', vi: 'Mở phần Học' },

    'about.rules.h': { en: 'What we list', vi: 'Chúng tôi đưa gì lên' },
    'about.rules.yesH': { en: 'We list', vi: 'Có đưa lên' },
    'about.rules.y1': { en: '<b>Public programs and offices</b> of the State and of the provinces and cities', vi: '<b>Chính sách và nơi tiếp nhận của Nhà nước</b>, của tỉnh và thành phố' },
    'about.rules.y2': { en: '<b>Free support from organisations that are active now</b> (SOS Children’s Villages, NGOs, homes, helplines)', vi: '<b>Hỗ trợ miễn phí của các tổ chức đang hoạt động</b> (Làng trẻ SOS, tổ chức phi chính phủ, mái ấm, đường dây nóng)' },
    'about.rules.y3': { en: 'Only what we could confirm on an official page', vi: 'Chỉ những gì kiểm tra được trên trang chính thức' },
    'about.rules.noH': { en: 'We never list', vi: 'Không bao giờ đưa lên' },
    'about.rules.n1': { en: '<b>Paid or for-profit services</b>: paid counselling, company or app loans, brokers', vi: '<b>Dịch vụ thu tiền hoặc vì lợi nhuận</b>: tư vấn mất phí, vay qua công ty hay ứng dụng, môi giới' },
    'about.rules.n2': { en: 'Ads. Nobody can pay to be shown higher', vi: 'Quảng cáo. Không ai trả tiền để được xếp cao hơn' },
    'about.rules.n3': { en: 'Phone numbers, amounts or addresses we couldn’t confirm (we leave them blank)', vi: 'Số điện thoại, số tiền, địa chỉ chưa kiểm tra được (chúng tôi để trống)' },
    'about.rules.rightH': { en: 'The “Your right” mark', vi: 'Dấu “Quyền của bạn”' },
    'about.rules.right': { en: 'It is set by law: if you meet the conditions, you can ask for it. You don’t need to hold back.', vi: 'Điều này do pháp luật quy định: nếu bạn đủ điều kiện, bạn có quyền đề nghị. Bạn không cần ngại.' },

    'about.area.h': { en: 'Where it covers', vi: 'Phạm vi' },
    'about.area.lead': { en: 'All of Vietnam: the 34 provinces and cities (since 1 July 2025).', vi: 'Cả nước: 34 tỉnh, thành phố (từ ngày 1/7/2025).' },
    'about.area.note': { en: 'National programs work everywhere. Provincial programs are listed where we could confirm them; many provinces still have few.', vi: 'Chính sách của Nhà nước dùng được ở mọi nơi. Chính sách riêng của tỉnh được đưa lên khi chúng tôi kiểm tra được; nhiều tỉnh vẫn còn ít.' },
    'about.area.all': { en: 'National & nationwide', vi: 'Cả nước' },
    'about.area.allSub': { en: 'Wherever you live', vi: 'Dù bạn sống ở đâu' },
    'about.area.label': { en: 'Programs per province', vi: 'Số hỗ trợ theo tỉnh, thành phố' },
    'about.area.p1': { en: 'Answer where you live in the questions and you see only what you can use there. Old province names (before the 2025 merger) still find the new province.', vi: 'Khi bạn trả lời nơi đang sống, bạn chỉ thấy những gì dùng được ở đó. Tên tỉnh cũ (trước khi sáp nhập năm 2025) vẫn tìm ra tỉnh mới.' },
    'about.area.p2': { en: 'In 2025 Vietnam merged its provinces and removed the district level. Some offices and phone numbers moved; we only list what we could confirm after the change.', vi: 'Năm 2025, Việt Nam sáp nhập tỉnh và bỏ cấp huyện. Một số nơi tiếp nhận và số điện thoại đã thay đổi; chúng tôi chỉ đưa lên những gì kiểm tra được sau thay đổi.' },

    'about.check.h': { en: 'Sources and checking', vi: 'Nguồn và cách kiểm tra' },
    'about.check.s1h': { en: 'We read the official page', vi: 'Đọc trang chính thức' },
    'about.check.s2h': { en: 'We show the source and the date', vi: 'Ghi nguồn và ngày kiểm tra' },
    'about.check.s3h': { en: 'We never fill a gap by guessing', vi: 'Không bao giờ đoán để điền chỗ trống' },
    'about.check.s4h': { en: 'We fix mistakes', vi: 'Sai là sửa' },
    'about.check.s1': { en: '<b>We read the official page</b>: the law (decrees and circulars on government law databases), the ministry or province portal, or the organisation’s own site — the exact page, not just a homepage.', vi: '<b>Đọc trang chính thức</b>: văn bản pháp luật (nghị định, thông tư trên cơ sở dữ liệu pháp luật), cổng thông tin của bộ, của tỉnh, hoặc trang của chính tổ chức — đúng trang đó, không chỉ trang chủ.' },
    'about.check.s2': { en: '<b>We show the source and the date.</b> Every program and every hotline links to the page we read and says when we checked it.', vi: '<b>Ghi nguồn và ngày kiểm tra.</b> Mỗi hỗ trợ và mỗi đường dây nóng đều có đường dẫn đến trang chúng tôi đã đọc và ngày kiểm tra.' },
    'about.check.s3': { en: '<b>We never fill a gap by guessing.</b> An amount, age limit or phone number we could not confirm is left out. An organisation we could not confirm as active in 2025–2026 is not listed.', vi: '<b>Không bao giờ đoán để điền chỗ trống.</b> Số tiền, giới hạn tuổi hay số điện thoại chưa kiểm tra được thì bỏ trống. Tổ chức chưa xác nhận được là còn hoạt động trong 2025–2026 thì không đưa lên.' },
    'about.check.s4': { en: '<b>We fix mistakes.</b> Tell us through the Economix JP website.', vi: '<b>Sai là sửa.</b> Hãy báo cho chúng tôi qua trang web của Economix JP.' },
    'about.check.srcH': { en: 'Main sources for programs', vi: 'Nguồn chính của các hỗ trợ' },
    'about.check.more': { en: '+{n} more', vi: 'và {n} nguồn khác' },

    'about.privacy.h': { en: 'Privacy', vi: 'Quyền riêng tư' },
    'about.privacy.p1': { en: '<b>We never ask for your name, address or phone number.</b> There is no login.', vi: '<b>Chúng tôi không hỏi tên, địa chỉ hay số điện thoại của bạn.</b> Không có đăng nhập.' },
    'about.privacy.p2': { en: '<b>Nothing you type is sent anywhere.</b> Your answers, saved items and lesson progress stay only on this device.', vi: '<b>Những gì bạn nhập không được gửi đi đâu cả.</b> Câu trả lời, mục đã lưu và tiến độ học chỉ nằm trên máy này.' },
    'about.privacy.p3': { en: 'There are no analytics or ad trackers. The fonts and the map are part of this site.', vi: 'Không có công cụ theo dõi hay quảng cáo. Phông chữ và bản đồ đều nằm sẵn trong trang này.' },
    'about.privacy.p4': { en: 'A link to an official page, Zalo or Google Maps opens only when you tap it. From then on, that site’s own rules apply.', vi: 'Đường dẫn đến trang chính thức, Zalo hay Google Maps chỉ mở khi bạn chạm vào. Khi đó, quy định của trang ấy được áp dụng.' },
    'about.privacy.eraseH': { en: 'To erase your data', vi: 'Để xóa dữ liệu' },
    'about.privacy.erase': { en: 'Settings (top right) → “Erase everything on this device” deletes your answers, saved items, checks and lesson progress.', vi: 'Cài đặt (góc trên bên phải) → “Xóa hết dữ liệu trên máy này” sẽ xóa câu trả lời, mục đã lưu, dấu đã làm và tiến độ học.' },
    'about.privacy.shared': { en: 'If you used a shared phone or computer at a centre or school, erase when you finish.', vi: 'Nếu bạn dùng chung điện thoại hay máy tính ở trung tâm hoặc trường, hãy xóa khi dùng xong.' },
    'about.privacy.exit': { en: 'If you don’t want someone to see this page, tap “Quick exit” at the top (or press Esc twice): it switches to a weather search at once.', vi: 'Nếu không muốn người khác thấy trang này, hãy chạm “Thoát nhanh” ở trên cùng (hoặc nhấn Esc hai lần): trang sẽ chuyển ngay sang tìm kiếm thời tiết.' },
    'about.privacy.eraseBtn': { en: 'Erase data on this device', vi: 'Xóa dữ liệu trên máy này' },

    'about.disc.h': { en: 'Disclaimer', vi: 'Lưu ý' },
    'about.disc.lead': { en: 'Before you apply, always check the official page or the office for the latest.', vi: 'Trước khi nộp hồ sơ, hãy luôn xem lại thông tin mới nhất trên trang chính thức hoặc tại nơi tiếp nhận.' },
    'about.disc.p1': { en: 'Amounts, conditions and hours can change. Before you apply, always check the official page or the office.', vi: 'Số tiền, điều kiện và giờ làm việc có thể thay đổi. Trước khi nộp hồ sơ, hãy xem lại trang chính thức hoặc hỏi nơi tiếp nhận.' },
    'about.disc.p2': { en: 'Each office decides who can use its program. This guide is a starting point; it is not legal advice.', vi: 'Mỗi nơi tự quyết định ai được nhận hỗ trợ. Trang này là điểm bắt đầu, không thay cho tư vấn pháp lý.' },
    'about.disc.p3': { en: 'Economix JP cannot be responsible for a loss that comes only from the information on this site.', vi: 'Economix JP không thể chịu trách nhiệm nếu có thiệt hại chỉ dựa trên thông tin của trang này.' },
    'about.disc.sos': { en: 'If you are in danger, call 113 (police) or 115 (ambulance) now. Children and young people under 18 can call 111, free, day and night.', vi: 'Khi gặp nguy hiểm, hãy gọi ngay 113 (công an) hoặc 115 (cấp cứu). Trẻ em và người dưới 18 tuổi có thể gọi 111, miễn phí, cả ngày lẫn đêm.' },
    'about.disc.sosBtn': { en: 'Emergency numbers', vi: 'Xem số khẩn cấp' },

    'about.contact.h': { en: 'Contact', vi: 'Liên hệ' },
    'about.contact.lead': { en: 'Tell us about mistakes, programs to add, or anything hard to use.', vi: 'Hãy cho chúng tôi biết chỗ sai, hỗ trợ nên thêm, hoặc chỗ nào khó dùng.' },
    'about.contact.p1': { en: 'You can reach us through the Economix JP website. We read English and Japanese best; Vietnamese messages are welcome too.', vi: 'Bạn có thể liên hệ qua trang web của Economix JP. Chúng tôi đọc tiếng Anh và tiếng Nhật tốt nhất, nhưng tin nhắn tiếng Việt cũng rất được hoan nghênh.' },
    'about.contact.p2': { en: 'This is not a helpline. To talk about a problem, please use the places in “Talk”.', vi: 'Đây không phải đường dây tư vấn. Nếu muốn kể về khó khăn, hãy dùng các nơi trong mục “Trò chuyện”.' },
    'about.contact.btn': { en: 'Contact Economix JP', vi: 'Liên hệ Economix JP' },
    'about.contact.consult': { en: 'Places to talk', vi: 'Nơi để trò chuyện' },

    'about.credits.h': { en: 'Credits', vi: 'Ghi công' },
    'about.credits.map': { en: 'Map data', vi: 'Dữ liệu bản đồ' },
    'about.credits.mapVal': { en: 'Shown on the map screen.', vi: 'Được ghi trên màn hình bản đồ.' },
    'about.credits.engine': { en: 'Map rendering', vi: 'Hiển thị bản đồ' },
    'about.credits.engineVal': { en: 'MapLibre GL JS (BSD-3-Clause), bundled with this site.', vi: 'MapLibre GL JS (giấy phép BSD-3-Clause), đi kèm trong trang này.' },
    'about.credits.fonts': { en: 'Fonts', vi: 'Phông chữ' },
    'about.credits.fontsVal': { en: 'Be Vietnam Pro and Noto Sans (SIL Open Font License 1.1), stored on this site.', vi: 'Be Vietnam Pro và Noto Sans (giấy phép SIL Open Font License 1.1), lưu sẵn trong trang này.' },
    'about.credits.logo': { en: 'Logo', vi: 'Logo' },
    'about.credits.logoVal': { en: 'The nest mark is drawn for this site; the lettering is Be Vietnam Pro Bold.', vi: 'Hình tổ chim được vẽ riêng cho trang này; chữ dùng phông Be Vietnam Pro Bold.' },
    'about.credits.illus': { en: 'Illustrations', vi: 'Hình minh họa' },
    'about.credits.illusVal': { en: 'Original to this site.', vi: 'Vẽ riêng cho trang này.' },
    'about.credits.data': { en: 'Program info', vi: 'Thông tin hỗ trợ' },
    'about.credits.dataVal': { en: 'Each program page and each hotline shows its source and check date.', vi: 'Mỗi trang hỗ trợ và mỗi đường dây nóng đều ghi nguồn và ngày kiểm tra.' },

    /* colophon (the foot of the page) */
    'about.colo.h': { en: 'Colophon', vi: 'Thông tin xuất bản' },
    'about.colo.name': { en: 'Title', vi: 'Tên' },
    'about.colo.nameVal': { en: 'Leaving the Nest Map — Vietnam edition', vi: 'Bản đồ Rời Tổ — phiên bản Việt Nam' },
    'about.colo.by': { en: 'Operated by', vi: 'Đơn vị thực hiện' },
    'about.colo.byVal': { en: 'Economix JP (a high-school student organisation in Tokyo, Japan)', vi: 'Economix JP (tổ chức của học sinh trung học phổ thông ở Tokyo, Nhật Bản)' },
    'about.colo.checked': { en: 'Information last checked', vi: 'Thông tin kiểm tra lần cuối' },
    'about.colo.listed': { en: 'Programs listed', vi: 'Số hỗ trợ đang có' },
    'about.colo.lines': { en: 'Hotlines listed', vi: 'Số đường dây nóng' },
    'about.colo.ads': { en: 'Advertising', vi: 'Quảng cáo' },
    'about.colo.adsVal': { en: 'None', vi: 'Không có' },
    'about.colo.data': { en: 'What you type', vi: 'Những gì bạn nhập' },
    'about.colo.dataVal': { en: 'Nothing you type is sent anywhere', vi: 'Những gì bạn nhập không được gửi đi đâu cả' },
    'about.colo.status': { en: 'Status', vi: 'Tính chất' },
    'about.colo.statusVal': { en: 'An independent guide, not a government service', vi: 'Trang hướng dẫn độc lập, không phải dịch vụ của nhà nước' },
    'about.colo.version': { en: 'Version', vi: 'Phiên bản' },

    'about.foot': { en: '© 2026 Economix JP · Leaving the Nest Map v{v} · Last checked {d}', vi: '© 2026 Economix JP · Bản đồ Rời Tổ v{v} · Kiểm tra lần cuối {d}' }
  });

  function programs() { return (SM.data && SM.data.programs) || []; }
  function lessons() { return (SM.data && SM.data.lessons) || []; }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function fmtDate(d) { try { return SM.fmtDate ? SM.fmtDate(d) : d; } catch (e) { return d; } }
  function section(title, o) {
    if (SM.ui && SM.ui.sectionHeader) return SM.ui.sectionHeader(title, o);
    return '<div class="section-head"><h2 class="section-title" id="' + esc(o.id) + '">' + esc(title) + '</h2></div>';
  }
  function btn(label, o) {
    if (SM.ui && SM.ui.button) return SM.ui.button(label, o);
    return o.href ? '<a class="btn" href="' + esc(o.href) + '">' + esc(label) + '</a>' : '<button type="button" class="btn" data-act="' + esc(o.act || '') + '">' + esc(label) + '</button>';
  }
  function kv(rows) {
    if (SM.ui && SM.ui.kv) return SM.ui.kv(rows);
    return '<dl class="kv">' + rows.map(function (r) { return '<div class="kv-row"><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>';
  }
  function ext(href, label) {
    return '<a class="ab-ext" href="' + esc(href) + '" target="_blank" rel="noopener"><span>' + esc(label) + '</span>' + ic('external', 'ab-ext-ic') + '<span class="sr-only">' + esc(t('core.newtab')) + '</span>' + '</a>';
  }

  /* entrance delays for the first screen (forward / first open); none when instant or reduced */
  var D = null;
  function rv(kind, ms) {
    var a = ' data-reveal="' + (kind || '') + '"';
    return D && ms ? a + ' data-reveal-delay="' + ms + '"' : a;
  }


  /* ------------------------------------------------------------ numbers: a 2×2 ruled grid (4 across on desktop) */
  function stats() {
    var ps = programs();
    var free = 0, local = 0;
    ps.forEach(function (p) {
      if (!p) return;
      // same rule as the green "no need to pay back" line on every program row (SM.ui.repayLabel)
      if (p.repay === 'none' || (!p.repay && p.kind === 'grant')) free++;
      if (p.basis === 'pref') local++;   // Vietnam edition: a province's (or centrally-run city's) own program
    });
    var u = t('about.unit');
    var nl = lessons().length;
    var total = SM.ui && SM.ui.listedCount ? SM.ui.listedCount() : ps.length;
    // FIX-B (F29): one source for the counts when the app has it (SM.counts), so about, home and さがす agree
    try {
      var C = typeof SM.counts === 'function' ? SM.counts() : null;
      if (C && typeof C === 'object') {
        if (typeof C.total === 'number') total = C.total;
        if (typeof C.free === 'number') free = C.free;
        if (typeof C.pref === 'number') local = C.pref;
        if (typeof C.lessons === 'number') nl = C.lessons;
      }
    } catch (e) { /* keep the local counts */ }
    var cells = [
      ['total', total, u],
      ['free', free, u],
      ['pref', local, u]
    ];
    if (nl) cells.push(['lessons', nl, t('about.unitLesson')]);
    // dt first (screen readers: "のせている支援 222件"); the grid shows the number on top
    var grid = cells.map(function (c, i) {
      return '<div class="ab-stat"' + rv('up', 200 + i * 60) + '><dt class="ab-stat-k">' + esc(t('about.stat.' + c[0])) + '</dt>' +
        // FIX-B (motion): the board rolls on every forward arrival (it only rolled when a number had changed)
        '<dd class="ab-stat-v"><b class="num' + (D ? ' x-rolls' : '') + '" data-count="' + c[1] + '"' + (D ? '' : ' data-count-seen="about.' + c[0] + '"') + ' data-count-dur="900">' + c[1] + '</b>' +
        (c[2] ? '<span class="ab-stat-u">' + esc(c[2]) + '</span>' : '') + '</dd></div>';
    }).join('');
    return '<section class="ab-numbers' + (cells.length === 3 ? ' is-3' : '') + '" aria-labelledby="ab-num-h">' +
      '<h2 class="sr-only" id="ab-num-h">' + esc(t('about.statsLabel')) + '</h2>' +
      '<dl class="ab-stats">' + grid + '</dl>' +
      '<p class="ab-checked"' + rv('fade', 360) + '><span class="ab-checked-k">' + esc(t('about.stat.date')) + '</span>' +
        '<span class="ab-checked-v num">' + esc(fmtDate(SM.updated || '2026-12-08')) + '</span></p>' +
      '<p class="ab-indep"' + rv('fade', 400) + '>' + esc(t('about.indep')) + '</p>' +
    '</section>';
  }

  /* v7: how many programs each 都県 has (東京都 first, then code order), and how many are for everyone — counted from
     the data (SM.matchUtil.recPref: a record's prefecture), never written by hand */
  function coverage() {
    var U = SM.matchUtil || {}, ps = programs(), tv = SM.tokyoVersion || {}, n = {}, all = 0;
    var prefs = (SM.data && SM.data.prefs && SM.data.prefs.length ? SM.data.prefs : (U.prefs ? U.prefs() : [])).slice();
    if (!prefs.length) return '';
    ps.forEach(function (x) {
      if (!x || !x.id || tv[x.id]) return;   // a national record with a Tokyo version counts once (SM.ui.listedCount)
      var r = U.recPref ? U.recPref(x) : (x.pref || (x.basis === 'tokyo' || x.basis === 'local' ? '13' : null));
      if (r) n[r] = (n[r] || 0) + 1; else all++;
    });
    prefs.sort(function (a, b) { return a.code < b.code ? -1 : a.code > b.code ? 1 : 0; });
    var u = t('about.unit');
    function row(k, v, cls, sub) {
      return '<li class="cov-row' + (cls ? ' ' + cls : '') + '"><span class="cov-k">' + esc(k) + (sub ? '<small class="cov-sub">' + esc(sub) + '</small>' : '') + '</span>' +
        '<span class="cov-v"><b class="num" data-count="' + v + '">' + v + '</b>' + (u ? '<span class="cov-u">' + esc(u) + '</span>' : '') + '</span></li>';
    }
    return '<ol class="cov" role="list" aria-label="' + esc(t('about.area.label')) + '">' +
      prefs.map(function (pr) { return row(en() ? (pr.en || pr.name) : (pr.short || pr.name), n[pr.code] || 0, ''); }).join('') +
      row(t('about.area.all'), all, 'is-all', t('about.area.allSub')) + '</ol>';
  }

  function orgList(items, max, moreKey) {
    var counts = {};
    items.forEach(function (o) {
      if (!o) return;
      o = String(o).split(/[(（]/)[0].replace(/\s+$/, '').trim();
      if (!o) return;
      counts[o] = (counts[o] || 0) + 1;
    });
    var orgs = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b, 'vi'); });
    if (!orgs.length) return '';
    var top = orgs.slice(0, max);
    var rest = orgs.length - top.length;
    return '<ul class="ab-sources" role="list">' + top.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
      (rest > 0 ? '<li class="is-more">' + esc(t(moreKey, { n: rest })) + '</li>' : '') + '</ul>';
  }
  function programSources() {
    return orgList(programs().map(function (p) { return p && p.source && p.source.org; }), 12, 'about.check.more');
  }
  function lessonSources() {
    var orgs = [];
    lessons().forEach(function (l) { (l && l.sources || []).forEach(function (s) { if (s && s.org) orgs.push(s.org); }); });
    return orgList(orgs, 8, 'about.check.more');
  }

  function bullets(items) { return '<ul class="bullets ab-bullets">' + items.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>'; }

  var NAV = ['who', 'junior', 'learn', 'rules', 'area', 'check', 'privacy', 'disclaimer', 'contact', 'credits'];
  function navList() { return NAV.filter(function (id) { return id !== 'learn' || lessons().length > 0; }); }

  // facts as a row of small neutral tags ("a · b · c"), the way home shows them
  function tags(str) {
    return '<ul class="ab-tags" role="list">' + String(str || '').split(/\s*·\s*/).map(function (x) {
      return '<li class="tag tag-neutral">' + esc(x) + '</li>';
    }).join('') + '</ul>';
  }
  // the long explanation, folded: a native <details> (opens with no JS, found by in-page search, screen readers
  // announce it as collapsed / expanded). label: the summary's words (default 「くわしく」).
  function more(html, label) {
    if (!html) return '';
    return '<details class="ab-more"><summary class="ab-more-s" data-press="ink"><span>' + esc(label || t('about.more')) + '</span>' +
      '<span class="ab-more-go" aria-hidden="true">' + arrow('d') + '</span></summary>' +
      '<div class="ab-more-b">' + html + '</div></details>';
  }
  function p(k, cls) { return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(t(k)) + '</p>'; }

  /* one section: head, one short lead line, the structured part, the folded detail, the actions */
  function sec(id, title, o) {
    var n = navList().indexOf(id) + 1;
    return '<section class="ab-sec" id="ab-' + id + '" aria-labelledby="ab-' + id + '-h" tabindex="-1">' +
      section(title, { id: 'ab-' + id + '-h', num: pad2(n) }) +
      '<div class="ab-body"' + rv('up') + '>' +
        (o.lead ? '<p class="ab-lede">' + o.lead + '</p>' : '') +
        (o.body || '') + more(o.more, o.moreLabel) +
        (o.actions ? '<div class="ab-actions">' + o.actions + '</div>' : '') + (o.tail || '') +
      '</div></section>';
  }

  function sections() {
    var hasLearn = lessons().length > 0;
    var meta = SM.data && SM.data.mapMeta && SM.data.mapMeta.attribution;
    var mapVal = meta ? (typeof meta === 'string' ? meta : L(meta)) : '';
    if (!mapVal) mapVal = t('about.credits.mapVal');

    var who = sec('who', t('about.who.h'), {
      lead: esc(t('about.who.lead')),
      body: tags(t('about.who.tags')),
      more: p('about.who.p1') + p('about.who.p2') + p('about.who.p3'),
      actions: btn(t('about.who.link'), { href: SITE, variant: 'secondary', size: 'sm' })
    });

    var junior = sec('junior', t('about.junior.h'), {
      lead: esc(t('about.junior.lead')),
      body: bullets([esc(t('about.junior.l1')), esc(t('about.junior.l2')), esc(t('about.junior.l3'))]) +
        p('about.junior.note', 'ab-note'),
      more: p('about.junior.p1') + p('about.junior.p2'),
      actions: btn(t('about.junior.btn'), { href: '#/find/q/1', variant: 'primary', attrs: 'data-press' })
    });

    var ls = hasLearn ? lessonSources() : '';
    var learn = hasLearn ? sec('learn', t('about.learn.h'), {
      lead: esc(t('about.learn.lead')),
      body: tags(t('about.learn.tags')),
      more: p('about.learn.p1') + p('about.learn.p2') +
        (ls ? '<p class="ab-sub-h">' + esc(t('about.learn.srcH')) + '</p>' + ls : ''),
      actions: btn(t('about.learn.btn'), { href: '#/learn', variant: 'secondary', size: 'sm', arrow: true, attrs: 'data-press' })
    }) : '';

    var rules = sec('rules', t('about.rules.h'), {
      body: '<div class="cols ab-cols">' +
          '<div><p class="ab-sub-h is-first">' + esc(t('about.rules.yesH')) + '</p>' + bullets([t('about.rules.y1'), t('about.rules.y2'), t('about.rules.y3')]) + '</div>' +
          '<div><p class="ab-sub-h is-first is-no">' + esc(t('about.rules.noH')) + '</p>' + bullets([t('about.rules.n1'), esc(t('about.rules.n2')), esc(t('about.rules.n3'))]) + '</div>' +
        '</div>' +
        '<div class="ab-right"><span class="tag tag-right">' + esc(t('about.rules.rightH')) + '</span><p>' + esc(t('about.rules.right')) + '</p></div>'
    });

    var area = sec('area', t('about.area.h'), {
      lead: esc(t('about.area.lead')),
      body: coverage() + p('about.area.note', 'ab-note'),
      more: p('about.area.p1') + p('about.area.p2')
    });

    // how we check: four short steps on screen; what each means, and the source list, folded
    var ps = programSources();
    var check = sec('check', t('about.check.h'), {
      body: '<ol class="ab-steps" role="list"' + (D ? '' : ' data-reveal-stagger="60"') + '>' + ['s1', 's2', 's3', 's4'].map(function (k, i) {
        return '<li><span class="ab-step-n num" aria-hidden="true">' + (i + 1) + '</span><span class="ab-step-t">' + esc(t('about.check.' + k + 'h')) + '</span></li>';
      }).join('') + '</ol>',
      more: '<ul class="bullets ab-bullets">' + ['s1', 's2', 's3', 's4'].map(function (k) { return '<li>' + t('about.check.' + k) + '</li>'; }).join('') + '</ul>' +
        (ps ? '<p class="ab-sub-h">' + esc(t('about.check.srcH')) + '</p>' + ps : '')
    });

    // privacy: the three promises on screen; the font / Google Maps note folded; erase + safety never folded
    var privacy = sec('privacy', t('about.privacy.h'), {
      body: bullets([t('about.privacy.p1'), t('about.privacy.p2'), esc(t('about.privacy.p3'))]),
      more: p('about.privacy.p4'),
      tail: '<p class="ab-sub-h">' + esc(t('about.privacy.eraseH')) + '</p>' +
      p('about.privacy.erase') +
      (SM.ui && SM.ui.callout ? SM.ui.callout(esc(t('about.privacy.shared')), 'warn') : '<p class="ab-note">' + esc(t('about.privacy.shared')) + '</p>') +
      p('about.privacy.exit', 'ab-note') +
      '<div class="ab-actions">' + btn(t('about.privacy.eraseBtn'), { act: 'erase', variant: 'danger', size: 'sm' }) + '</div>'
    });

    var disc = sec('disclaimer', t('about.disc.h'), {
      lead: esc(t('about.disc.lead')),
      more: p('about.disc.p1') + p('about.disc.p2') + p('about.disc.p3'),
      tail: '<div class="ab-sos">' +
        '<p>' + esc(t('about.disc.sos')) + '</p>' +
        '<button type="button" class="btn btn-sos btn-sm" data-act="sos">' + ic('phone') + '<span>' + esc(t('about.disc.sosBtn')) + '</span></button>' +
      '</div>'
    });

    var contact = sec('contact', t('about.contact.h'), {
      lead: esc(t('about.contact.lead')),
      body: p('about.contact.p2', 'ab-note'),
      more: p('about.contact.p1'),
      actions: btn(t('about.contact.btn'), { href: SITE, variant: 'secondary', size: 'sm' }) +
        btn(t('about.contact.consult'), { href: '#/find/cat/consult', variant: 'text', arrow: true })
    });

    var credits = sec('credits', t('about.credits.h'), {
      body: kv([
        [t('about.credits.map'), '<span class="ab-cr">' + esc(mapVal) + '</span>'],
        [t('about.credits.engine'), '<span class="ab-cr">' + esc(t('about.credits.engineVal')) + '</span><span class="ab-cr-links">' + ext(MAPLIBRE_URL, 'MapLibre GL JS') + '</span>']
      ]),
      more: kv([
        [t('about.credits.data'), esc(t('about.credits.dataVal'))],
        [t('about.credits.fonts'), esc(t('about.credits.fontsVal'))],
        [t('about.credits.logo'), esc(t('about.credits.logoVal'))],
        [t('about.credits.illus'), esc(t('about.credits.illusVal'))]
      ])
    });

    // the signature: the full lockup, its green line drawn once, then the formal colophon (every number counted)
    var mark = '';
    if (SM.brand && SM.brand.lockup) {
      mark = SM.brand.lockup({ line: true, cls: 'ab-logo' });
      mark = mark.replace('<g class="lg-line"', '<g class="lg-line" data-reveal="rule"');
    }
    var total = SM.ui && SM.ui.listedCount ? SM.ui.listedCount() : programs().length;
    var sos = SM.data && SM.data.sos && Array.isArray(SM.data.sos.lines) ? SM.data.sos.lines.length : 0;
    var colo = kv([
      [t('about.colo.name'), esc(t('about.colo.nameVal'))],
      [t('about.colo.by'), esc(t('about.colo.byVal'))],
      [t('about.colo.status'), esc(t('about.colo.statusVal'))],
      [t('about.colo.checked'), esc(fmtDate(SM.updated || '2026-12-08'))],
      [t('about.colo.listed'), '<span class="num">' + total + '</span>']
    ].concat(sos ? [[t('about.colo.lines'), '<span class="num">' + sos + '</span>']] : []).concat([
      [t('about.colo.ads'), esc(t('about.colo.adsVal'))],
      [t('about.colo.data'), esc(t('about.colo.dataVal'))],
      [t('about.colo.version'), '<span class="num">' + esc(SM.version || '') + '</span>']
    ]));
    var foot = '<footer class="ab-foot" aria-labelledby="ab-colo-h">' + (mark ? '<div class="ab-foot-mark">' + mark + '</div>' : '') +
      '<h2 class="sr-only" id="ab-colo-h">' + esc(t('about.colo.h')) + '</h2>' + '<div class="ab-colo">' + colo + '</div>' +
      '<p>' + esc(t('about.foot', { v: SM.version || '', d: fmtDate(SM.updated || '2026-12-08') })) + '</p></footer>';

    return who + junior + learn + rules + area + check + privacy + disc + contact + credits + foot;
  }

  function render() {
    var r = SM.route || {};
    D = !reduced() && !r.instant && !!(SM.motion && SM.motion.mount);
    var art = illus('about-team', { size: 'hero', cls: 'ab-art-il' });

    var head =
      '<header class="ab-hero">' +
        '<h1 class="ab-title" tabindex="-1"><span class="ab-title-l"' + rv('line', 0) + '>' + esc(t('about.h1')) + '</span></h1>' +
        '<p class="ab-lead"' + rv('up', 120) + '>' + esc(t('about.lead')) + '</p>' +
      '</header>' +
      (art ? '<div class="ab-art" data-parallax="0.04">' + art + '</div>' : '');

    var list = navList();
    var toc = '<nav class="ab-toc" aria-labelledby="ab-toc-h">' +
      '<p class="ab-toc-h" id="ab-toc-h">' + esc(t('about.toc')) + '</p>' +
      '<ol class="ab-toc-list" role="list"' + rv('', 420) + '>' + list.map(function (id, i) {
        return '<li><button type="button" class="ab-toc-item" data-noruby data-act="about-jump" data-target="ab-' + id + '" data-press="ink">' +
          '<span class="ab-toc-n num" aria-hidden="true">' + pad2(i + 1) + '</span>' +
          '<span class="ab-toc-t">' + esc(t('about.nav.' + id)) + '</span>' +
          '<span class="ab-toc-go">' + arrow('d') + '</span></button></li>';
      }).join('') + '</ol></nav>';

    var out = head + stats() + toc;
    var deep = r.kind === 'back' && (r.restoreY || 0) > (window.innerHeight || 700) * 0.5;
    if (SM.motion && SM.motion.afterTransition && !deep) {
      pending = { instant: !!r.instant };
      out += '<div id="ab-later" class="ab-later" aria-hidden="true"></div>';
    } else {
      pending = null;
      var keep = D; D = false;
      out += sections();
      D = keep;
    }
    return out;
  }

  var pending = null;
  function fillLater() {
    var p = pending; pending = null;
    if (!p) return;
    var slot = document.getElementById('ab-later');
    if (!slot || !slot.parentNode) return;
    D = false;
    var tpl = document.createElement('template');
    tpl.innerHTML = sections();
    var nodes = Array.prototype.slice.call(tpl.content.children);
    slot.parentNode.replaceChild(tpl.content, slot);
    nodes.forEach(function (n) {
      try { if (SM.applyRuby) SM.applyRuby(n); } catch (e) { /* ignore */ }
      try { if (SM.motion && SM.motion.mount) SM.motion.mount(n, { instant: p.instant }); } catch (e) { /* ignore */ }
    });
  }

  if (SM.on) {
    SM.on('about-jump', function (el) {
      var id = el && el.getAttribute('data-target');
      try { if (SM.motion && SM.motion.finishAll) SM.motion.finishAll(); } catch (e) { /* ignore */ }   // lands the entrance + the deferred sections
      var target = id && document.getElementById(id);
      if (!target) return;
      try { if (SM.motion && SM.motion.revealAll) SM.motion.revealAll(target); } catch (e) { /* ignore */ }
      target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      // FIX-B (motion): the tapped 目次 numeral stamps; the section's rule draws again once the page has arrived
      var M = SM.motion;
      if (M && !reduced()) {
        var nEl = el.querySelector('.ab-toc-n');
        try { if (nEl && M.stamp) M.stamp(nEl, { ring: false }); } catch (e) { /* ignore */ }
        var rule = target.querySelector('.section-rule');
        var head = target.querySelector('.section-head-text');
        setTimeout(function () {
          if (!target.isConnected || !M.animate) return;
          try {
            if (rule) M.animate(rule, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', key: 'ab-rule' });
            if (head) M.animate(head, [{ transform: 'translateX(-10px)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(0.2, 0, 0, 1)', key: 'ab-head' });
          } catch (e) { /* ignore */ }
        }, 420);
      }
    });
  }

  SM.views.about = {
    // no tab owns about: a sentinel value that matches no tab, so none is highlighted
    tab: 'about',
    title: { en: 'About', vi: 'Giới thiệu' },
    back: '#/',
    render: render,
    mount: function (main) {
      if (pending && SM.motion && SM.motion.afterTransition) SM.motion.afterTransition(fillLater);
      // the delays shape the first screen only
      if (D && main) {
        setTimeout(function () {
          var list = main.querySelectorAll('[data-reveal-delay]');
          for (var i = 0; i < list.length; i++) list[i].removeAttribute('data-reveal-delay');
        }, 1000);
      }
      D = false;
    }
  };
})();
