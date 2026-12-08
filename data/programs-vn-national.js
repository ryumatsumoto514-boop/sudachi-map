/* Bản đồ Rời Tổ — chính sách quốc gia, dùng được ở cả nước (owner: GOV)
 * Every record was checked on 2026-12-08 against the page in `source.url` (official gazette / law text where it could be opened;
 * a news report of the official text where the government site could not be reached from the build machine — marked in notes-vn/GOV.md).
 * Unconfirmed phone numbers, hours, amounts etc. are null on purpose — do not fill them in by guessing.
 * Province offices live in programs-vn-provinces.js; NGOs in programs-vn-ngo.js.
 * Amounts: mức chuẩn trợ giúp xã hội = 540.000 đồng/tháng (Nghị định 335/2026/NĐ-CP, Điều 4; áp dụng từ 01/7/2026).
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  SM.data.programs = SM.data.programs || [];

  var CHECKED = '2026-12-08';
  var BY = 'Economix JP';
  function src(org, url) { return { org: org, url: url, checked: CHECKED }; }
  function T(en, vi) { return { en: en, vi: vi }; }

  // Nghị định 335/2026/NĐ-CP quy định chính sách trợ giúp xã hội (Công báo số 500, 05/9/2026). Hiệu lực 05/10/2026;
  // thay Nghị định 20/2021/NĐ-CP và 76/2024/NĐ-CP; mức mới tính từ 01/7/2026 (Điều 32).
  var ND335 = 'https://congbaocdn.chinhphu.vn/180507251028987904/2026/9/4/470340-1787910774_v1_1788515197_signed.pdf';
  var ND335_NEWS = 'https://lsvn.vn/tang-muc-tro-giup-xa-hoi-len-540-000-dong-thang-a178025.html';
  // Nghị định 238/2025/NĐ-CP về học phí, miễn giảm, hỗ trợ chi phí học tập (Công báo số 1347+1348, 19/9/2025).
  var ND238 = 'https://vnuf.edu.vn/wp-content/uploads/2025/10/Nghi-dinh_238-2025-ND-CP.pdf';
  var ND238_MOJ = 'https://moj.gov.vn/portal/tin-tuc/infographic/14-truong-hop-hoc-sinh-sinh-vien-uoc-mien-100-hoc-phi-thjhwvdb9b.html';
  var VBSP_QD50 = 'https://cafef.vn/tin-vui-tu-2027-cho-nhieu-gia-dinh-co-con-dang-di-hoc-188261106102604452.chn';
  var VBSP_RATE = 'https://lsvn.vn/giam-lai-suat-cho-vay-mot-so-chuong-trinh-tin-dung-chinh-sach-a166302.html';
  var BHYT_188 = 'https://luatvietnam.vn/bao-hiem/muc-dong-muc-ho-tro-dong-bhty-tu-01-7-2025-563-102202-article.html';
  var TGPL_LAW = 'https://storage-vnportal.vnpt.vn/gov-tha/7431/FileQuanTriTinTuc/B%C3%A0i%20Tuy%C3%AAn%20truy%E1%BB%81n%20v%E1%BB%81%20Lu%E1%BA%ADt%20tr%E1%BB%A3%20gi%C3%BAp%20ph%C3%A1p%20l%C3%BD%20(1)639098539989374718.docx';
  var TGPL_HOTLINE = 'https://lsvn.vn/cong-bo-duong-day-nong-tro-giup-phap-ly-a166193.html';
  var TGPL_2026 = 'https://tapchitoaan.vn/luat-sua-doi-bo-sung-mot-so-dieu-cua-luat-tro-giup-phap-ly-mo-rong-co-hoi-tiep-can-cong-ly-cho-nguoi-dan15536.html';
  var LUAT_VIEC_LAM = 'https://luatvietnam.vn/lao-dong/luat-viec-lam-cua-quoc-hoi-so-74-2025-qh15-405176-d1.html';

  var CARE_ALL = ['facility', 'jhome', 'foster', 'other'];
  var ONE_STOP = T('The one-stop desk (Bộ phận Một cửa) of any commune or ward, by post, or online at the National Public Service Portal (Cổng Dịch vụ công quốc gia)',
    'Bộ phận Một cửa của bất kỳ xã, phường nào, gửi qua bưu điện, hoặc nộp online trên Cổng Dịch vụ công quốc gia');

  SM.data.programs.push(

  /* ================= Tiền trợ cấp và chăm sóc (Nghị định 335/2026/NĐ-CP) ================= */

  {
    id: 'vn-tro-cap-xa-hoi-tre-em',
    name: T('Monthly social allowance for children without parental care', 'Trợ cấp xã hội hằng tháng cho trẻ em không có nơi nương tựa'),
    hook: T('My parents died, are missing or in prison, and no one pays for my needs', 'Bố mẹ mình mất, mất tích hoặc đang ở tù, không ai lo tiền cho mình'),
    summary: T(
      'Children under 16 who lost their parents, were abandoned, or whose parents are missing, in prison or in a care centre get money from the state every month. From 1 July 2026 it is at least 810,000 VND a month (1,350,000 VND under age 4).',
      'Trẻ em dưới 16 tuổi mồ côi, bị bỏ rơi, hoặc có bố mẹ mất tích, đang ở tù hay đang ở trung tâm bảo trợ được Nhà nước trả tiền hằng tháng. Từ 1/7/2026, mức thấp nhất là 810.000 đồng/tháng (dưới 4 tuổi: 1.350.000 đồng).'
    ),
    cat: ['money'],
    kind: 'grant', basis: 'national', right: true,
    amount: T('810,000 VND/month (age 4–15); 1,350,000 VND/month (under 4) — national minimum; your province may pay more',
      '810.000 đồng/tháng (4–15 tuổi); 1.350.000 đồng/tháng (dưới 4 tuổi) — mức tối thiểu cả nước; tỉnh có thể trả cao hơn'),
    repay: 'none',
    who: T(
      'Under 16 and: abandoned and not adopted; both parents dead (or one dead and the other unknown); or a parent who is dead/unknown/missing/in prison/in a care centre combined with the other parent in one of those situations.',
      'Dưới 16 tuổi và: bị bỏ rơi chưa có người nhận nuôi; mồ côi cả cha mẹ (hoặc một người mất, người kia không xác định được); hoặc cha/mẹ đã mất, không xác định được, mất tích, đang ở tù, đang ở cơ sở bảo trợ — và người còn lại cũng rơi vào một trong các trường hợp đó.'
    ),
    how: T(
      'You, your guardian or a social worker fill in the form (Mẫu số 01) and hand it in. The commune or ward chairperson must decide within 7 working days. Money starts from the month the decision is signed.',
      'Bạn, người giám hộ hoặc cán bộ xã hội điền tờ khai (Mẫu số 01) rồi nộp. Chủ tịch UBND xã/phường phải quyết định trong 7 ngày làm việc. Tiền được tính từ tháng ký quyết định.'
    ),
    where: ONE_STOP,
    docs: [T('Request form, Form No. 01 (Mẫu số 01, annex of Decree 335/2026)', 'Tờ khai đề nghị trợ cấp xã hội (Mẫu số 01, phụ lục Nghị định 335/2026)'),
      T('Your citizen ID number (the commune checks the rest in the national population database)', 'Số định danh cá nhân (xã tự đối chiếu các thông tin khác trên Cơ sở dữ liệu quốc gia về dân cư)')],
    ask: [T('I want to apply for the monthly social allowance (trợ cấp xã hội hằng tháng) under Article 5 of Decree 335/2026.', 'Em muốn làm hồ sơ hưởng trợ cấp xã hội hằng tháng theo Điều 5 Nghị định 335/2026.'),
      T('Does our province pay more than the national level?', 'Tỉnh mình có mức trợ cấp cao hơn mức chung không ạ?'),
      T('When will I get a written decision?', 'Khi nào em nhận được quyết định bằng văn bản ạ?')],
    caution: T(
      'If you do not collect the money for 3 months in a row, it is paused. If you move, ask the old commune to send your file to the new one so the money continues.',
      'Nếu 3 tháng liền bạn không nhận tiền, khoản trợ cấp sẽ bị tạm dừng. Khi chuyển nơi ở, nhờ xã cũ gửi hồ sơ sang xã mới để tiếp tục nhận.'
    ),
    supporter: T(
      'Decree 335/2026/NĐ-CP (21/8/2026, in force 05/10/2026, levels from 01/7/2026; replaces Decree 20/2021 and 76/2024). Art. 4: standard level 540,000 VND/month; provinces may set higher levels (Art. 4.3). Art. 5.1 lists the 11 groups (a–l). Art. 6.1.a: coefficient 2.5 under 4, 1.5 from 4. Art. 7–8: Form 01, file online/post/any one-stop desk; commune chair verifies against the population database and decides within 7 working days. Art. 9: paused after 3 months not collected; stopped when no longer eligible. Art. 6.2: only the highest of several levels. Art. 16.1: also health insurance card, education support, funeral cost.',
      'Nghị định 335/2026/NĐ-CP (21/8/2026, hiệu lực 05/10/2026, áp dụng mức mới từ 01/7/2026; thay NĐ 20/2021 và 76/2024). Điều 4: mức chuẩn 540.000 đ/tháng; HĐND tỉnh có thể quyết định mức cao hơn (khoản 3). Điều 5 khoản 1 điểm a–l: các trường hợp trẻ dưới 16 tuổi. Điều 6 khoản 1 điểm a: hệ số 2,5 (dưới 4 tuổi), 1,5 (từ đủ 4 tuổi). Điều 7–8: Mẫu số 01; nộp trực tuyến/bưu chính/Bộ phận Một cửa bất kỳ; Chủ tịch UBND cấp xã xác thực CSDL dân cư, quyết định trong 07 ngày làm việc. Điều 9: tạm dừng khi không nhận 03 tháng liên tục. Điều 6 khoản 2: chỉ hưởng một mức cao nhất. Điều 16 khoản 1: kèm thẻ BHYT, trợ giúp giáo dục, mai táng phí.'
    ),
    effort: 'mid',
    for: { stages: ['jhs12', 'jhs3', 'hs12'], paths: [], care: ['foster', 'jhome', 'other'], careOnly: false, age: { min: 12, max: 15 }, areas: [] },
    deadline: T('Any time. Money counts from the month of the decision, so apply early.', 'Lúc nào cũng nộp được. Tiền tính từ tháng có quyết định, nên nộp sớm.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://dichvucong.gov.vn/', hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [{ org: 'Tạp chí Luật sư Việt Nam', url: ND335_NEWS }],
    verifiedBy: BY
  },

  {
    id: 'vn-tro-cap-khi-dang-hoc',
    name: T('Keep your allowance after 16 while you study', 'Tiếp tục nhận trợ cấp sau 16 tuổi khi còn đi học'),
    hook: T('I am turning 16. Does the money stop?', 'Mình sắp 16 tuổi. Tiền trợ cấp có bị cắt không?'),
    summary: T(
      'If you already get the monthly allowance and keep studying after 16 — high school, continuing education, vocational school, college or a first university degree — the money continues until you finish. You must study without a break.',
      'Nếu bạn đang nhận trợ cấp hằng tháng và vẫn đi học sau 16 tuổi — THPT, giáo dục thường xuyên, học nghề, cao đẳng hay đại học văn bằng thứ nhất — bạn tiếp tục nhận tiền cho đến khi học xong. Điều kiện: học liên tục, không bỏ ngang.'
    ),
    cat: ['money', 'education'],
    kind: 'grant', basis: 'national', right: true,
    amount: T('810,000 VND/month (national minimum, from 1 July 2026)', '810.000 đồng/tháng (mức tối thiểu cả nước, từ 1/7/2026)'),
    repay: 'none',
    who: T('Young people who got the monthly allowance as a child (Decree 335/2026, Art. 5.1) and are still studying at 16 or older, without interruption.',
      'Bạn đã hưởng trợ cấp hằng tháng khi còn là trẻ em (Điều 5 khoản 1 NĐ 335/2026) và từ đủ 16 tuổi vẫn đang đi học liên tục.'),
    how: T('Before your 16th birthday, tell the commune/ward that you are still studying and bring proof from your school each school year. Ask staff at your centre or your carer to help.',
      'Trước sinh nhật 16 tuổi, báo xã/phường rằng bạn vẫn đang đi học và mỗi năm học nộp giấy xác nhận của trường. Nhờ cô chú ở trung tâm hoặc người chăm sóc giúp.'),
    where: ONE_STOP,
    docs: [T('Certificate that you are a student (giấy xác nhận đang học) from your school', 'Giấy xác nhận đang học của trường')],
    ask: [T('I am over 16 and still studying. I want to keep my allowance under Article 5.2 of Decree 335/2026.', 'Em đã đủ 16 tuổi và vẫn đang đi học, em muốn tiếp tục hưởng trợ cấp theo khoản 2 Điều 5 Nghị định 335/2026.'),
      T('How often do I need to bring a school certificate?', 'Bao lâu em phải nộp giấy xác nhận của trường một lần ạ?')],
    caution: T('A gap year or dropping out can end it. A pause that the school officially allows (tạm dừng học, bảo lưu) does not. Ask before you change school.',
      'Nghỉ học, bỏ học giữa chừng có thể làm mất trợ cấp. Tạm dừng học hoặc bảo lưu được trường cho phép thì không mất. Hỏi trước khi bạn đổi trường.'),
    supporter: T(
      'Decree 335/2026, Art. 5.2: a person in Art. 5.1 who reaches 16 and studies general, continuing, vocational or first-degree higher education without interruption (approved pauses/deferrals excepted) keeps the benefit "until the end of the course". Art. 6.1.b: coefficient 1.5 (= 810,000 VND). Note: the old 22-year cap of Decree 20/2021 is not repeated in Art. 5.2 — confirm locally how it is applied.',
      'NĐ 335/2026, Điều 5 khoản 2: người thuộc khoản 1 đủ 16 tuổi đang học phổ thông, GDTX, GDNN, đại học văn bằng thứ nhất, học liên tục (trừ tạm dừng, bảo lưu theo quy định) thì tiếp tục hưởng "cho đến khi kết thúc học". Điều 6 khoản 1 điểm b: hệ số 1,5 (= 810.000 đ). Lưu ý: giới hạn "không quá 22 tuổi" của NĐ 20/2021 không còn ghi ở khoản này — cần xác nhận cách địa phương áp dụng.'
    ),
    effort: 'mid',
    for: { stages: ['hs12', 'hs3', 'left0', 'left1'], paths: ['hs', 'study'], care: ['foster', 'jhome', 'other'], careOnly: false, age: { min: 15, max: null }, areas: [] },
    deadline: T('Tell the commune before you turn 16 so there is no gap.', 'Báo xã trước khi bạn tròn 16 tuổi để không bị gián đoạn.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://dichvucong.gov.vn/', hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [{ org: 'Tạp chí Luật sư Việt Nam', url: ND335_NEWS }],
    verifiedBy: BY
  },

  {
    id: 'vn-nuoi-duong-tai-co-so',
    name: T('Living in a social protection centre — what you are entitled to', 'Sống ở trung tâm bảo trợ xã hội — bạn được hưởng gì'),
    hook: T('What does the centre have to give me, and can I stay while I study?', 'Trung tâm phải lo cho mình những gì, và mình có được ở lại khi đi học không?'),
    summary: T(
      'The state pays the centre at least 2,160,000 VND a month for your food and daily care, plus money each year for clothes, school books and things you need. If you keep studying after 16, you can stay until you finish.',
      'Nhà nước cấp cho trung tâm ít nhất 2.160.000 đồng/tháng để lo ăn uống, chăm sóc bạn, cùng tiền mỗi năm cho quần áo, sách vở, đồ dùng. Nếu bạn vẫn đi học sau 16 tuổi, bạn được ở lại đến khi học xong.'
    ),
    cat: ['housing', 'money', 'education'],
    kind: 'right', basis: 'national', right: true,
    amount: T('Paid to the centre: at least 2,160,000 VND/month per person (2,700,000 under age 4); up to 5,400,000 VND/year for clothes, books and personal items',
      'Cấp cho trung tâm: ít nhất 2.160.000 đồng/tháng/người (dưới 4 tuổi: 2.700.000 đồng); tối đa 5.400.000 đồng/năm cho quần áo, sách vở, đồ dùng cá nhân'),
    repay: 'none',
    who: T('Children in the groups of the monthly allowance (orphaned, abandoned, parents missing/in prison) who cannot live in the community, children with disabilities, and people needing urgent protection.',
      'Trẻ em thuộc diện trợ cấp xã hội (mồ côi, bị bỏ rơi, bố mẹ mất tích/ở tù) không thể sống ở cộng đồng, trẻ khuyết tật, và người cần bảo vệ khẩn cấp.'),
    how: T('If you live in a centre, these are your rights. Ask the staff what you receive each month and each year — clothes, school things, health insurance card.',
      'Nếu bạn đang sống ở trung tâm, đây là quyền của bạn. Hỏi cô chú ở trung tâm mỗi tháng, mỗi năm bạn được nhận những gì — quần áo, đồ dùng học tập, thẻ bảo hiểm y tế.'),
    where: T('The social protection centre (cơ sở trợ giúp xã hội) where you live', 'Trung tâm bảo trợ xã hội (cơ sở trợ giúp xã hội) nơi bạn đang sống'),
    docs: [],
    ask: [T('Am I still allowed to stay here while I study (Article 23, Decree 335/2026)?', 'Em vẫn đang đi học, em có được ở lại trung tâm theo Điều 23 Nghị định 335/2026 không ạ?'),
      T('Do I have a health insurance card? Can I keep a copy?', 'Em đã có thẻ bảo hiểm y tế chưa ạ? Em giữ một bản được không ạ?'),
      T('What happens to me when I finish school here?', 'Khi học xong, em sẽ được hỗ trợ ra sao ạ?')],
    caution: T('If you stop studying, the centre helps you return to the community and your old commune must help you find work and settle (Art. 23). Make a plan with staff before that day.',
      'Nếu bạn thôi học, trung tâm hỗ trợ bạn trở về cộng đồng và xã nơi bạn ở trước đây phải giúp bạn tìm việc, ổn định cuộc sống (Điều 23). Hãy lập kế hoạch với cô chú trước ngày đó.'),
    supporter: T(
      'Decree 335/2026: Art. 21 (who is cared for in a centre), Art. 22 (state funding per person: monthly care ≥ 540,000 × 4.0, × 5.0 under 4; holidays/illness meals up to 3× normal; personal items, clothes, books ≤ 540,000 × 10 per year; medicines, rehab, vocational orientation, culture ≤ × 20 per year; health insurance card), Art. 23 (education; from 16 continuing study → stay until end of course; if not studying → community reintegration, former commune must help with work), Art. 26 (when care stops, incl. leaving on request).',
      'NĐ 335/2026: Điều 21 (đối tượng), Điều 22 (mức: trợ cấp nuôi dưỡng ≥ 540.000 × 4,0, dưới 4 tuổi × 5,0; ăn thêm lễ Tết, ốm ≤ 3 lần; tư trang, quần áo, sách vở ≤ × 10/năm; thuốc, PHCN, hướng nghiệp, văn hóa thể thao ≤ × 20/năm; thẻ BHYT), Điều 23 (giáo dục; từ đủ 16 tuổi học liên tục được ở lại đến khi kết thúc học; không học thì hỗ trợ hòa nhập cộng đồng, UBND xã nơi ở trước đây tạo điều kiện việc làm), Điều 26 (dừng chăm sóc).'
    ),
    effort: 'low',
    for: { stages: [], paths: [], care: ['facility'], careOnly: true, age: null, areas: [] },
    deadline: null,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-roi-trung-tam-hoa-nhap',
    name: T('Leaving the centre: support to settle back in the community', 'Rời trung tâm: hỗ trợ trở về, hòa nhập cộng đồng'),
    hook: T('I am leaving the centre and do not know where to live or work', 'Mình sắp rời trung tâm, chưa biết ở đâu, làm gì'),
    summary: T(
      'When you leave a social protection centre and are not studying, the centre must help you go back to the community. The commune or ward where you lived before has to receive you and help you find work and settle.',
      'Khi bạn rời trung tâm bảo trợ xã hội và không còn đi học, trung tâm phải hỗ trợ bạn trở về cộng đồng. Xã/phường nơi bạn ở trước đây có trách nhiệm tiếp nhận và giúp bạn tìm việc, ổn định cuộc sống.'
    ),
    cat: ['housing', 'work'],
    kind: 'right', basis: 'national', right: true,
    amount: null, repay: null,
    who: T('Young people leaving a state social protection centre who are not continuing their studies.', 'Bạn rời trung tâm bảo trợ xã hội của Nhà nước và không tiếp tục đi học.'),
    how: T('A few months before, ask staff to contact your old commune. Go together to the commune office, and also visit the Job Service Centre of your province (free).',
      'Vài tháng trước khi rời đi, nhờ cô chú liên hệ xã cũ của bạn. Cùng đến UBND xã, và ghé Trung tâm Dịch vụ việc làm của tỉnh (miễn phí).'),
    where: T('Your centre; the People\'s Committee of the commune/ward where you lived before entering the centre', 'Trung tâm của bạn; UBND xã/phường nơi bạn ở trước khi vào trung tâm'),
    docs: [T('Citizen ID card (thẻ căn cước)', 'Thẻ căn cước'), T('Health insurance card', 'Thẻ bảo hiểm y tế'), T('School certificates and results', 'Bằng cấp, học bạ')],
    ask: [T('Under Article 23 of Decree 335/2026, how will the commune help me with work and a place to live?', 'Theo Điều 23 Nghị định 335/2026, xã sẽ hỗ trợ em việc làm và chỗ ở như thế nào ạ?'),
      T('Can I keep copies of all my papers before I leave?', 'Em có thể giữ bản sao tất cả giấy tờ của mình trước khi đi không ạ?')],
    caution: T('The decree says the commune must "create conditions" for work — it does not set an amount of money. Ask what is really available and get it in writing.',
      'Nghị định chỉ ghi xã "tạo điều kiện" hỗ trợ việc làm — không quy định số tiền cụ thể. Hãy hỏi rõ được hỗ trợ gì và xin văn bản.'),
    supporter: T('Decree 335/2026, Art. 23.2 (second paragraph): if not continuing general/continuing/vocational/higher education, the person is supported to reintegrate and returned to the place of residence before admission; the commune People\'s Committee there must receive them and facilitate employment and stable living. Art. 26: grounds to stop care.',
      'NĐ 335/2026, Điều 23 khoản 2 đoạn 2: không tiếp tục học thì được hỗ trợ hòa nhập cộng đồng, đưa trở về nơi ở trước khi vào cơ sở; UBND cấp xã nơi ở trước đây có trách nhiệm tiếp nhận, tạo điều kiện hỗ trợ việc làm, ổn định cuộc sống. Điều 26: các trường hợp dừng chăm sóc.'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'nohs'], paths: ['work', 'unsure'], care: ['facility'], careOnly: true, age: { min: 15, max: null }, areas: [] },
    deadline: T('Start 3–6 months before you leave.', 'Bắt đầu chuẩn bị 3–6 tháng trước khi rời trung tâm.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-nhan-cham-soc-cong-dong',
    name: T('Money for relatives or a family who take care of you', 'Hỗ trợ tiền cho người thân, gia đình nhận chăm sóc bạn'),
    hook: T('My grandparents / aunt look after me but have very little money', 'Ông bà / cô dì đang nuôi mình nhưng rất khó khăn'),
    summary: T(
      'A family or person who takes in a child who lost parental care gets support from the state every month: at least 810,000 VND for a child aged 4–15 (1,350,000 VND under 4). This is on top of the child\'s own allowance.',
      'Gia đình hoặc người nhận chăm sóc, nuôi dưỡng trẻ không có cha mẹ chăm sóc được Nhà nước hỗ trợ hằng tháng: ít nhất 810.000 đồng cho trẻ 4–15 tuổi (dưới 4 tuổi: 1.350.000 đồng). Khoản này tính thêm, ngoài tiền trợ cấp của chính bạn.'
    ),
    cat: ['money', 'housing'],
    kind: 'grant', basis: 'national', right: true,
    amount: T('Carer gets ≥ 810,000 VND/month per child aged 4–15; ≥ 1,350,000 VND under 4', 'Người chăm sóc nhận ≥ 810.000 đồng/tháng cho mỗi trẻ 4–15 tuổi; ≥ 1.350.000 đồng cho trẻ dưới 4 tuổi'),
    repay: 'none',
    who: T('Households or people caring for a child in the groups of Art. 5.1 (orphaned, abandoned, parents missing/in prison/in a centre). The carer must meet the conditions of Art. 19–20.',
      'Hộ gia đình, cá nhân nhận chăm sóc trẻ thuộc khoản 1 Điều 5 (mồ côi, bị bỏ rơi, bố mẹ mất tích/ở tù/ở cơ sở). Người nhận chăm sóc phải đủ điều kiện ở Điều 19–20.'),
    how: T('Your carer fills in Form No. 02 and hands it in at the one-stop desk. The commune decides within 7 working days.', 'Người chăm sóc bạn điền tờ khai Mẫu số 02 và nộp ở Bộ phận Một cửa. Xã quyết định trong 7 ngày làm việc.'),
    where: ONE_STOP,
    docs: [T('Form No. 02 (Mẫu số 02, Decree 335/2026)', 'Tờ khai nhận chăm sóc, nuôi dưỡng (Mẫu số 02, NĐ 335/2026)')],
    ask: [T('We want to apply for the monthly care support (hỗ trợ kinh phí nhận chăm sóc, nuôi dưỡng) under Article 17 of Decree 335/2026.', 'Gia đình em muốn đề nghị hỗ trợ kinh phí nhận chăm sóc, nuôi dưỡng hằng tháng theo Điều 17 Nghị định 335/2026.')],
    caution: null,
    supporter: T('Decree 335/2026: Art. 15 (who can be cared for in the community), Art. 17.1 (carer support ≥ 540,000 × 2.5 for a child under 4, × 1.5 for a child 4–<16), Art. 17.3–4 (training for carers, priority for loans and vocational training), Art. 18–20 (procedure, conditions). The child keeps the monthly allowance, health insurance card and education support (Art. 16.1).',
      'NĐ 335/2026: Điều 15 (đối tượng), Điều 17 khoản 1 (≥ 540.000 × 2,5 trẻ dưới 4 tuổi; × 1,5 trẻ từ đủ 4 đến dưới 16 tuổi), Điều 17 khoản 3–4 (tập huấn; ưu tiên vay vốn, học nghề), Điều 18–20 (hồ sơ, điều kiện). Trẻ vẫn hưởng trợ cấp, thẻ BHYT, trợ giúp giáo dục (Điều 16 khoản 1).'),
    effort: 'mid',
    for: { stages: ['jhs12', 'jhs3', 'hs12'], paths: [], care: ['foster'], careOnly: true, age: { min: 12, max: 15 }, areas: [] },
    deadline: null,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://dichvucong.gov.vn/', hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-bao-ve-khan-cap',
    name: T('Urgent protection and a safe place to stay', 'Bảo vệ khẩn cấp và chỗ ở an toàn'),
    hook: T('Someone at home hurts me, or I ran away and have nowhere safe', 'Ở nhà có người làm hại mình, hoặc mình bỏ đi và không có chỗ an toàn'),
    summary: T(
      'Victims of family violence, abuse, sexual abuse, trafficking or forced labour, and children living on the street, can be protected right away: with a family in the community or in a social protection centre for up to 3 months while a longer plan is made.',
      'Người bị bạo lực gia đình, ngược đãi, xâm hại tình dục, bị mua bán, bị cưỡng bức lao động, và trẻ em lang thang được bảo vệ ngay: ở tạm với một gia đình tại cộng đồng hoặc ở trung tâm bảo trợ tối đa 3 tháng, trong lúc tìm hướng lâu dài.'
    ),
    cat: ['housing', 'consult'],
    kind: 'service', basis: 'national', right: true,
    amount: T('While staying with a family: food money 100,000 VND per person per day; medical costs at the health-insurance level; transport home or to a centre',
      'Khi ở tạm với gia đình: tiền ăn 100.000 đồng/người/ngày; chi phí khám chữa bệnh bằng mức BHYT; tiền đi lại về nhà hoặc đến trung tâm'),
    repay: 'none',
    who: T('Anyone, any age, who needs urgent protection: violence at home, abuse, sexual abuse, trafficking, forced labour, living on the street.', 'Bất kỳ ai, ở mọi tuổi, cần bảo vệ khẩn cấp: bạo lực gia đình, ngược đãi, xâm hại tình dục, bị mua bán, cưỡng bức lao động, sống lang thang.'),
    how: T('In danger now: call 113. Then call 111 (children) or 117 (family violence) — they contact the commune police and a centre for you.', 'Nếu đang nguy hiểm: gọi 113. Sau đó gọi 111 (trẻ em) hoặc 117 (bạo lực gia đình) — họ sẽ báo công an xã và trung tâm giúp bạn.'),
    where: T('Commune police, the commune People\'s Committee, or a social protection centre', 'Công an xã/phường, UBND xã/phường, hoặc trung tâm bảo trợ xã hội'),
    docs: [],
    ask: [T('I need urgent protection (bảo vệ khẩn cấp). I am not safe at home.', 'Em cần được bảo vệ khẩn cấp. Ở nhà em không an toàn.')],
    caution: T('Stays in a centre for urgent protection are up to 3 months; after that the head of the centre decides the next step with you.', 'Ở trung tâm theo diện bảo vệ khẩn cấp tối đa 3 tháng; sau đó giám đốc trung tâm cùng bạn quyết định hướng tiếp theo.'),
    supporter: T('Decree 335/2026: Art. 15.2 and 16.2 (urgent protection in the community: 100,000 VND/person/day food; treatment at the health-insurance level if no card; transport), Art. 21.2 (urgent protection in a centre, max 3 months, then the head decides), Art. 24.3 (intake record signed by the victim where possible; assessment; safety and treatment first).',
      'NĐ 335/2026: Điều 15 khoản 2 và Điều 16 khoản 2 (tại cộng đồng: tiền ăn 100.000 đ/người/ngày; chi phí KCB bằng mức BHYT nếu không có thẻ; chi phí đưa về), Điều 21 khoản 2 (tại cơ sở tối đa 03 tháng, sau đó người đứng đầu cơ sở quyết định), Điều 24 khoản 3 (biên bản tiếp nhận, đánh giá, bảo đảm an toàn, chữa trị).'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: null,
    contact: { phone: '111', phoneLabel: T('Child protection hotline, 24/7, free', 'Tổng đài bảo vệ trẻ em, 24/7, miễn phí'), line: null, chat: null, web: 'https://tongdai111.vn/', hours: T('24 hours, every day', '24 giờ, tất cả các ngày') },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [{ org: 'Tổng đài 111', url: 'https://tongdai111.vn/tin-tuc/phong-chong-mua-ban-nguoi--hotline-111' }],
    verifiedBy: BY
  },

  {
    id: 'vn-tro-giup-khan-cap',
    name: T('Emergency help after a disaster, fire or serious accident', 'Trợ giúp khẩn cấp khi gặp thiên tai, cháy nhà, tai nạn nặng'),
    hook: T('A flood / fire took our home, or I was badly hurt in an accident', 'Lũ lụt / cháy nhà làm mất chỗ ở, hoặc mình bị thương nặng vì tai nạn'),
    summary: T(
      'After a disaster, fire or serious accident, the commune can give rice, basic supplies and money. Someone treated in hospital for 3 days or more can get at least 5,400,000 VND.',
      'Sau thiên tai, hỏa hoạn hay tai nạn nghiêm trọng, xã có thể hỗ trợ gạo, đồ dùng thiết yếu và tiền. Người phải điều trị ở bệnh viện từ 3 ngày trở lên được hỗ trợ ít nhất 5.400.000 đồng.'
    ),
    cat: ['money', 'housing'],
    kind: 'grant', basis: 'national', right: false,
    amount: T('Injured and treated ≥ 3 days: at least 5,400,000 VND; rice 15 kg/person/month; house destroyed (poor/near-poor/hardship household): at least 40,000,000 VND',
      'Bị thương, điều trị từ 3 ngày: ít nhất 5.400.000 đồng; gạo 15 kg/người/tháng; nhà bị sập, cháy hoàn toàn (hộ nghèo, cận nghèo, khó khăn): ít nhất 40.000.000 đồng'),
    repay: 'none',
    who: T('People and households hit by disasters, fire, epidemics, serious traffic or work accidents and other events they could not prevent.', 'Người, hộ gia đình gặp thiên tai, hỏa hoạn, dịch bệnh, tai nạn giao thông, tai nạn lao động nghiêm trọng hoặc sự kiện bất khả kháng khác.'),
    how: T('Tell the commune/ward People\'s Committee. The commune lists affected people and decides support.', 'Báo UBND xã/phường. Xã rà soát danh sách và quyết định hỗ trợ.'),
    where: T('Commune / ward People\'s Committee', 'UBND xã/phường'),
    docs: [T('Hospital papers if you were injured', 'Giấy tờ của bệnh viện nếu bạn bị thương')],
    ask: [T('I was treated in hospital for more than 3 days after an accident. Can I get emergency support (trợ giúp khẩn cấp) under Article 12 of Decree 335/2026?', 'Em phải điều trị ở bệnh viện hơn 3 ngày vì tai nạn. Em có được trợ giúp khẩn cấp theo Điều 12 Nghị định 335/2026 không ạ?')],
    caution: T('Amounts are minimums "considered" by the commune — not automatic.', 'Các mức là mức tối thiểu "được xem xét" — không tự động có.'),
    supporter: T('Decree 335/2026, Art. 12 (food 15 kg rice/person/month up to 3 months per event; injured with ≥ 3 days treatment ≥ 10 × standard; funeral ≥ 50 ×; house rebuild ≥ 40 million, relocation ≥ 30 million, repair ≥ 20 million VND/household), Art. 13 (commune decides; escalates to province/ministries).',
      'NĐ 335/2026, Điều 12 (gạo 15 kg/người/tháng, tối đa 03 tháng/đợt; bị thương điều trị ≥ 03 ngày: ≥ 10 lần mức chuẩn; mai táng ≥ 50 lần; làm nhà ≥ 40 triệu, di dời ≥ 30 triệu, sửa nhà ≥ 20 triệu/hộ), Điều 13 (UBND cấp xã quyết định).'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: null,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [],
    verifiedBy: BY
  },

  /* ================= Sức khỏe ================= */

  {
    id: 'vn-the-bhyt-mien-phi',
    name: T('Free health insurance card', 'Thẻ bảo hiểm y tế miễn phí'),
    hook: T('I am scared to go to the doctor because of the cost', 'Mình ngại đi khám vì sợ tốn tiền'),
    summary: T(
      'If you get the monthly social allowance, live in a social protection centre, or are cared for by a family under the state scheme, the state gives you a health insurance card. Children under 6 also get a free card.',
      'Nếu bạn đang hưởng trợ cấp xã hội hằng tháng, sống ở trung tâm bảo trợ, hoặc được gia đình nhận chăm sóc theo chính sách, Nhà nước cấp thẻ bảo hiểm y tế cho bạn. Trẻ dưới 6 tuổi cũng được cấp thẻ miễn phí.'
    ),
    cat: ['money', 'procedures'],
    kind: 'right', basis: 'national', right: true,
    amount: T('Card paid fully by the state (4.5% of the base salary)', 'Thẻ do Nhà nước đóng toàn bộ (4,5% mức lương cơ sở)'),
    repay: 'none',
    who: T('People on the monthly social allowance; people cared for in social protection centres; children under 6.', 'Người hưởng trợ cấp xã hội hằng tháng; người được nuôi dưỡng ở cơ sở trợ giúp xã hội; trẻ em dưới 6 tuổi.'),
    how: T('The card comes with your allowance decision or through your centre. You can also see it in the VssID app. Show it (or VssID / your ID card) when you see a doctor.',
      'Thẻ được cấp cùng quyết định trợ cấp hoặc qua trung tâm. Bạn có thể xem thẻ trên ứng dụng VssID. Khi đi khám, xuất trình thẻ (hoặc VssID / thẻ căn cước).'),
    where: T('Your commune / centre; Vietnam Social Security (BHXH)', 'Xã / trung tâm của bạn; cơ quan Bảo hiểm xã hội'),
    docs: [],
    ask: [T('I get the monthly social allowance. Where is my health insurance card?', 'Em đang hưởng trợ cấp xã hội hằng tháng. Thẻ bảo hiểm y tế của em ở đâu ạ?')],
    caution: T('When your allowance stops (for example after you finish school), the free card stops too. If you are a student, ask your school about the student card (the state pays at least half).',
      'Khi hết trợ cấp (ví dụ học xong), thẻ miễn phí cũng hết. Nếu bạn là học sinh, sinh viên, hỏi trường về BHYT học sinh sinh viên (Nhà nước hỗ trợ ít nhất một nửa).'),
    supporter: T('Decree 335/2026, Art. 16.1.b and 22.6: health insurance card for allowance recipients and residents of social assistance centres "under the law on health insurance". Law on Health Insurance (amended 2024) Art. 12.3 and Decree 188/2025/NĐ-CP Art. 6: state budget pays 4.5% of base salary for these groups and for children under 6; pupils/students: state support ≥ 50% (Art. 12.4).',
      'NĐ 335/2026, Điều 16 khoản 1 điểm b và Điều 22 khoản 6: cấp thẻ BHYT theo pháp luật BHYT. Luật BHYT (sửa đổi 2024) khoản 3 Điều 12 và NĐ 188/2025/NĐ-CP Điều 6: NSNN đóng 4,5% mức lương cơ sở cho nhóm này và trẻ dưới 6 tuổi; HSSV: NSNN hỗ trợ ≥ 50% (khoản 4 Điều 12).'),
    effort: 'low',
    for: { stages: [], paths: [], care: CARE_ALL, careOnly: false, age: null, areas: [] },
    deadline: null,
    contact: { phone: '19009068', phoneLabel: T('Social insurance helpline (1,000 VND/min)', 'Tổng đài BHXH (1.000 đồng/phút)'), line: null, chat: null, web: 'https://baohiemxahoi.gov.vn/', hours: T('Office hours', 'Giờ hành chính') },
    locations: [],
    source: src('Chính phủ — Nghị định 335/2026/NĐ-CP (Công báo)', ND335),
    sources2: [{ org: 'LuatVietnam (Nghị định 188/2025/NĐ-CP, Điều 6)', url: BHYT_188 }],
    verifiedBy: BY
  },

  {
    id: 'vn-bhyt-hoc-sinh-sinh-vien',
    name: T('Student health insurance (state pays at least half)', 'Bảo hiểm y tế học sinh, sinh viên (Nhà nước hỗ trợ ít nhất 50%)'),
    hook: T('I no longer have a free card, but I am still a student', 'Mình không còn thẻ miễn phí nhưng vẫn đang đi học'),
    summary: T(
      'Pupils and students buy health insurance through their school, and the state pays at least half. Some provinces pay more.',
      'Học sinh, sinh viên mua bảo hiểm y tế qua trường, Nhà nước hỗ trợ ít nhất một nửa. Một số tỉnh hỗ trợ thêm.'
    ),
    cat: ['money'],
    kind: 'grant', basis: 'national', right: true,
    amount: T('State support ≥ 50% of the contribution (4.5% of base salary)', 'Nhà nước hỗ trợ ≥ 50% mức đóng (4,5% mức lương cơ sở)'),
    repay: 'none',
    who: T('Pupils and students who do not already have a card from another group (for example the social-allowance card).', 'Học sinh, sinh viên chưa có thẻ BHYT thuộc nhóm khác (ví dụ thẻ theo diện trợ cấp xã hội).'),
    how: T('Pay through your school at the start of the school year.', 'Đóng qua trường vào đầu năm học.'),
    where: T('Your school', 'Trường của bạn'),
    docs: [],
    ask: [T('How much do I pay for student health insurance this year, after the state and province support?', 'Năm nay em phải đóng bao nhiêu tiền BHYT học sinh sinh viên sau khi trừ phần Nhà nước, tỉnh hỗ trợ ạ?')],
    caution: null,
    supporter: T('Law on Health Insurance (amended 2024) Art. 12.4; Decree 188/2025/NĐ-CP Art. 6: pupils/students — self-pay with state support ≥ 50%; provinces may add (Art. 71.10.e).', 'Luật BHYT (sửa đổi 2024) khoản 4 Điều 12; NĐ 188/2025/NĐ-CP Điều 6: HSSV tự đóng, NSNN hỗ trợ ≥ 50%; tỉnh có thể hỗ trợ thêm (điểm e khoản 10 Điều 71).'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'left0', 'left1'], paths: ['hs', 'study'], care: [], careOnly: false, age: null, areas: [] },
    deadline: T('At the start of each school year.', 'Đầu mỗi năm học.'),
    contact: { phone: '19009068', phoneLabel: T('Social insurance helpline (1,000 VND/min)', 'Tổng đài BHXH (1.000 đồng/phút)'), line: null, chat: null, web: 'https://baohiemxahoi.gov.vn/', hours: T('Office hours', 'Giờ hành chính') },
    locations: [],
    source: src('LuatVietnam (Nghị định 188/2025/NĐ-CP)', BHYT_188),
    sources2: [],
    verifiedBy: BY
  },

  /* ================= Học tập ================= */

  {
    id: 'vn-mien-hoc-phi-cong-lap',
    name: T('Free tuition at public schools (grades 1–12)', 'Miễn học phí ở trường công lập (từ lớp 1 đến lớp 12)'),
    hook: T('Will I have to pay school fees?', 'Mình có phải đóng học phí không?'),
    summary: T(
      'From the 2025–2026 school year, all pupils at public preschools, primary, lower and upper secondary schools, and public continuing-education centres study for free. You do not need to apply.',
      'Từ năm học 2025–2026, mọi học sinh ở trường mầm non, tiểu học, THCS, THPT công lập và trung tâm giáo dục thường xuyên công lập đều được miễn học phí. Bạn không cần làm đơn.'
    ),
    cat: ['education', 'money'],
    kind: 'right', basis: 'national', right: true,
    amount: T('Full tuition', 'Toàn bộ học phí'),
    repay: 'none',
    who: T('All pupils at public schools and public continuing-education programmes (THCS, THPT).', 'Tất cả học sinh trường công lập và học viên GDTX công lập (THCS, THPT).'),
    how: T('Automatic: the principal makes the list within 10 working days after the school year starts.', 'Tự động: hiệu trưởng lập danh sách trong 10 ngày làm việc sau khai giảng.'),
    where: T('Your school', 'Trường của bạn'),
    docs: [],
    ask: [T('Is there any other fee I must pay this year besides tuition?', 'Ngoài học phí, năm nay em còn khoản nào phải đóng không ạ?')],
    caution: T('Tuition is free, but other costs (uniform, books, meals, extra classes) may not be. At private schools the state only supports part of the fee.',
      'Học phí được miễn, nhưng các khoản khác (đồng phục, sách, tiền ăn, học thêm) có thể vẫn phải trả. Ở trường tư, Nhà nước chỉ hỗ trợ một phần.'),
    supporter: T('Decree 238/2025/NĐ-CP (03/9/2025, replaces Decree 81/2021) Art. 15.1: exemption for preschool and general-education learners in public institutions; Art. 16.3.a: tuition support in private institutions (level set by provincial council); Art. 18.1: no application needed.', 'NĐ 238/2025/NĐ-CP (03/9/2025, thay NĐ 81/2021) Điều 15 khoản 1: miễn học phí mầm non, phổ thông, GDTX công lập; Điều 16 khoản 3 điểm a: hỗ trợ học phí ở cơ sở dân lập, tư thục; Điều 18 khoản 1: không phải nộp đơn.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3'], paths: [], care: [], careOnly: false, age: { min: 12, max: 19 }, areas: [] },
    deadline: null,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 238/2025/NĐ-CP (bản Công báo)', ND238),
    sources2: [{ org: 'Bộ Tư pháp (infographic)', url: ND238_MOJ }],
    verifiedBy: BY
  },

  {
    id: 'vn-ho-tro-chi-phi-hoc-tap',
    name: T('150,000 VND a month for school things (orphans)', 'Hỗ trợ chi phí học tập 150.000 đồng/tháng (trẻ mồ côi cả cha lẫn mẹ)'),
    hook: T('I need money for books and school things', 'Mình cần tiền mua sách vở, đồ dùng học tập'),
    summary: T(
      'Pupils who have lost both parents get 150,000 VND a month for books and school things, for up to 9 months a year, paid at the start of each term.',
      'Học sinh mồ côi cả cha lẫn mẹ được hỗ trợ 150.000 đồng/tháng để mua sách vở, đồ dùng học tập, tối đa 9 tháng/năm học, trả vào đầu mỗi học kỳ.'
    ),
    cat: ['education', 'money'],
    kind: 'grant', basis: 'national', right: true,
    amount: T('150,000 VND/month, up to 9 months a school year (1,350,000 VND/year)', '150.000 đồng/tháng, tối đa 9 tháng/năm học (1.350.000 đồng/năm)'),
    repay: 'none',
    who: T('Preschool, general-education and continuing-education pupils who are orphans of both parents (also pupils with disabilities and from poor households).', 'Trẻ mầm non, học sinh phổ thông, học viên GDTX mồ côi cả cha lẫn mẹ (cả học sinh khuyết tật, thuộc hộ nghèo).'),
    how: T('Ask your school at the start of the year; your carer or centre staff hand in the papers.', 'Hỏi trường vào đầu năm học; người chăm sóc hoặc cô chú ở trung tâm nộp giấy tờ.'),
    where: T('Your school', 'Trường của bạn'),
    docs: [T('Commune confirmation that you are an orphan of both parents, or your social-allowance decision', 'Giấy xác nhận mồ côi cả cha lẫn mẹ của UBND xã, hoặc quyết định trợ cấp xã hội')],
    ask: [T('I am an orphan of both parents. Please register me for learning-cost support (hỗ trợ chi phí học tập) under Article 17 of Decree 238/2025.', 'Em mồ côi cả cha lẫn mẹ, nhờ thầy cô làm hồ sơ hỗ trợ chi phí học tập theo Điều 17 Nghị định 238/2025 cho em ạ.')],
    caution: T('Repeating a year or being suspended stops the support for that time (Art. 19.8).', 'Lưu ban, bị kỷ luật ngừng học thì không được hỗ trợ trong thời gian đó (Điều 19 khoản 8).'),
    supporter: T('Decree 238/2025/NĐ-CP Art. 17.1 (orphans of both parents), 17.2–17.4 (disability, poor households, extremely difficult areas); Art. 19.10: 150,000 VND/pupil/month, ≤ 9 months/school year, paid twice a year; Art. 19.4: if another regulation pays more, the higher level applies.', 'NĐ 238/2025/NĐ-CP Điều 17 khoản 1 (mồ côi cả cha lẫn mẹ), khoản 2–4; Điều 19 khoản 10: 150.000 đ/học sinh/tháng, ≤ 9 tháng/năm học, chi trả 2 lần/năm; Điều 19 khoản 4: hưởng mức cao hơn nếu văn bản khác quy định.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 19 }, areas: [] },
    deadline: T('At the start of each school year.', 'Đầu mỗi năm học.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 238/2025/NĐ-CP (bản Công báo)', ND238),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-mien-hoc-phi-dai-hoc-nghe',
    name: T('Free tuition for university, college and vocational school', 'Miễn học phí đại học, cao đẳng, trung cấp'),
    hook: T('I got into university / college but cannot pay the fees', 'Mình đỗ đại học / cao đẳng nhưng không có tiền đóng học phí'),
    summary: T(
      'Students aged 16–22 on the monthly social allowance study their first university degree free. Orphans of both parents with no one to rely on study free at intermediate and college level.',
      'Sinh viên 16–22 tuổi đang hưởng trợ cấp xã hội hằng tháng học đại học văn bằng thứ nhất được miễn học phí. Người mồ côi cả cha lẫn mẹ, không nơi nương tựa học trung cấp, cao đẳng được miễn học phí.'
    ),
    cat: ['education', 'money'],
    kind: 'right', basis: 'national', right: true,
    amount: T('Full tuition', 'Toàn bộ học phí'),
    repay: 'none',
    who: T('University: age 16–22, first degree, receiving the monthly social allowance. Intermediate/college: orphans of both parents with no one to rely on. Also students with disabilities.', 'Đại học: 16–22 tuổi, văn bằng thứ nhất, đang hưởng trợ cấp xã hội hằng tháng. Trung cấp, cao đẳng: mồ côi cả cha lẫn mẹ, không nơi nương tựa. Cả sinh viên khuyết tật.'),
    how: T('Within 45 working days after you enrol, hand in the application form (Annex III) and a certified copy of your allowance decision or orphan confirmation to your school.', 'Trong 45 ngày làm việc kể từ ngày nhập học, nộp đơn (mẫu Phụ lục III) kèm bản sao chứng thực quyết định trợ cấp xã hội hoặc giấy xác nhận mồ côi cho trường.'),
    where: T('The student affairs office of your school', 'Phòng công tác sinh viên của trường'),
    docs: [T('Application form, Annex III of Decree 238/2025', 'Đơn đề nghị miễn học phí (Phụ lục III NĐ 238/2025)'),
      T('Certified copy of your social-allowance decision, or the commune\'s orphan confirmation', 'Bản sao chứng thực quyết định trợ cấp xã hội hoặc giấy xác nhận mồ côi cả cha lẫn mẹ của UBND xã')],
    ask: [T('I want tuition exemption under Article 15.4 of Decree 238/2025. What is the deadline here?', 'Em muốn được miễn học phí theo khoản 4 Điều 15 Nghị định 238/2025. Hạn nộp hồ sơ ở trường là khi nào ạ?')],
    caution: T('The 45-working-day deadline is strict. Repeating a year or a second degree is not covered.', 'Hạn 45 ngày làm việc rất quan trọng. Học lại, học văn bằng thứ hai không được miễn.'),
    supporter: T('Decree 238/2025/NĐ-CP Art. 15.3 (disability), 15.4 (16–22, first degree, social allowance under Decree 20/2021 Art. 5.1–5.2 — now Decree 335/2026 via its reference clause; intermediate/college orphans of both parents with no one to rely on, per the Law on Vocational Education), 15.12 (lower-secondary graduates entering intermediate level); Art. 18.3: file within 45 working days of enrolment; Art. 19.5, 19.8: exclusions.',
      'NĐ 238/2025/NĐ-CP Điều 15 khoản 3 (khuyết tật), khoản 4 (16–22 tuổi, văn bằng thứ nhất, thuộc đối tượng hưởng trợ cấp theo khoản 1, 2 Điều 5 NĐ 20/2021 — nay NĐ 335/2026; trung cấp, cao đẳng mồ côi cả cha lẫn mẹ, không nơi nương tựa), khoản 12; Điều 18 khoản 3: nộp trong 45 ngày làm việc kể từ ngày nhập học; Điều 19 khoản 5, 8: trường hợp không áp dụng.'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1'], paths: ['study'], care: CARE_ALL, careOnly: false, age: { min: 16, max: 22 }, areas: [] },
    deadline: T('Within 45 working days after you enrol.', 'Trong 45 ngày làm việc kể từ ngày nhập học.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 238/2025/NĐ-CP (bản Công báo)', ND238),
    sources2: [{ org: 'Bộ Tư pháp (infographic)', url: ND238_MOJ }],
    verifiedBy: BY
  },

  {
    id: 'vn-mien-hoc-phi-trung-cap-sau-lop-9',
    name: T('Free vocational school (intermediate level) after grade 9', 'Học trung cấp miễn học phí sau khi tốt nghiệp lớp 9'),
    hook: T('I finished grade 9 and want to learn a trade', 'Mình học xong lớp 9 và muốn học nghề'),
    summary: T(
      'Anyone who has finished lower secondary school (grade 9) and goes on to intermediate vocational level (trung cấp) does not pay tuition.',
      'Ai đã tốt nghiệp THCS (lớp 9) và học tiếp lên trình độ trung cấp đều được miễn học phí.'
    ),
    cat: ['education', 'work'],
    kind: 'right', basis: 'national', right: true,
    amount: T('Full tuition', 'Toàn bộ học phí'),
    repay: 'none',
    who: T('Lower-secondary graduates who study at intermediate level.', 'Người tốt nghiệp THCS học tiếp lên trình độ trung cấp.'),
    how: T('Hand in the form and your grade-9 certificate to the school within 45 working days after enrolling.', 'Nộp đơn và bằng/giấy xác nhận tốt nghiệp THCS cho trường trong 45 ngày làm việc kể từ ngày nhập học.'),
    where: T('The vocational school', 'Trường trung cấp, cao đẳng nơi bạn học'),
    docs: [T('Lower-secondary diploma or temporary graduation certificate', 'Bằng tốt nghiệp THCS hoặc giấy chứng nhận tốt nghiệp tạm thời'), T('Application form, Annex III of Decree 238/2025', 'Đơn theo Phụ lục III NĐ 238/2025')],
    ask: [T('I finished grade 9. Am I exempt from tuition under Article 15.12 of Decree 238/2025?', 'Em đã tốt nghiệp THCS, em có được miễn học phí theo khoản 12 Điều 15 Nghị định 238/2025 không ạ?')],
    caution: null,
    supporter: T('Decree 238/2025/NĐ-CP Art. 15.12; Art. 15.13 also exempts intermediate/college learners in hard-to-recruit occupations listed by the Ministry of Education and Training; procedure Art. 18.3.', 'NĐ 238/2025/NĐ-CP Điều 15 khoản 12; khoản 13 miễn cho ngành nghề khó tuyển sinh theo danh mục của Bộ GD&ĐT; thủ tục Điều 18 khoản 3.'),
    effort: 'low',
    for: { stages: ['jhs3', 'hs12', 'nohs'], paths: ['hs', 'study', 'work'], care: [], careOnly: false, age: { min: 14, max: null }, areas: [] },
    deadline: T('Within 45 working days after you enrol.', 'Trong 45 ngày làm việc kể từ ngày nhập học.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Chính phủ — Nghị định 238/2025/NĐ-CP (bản Công báo)', ND238),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-vay-von-hoc-sinh-sinh-vien',
    name: T('Student loan from the Vietnam Bank for Social Policies', 'Vay vốn học sinh, sinh viên — Ngân hàng Chính sách xã hội'),
    hook: T('I need money for rent and food while I study', 'Mình cần tiền thuê trọ, ăn uống trong lúc đi học'),
    summary: T(
      'Students at university or vocational school who are orphans or from poor or near-poor households can borrow money at a low interest rate. You pay nothing back while you study; you start repaying 12 months after you finish.',
      'Sinh viên đại học, cao đẳng, trung cấp mồ côi hoặc thuộc hộ nghèo, cận nghèo được vay tiền lãi suất thấp. Trong lúc học chưa phải trả; 12 tháng sau khi ra trường mới bắt đầu trả.'
    ),
    cat: ['money', 'education'],
    kind: 'loan', basis: 'national', right: false,
    amount: T('Up to 4,000,000 VND/month until 31 Dec 2026; up to 8,000,000 VND/month from 1 Jan 2027. Interest 6.24%/year (0.52%/month)',
      'Tối đa 4.000.000 đồng/tháng đến hết 31/12/2026; tối đa 8.000.000 đồng/tháng từ 1/1/2027. Lãi suất 6,24%/năm (0,52%/tháng)'),
    repay: 'yes',
    who: T('Students at universities and vocational institutions who are: orphans of both parents (or whose parents cannot work, are missing or legally incapacitated); from poor, near-poor or average-income households; or whose family suddenly faces hardship (accident, illness, disaster, fire).', 'Học sinh, sinh viên đại học, cao đẳng, trung cấp: mồ côi cả cha lẫn mẹ (hoặc cha mẹ mất khả năng lao động, mất tích, mất năng lực hành vi dân sự); thuộc hộ nghèo, cận nghèo, hộ có mức sống trung bình; hoặc gia đình gặp khó khăn đột xuất (tai nạn, bệnh, thiên tai, hỏa hoạn).'),
    how: T('Normally the head of your household borrows for you. If there is no adult in your household who can, you can borrow in your own name. First-year students need the admission letter or school confirmation; then a school confirmation every year.',
      'Thường là chủ hộ đứng tên vay. Nếu nhà không còn người lớn đủ điều kiện, bạn được tự đứng tên vay. Năm nhất cần giấy báo trúng tuyển hoặc xác nhận của trường; từ năm hai, mỗi năm nộp xác nhận đang học.'),
    where: T('The Bank for Social Policies, through the savings-and-loan group (tổ tiết kiệm và vay vốn) in your commune', 'Ngân hàng Chính sách xã hội, qua tổ tiết kiệm và vay vốn ở xã/phường'),
    docs: [T('Admission letter or school confirmation', 'Giấy báo trúng tuyển hoặc giấy xác nhận của trường'), T('Commune confirmation of your situation (orphan / poor household)', 'Xác nhận hoàn cảnh của UBND xã (mồ côi / hộ nghèo)')],
    ask: [T('I am an orphan with no adult in my household. Can I borrow in my own name (tự đứng tên vay)?', 'Em mồ côi, nhà không còn người lớn. Em có được tự đứng tên vay không ạ?'),
      T('How much can I borrow per month at my school, and when do I start paying back?', 'Với trường của em, em được vay bao nhiêu mỗi tháng và khi nào bắt đầu trả ạ?')],
    caution: T('This is a loan: interest runs from the day you receive the money. Borrow only what you need. You can repay early without a penalty.', 'Đây là khoản vay: lãi tính từ ngày nhận tiền. Chỉ vay số bạn thật sự cần. Có thể trả trước hạn mà không bị phạt.'),
    supporter: T('Decision 157/2007/QĐ-TTg as amended by 05/2022/QĐ-TTg (cap 4 million VND/month) until 31/12/2026; Decision 50/2026/QĐ-TTg (02/11/2026, in force 01/01/2027): cap 8 million VND/month, interest = poor-household rate; Decision 2553/QĐ-TTg (21/11/2025): poor-household and student-loan rate 6.24%/year from 01/12/2025. Repayment starts 12 months after graduation.',
      'QĐ 157/2007/QĐ-TTg sửa đổi bởi QĐ 05/2022/QĐ-TTg (tối đa 4 triệu đ/tháng) đến 31/12/2026; QĐ 50/2026/QĐ-TTg (02/11/2026, hiệu lực 01/01/2027): tối đa 8 triệu đ/tháng, lãi suất bằng lãi suất cho vay hộ nghèo; QĐ 2553/QĐ-TTg (21/11/2025): lãi suất 6,24%/năm từ 01/12/2025. Trả nợ từ 12 tháng sau khi tốt nghiệp.'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1'], paths: ['study'], care: [], careOnly: false, age: { min: 17, max: null }, areas: [] },
    deadline: T('Ask as soon as you get your admission letter.', 'Hỏi ngay khi bạn nhận giấy báo trúng tuyển.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://vbsp.org.vn/', hours: null },
    locations: [],
    source: src('CafeF (Quyết định 50/2026/QĐ-TTg)', VBSP_QD50),
    sources2: [{ org: 'Tạp chí Luật sư Việt Nam (Quyết định 2553/QĐ-TTg)', url: VBSP_RATE }, { org: 'Cổng TTĐT tỉnh Hà Tĩnh', url: 'https://hatinh.gov.vn/vi/bai-viet/sinh-vien-kho-khan-duoc-vay-toi-da-8-trieu-dong-moi-thang-tu-2027' }],
    verifiedBy: BY
  },

  /* ================= Việc làm ================= */

  {
    id: 'vn-trung-tam-dich-vu-viec-lam',
    name: T('Public Job Service Centre (free job advice)', 'Trung tâm Dịch vụ việc làm công (tư vấn việc làm miễn phí)'),
    hook: T('I need a job but do not know where to start', 'Mình cần việc làm nhưng không biết bắt đầu từ đâu'),
    summary: T(
      'Every province has a public Job Service Centre. They give free job advice, introduce you to employers, run job fairs and tell you about vocational courses.',
      'Tỉnh nào cũng có Trung tâm Dịch vụ việc làm công. Ở đó tư vấn, giới thiệu việc làm miễn phí, tổ chức phiên giao dịch việc làm và cho bạn biết các khóa học nghề.'
    ),
    cat: ['work'],
    kind: 'service', basis: 'national', right: true,
    amount: null, repay: null,
    who: T('Anyone looking for work.', 'Bất kỳ ai đang tìm việc.'),
    how: T('Go to the centre of your province (see the map) with your ID card, or register on its website. Ask about job fairs (phiên giao dịch việc làm).', 'Đến trung tâm của tỉnh bạn (xem bản đồ) mang theo thẻ căn cước, hoặc đăng ký trên trang web của trung tâm. Hỏi lịch phiên giao dịch việc làm.'),
    where: T('Job Service Centre (Trung tâm Dịch vụ việc làm) of your province — under the provincial Department of Home Affairs (Sở Nội vụ)', 'Trung tâm Dịch vụ việc làm của tỉnh — trực thuộc Sở Nội vụ'),
    docs: [T('Citizen ID card', 'Thẻ căn cước'), T('Your CV and certificates if you have them', 'CV và bằng cấp nếu có')],
    ask: [T('I am looking for my first job. Can you give me free job advice (tư vấn việc làm)?', 'Em đang tìm việc làm đầu tiên. Trung tâm tư vấn việc làm miễn phí cho em được không ạ?'),
      T('When is the next job fair?', 'Phiên giao dịch việc làm tới là khi nào ạ?')],
    caution: T('Be careful with private agencies that ask for a fee before you get a job, especially for work abroad.', 'Cẩn thận với các trung tâm tư nhân đòi tiền trước khi có việc, nhất là việc làm ở nước ngoài.'),
    supporter: T('Law on Employment 2025 (No. 74/2025/QH15, in force 01/01/2026), Art. 4.2: free job counselling and placement and free labour-market information through public employment service organisations; Decree 352/2025/NĐ-CP on employment services. Since the 2025 reorganisation the centres sit under the provincial Department of Home Affairs (Sở Nội vụ).',
      'Luật Việc làm 2025 (số 74/2025/QH15, hiệu lực 01/01/2026), khoản 2 Điều 4: tư vấn, giới thiệu việc làm miễn phí và cung cấp thông tin thị trường lao động miễn phí qua tổ chức dịch vụ việc làm công; NĐ 352/2025/NĐ-CP về dịch vụ việc làm. Sau sắp xếp 2025, trung tâm trực thuộc Sở Nội vụ.'),
    effort: 'low',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['work', 'unsure'], care: [], careOnly: false, age: { min: 15, max: null }, areas: [] },
    deadline: null,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('LuatVietnam — Luật Việc làm 2025 (74/2025/QH15)', LUAT_VIEC_LAM),
    sources2: [{ org: 'Trung tâm Dịch vụ việc làm Quảng Ninh (Sở Nội vụ)', url: 'https://vieclam.quangninh.gov.vn/' }],
    verifiedBy: BY
  },

  /* ================= Pháp lý, giấy tờ ================= */

  {
    id: 'vn-tro-giup-phap-ly',
    name: T('Free state legal aid', 'Trợ giúp pháp lý miễn phí của Nhà nước'),
    hook: T('I have a legal problem and cannot pay a lawyer', 'Mình gặp chuyện liên quan pháp luật mà không có tiền thuê luật sư'),
    summary: T(
      'Children under 16 always have the right to free legal help from the state: advice, and a state legal aid officer or lawyer in court. Young people 16–17 who are victims or accused in a criminal case can also get it.',
      'Trẻ em dưới 16 tuổi luôn được Nhà nước trợ giúp pháp lý miễn phí: tư vấn, và trợ giúp viên pháp lý hoặc luật sư khi ra tòa. Người 16–17 tuổi là bị hại hoặc bị buộc tội trong vụ án hình sự cũng được giúp.'
    ),
    cat: ['consult', 'procedures'],
    kind: 'service', basis: 'national', right: true,
    amount: null, repay: 'none',
    who: T('Children (under 16); people aged 16–17 who are accused of a crime; people aged 16–17 who are victims in a criminal case and have financial difficulty; people from poor households; and other groups in Art. 7 of the Law on Legal Aid.', 'Trẻ em (dưới 16 tuổi); người từ đủ 16 đến dưới 18 tuổi bị buộc tội; người 16–17 tuổi là bị hại trong vụ án hình sự có khó khăn về tài chính; người thuộc hộ nghèo; và các nhóm khác ở Điều 7 Luật Trợ giúp pháp lý.'),
    how: T('Call the hotline 1800 1233 (free) or go to the State Legal Aid Centre of your province. You do not pay anything.', 'Gọi đường dây nóng 1800 1233 (miễn phí) hoặc đến Trung tâm Trợ giúp pháp lý nhà nước của tỉnh. Bạn không phải trả tiền.'),
    where: T('State Legal Aid Centre (Trung tâm Trợ giúp pháp lý nhà nước) of your province', 'Trung tâm Trợ giúp pháp lý nhà nước của tỉnh'),
    docs: [T('ID card or birth certificate (to show your age)', 'Thẻ căn cước hoặc giấy khai sinh (để biết tuổi của bạn)'), T('Any papers about your case', 'Giấy tờ liên quan đến vụ việc')],
    ask: [T('I am under 16. I want free legal aid (trợ giúp pháp lý) under Article 7 of the Law on Legal Aid.', 'Em dưới 16 tuổi, em muốn được trợ giúp pháp lý miễn phí theo Điều 7 Luật Trợ giúp pháp lý.')],
    caution: T('A new amending law (No. 05/2026/QH16) takes effect on 1 January 2027 and widens who qualifies.', 'Luật sửa đổi (số 05/2026/QH16) có hiệu lực từ 1/1/2027, mở rộng thêm người được trợ giúp.'),
    supporter: T('Law on Legal Aid 2017 (11/2017/QH14, consolidated 2025) Art. 7: item 3 children; item 5 accused aged 16–<18; people with financial difficulty incl. victims aged 16–<18 in criminal cases. Art. 8: right to free legal aid. Amending Law 05/2026/QH16 (adopted 23/4/2026, in force 01/01/2027) widens eligible groups. Hotline 1800 1233, Mon–Fri 8:00–17:00 (Legal Dissemination and Legal Aid Department, MOJ).',
      'Luật Trợ giúp pháp lý 2017 (11/2017/QH14, hợp nhất 2025) Điều 7: khoản 3 trẻ em; khoản 5 người bị buộc tội từ đủ 16 đến dưới 18 tuổi; người có khó khăn về tài chính, gồm bị hại 16–<18 tuổi trong vụ án hình sự. Điều 8: quyền được TGPL không phải trả tiền. Luật sửa đổi 05/2026/QH16 (thông qua 23/4/2026, hiệu lực 01/01/2027) mở rộng diện. Đường dây nóng 1800 1233, 8h–17h thứ 2–6 (Cục PBGDPL và TGPL, Bộ Tư pháp).'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: null,
    contact: { phone: '18001233', phoneLabel: T('Legal aid hotline, free', 'Đường dây nóng trợ giúp pháp lý, miễn phí'), line: null, chat: null, web: null, hours: T('Mon–Fri 8:00–17:00 (not public holidays)', 'Thứ Hai–Thứ Sáu, 8h–17h (trừ ngày lễ, Tết)') },
    locations: [],
    source: src('Sở Tư pháp Thanh Hóa — bài tuyên truyền Luật Trợ giúp pháp lý', TGPL_LAW),
    sources2: [{ org: 'Tạp chí Luật sư Việt Nam (đường dây nóng 1800 1233)', url: TGPL_HOTLINE }, { org: 'Tạp chí Tòa án nhân dân (Luật 05/2026/QH16)', url: TGPL_2026 }],
    verifiedBy: BY
  },

  {
    id: 'vn-the-can-cuoc',
    name: T('Citizen ID card (thẻ căn cước) and VNeID', 'Thẻ căn cước và tài khoản VNeID'),
    hook: T('I turned 14 — do I need an ID card?', 'Mình đủ 14 tuổi rồi — có phải làm thẻ căn cước không?'),
    summary: T(
      'From age 14 every Vietnamese citizen must get a citizen ID card (thẻ căn cước). Under 14 it is optional. You need it for school, jobs, bank accounts and health insurance, and you can link it to the VNeID app.',
      'Từ đủ 14 tuổi, mọi công dân Việt Nam phải làm thẻ căn cước. Dưới 14 tuổi thì làm khi cần. Bạn cần thẻ để đi học, đi làm, mở tài khoản ngân hàng, dùng bảo hiểm y tế, và có thể gắn với ứng dụng VNeID.'
    ),
    cat: ['procedures'],
    kind: 'procedure', basis: 'national', right: true,
    amount: T('Renewal 50,000 VND; replacement 70,000 VND; free for children under 16 and for people from poor households (first-issue fee: ask)', 'Cấp đổi 50.000 đồng; cấp lại 70.000 đồng; miễn phí cho trẻ em dưới 16 tuổi và người thuộc hộ nghèo (lệ phí cấp lần đầu: hỏi tại nơi làm)'),
    repay: null,
    who: T('All Vietnamese citizens aged 14 and over (must); under 14 (optional). Renew at 25, 40 and 60.', 'Mọi công dân Việt Nam từ đủ 14 tuổi (bắt buộc); dưới 14 tuổi (tự nguyện). Đổi thẻ khi đủ 25, 40, 60 tuổi.'),
    how: T('Go to the police office of your commune/ward or the provincial ID office. They take your photo and fingerprints. Ask them to set up your VNeID level 2 account at the same time.', 'Đến công an xã/phường hoặc cơ quan quản lý căn cước của tỉnh. Họ chụp ảnh, lấy vân tay. Nhờ họ kích hoạt luôn tài khoản định danh điện tử VNeID mức 2.'),
    where: T('Commune/ward police or provincial police ID office', 'Công an xã/phường hoặc Phòng quản lý căn cước Công an tỉnh'),
    docs: [T('Your personal identification number (số định danh cá nhân) — staff look you up in the population database', 'Số định danh cá nhân — cán bộ tra trên Cơ sở dữ liệu quốc gia về dân cư'), T('A phone number in your own name for VNeID', 'Số điện thoại chính chủ để đăng ký VNeID')],
    ask: [T('I am 14 and want my first ID card. Can you also activate my VNeID level 2 account?', 'Em đủ 14 tuổi, muốn làm thẻ căn cước lần đầu. Nhờ anh/chị kích hoạt luôn tài khoản VNeID mức 2 cho em ạ.'),
      T('My birth details are wrong in the database. How do I fix them?', 'Thông tin khai sinh của em trên hệ thống bị sai, em sửa thế nào ạ?')],
    caution: T('If your birth was never registered or your details are missing, sort that out first at the commune (birth registration) — it blocks the ID card.', 'Nếu bạn chưa được đăng ký khai sinh hoặc thiếu thông tin, cần làm ở xã trước (đăng ký khai sinh) — nếu không sẽ không làm được thẻ.'),
    supporter: T('Law on Identification 2023 (in force 01/7/2024) Art. 19.2: citizens aged 14+ must apply; under-14 on request; renewal at 25, 40, 60. Circular 73/2024/TT-BTC: renewal 50,000, re-issue 70,000, conversion from CCCD 30,000 VND; exempt: children (Law on Children), poor households, others (Art. 5). The circular covers renewal/re-issue fees only. VNeID level 2 is registered in person at the police with the card (verify the current procedure locally).',
      'Luật Căn cước 2023 (hiệu lực 01/7/2024) khoản 2 Điều 19: công dân từ đủ 14 tuổi phải làm thủ tục cấp thẻ; dưới 14 tuổi theo nhu cầu; đổi thẻ ở tuổi 25, 40, 60. TT 73/2024/TT-BTC: cấp đổi 50.000, cấp lại 70.000, đổi CCCD sang thẻ căn cước 30.000 đ; miễn: trẻ em, hộ nghèo... (Điều 5). Thông tư chỉ quy định lệ phí cấp đổi, cấp lại. VNeID mức 2: đăng ký trực tiếp tại công an khi có thẻ (xác nhận thủ tục hiện hành tại địa phương).'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'left0', 'left1', 'nohs'], paths: [], care: [], careOnly: false, age: { min: 14, max: null }, areas: [] },
    deadline: T('After your 14th birthday.', 'Sau sinh nhật 14 tuổi.'),
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Báo Sài Gòn Giải Phóng (Luật Căn cước 2023)', 'https://www.sggp.org.vn/nguoi-tu-14-tuoi-tro-len-bat-buoc-phai-co-the-can-cuoc-post719878.html'),
    sources2: [{ org: 'Tạp chí Luật sư Việt Nam (Thông tư 73/2024/TT-BTC)', url: 'https://lsvn.vn/truong-hop-mien-le-phi-cap-doi-cap-lai-the-can-cuoc-a149353.html' }, { org: 'LuatVietnam (VNeID mức 2)', url: 'https://luatvietnam.vn/hanh-chinh/tai-khoan-dinh-danh-dien-tu-muc-2-la-gi-570-94347-article.html' }],
    verifiedBy: BY
  },

  /* ================= Tổng đài, tư vấn ================= */

  {
    id: 'vn-tong-dai-111',
    name: T('National Child Protection Hotline 111', 'Tổng đài quốc gia bảo vệ trẻ em 111'),
    hook: T('Someone hurts me, or I am worried and need to talk', 'Có người làm hại mình, hoặc mình đang lo lắng và cần nói chuyện'),
    summary: T(
      'Call 111 any time, for free. They listen, give advice, and if a child is in danger, social workers or the police can reach them within 30 minutes to an hour. 111 is also the national anti-trafficking line.',
      'Gọi 111 bất cứ lúc nào, miễn phí. Họ lắng nghe, tư vấn, và nếu trẻ em đang gặp nguy hiểm, nhân viên công tác xã hội hoặc công an có thể đến trong 30 phút đến 1 giờ. 111 cũng là tổng đài quốc gia chống mua bán người.'
    ),
    cat: ['consult'],
    kind: 'hotline', basis: 'national', right: false,
    amount: null, repay: null,
    who: T('Children and young people, and any adult worried about a child.', 'Trẻ em, người trẻ, và bất kỳ người lớn nào đang lo cho một em nhỏ.'),
    how: T('Call 111, or use the 111 app or the "Tổng đài 111" Zalo account.', 'Gọi 111, hoặc dùng ứng dụng Tổng đài 111, Zalo "Tổng đài 111".'),
    where: T('By phone, anywhere in Vietnam', 'Qua điện thoại, ở bất cứ đâu tại Việt Nam'),
    docs: [],
    ask: [T('I am not safe at home. What can I do?', 'Ở nhà em không an toàn. Em phải làm sao ạ?')],
    caution: null,
    supporter: T('Run by the Department of Maternal and Child Health (Cục Bà mẹ và Trẻ em), Ministry of Health, since the 2025 reorganisation (previously Department of Children, MOLISA). Law on Children 2016; Decree 56/2017/NĐ-CP. 2025: 359,303 calls, 1,295 cases supported/intervened (report 14/BC-BMTE, 20/01/2026).',
      'Do Cục Bà mẹ và Trẻ em, Bộ Y tế vận hành sau sắp xếp 2025 (trước là Cục Trẻ em, Bộ LĐTBXH). Luật Trẻ em 2016; NĐ 56/2017/NĐ-CP. Năm 2025: 359.303 cuộc gọi, hỗ trợ can thiệp 1.295 trường hợp (Báo cáo 14/BC-BMTE ngày 20/01/2026).'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: null,
    contact: { phone: '111', phoneLabel: T('Free, 24/7', 'Miễn phí, 24/7'), line: null, chat: null, web: 'https://tongdai111.vn/', hours: T('24 hours, every day', '24 giờ, tất cả các ngày') },
    locations: [],
    source: src('Tổng đài 111 — Cục Bà mẹ và Trẻ em, Bộ Y tế', 'https://tongdai111.vn/tin-tuc/phong-chong-mua-ban-nguoi--hotline-111'),
    sources2: [{ org: 'Cục Bà mẹ và Trẻ em — Báo cáo Tổng đài 111 năm 2025', url: 'https://tongdai111.vn/uploads/files/B%C3%A1o%20c%C3%A1o%20T%E1%BB%95ng%20%C4%91%C3%A0i%20BVTE%20111%20%20n%C4%83m%202025.pdf' }, { org: 'Tuổi Trẻ', url: 'https://tuoitre.vn/tong-dai-quoc-gia-bao-ve-tre-em-tiep-nhan-300-000-cuoc-goi-nam-nhieu-truong-hop-can-can-thiep-20260603175748185.htm' }],
    verifiedBy: BY
  },

  {
    id: 'vn-tong-dai-117',
    name: T('National Domestic Violence Hotline 117', 'Tổng đài quốc gia phòng, chống bạo lực gia đình 117'),
    hook: T('There is violence at home', 'Trong nhà có bạo lực'),
    summary: T(
      'Since 8 September 2026, 117 takes reports of family violence 24 hours a day. They check your safety first and connect you with health care, a safe house, legal aid or the police.',
      'Từ ngày 8/9/2026, số 117 tiếp nhận tin báo bạo lực gia đình 24 giờ mỗi ngày. Họ đánh giá an toàn của bạn trước tiên và kết nối bạn với cơ sở y tế, nơi tạm lánh, trợ giúp pháp lý hoặc công an.'
    ),
    cat: ['consult'],
    kind: 'hotline', basis: 'national', right: false,
    amount: null, repay: null,
    who: T('People experiencing family violence, and anyone who sees it. Cases involving children are handled first.', 'Người bị bạo lực gia đình và bất kỳ ai phát hiện. Trường hợp có trẻ em được ưu tiên.'),
    how: T('Call 117.', 'Gọi 117.'),
    where: T('By phone, anywhere in Vietnam', 'Qua điện thoại, ở bất cứ đâu tại Việt Nam'),
    docs: [],
    ask: [],
    caution: null,
    supporter: T('Ministry of Culture, Sports and Tourism; Law on Prevention of Domestic Violence 2022; Decree 76/2023/NĐ-CP (24-hour line, calls recorded, telecom cost borne by the state). Replaces the 1800 1768 hotline of the Vietnam Farmers\' Union (with UNFPA). Activated 08/9/2026.',
      'Bộ VHTTDL; Luật Phòng, chống bạo lực gia đình 2022; NĐ 76/2023/NĐ-CP (hoạt động 24 giờ, ghi âm, chi phí viễn thông do Nhà nước bảo đảm). Kế thừa đường dây 1800 1768 của TW Hội Nông dân Việt Nam (UNFPA hỗ trợ). Kích hoạt 08/9/2026.'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: null,
    contact: { phone: '117', phoneLabel: T('24/7', '24/7'), line: null, chat: null, web: null, hours: T('24 hours, every day', '24 giờ, tất cả các ngày') },
    locations: [],
    source: src('Báo Pháp luật Việt Nam', 'https://baophapluat.vn/chinh-thuc-ra-mat-tong-dai-quoc-gia-117-diem-tua-an-toan-24-7-cho-nguoi-bi-bao-luc-gia-dinh.html'),
    sources2: [{ org: 'Tạp chí Nguồn nhân lực (Nghị định 76/2023)', url: 'https://tcnnld.vn/news/detail/73608/Tong-dai-117-tiep-nhan-tin-bao-bao-luc-gia-dinh-247.html' }],
    verifiedBy: BY
  },

  {
    id: 'vn-quy-bao-tro-tre-em',
    name: T('Vietnam Children\'s Fund (scholarships and gifts)', 'Quỹ Bảo trợ trẻ em Việt Nam (học bổng, quà tặng)'),
    hook: T('Is there a scholarship for children like me?', 'Có học bổng nào cho những bạn như mình không?'),
    summary: T(
      'The state-run Vietnam Children\'s Fund (under the Ministry of Health) gives scholarships, gifts, bicycles and surgery support to children in especially difficult situations, through local programmes. You cannot apply online; your centre, school or commune puts names forward.',
      'Quỹ Bảo trợ trẻ em Việt Nam (thuộc Bộ Y tế) trao học bổng, quà, xe đạp, hỗ trợ phẫu thuật cho trẻ em có hoàn cảnh đặc biệt khó khăn qua các chương trình ở địa phương. Không đăng ký online được; trung tâm, trường hoặc xã sẽ giới thiệu.'
    ),
    cat: ['money', 'education'],
    kind: 'grant', basis: 'national', right: false,
    amount: null, repay: 'none',
    who: T('Children in especially difficult situations (under 16).', 'Trẻ em có hoàn cảnh đặc biệt, khó khăn (dưới 16 tuổi).'),
    how: T('Ask staff at your centre, your school or the commune whether you can be nominated in the next programme (e.g. Tháng hành động vì trẻ em in June, Mùa xuân cho em before Tết).', 'Hỏi cô chú ở trung tâm, thầy cô hoặc cán bộ xã xem bạn có được giới thiệu trong đợt tới không (ví dụ Tháng hành động vì trẻ em tháng 6, chương trình Mùa xuân cho em trước Tết).'),
    where: T('Your centre, school or commune', 'Trung tâm, trường hoặc xã của bạn'),
    docs: [],
    ask: [T('Can you nominate me for support from the Vietnam Children\'s Fund (Quỹ Bảo trợ trẻ em)?', 'Cô chú có thể giới thiệu em nhận hỗ trợ của Quỹ Bảo trợ trẻ em Việt Nam không ạ?')],
    caution: T('Amounts and places change every year; there is no fixed entitlement.', 'Số suất và mức hỗ trợ thay đổi từng năm; không phải quyền đương nhiên.'),
    supporter: T('Fund under the Ministry of Health. Example: Action Month 2026, Quảng Ninh: 145 children, 2,000,000 VND cash + 350,000 VND gift each. "Mùa xuân cho em" (19th, 27/12/2025): 116 billion VND pledged for 2026.',
      'Quỹ thuộc Bộ Y tế. Ví dụ: Lễ phát động Tháng hành động vì trẻ em 2026 (Quảng Ninh): 145 trẻ, mỗi em 2.000.000 đ tiền mặt + quà 350.000 đ. "Mùa xuân cho em" lần 19 (27/12/2025): tiếp nhận hơn 116 tỷ đồng cho năm 2026.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 15 }, areas: [] },
    deadline: null,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: null, hours: null },
    locations: [],
    source: src('Báo Đại biểu Nhân dân (Tháng hành động vì trẻ em 2026)', 'https://daibieunhandan.vn/pho-chu-tich-nuoc-vo-thi-anh-xuan-du-le-phat-dong-thang-hanh-dong-vi-tre-em-nam-2026-10418305.html'),
    sources2: [{ org: 'Báo Văn hóa (Mùa xuân cho em lần 19)', url: 'https://baovanhoa.vn/doi-song/quy-bao-tro-tre-em-viet-nam-tiep-nhan-hon-116-ti-dong-danh-cho-tre-em-kho-khan-193160.html' }],
    verifiedBy: BY
  }

  );
})();
