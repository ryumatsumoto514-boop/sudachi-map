/* Bản đồ Rời Tổ (Vietnam edition) — data/lexicon.js (owner: FIND) — everyday words for "Hỏi / Ask" (js/search.js)
   Maps the words young people actually type (Vietnamese, with or without diacritics, and English) to topics, and
   topics to categories, record kinds, lessons, tools and plan tasks. It holds NO facts: no amounts, numbers, dates
   or claims — only words and pointers.
   Words are matched after normalisation (lower case, diacritics folded, đ = d), as WHOLE words: one spelling is
   enough, "tiền nhà" also finds "tien nha". Phrases are separated by '|'. Crisis words written with diacritics
   are also matched with them when the person typed diacritics ("từ từ" never reads as "tự tử").

   concepts: [{ id, q: label {en,vi} (a FAQ-style intent: starter chips, "did you mean"),
                w: 'phrase|phrase|…',
                cat: 'category keys' (every record of that category comes up; the first counts most),
                kind: 'record kinds' (grant | loan | hotline | service | procedure | housing | place),
                p: 'program ids' (curated order; ids that do not exist are skipped), jr: 'program ids for juniors',
                l: 'lesson ids', t: 'tool keys (script|check|money)', k: 'plan task keys (m<months>:<id> | <juniorGroup>:<id>)',
                a: 'province codes' (the word names a place), weight (default 1), young: true = school-age topic }]
   crisis:   [{ kind, w, not }] → the view shows the SOS lines (data/sos.js) FIRST, always. `not` = everyday phrases
             that only sound like it («mệt muốn chết» = very tired).
   (lesson ids: data/learn.js, LEARN.)
   crisisIds: kind (or kind:jr) → program ids also ranked first (data/programs-vn-national.js, programs-vn-ngo.js;
             the SOS lines of data/sos.js come first in the view in any case). No listening / mental-health line is in
             the data yet, so suicide / distress name no record for adults.
   starters: chips for an empty box ({en, vi}); tools: the tool documents. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var C = [
    /* ------------------------------------------------------------------ Nhà ở / Home */
    { id: 'nowhere', p: 'vn-ngo-bluedragon-street vn-ngo-peacehouse vn-bao-ve-khan-cap vn-ngo-sos-youth-house vn-ngo-maisonchance-home', jr: 'vn-tong-dai-111 vn-bao-ve-khan-cap vn-ngo-bluedragon-street', q: { en: 'Nowhere to stay', vi: 'Không có chỗ ở' }, cat: 'housing consult', kind: 'housing place',
      w: 'không có chỗ ở|không có nhà|không có chỗ ngủ|ngủ ngoài đường|ngủ ở đâu|bị đuổi ra khỏi nhà|bị đuổi khỏi nhà|bị đuổi|vô gia cư|lang thang|bỏ nhà đi|bỏ nhà|không về nhà được|không dám về nhà|chỗ ngủ tối nay|homeless|nowhere to stay|nowhere to sleep|nowhere to live|kicked out|sleeping rough|sleep on the street' },
    { id: 'rent-cantpay', l: 'thue-phong-dat-coc ngan-sach-thang', q: { en: 'Can\'t pay rent', vi: 'Không đủ tiền thuê nhà' }, cat: 'housing money',
      w: 'không đủ tiền thuê nhà|không trả được tiền nhà|nợ tiền nhà|nợ tiền phòng|chậm tiền nhà|tiền nhà cao quá|can\'t pay rent|cannot pay rent|cant pay rent|behind on rent|afford rent',
      k: 'm3:tien' },
    { id: 'room', l: 'thue-phong-dat-coc', q: { en: 'Renting a room', vi: 'Thuê phòng trọ' }, cat: 'housing', kind: 'housing',
      w: 'phòng trọ|nhà trọ|thuê phòng|thuê nhà|tìm phòng|tìm nhà|ở trọ|chủ trọ|chủ nhà|tiền nhà|tiền phòng|tiền thuê|tiền cọc|đặt cọc|nhà ở|chỗ ở|căn hộ|rent|room|flat|apartment|landlord|deposit|housing|place to live',
      t: 'check', k: 'm-4:options m-4:visit m-3:hopdong' },
    { id: 'contract', l: 'thue-phong-dat-coc', q: { en: 'Rental contract', vi: 'Hợp đồng thuê nhà' }, cat: 'housing procedures',
      w: 'hợp đồng thuê|hợp đồng thuê nhà|hợp đồng thuê phòng|ký hợp đồng|hợp đồng|lừa đảo phòng trọ|mất cọc|bị lừa cọc|contract|lease|tenancy|scam',
      t: 'check', k: 'm-3:hopdong m-4:visit' },
    { id: 'dorm', q: { en: 'School dorm', vi: 'Ký túc xá' }, cat: 'housing education',
      w: 'ký túc xá|ktx|ở ký túc|dorm|dormitory|student housing', k: 'm-4:ktx' },
    { id: 'stay', p: 'vn-nuoi-duong-tai-co-so vn-roi-trung-tam-hoa-nhap vn-ngo-sos-youth-house', q: { en: 'Staying in care longer', vi: 'Ở lại nơi chăm sóc lâu hơn' }, cat: 'housing consult',
      w: 'ở lại trung tâm|ở lại lâu hơn|được ở đến khi nào|ở đến bao nhiêu tuổi|phải rời trung tâm|rời trung tâm|rời làng sos|rời mái ấm|rời tổ|ra khỏi trung tâm|sắp phải rời|18 tuổi phải ra|leaving care|leave care|stay longer|age out|aging out|ageing out',
      k: 'm-12:until m-12:talk m-6:hotro24' },

    /* ------------------------------------------------------------------ Tiền / Money */
    { id: 'broke', l: 'ngan-sach-thang', p: 'vn-tro-cap-khi-dang-hoc vn-tro-cap-xa-hoi-tre-em vn-tro-giup-khan-cap vn-roi-trung-tam-hoa-nhap', q: { en: 'No money', vi: 'Hết tiền' }, cat: 'money', kind: 'grant',
      w: 'hết tiền|không có tiền|không đủ tiền|thiếu tiền|cạn tiền|nghèo|khó khăn|không có gì ăn|đói|không có ăn|tiền ăn|tiền sinh hoạt|no money|out of money|broke|hungry|food|can\'t afford|cant afford',
      t: 'money', k: 'm3:tien m-6:month' },
    { id: 'allowance', p: 'vn-tro-cap-xa-hoi-tre-em vn-tro-cap-khi-dang-hoc vn-nhan-cham-soc-cong-dong vn-roi-trung-tam-hoa-nhap', q: { en: 'Allowances you can get', vi: 'Trợ cấp bạn có thể nhận' }, cat: 'money', kind: 'grant',
      w: 'trợ cấp|trợ cấp xã hội|tiền trợ cấp|hỗ trợ tiền|tiền hỗ trợ|chế độ|chính sách|được nhận tiền|bảo trợ xã hội|mồ côi|trẻ mồ côi|hoàn cảnh đặc biệt|allowance|benefit|benefits|grant|welfare|orphan|social assistance',
      k: 'm-6:trocap' },
    { id: 'loan', l: 'vay-hoc-sinh-sinh-vien', p: 'vn-vay-von-hoc-sinh-sinh-vien', q: { en: 'Student loans', vi: 'Vay vốn đi học' }, cat: 'money education', kind: 'loan',
      w: 'vay vốn|vay tiền|khoản vay|vay ngân hàng|ngân hàng chính sách|vay đi học|tín dụng sinh viên|loan|student loan|borrow',
      k: 'm1:vay' },
    { id: 'debt', p: 'vn-tro-giup-phap-ly', q: { en: 'Debt and lending apps', vi: 'Nợ và app cho vay' }, cat: 'money consult',
      w: 'mắc nợ|nợ nần|khoản nợ|trả nợ|vay nóng|tín dụng đen|app vay|app cho vay|vay online|đòi nợ|bị đòi nợ|lãi cao|debt|loan shark|lending app|payday loan',
      l: 'vay-online-tin-dung-den the-tin-dung-tra-sau', t: 'check' },
    { id: 'bank', l: 'tai-khoan-ngan-hang', q: { en: 'Bank account', vi: 'Tài khoản ngân hàng' }, cat: 'money procedures',
      w: 'tài khoản ngân hàng|mở tài khoản|thẻ atm|ngân hàng|chuyển khoản|cho mượn tài khoản|bán tài khoản|bank|bank account|atm card',
      k: 'm-6:bank m-3:nolend' },
    { id: 'budget', l: 'ngan-sach-thang tiet-kiem-lai-suat', q: { en: 'Planning a month of money', vi: 'Tính tiền cho một tháng' }, cat: 'money',
      w: 'chi tiêu|tiêu tiền|tiết kiệm|ngân sách|một tháng bao nhiêu|sống một mình|tiền điện|tiền nước|budget|saving|savings|spending|living costs|cost of living',
      t: 'money', k: 'm-6:month m1:days' },

    /* ------------------------------------------------------------------ Học tập / Study */
    { id: 'scholarship', l: 'vay-hoc-sinh-sinh-vien', p: 'vn-ngo-tiepsuc vn-ngo-thapsangniemtin vn-ngo-viethope vn-ngo-vnhelp-nguyentruongto vn-ngo-huehelp-university vn-ngo-pacificlinks-scholarships vn-quy-bao-tro-tre-em', jr: 'vn-ngo-pacificlinks-scholarships vn-quy-bao-tro-tre-em vn-ho-tro-chi-phi-hoc-tap', q: { en: 'Scholarships', vi: 'Học bổng' }, cat: 'education money', kind: 'grant',
      w: 'học bổng|xin học bổng|học bổng đại học|scholarship|scholarships|bursary' },
    { id: 'fees', p: 'vn-mien-hoc-phi-cong-lap vn-mien-hoc-phi-dai-hoc-nghe vn-ho-tro-chi-phi-hoc-tap vn-mien-hoc-phi-trung-cap-sau-lop-9', q: { en: 'School fees', vi: 'Học phí' }, cat: 'education money',
      w: 'học phí|miễn học phí|giảm học phí|tiền học|đóng học|tiền trường|không đủ tiền học|tuition|school fees|fees|fee waiver',
      k: 'm-1:mienhp m1:nophs j12:free h1-autumn:phi' },
    { id: 'university', l: 'vay-hoc-sinh-sinh-vien', p: 'vn-mien-hoc-phi-dai-hoc-nghe vn-vay-von-hoc-sinh-sinh-vien vn-ngo-huehelp-university vn-ngo-tiepsuc', q: { en: 'University and college', vi: 'Học đại học, cao đẳng' }, cat: 'education',
      w: 'đại học|cao đẳng|thi đại học|xét tuyển|nguyện vọng|thi tốt nghiệp|học tiếp|university|college|uni|degree|entrance exam',
      k: 'm-8:nguyenvong m-8:path' },
    { id: 'vocational', p: 'vn-mien-hoc-phi-trung-cap-sau-lop-9 vn-ngo-koto vn-ngo-hoasua vn-ngo-streets vn-ngo-pnv vn-ngo-bluedragon-school-work vn-ngo-maisonchance-training', q: { en: 'Vocational training', vi: 'Học nghề' }, cat: 'education work',
      w: 'học nghề|trường nghề|trung cấp|trung cấp nghề|đào tạo nghề|dạy nghề|vocational|trade school|apprenticeship|training course',
      k: 'm-8:nghe j3-exam:nghe' },
    { id: 'highschool', p: 'vn-mien-hoc-phi-cong-lap vn-ho-tro-chi-phi-hoc-tap vn-mien-hoc-phi-trung-cap-sau-lop-9', q: { en: 'Grade 10 and school', vi: 'Thi vào lớp 10, chuyện học' }, cat: 'education', young: true,
      w: 'thi vào lớp 10|thi lớp 10|vào lớp 10|lớp 9|lớp 10|lớp 12|cấp 3|trung học phổ thông|thpt|học lực|học thêm|bỏ học|nghỉ học|thôi học|high school|grade 10|drop out|dropped out',
      k: 'j3-exam:dangky j3-spring:study j3-autumn:huong' },
    { id: 'bullying', p: 'vn-tong-dai-111', q: { en: 'Bullying', vi: 'Bị bắt nạt' }, cat: 'consult', kind: 'hotline', young: true,
      w: 'bắt nạt|bị bắt nạt|bạo lực học đường|bị bạn đánh|bị cô lập|bị chế giễu|bullying|bullied|cyberbullying' },

    /* ------------------------------------------------------------------ Việc làm / Work */
    { id: 'job', l: 'hop-dong-lao-dong duoi-18-di-lam', p: 'vn-trung-tam-dich-vu-viec-lam vn-ngo-bluedragon-school-work vn-ngo-koto', q: { en: 'Finding a job', vi: 'Tìm việc làm' }, cat: 'work',
      w: 'tìm việc|việc làm|xin việc|đi làm|làm thêm|việc làm thêm|làm part time|thất nghiệp|mất việc|trung tâm dịch vụ việc làm|job|jobs|work|part time|part-time|unemployed|lost my job',
      k: 'm3:viec' },
    { id: 'workrights', l: 'luong-toi-thieu hop-dong-lao-dong phieu-luong-bao-hiem duoi-18-di-lam', p: 'vn-tro-giup-phap-ly vn-trung-tam-dich-vu-viec-lam', q: { en: 'Pay and rights at work', vi: 'Lương và quyền khi đi làm' }, cat: 'work consult',
      w: 'hợp đồng lao động|không trả lương|nợ lương|bị quỵt lương|làm quá giờ|bị ép làm|lương thấp|lương|bảo hiểm xã hội|wage|wages|salary|unpaid|overtime|work contract|labour rights|labor rights',
      k: 'm-3:hdld m3:viec m-8:u18' },
    { id: 'jobscam', l: 'di-lam-nuoc-ngoai lua-dao-online', p: 'vn-ngo-pacificlinks-paxu vn-ngo-bluedragon-rescue vn-ngo-pacificlinks-help vn-ngo-hagar', q: { en: 'Job scams', vi: 'Lừa đảo việc làm' }, cat: 'work consult',
      w: 'lừa đảo việc làm|việc nhẹ lương cao|đi nước ngoài làm việc|xuất khẩu lao động|bị lừa đi làm|bị lừa|mua bán người|job scam|scam job|trafficking|human trafficking' },

    /* ------------------------------------------------------------------ Giấy tờ / Papers */
    { id: 'idcard', p: 'vn-the-can-cuoc', q: { en: 'Citizen ID card', vi: 'Căn cước công dân' }, cat: 'procedures', kind: 'procedure',
      w: 'căn cước|căn cước công dân|cccd|chứng minh nhân dân|cmnd|làm căn cước|mất căn cước|id card|citizen id|identity card|lost my id',
      k: 'm-12:cccd j12:cccd14 m6:cccd25' },
    { id: 'birthcert', q: { en: 'Birth certificate', vi: 'Giấy khai sinh' }, cat: 'procedures', kind: 'procedure',
      w: 'giấy khai sinh|khai sinh|trích lục khai sinh|bản sao khai sinh|birth certificate|birth record',
      k: 'm-10:khaisinh m-10:where' },
    { id: 'residence', l: 'tam-tru-chuyen-nha', q: { en: 'Registering where you live', vi: 'Đăng ký cư trú' }, cat: 'procedures', kind: 'procedure',
      w: 'đăng ký cư trú|tạm trú|thường trú|hộ khẩu|đăng ký tạm trú|chuyển hộ khẩu|residence registration|register address|household registration',
      k: 'm-1:cutru m1:dangky' },
    { id: 'vneid', p: 'vn-the-can-cuoc', q: { en: 'VNeID and online services', vi: 'VNeID và dịch vụ công' }, cat: 'procedures',
      w: 'vneid|định danh điện tử|tài khoản định danh|dịch vụ công|cổng dịch vụ công|online public services|digital id',
      k: 'm-10:vneid' },
    { id: 'health', l: 'bhyt-di-kham', p: 'vn-the-bhyt-mien-phi vn-bhyt-hoc-sinh-sinh-vien', q: { en: 'Health insurance', vi: 'Bảo hiểm y tế' }, cat: 'procedures money',
      w: 'bảo hiểm y tế|bhyt|thẻ bảo hiểm|khám bệnh|đi khám|bệnh viện|ốm|bị ốm|health insurance|insurance card|doctor|hospital|sick',
      k: 'm-1:bhyt m6:bhytcheck h1-autumn:bhyt' },
    { id: 'papers', l: 'sim-chinh-chu', q: { en: 'Your papers', vi: 'Giấy tờ của bạn' }, cat: 'procedures', weight: 0.8,
      w: 'giấy tờ|hồ sơ|thủ tục|bản gốc|sim chính chủ|papers|documents|paperwork|records',
      k: 'm-10:where m-2:folder m0:originals m0:bienban' },

    /* ------------------------------------------------------------------ Trò chuyện / Talk */
    { id: 'talk', p: 'vn-tong-dai-111 vn-ngo-csaga', q: { en: 'Someone to talk to', vi: 'Cần người để nói chuyện' }, cat: 'consult', kind: 'hotline service',
      w: 'tư vấn|tâm sự|nói chuyện|cần người nói chuyện|cô đơn|một mình|buồn|lo lắng|căng thẳng|áp lực|stress|trầm cảm|mất ngủ|khóc|tổng đài|đường dây nóng|hotline|someone to talk to|talk to someone|lonely|alone|sad|anxious|anxiety|depressed|depression|worried',
      t: 'script', k: 'm3:noi m0:checkin m-2:contacts' },
    { id: 'violence', p: 'vn-tong-dai-117 vn-tong-dai-111 vn-ngo-peacehouse vn-ngo-csaga vn-bao-ve-khan-cap', jr: 'vn-tong-dai-111 vn-bao-ve-khan-cap', not: 'bị đánh giá|đánh giá', q: { en: 'Someone is hurting you', vi: 'Có người làm hại bạn' }, cat: 'consult', kind: 'hotline',
      w: 'bạo lực|bạo lực gia đình|bị đánh|bị đánh đập|bị ngược đãi|bị hành hạ|bị bóc lột|bị đe dọa|bị theo dõi|violence|domestic violence|beaten|abuse|abused|threatened' },
    { id: 'pregnant', q: { en: 'Pregnancy', vi: 'Mang thai' }, cat: 'consult procedures',
      w: 'mang thai|có thai|có bầu|bầu|sinh con|nạo phá thai|phá thai|tránh thai|pregnant|pregnancy|baby|abortion|contraception' },
    { id: 'legal', l: 'tro-giup-phap-ly', p: 'vn-tro-giup-phap-ly vn-ngo-bluedragon-legal vn-ngo-hagar-legal', q: { en: 'Free legal help', vi: 'Trợ giúp pháp lý miễn phí' }, cat: 'consult procedures',
      w: 'trợ giúp pháp lý|luật sư|pháp luật|kiện|bị công an bắt|tòa án|quyền lợi|legal aid|lawyer|legal help|police|court|rights' },
    { id: 'disability', p: 'vn-ngo-hoasua-disability vn-ngo-maisonchance-training vn-ngo-maisonchance-home', q: { en: 'Disability support', vi: 'Hỗ trợ người khuyết tật' }, cat: 'money consult',
      w: 'khuyết tật|người khuyết tật|khiếm thính|khiếm thị|disability|disabled|deaf|blind' },
    { id: 'chatonly', q: { en: 'Places you can message', vi: 'Nơi có thể nhắn tin' }, cat: 'consult',
      w: 'nhắn tin|chat|zalo|facebook|messenger|fb|message|text|dm',
      t: 'script' },
    { id: 'call', q: { en: 'What to say on the phone', vi: 'Gọi điện nói gì' }, cat: 'consult',
      w: 'gọi điện|nói gì|sợ gọi điện|không biết nói gì|cách hỏi|phone call|what to say|scared to call|call script',
      t: 'script' }
  ];

  var CRISIS = [
    { kind: 'suicide',
      w: 'tự tử|tự sát|muốn chết|muốn tự tử|chết đi cho xong|không muốn sống|không muốn sống nữa|chán sống|kết thúc cuộc đời|nhảy cầu|uống thuốc ngủ|suicide|suicidal|kill myself|want to die|end my life|don\'t want to live|dont want to live',
      not: 'mệt muốn chết|đói muốn chết|nóng muốn chết|lạnh muốn chết|buồn ngủ muốn chết|cười muốn chết|dying to' },
    { kind: 'selfharm', w: 'tự làm hại|tự làm đau|tự hại|rạch tay|cắt tay|tự cắt|self harm|self-harm|selfharm|cutting myself|hurt myself' },
    { kind: 'sexual', w: 'bị xâm hại|xâm hại tình dục|bị hiếp|hiếp dâm|bị cưỡng hiếp|bị sờ mó|bị quấy rối|quấy rối tình dục|bị ép quan hệ|sexual abuse|sexually abused|rape|raped|sexual assault|molested|harassed' },
    { kind: 'violence', not: 'bị đánh giá|đánh giá|bị đánh thức|bị đánh rơi|đánh rơi', w: 'bị đánh|bị đánh đập|bị hành hung|bố đánh|mẹ đánh|cha đánh|dượng đánh|chú đánh|người nhà đánh|đánh em|đánh con|đánh tôi|đánh mình|đánh tao|bạo lực gia đình|bị đe dọa giết|bị đe dọa|bị bắt cóc|bị nhốt|bị theo dõi|beaten|being hit|hit me|threatened|kidnapped|locked in|domestic violence' },
    { kind: 'abuse', w: 'bị ngược đãi|bị bắt làm việc|bị bắt đi làm|bị bắt nghỉ học|bị cưỡng ép|ép lấy chồng|tảo hôn|bị bạo hành|bị hành hạ|bị bỏ đói|bị bóc lột|bị mua bán|bị bán|abuse|abused|neglect|neglected|trafficked' },
    { kind: 'emergency', w: 'cấp cứu|khẩn cấp|nguy hiểm|tai nạn|cháy nhà|đuối nước|uống nhầm|emergency|ambulance|accident|fire|in danger' },
    { kind: 'nowhere', w: 'không có chỗ ở|không có chỗ ngủ|ngủ ngoài đường|bị đuổi ra khỏi nhà|bị đuổi khỏi nhà|bỏ nhà đi|không dám về nhà|nowhere to sleep|nowhere to stay|kicked out|sleeping rough' },
    { kind: 'distress', w: 'tuyệt vọng|không chịu nổi|không chịu được nữa|kiệt sức|suy sụp|bế tắc|trầm cảm|hopeless|can\'t cope|cant cope|breaking down|falling apart',
      not: 'trầm cảm là gì' }
  ];

  SM.data.lexicon = {
    concepts: C,
    crisis: CRISIS,
    // filled when the national / NGO records are known (the SOS lines in data/sos.js are shown in any case)
    crisisIds: {
      abuse: ['vn-tong-dai-111', 'vn-tong-dai-117', 'vn-bao-ve-khan-cap', 'vn-ngo-bluedragon-rescue', 'vn-ngo-hagar', 'vn-ngo-pacificlinks-help'],
      'abuse:jr': ['vn-tong-dai-111', 'vn-bao-ve-khan-cap', 'vn-ngo-bluedragon-rescue'],
      sexual: ['vn-ngo-peacehouse', 'vn-ngo-csaga', 'vn-ngo-hagar', 'vn-tong-dai-111'],
      'sexual:jr': ['vn-tong-dai-111', 'vn-bao-ve-khan-cap', 'vn-ngo-peacehouse'],
      violence: ['vn-tong-dai-117', 'vn-ngo-peacehouse', 'vn-ngo-csaga', 'vn-tong-dai-111'],
      'violence:jr': ['vn-tong-dai-111', 'vn-bao-ve-khan-cap'],
      nowhere: ['vn-ngo-bluedragon-street', 'vn-ngo-peacehouse', 'vn-bao-ve-khan-cap'],
      'nowhere:jr': ['vn-tong-dai-111', 'vn-bao-ve-khan-cap', 'vn-ngo-bluedragon-street'],
      'suicide:jr': ['vn-tong-dai-111'],
      'distress:jr': ['vn-tong-dai-111']
    },
    starters: {
      all: [
        { en: 'Nowhere to stay', vi: 'Không có chỗ ở' },
        { en: 'No money', vi: 'Hết tiền' },
        { en: 'Allowances', vi: 'Trợ cấp' },
        { en: 'Scholarships', vi: 'Học bổng' },
        { en: 'Vocational training', vi: 'Học nghề' },
        { en: 'Finding a job', vi: 'Tìm việc làm' },
        { en: 'Citizen ID card', vi: 'Căn cước công dân' },
        { en: 'Someone to talk to', vi: 'Cần người nói chuyện' }
      ],
      jr: [
        { en: 'School fees', vi: 'Học phí' },
        { en: 'Grade 10 exam', vi: 'Thi vào lớp 10' },
        { en: 'Vocational training', vi: 'Học nghề' },
        { en: 'Bullying', vi: 'Bị bắt nạt' },
        { en: 'Scholarships', vi: 'Học bổng' },
        { en: 'Citizen ID card', vi: 'Căn cước công dân' },
        { en: 'Someone to talk to', vi: 'Cần người nói chuyện' },
        { en: 'Someone is hurting me', vi: 'Có người làm hại em' }
      ]
    },
    tools: {
      script: { title: { en: 'What to say: phone and visit script', vi: 'Gọi điện, đến hỏi: nói gì' }, cat: 'consult',
        sub: { en: 'The words to start with when you call or visit an office.', vi: 'Những câu mở đầu khi bạn gọi điện hoặc đến hỏi.' },
        words: 'goi dien noi gi cau mau phone call script what to say visit' },
      check: { title: { en: 'Contract check', vi: 'Kiểm tra hợp đồng' }, cat: 'procedures',
        sub: { en: 'Things to check before you sign or pay a deposit.', vi: 'Những điều cần xem trước khi ký hoặc đặt cọc.' },
        words: 'hop dong dat coc lua dao kiem tra contract deposit scam check' },
      money: { title: { en: 'Money for one month', vi: 'Tính tiền một tháng' }, cat: 'money',
        sub: { en: 'Add up what comes in and what goes out.', vi: 'Cộng tiền vào, tiền ra trong một tháng.' },
        words: 'tien chi tieu ngan sach tinh tien budget money calculator living costs' }
    }
  };
})();
