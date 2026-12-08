/* Bản đồ Rời Tổ / Leaving the Nest Map — Vietnam edition
 * Non-government organisations and services (owner: NGO agent, SPEC-vn.md §7).
 * Every record was checked on 2026-12-08 against the page in `source.url` (the organisation's own site
 * unless noted); `sources2` lists the extra pages used. Anything we could not confirm is null on purpose.
 * Coordinates: OpenStreetMap Nominatim (street level or a named OSM place), 6 decimals; null when the
 * address is hidden (shelters) or only known to commune level.
 * Not in this file (could not be confirmed, see notes-vn/NGO.md): Saigon Children's Charity, REACH,
 * Little Rose Warm Shelter, Alliance Anti-Traffic, Christina Noble (no service page), Ngày Mai hotline.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  SM.data.programs = SM.data.programs || [];

  var C = '2026-12-08';
  var BY = 'Economix JP';
  function T(en, vi) { return { en: en, vi: vi }; }
  function src(org, url) { return { org: org, url: url, checked: C }; }
  function loc(name, pref, addr, lat, lng, phone, hours, note) {
    return { name: name, pref: pref, addr: addr, lat: lat, lng: lng, phone: phone || null, hours: hours || null, note: note || null };
  }
  var ANY = T('Any time', 'Bất cứ lúc nào');
  var ALWAYS = { en: 'You can ask any time.', vi: 'Bạn có thể hỏi bất cứ lúc nào.', leaveMonths: null, months: null, always: true };
  var CARE_ALL = ['facility', 'jhome', 'foster', 'other'];
  var STAGES_LATE = ['hs3', 'left0', 'left1', 'nohs'];

  /* ---------- SOS Children's Villages Vietnam (9 villages still run by SOS in Dec 2026) ---------- */
  var SOS = 'Làng trẻ em SOS Việt Nam (SOS Children\'s Villages Vietnam)';
  var SOS_URL = 'https://sosvietnam.org/lang-tre-em-sos-villages';
  var SOS_LETTER = 'https://sosvietnam.org/getmedia/85075533-65ae-4da3-bff9-5d72b0f7deb1/Thu-ngo-18-11-2026.pdf';
  var SOS_HANDOVER = 'https://sosvietnam.org/getmedia/1939d22e-9210-47d5-a68b-ffece5f7a24f/TB_dieu-chuyen-do-dau-08-Lang-da-ban-giao.pdf';
  var SOS_V = 'https://sosvietnam.org/reusable-content-(1)/villages/';
  var SOS_AREAS = ['11', '31', '38', '48', '52', '68', '79', '86', '96'];
  var SOS_LOCS = [
    loc('Làng trẻ em SOS Điện Biên Phủ', '11', 'Tổ dân phố 5, phường Điện Biên Phủ, tỉnh Điện Biên', 21.379633, 103.00728, '0215 3832 343', null,
      T('Location from the named place on OpenStreetMap.', 'Vị trí lấy theo địa điểm có tên trên OpenStreetMap.')),
    loc('Làng trẻ em SOS Hải Phòng', '31', 'Số 541 đường Nguyễn Bỉnh Khiêm, phường Đông Hải, TP. Hải Phòng', 20.845817, 106.710498, '0225 3852 821', null,
      T('Has a youth house for 23 young men.', 'Có lưu xá thanh niên cho 23 bạn nam.')),
    loc('Làng trẻ em SOS Thanh Hóa', '38', 'Số 525 Lê Lai, phường Quảng Phú, tỉnh Thanh Hóa', 19.78855, 105.79992, '0237 3912 300', null,
      T('Youth house next to the village.', 'Lưu xá thanh niên ở sát cạnh Làng.')),
    loc('Làng trẻ em SOS Đà Nẵng', '48', 'K142 Lê Văn Hiến, phường Ngũ Hành Sơn, TP. Đà Nẵng', 16.033159, 108.243824, '0236 3836 199', null, null),
    loc('Làng trẻ em SOS Quy Nhơn', '52', 'Số 02 Hồ Văn Huê, tổ 13, khu vực 2, phường Quy Nhơn Đông, tỉnh Gia Lai', 13.797877, 109.189144, '0256 3848 540', null,
      T('Map point is the street, not the gate.', 'Điểm trên bản đồ là con đường, không phải cổng Làng.')),
    loc('Làng trẻ em SOS Đà Lạt', '68', '67-69 đường Hùng Vương, phường Lâm Viên - Đà Lạt, tỉnh Lâm Đồng', 11.950652, 108.471756, '0263 3822 502', null, null),
    loc('Làng trẻ em SOS Gò Vấp', '79', '697 đường Quang Trung, phường An Hội Tây, TP. Hồ Chí Minh', 10.839127, 106.645944, '028 3895 8504', null,
      T('The youth house is about 1 km from the village.', 'Lưu xá thanh niên cách Làng khoảng 1 km.')),
    loc('Làng trẻ em SOS Bến Tre', '86', 'Số 333A Đoàn Hoàng Minh, khu phố Bình Khởi, phường Sơn Đông, tỉnh Vĩnh Long', 10.241211, 106.364931, '0275 3827 436', null,
      T('Map point is the street, not the gate.', 'Điểm trên bản đồ là con đường, không phải cổng Làng.')),
    loc('Làng trẻ em SOS Cà Mau', '96', 'Đường Tôn Đức Thắng, phường Tân Thành, tỉnh Cà Mau', 9.181832, 105.162096, '0290 3831 993', null,
      T('Map point is the street. The youth house is about 4 km away.', 'Điểm trên bản đồ là con đường. Lưu xá thanh niên cách Làng khoảng 4 km.'))
  ];

  /* ---------- Blue Dragon ---------- */
  var BD = 'Blue Dragon Children\'s Foundation (Tổ chức Rồng Xanh)';
  var BD_CRISIS = 'https://www.bluedragon.org/work-and-impact/respond-to-crisis/';
  var BD_PROTECT = 'https://www.bluedragon.org/work-and-impact/protecting-children-and-families/';
  var BD_CONTACT = 'https://www.bluedragon.org/who-we-are/contact-us/';
  var BD_CONTACT_OBJ = {
    phone: '+84 24 3717 2307', phoneLabel: T('Blue Dragon office in Hanoi (not 24/7)', 'Văn phòng Rồng Xanh ở Hà Nội (không trực 24/7)'),
    line: null, chat: null, web: BD_CONTACT, hours: null, zalo: null, facebook: 'https://www.facebook.com/bluedragonvietnam'
  };

  /* ---------- Hagar ---------- */
  var HAGAR = 'Hagar International in Vietnam';
  var HAGAR_URL = 'https://hagarinternational.org/about-hagar/where-we-work/vietnam';
  var HAGAR_CONTACT = {
    phone: '1800 8284', phoneLabel: T('Hagar hotline, free, 24/7 (calls inside Vietnam)', 'Đường dây nóng Hagar, miễn phí, 24/7 (gọi trong Việt Nam)'),
    line: null, chat: null, web: HAGAR_URL, hours: T('24 hours, every day', '24 giờ, mỗi ngày'),
    zalo: null, facebook: 'https://facebook.com/hagarinternational'
  };
  var HAGAR_LOC = [loc('Văn phòng Hagar International tại Việt Nam', '01', '152 Âu Cơ, phường Hồng Hà, TP. Hà Nội', 21.077473, 105.82251, '0934 111 967', null,
    T('Office only. Shelter addresses are not public.', 'Đây là văn phòng. Địa chỉ nhà tạm lánh không công khai.'))];

  /* ---------- Pacific Links ---------- */
  var PL = 'Pacific Links Foundation';
  var PL_CONTACT_URL = 'https://pacificlinks.org/contact/';
  var PL_LOCS = [
    loc('Pacific Links – văn phòng TP. Hồ Chí Minh', '79', 'M5-40 Manhattan Glory, Vinhomes Grand Park, 88 Phước Thiện, phường Long Bình, TP. Hồ Chí Minh', 10.839579, 106.842117, '+84 89 812 1088', null,
      T('Map point is the Vinhomes Grand Park area.', 'Điểm trên bản đồ là khu Vinhomes Grand Park.')),
    loc('Pacific Links – văn phòng Đà Nẵng', '48', '167 Phan Châu Trinh, phường Hải Châu, TP. Đà Nẵng', 16.067485, 108.220248, '+84 23 6353 9255', null, null)
  ];

  /* ---------- Maison Chance ---------- */
  var MC = 'Maison Chance (Nhà May Mắn)';
  var MC_LOC = [loc('Maison Chance – Nhà May Mắn', '79', '19A đường số 1, khu phố 9, phường Bình Hưng Hòa, TP. Hồ Chí Minh', 10.781095, 106.600448, '028 6265 9566',
    T('Hotline 24/7', 'Đường dây nóng 24/7'), T('Map point is the street.', 'Điểm trên bản đồ là con đường.'))];
  var MC_CONTACT = {
    phone: '028 6265 9566', phoneLabel: T('Maison Chance hotline 24/7', 'Đường dây nóng Nhà May Mắn 24/7'),
    line: null, chat: null, web: 'https://maison-chance.org/', hours: T('24/7', '24/7'), zalo: null, facebook: 'https://www.facebook.com/MaisonChance'
  };

  /* ---------- Hoa Sữa ---------- */
  var HS = 'Trường Trung cấp Kinh tế - Du lịch Hoa Sữa';
  var HS_LOC = [loc('Trường Trung cấp Kinh tế - Du lịch Hoa Sữa', '01', 'Số 1118 đường Nguyễn Khoái, quận Hoàng Mai, Hà Nội', 20.989379, 105.893814, '024 3643 4731', null,
    T('Map point is the bus stop by the school entrance.', 'Điểm trên bản đồ là trạm xe buýt cạnh lối vào trường.'))];
  var HS_CONTACT = {
    phone: '024 3643 4731', phoneLabel: T('School office (also Mr Thanh 0904 724 968, Ms Thuy 0987 499 786)', 'Văn phòng trường (hoặc thầy Thanh 0904 724 968, cô Thủy 0987 499 786)'),
    line: null, chat: null, web: 'https://hoasuaschool.edu.vn/', hours: null, zalo: null, facebook: 'https://www.facebook.com/hoasuaschool.edu.vn'
  };

  SM.data.programs.push(

  /* =============================== SOS Children's Villages =============================== */

  {
    id: 'vn-ngo-sos-village',
    name: T('SOS Children\'s Village (family homes)', 'Làng trẻ em SOS (nhà gia đình)'),
    hook: T('I live in an SOS Village and want to know what happens next', 'Mình đang sống ở Làng SOS và muốn biết sắp tới thế nào'),
    summary: T(
      'In an SOS Village you live in a family house with an SOS mother and 6–10 brothers and sisters. In 2026 nine villages are still run by SOS Vietnam; eight others were handed to local government.',
      'Ở Làng SOS, bạn sống trong một ngôi nhà với mẹ SOS và 6–10 anh chị em. Năm 2026, 9 Làng vẫn do SOS Việt Nam quản lý; 8 Làng khác đã chuyển về địa phương.'),
    cat: ['housing', 'consult'],
    kind: 'place', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Children who lost their parents, were abandoned or cannot live with their family, placed in one of the nine SOS Villages.',
      'Trẻ mồ côi, bị bỏ rơi hoặc không thể sống với gia đình, được nhận vào một trong 9 Làng trẻ em SOS.'),
    how: T('You do not apply yourself: children come to a village through the local authorities. If you already live there, talk to your SOS mother or the village director about school, a job or moving out.',
      'Bạn không tự nộp đơn: trẻ được nhận vào Làng qua chính quyền địa phương. Nếu bạn đang sống ở Làng, hãy nói với mẹ SOS hoặc giám đốc Làng về việc học, việc làm hay chuyện ra ở riêng.'),
    where: T('Điện Biên Phủ, Hải Phòng, Thanh Hóa, Đà Nẵng, Quy Nhơn (Gia Lai), Đà Lạt (Lâm Đồng), Gò Vấp (Ho Chi Minh City), Bến Tre (Vĩnh Long), Cà Mau.',
      'Điện Biên Phủ, Hải Phòng, Thanh Hóa, Đà Nẵng, Quy Nhơn (Gia Lai), Đà Lạt (Lâm Đồng), Gò Vấp (TP. Hồ Chí Minh), Bến Tre (Vĩnh Long), Cà Mau.'),
    docs: [],
    ask: [
      T('What support can I get after I turn 18?', 'Sau 18 tuổi mình còn được hỗ trợ gì?'),
      T('Can I move to the youth house when I am older?', 'Lớn hơn mình có được chuyển sang lưu xá thanh niên không?'),
      T('Will anything change for me because of the reorganisation in 2026?', 'Việc sắp xếp lại năm 2026 có làm thay đổi gì với mình không?')
    ],
    caution: T('SOS Vietnam is being reorganised. Eight villages (Vinh, Thái Bình, Việt Trì, Đồng Hới, Pleiku, Nha Trang, Hà Nội, Huế) were handed to local government by 30 June 2026, and talks on the other nine are going on. If your village was handed over, it is now run by the province: ask whether the rules for state social protection centres now apply to you. Ask your village what this means for you.',
      'SOS Việt Nam đang được sắp xếp lại. 8 Làng (Vinh, Thái Bình, Việt Trì, Đồng Hới, Pleiku, Nha Trang, Hà Nội, Huế) đã chuyển về địa phương trước 30/6/2026, 9 Làng còn lại đang được bàn tiếp. Nếu Làng của bạn đã chuyển giao, Làng nay do tỉnh, thành quản lý: hãy hỏi xem quy định của trung tâm bảo trợ xã hội Nhà nước có áp dụng cho bạn không. Hãy hỏi Làng của bạn xem việc này ảnh hưởng gì đến bạn.'),
    supporter: T('SOS Children\'s Villages Vietnam: 17 villages under the 1987 agreement between MOLISA and SOS Children\'s Villages International. Decision 735/QĐ-TTg (24 Apr 2026) approved the reorganisation; 8 villages handed over in full to local management by 30/6/2026. For the remaining 9, the Ministry of Health and SOS International continue to discuss the arrangement (SOS open letter, 18 Nov 2026). The 10 Hermann Gmeiner schools, 14 SOS kindergartens and the Việt Trì vocational school were transferred to local management in June 2026. National office: Ngõ 59 Phạm Văn Đồng, phường Phú Diễn, Hà Nội, tel. +84 24 3764 4019, office@sosvietnam.org.',
      'Làng trẻ em SOS Việt Nam: 17 Làng theo Hiệp định năm 1987 giữa Bộ LĐ-TB&XH và SOS Quốc tế. Quyết định 735/QĐ-TTg ngày 24/4/2026 phê duyệt phương án sắp xếp; 08 Làng bàn giao nguyên trạng về địa phương, hoàn thành trước 30/6/2026. Với 09 Làng còn lại, Bộ Y tế và SOS Quốc tế tiếp tục thảo luận phương án (Thư ngỏ của Văn phòng SOS Việt Nam, 18/11/2026). 10 trường PT Hermann Gmeiner, 14 trường mầm non SOS và Trường Trung cấp nghề Hermann Gmeiner Việt Trì đã chuyển giao về địa phương trong tháng 6/2026. Văn phòng quốc gia: Ngõ 59 Phạm Văn Đồng, phường Phú Diễn, Hà Nội, ĐT +84 24 3764 4019, office@sosvietnam.org.'),
    effort: 'low',
    for: { stages: [], paths: [], care: ['jhome'], careOnly: true, age: { min: null, max: null }, areas: SOS_AREAS },
    deadline: ALWAYS,
    contact: { phone: '024 3764 4019', phoneLabel: T('SOS Vietnam national office, Hanoi', 'Văn phòng quốc gia SOS Việt Nam, Hà Nội'), line: null, chat: null,
      web: SOS_URL, hours: null, zalo: null, facebook: 'https://www.facebook.com/soschildrensvillagesVietnam/' },
    locations: SOS_LOCS,
    source: src(SOS, SOS_URL),
    sources2: [{ org: SOS + ' – Thư ngỏ 18/11/2026', url: SOS_LETTER }, { org: SOS + ' – Thông báo điều chuyển đỡ đầu 08 Làng', url: SOS_HANDOVER }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-sos-youth-house',
    name: T('SOS youth house (boys from 14)', 'Lưu xá thanh niên SOS (cho bạn nam từ 14 tuổi)'),
    hook: T('I am a boy of 14 or older in an SOS Village and want more independence', 'Mình là con trai từ 14 tuổi ở Làng SOS và muốn tự lập hơn'),
    summary: T(
      'From about 14, boys move from their SOS family house to the village youth house. There you learn to live more on your own, with staff close by, while you keep studying.',
      'Từ khoảng 14 tuổi, các bạn nam chuyển từ nhà gia đình SOS sang lưu xá thanh niên của Làng. Ở đó bạn tập sống tự lập hơn, có người lớn ở gần, và vẫn tiếp tục đi học.'),
    cat: ['housing', 'education'],
    kind: 'place', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Boys aged 14 and over from the SOS Village. Some youth houses (for example Bến Tre and Đà Nẵng) also take students from poor families in the province who have an SOS scholarship.',
      'Các bạn nam từ 14 tuổi trở lên của Làng SOS. Một số lưu xá (ví dụ Bến Tre, Đà Nẵng) còn nhận học sinh nhà nghèo trong tỉnh có học bổng SOS.'),
    how: T('Your village decides the move with you. Tell your SOS mother or the youth house staff what you want to study or which job you want.',
      'Làng sẽ cùng bạn quyết định việc chuyển sang. Hãy nói với mẹ SOS hoặc cô chú ở lưu xá bạn muốn học gì, làm nghề gì.'),
    where: T('The youth house of your SOS Village (each of the nine villages has one).', 'Lưu xá thanh niên của Làng SOS nơi bạn sống (mỗi Làng có một lưu xá).'),
    docs: [],
    ask: [
      T('How long can I stay in the youth house?', 'Mình được ở lưu xá đến khi nào?'),
      T('Can the village help me with vocational school or university costs?', 'Làng có hỗ trợ tiền học nghề hoặc đại học không?')
    ],
    caution: T('Each village sets its own rules and age limit. The 2026 reorganisation may change things — ask your village.',
      'Mỗi Làng có quy định và giới hạn tuổi riêng. Việc sắp xếp lại năm 2026 có thể làm thay đổi một số điều — hãy hỏi Làng của bạn.'),
    supporter: T('Per sosvietnam.org: each village has 12–18 family houses and one youth house; the youth house is for boys from 14 who move out of the family houses and live semi-independently under the guidance of staff. Youth house details on the village pages (e.g. Hải Phòng: built 2000, 23 places; Bến Tre: 56 young people, 32 of them poor students on scholarship; Đà Nẵng: 21 from the village + 11 from poor families). Figures on these pages may be older than 2026.',
      'Theo sosvietnam.org: mỗi Làng có 12–18 nhà gia đình và 1 lưu xá thanh niên dành cho trẻ trai từ 14 tuổi chuyển sang sống tự lập dưới sự bảo ban của các cậu (cán bộ). Chi tiết theo trang từng Làng (Hải Phòng: xây năm 2000, 23 chỗ; Bến Tre: 56 thanh niên, trong đó 32 học sinh nghèo nhận học bổng; Đà Nẵng: 21 thanh niên của Làng + 11 em gia đình nghèo). Số liệu trên trang có thể cũ hơn năm 2026.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'nohs'], paths: [], care: ['jhome'], careOnly: true, age: { min: 14, max: null }, areas: SOS_AREAS },
    deadline: ALWAYS,
    contact: { phone: '024 3764 4019', phoneLabel: T('SOS Vietnam national office, Hanoi', 'Văn phòng quốc gia SOS Việt Nam, Hà Nội'), line: null, chat: null,
      web: SOS_URL, hours: null, zalo: null, facebook: 'https://www.facebook.com/soschildrensvillagesVietnam/' },
    locations: SOS_LOCS,
    source: src(SOS, SOS_URL),
    sources2: [{ org: SOS + ' – Làng Hải Phòng', url: SOS_V + 'hai-phong' }, { org: SOS + ' – Làng Bến Tre', url: SOS_V + 'bentre' },
      { org: SOS + ' – Làng Đà Nẵng', url: 'https://sosvietnam.org/villages/da-nang' }, { org: SOS + ' – Nơi chúng tôi giúp đỡ', url: 'https://sosvietnam.org/noi-giup-do' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-sos-family-support',
    name: T('SOS support for children living with relatives', 'Chương trình SOS hỗ trợ trẻ sống với người thân'),
    hook: T('I live with my grandparents or relatives and money for school is tight', 'Mình sống với ông bà, họ hàng và nhà không đủ tiền cho mình đi học'),
    summary: T(
      'Near the SOS Villages, SOS runs family-strengthening and kinship-care programmes. They help orphans and children from very poor families stay with their relatives and keep going to school.',
      'Quanh các Làng SOS, SOS có chương trình tăng cường gia đình và chăm sóc dựa vào người thân. Chương trình giúp trẻ mồ côi, trẻ nhà rất khó khăn được ở lại với người thân và tiếp tục đi học.'),
    cat: ['money', 'education'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Orphans who still live with a relative, and children from struggling families, in the communities around an SOS Village.',
      'Trẻ mồ côi đang sống với người thân còn lại, và trẻ ở gia đình khó khăn, trong cộng đồng quanh các Làng SOS.'),
    how: T('Ask your commune or ward social worker, or call the SOS Village in your province and ask about the family-strengthening programme (chương trình tăng cường gia đình).',
      'Hỏi cán bộ xã hội ở xã/phường, hoặc gọi Làng SOS trong tỉnh và hỏi về "chương trình tăng cường gia đình".'),
    where: T('Through the SOS Village in your province (see the map).', 'Qua Làng SOS trong tỉnh của bạn (xem bản đồ).'),
    docs: [],
    ask: [
      T('Does the family-strengthening programme cover my commune?', 'Chương trình tăng cường gia đình có ở xã/phường mình không?'),
      T('What kind of help can my family get: money, school costs, visits?', 'Gia đình mình có thể nhận hỗ trợ gì: tiền, chi phí học, thăm hỏi?')
    ],
    caution: T('Places are limited and each village chooses families in its own area. Details of the help are not published.',
      'Số suất có hạn và mỗi Làng chọn gia đình trong khu vực của mình. Mức hỗ trợ cụ thể không được công bố.'),
    supporter: T('sosvietnam.org (2026): "Làng trẻ em SOS tiếp tục triển khai các chương trình hỗ trợ cộng đồng như chương trình tăng cường gia đình, chương trình chăm sóc dựa vào người thân." Village pages describe kinship-care support (e.g. Cà Mau since 2009: financial support to relatives raising orphans; Bến Tre, Đà Lạt, Đà Nẵng since 2005). Amounts not published.',
      'sosvietnam.org (2026): "Làng trẻ em SOS tiếp tục triển khai các chương trình hỗ trợ cộng đồng như chương trình tăng cường gia đình, chương trình chăm sóc dựa vào người thân." Trang từng Làng mô tả hỗ trợ thân nhân nuôi trẻ mồ côi (Cà Mau từ 2009: hỗ trợ tài chính cho thân nhân; Bến Tre, Đà Lạt, Đà Nẵng từ 2005). Mức hỗ trợ không công bố.'),
    effort: 'mid',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'nohs'], paths: [], care: ['foster', 'other'], careOnly: false, age: { min: null, max: null }, areas: SOS_AREAS },
    deadline: ALWAYS,
    contact: { phone: '024 3764 4019', phoneLabel: T('SOS Vietnam national office, Hanoi', 'Văn phòng quốc gia SOS Việt Nam, Hà Nội'), line: null, chat: null,
      web: SOS_URL, hours: null, zalo: null, facebook: 'https://www.facebook.com/soschildrensvillagesVietnam/' },
    locations: SOS_LOCS,
    source: src(SOS, SOS_URL),
    sources2: [{ org: SOS + ' – Làng Cà Mau', url: SOS_V + 'ca-mau' }, { org: SOS + ' – Làng Đà Lạt', url: SOS_V + 'sos-da-lat' }],
    verifiedBy: BY
  },

  /* =============================== Blue Dragon =============================== */

  {
    id: 'vn-ngo-bluedragon-rescue',
    name: T('Blue Dragon: rescue from trafficking and forced work', 'Rồng Xanh: giải cứu khỏi mua bán người, lao động cưỡng bức'),
    hook: T('Someone I know was tricked into a job and cannot get away', 'Người mình quen bị lừa đi làm và không thoát ra được'),
    summary: T(
      'Blue Dragon helps Vietnamese people who were trafficked — into sex work, forced labour or online scam centres — in Vietnam and nearby countries. After the rescue they help you get home, heal and start again.',
      'Rồng Xanh giúp người Việt bị mua bán — bị ép bán dâm, lao động cưỡng bức hay bị giữ ở các trung tâm lừa đảo trực tuyến — ở Việt Nam và các nước lân cận. Sau giải cứu, họ giúp bạn về nhà, hồi phục và làm lại.'),
    cat: ['consult', 'housing'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Anyone from Vietnam who has been trafficked or forced to work. The work is focused on children, but there is no age limit for rescue.',
      'Bất kỳ người Việt nào bị mua bán hoặc bị ép làm việc. Rồng Xanh tập trung vào trẻ em nhưng không giới hạn tuổi khi giải cứu.'),
    how: T('Email info@bdcf.org with what happened and where. Blue Dragon reads every report and decides whether to help directly, give advice or pass it to another agency.',
      'Gửi email tới info@bdcf.org kể chuyện gì đã xảy ra và ở đâu. Rồng Xanh xem từng tin báo và quyết định sẽ trực tiếp giúp, tư vấn hay chuyển cho cơ quan khác.'),
    where: T('By email; the head office is in Hanoi.', 'Qua email; văn phòng chính ở Hà Nội.'),
    docs: [],
    ask: [
      T('My friend is being held abroad. What information do you need from me?', 'Bạn mình đang bị giữ ở nước ngoài. Mình cần gửi cho các anh chị thông tin gì?'),
      T('After coming home, can I get counselling and help to find work?', 'Về nước rồi, mình có được tư vấn tâm lý và giúp tìm việc không?')
    ],
    caution: T('Blue Dragon\'s phone and email are not watched 24/7. If someone is in danger right now, call 113 (police) or 111 (child helpline).',
      'Điện thoại và email của Rồng Xanh không trực 24/7. Nếu ai đó đang gặp nguy hiểm ngay lúc này, hãy gọi 113 (công an) hoặc 111 (Tổng đài bảo vệ trẻ em).'),
    supporter: T('Blue Dragon: non-combative rescues, never pays traffickers; focus on Vietnamese nationals in Vietnam and neighbouring countries (sexual slavery, forced labour, forced online scamming); family reunification, in-house social work and psychology, welfare (emergency shelter, cash, food), and legal representation for victims. Reports: info@bdcf.org; safeguarding concerns: childprotection@bdcf.org. Postal: PO Box 297, International Post Office, Hanoi.',
      'Rồng Xanh: giải cứu không dùng vũ lực, không trả tiền cho kẻ buôn người; tập trung vào người Việt ở Việt Nam và các nước lân cận (bóc lột tình dục, lao động cưỡng bức, bị ép lừa đảo trực tuyến); đoàn tụ gia đình, công tác xã hội và tâm lý, hỗ trợ khẩn cấp (chỗ ở tạm, tiền, thức ăn) và đại diện pháp lý cho nạn nhân. Báo tin: info@bdcf.org; lo ngại về bảo vệ trẻ em: childprotection@bdcf.org. Hòm thư: PO Box 297, Bưu điện Quốc tế, Hà Nội.'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: BD_CONTACT_OBJ,
    locations: [],
    source: src(BD, BD_CRISIS),
    sources2: [{ org: BD, url: BD_CONTACT }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-bluedragon-street',
    name: T('Blue Dragon: help for young people living on the street', 'Rồng Xanh: hỗ trợ bạn trẻ đang sống ngoài đường'),
    hook: T('I am sleeping on the street in Hanoi or Saigon', 'Mình đang phải ngủ ngoài đường ở Hà Nội hoặc Sài Gòn'),
    summary: T(
      'Blue Dragon\'s outreach team goes out day and night in Hanoi and Ho Chi Minh City. They offer food, an emergency place to sleep and someone to talk to, then help you plan what comes next.',
      'Nhóm công tác xã hội của Rồng Xanh đi tìm các bạn ngoài đường cả ngày lẫn đêm ở Hà Nội và TP. Hồ Chí Minh. Họ cho bạn đồ ăn, chỗ ngủ tạm và người để trò chuyện, rồi cùng bạn tính bước tiếp theo.'),
    cat: ['housing', 'consult'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Children, young people and families sleeping rough in Hanoi or Ho Chi Minh City.', 'Trẻ em, bạn trẻ và gia đình đang ngủ ngoài đường ở Hà Nội hoặc TP. Hồ Chí Minh.'),
    how: T('Email info@bdcf.org or call the Hanoi office and say where you are. You can also tell an outreach worker you meet on the street.',
      'Gửi email info@bdcf.org hoặc gọi văn phòng Hà Nội và nói bạn đang ở đâu. Bạn cũng có thể nói với nhân viên Rồng Xanh khi gặp ngoài đường.'),
    where: T('On the streets of Hanoi and Ho Chi Minh City.', 'Trên đường phố Hà Nội và TP. Hồ Chí Minh.'),
    docs: [],
    ask: [
      T('Is there somewhere safe I can sleep tonight?', 'Tối nay có chỗ nào an toàn cho mình ngủ không?'),
      T('Can you help me go back to school or find work?', 'Anh chị có giúp mình đi học lại hoặc tìm việc không?')
    ],
    caution: T('Not a 24/7 emergency line. In danger, call 113; if you are under 16, you can also call 111.',
      'Đây không phải đường dây khẩn cấp 24/7. Khi gặp nguy hiểm hãy gọi 113; nếu bạn dưới 16 tuổi, bạn cũng có thể gọi 111.'),
    supporter: T('Blue Dragon street outreach (Hanoi, HCMC): immediate care incl. food, emergency shelter, counselling; then longer-term support (education, training, family reunification). Welfare can include emergency shelter, cash and food.',
      'Công tác tiếp cận đường phố của Rồng Xanh (Hà Nội, TP.HCM): chăm sóc ngay gồm đồ ăn, chỗ ở khẩn cấp, tư vấn; sau đó hỗ trợ lâu dài (học tập, đào tạo, đoàn tụ gia đình). Hỗ trợ phúc lợi có thể gồm chỗ ở khẩn cấp, tiền mặt, thực phẩm.'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: ['01', '79'] },
    deadline: ALWAYS,
    contact: BD_CONTACT_OBJ,
    locations: [],
    source: src(BD, BD_CRISIS),
    sources2: [{ org: BD, url: BD_CONTACT }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-bluedragon-school-work',
    name: T('Blue Dragon: school support, training and jobs', 'Rồng Xanh: hỗ trợ đi học, học nghề và tìm việc'),
    hook: T('I want to keep studying or find a safe job, but I have no one to help', 'Mình muốn học tiếp hoặc tìm việc an toàn nhưng không có ai giúp'),
    summary: T(
      'Blue Dragon gives scholarships and tuition support from preschool to university, career advice, vocational training and help to find and keep a job. They also teach how to spot fake job offers.',
      'Rồng Xanh cấp học bổng, hỗ trợ học phí từ mầm non đến đại học, tư vấn nghề nghiệp, học nghề và giúp bạn tìm được việc, giữ được việc. Họ còn dạy cách nhận ra lời mời làm việc lừa đảo.'),
    cat: ['education', 'work', 'money'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Children and young people Blue Dragon works with: rescued young people, street-connected youth and children at risk of dropping out, including in remote ethnic-minority communities.',
      'Trẻ em và bạn trẻ mà Rồng Xanh đang đồng hành: bạn được giải cứu, bạn từng sống ngoài đường và trẻ có nguy cơ bỏ học, kể cả ở vùng dân tộc thiểu số xa xôi.'),
    how: T('There is no open application form. Contact Blue Dragon by email or phone and explain your situation; their social workers decide case by case.',
      'Không có đơn đăng ký mở. Hãy liên hệ Rồng Xanh qua email hoặc điện thoại và kể hoàn cảnh của bạn; nhân viên xã hội sẽ xem xét từng trường hợp.'),
    where: T('Hanoi office; programmes in cities and remote communities.', 'Văn phòng Hà Nội; chương trình ở thành phố và vùng xa.'),
    docs: [],
    ask: [
      T('Can you help with my school fees or a vocational course?', 'Anh chị có thể giúp tiền học hoặc khóa học nghề cho mình không?'),
      T('Can you check whether this job offer is safe?', 'Anh chị xem giúp lời mời làm việc này có an toàn không?')
    ],
    caution: T('Help depends on Blue Dragon\'s own assessment and budget; amounts are not published.', 'Việc hỗ trợ tùy đánh giá và kinh phí của Rồng Xanh; mức hỗ trợ không công bố.'),
    supporter: T('Per bluedragon.org (Protecting children and families): scholarships and tuition support from preschool to tertiary; back-to-school work in remote ethnic communities; career counselling, vocational training, tertiary scholarships, life skills; practical help to find and stay in employment; cyber-safety training on screening job offers.',
      'Theo bluedragon.org (Protecting children and families): học bổng, hỗ trợ học phí từ mầm non đến đại học; đưa trẻ vùng dân tộc thiểu số trở lại trường; tư vấn hướng nghiệp, đào tạo nghề, học bổng đại học, kỹ năng sống; hỗ trợ tìm và duy trì việc làm; đào tạo an toàn mạng, cách sàng lọc lời mời tuyển dụng.'),
    effort: 'mid',
    for: { stages: [], paths: ['hs', 'study', 'work', 'unsure'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: BD_CONTACT_OBJ,
    locations: [],
    source: src(BD, BD_PROTECT),
    sources2: [{ org: BD, url: BD_CONTACT }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-bluedragon-legal',
    name: T('Blue Dragon: lawyers and legal papers', 'Rồng Xanh: luật sư và giấy tờ pháp lý'),
    hook: T('I have no birth certificate, or I was abused and need a lawyer', 'Mình không có giấy khai sinh, hoặc mình bị xâm hại và cần luật sư'),
    summary: T(
      'Blue Dragon\'s lawyers and social workers help children and families get legal papers such as birth certificates. They also represent victims of sexual abuse and trafficking, and children in trouble with the law.',
      'Luật sư và nhân viên xã hội của Rồng Xanh giúp trẻ em và gia đình làm giấy tờ như giấy khai sinh. Họ còn đại diện cho nạn nhân bị xâm hại tình dục, bị mua bán và trẻ em vi phạm pháp luật.'),
    cat: ['procedures', 'consult'],
    kind: 'consult', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Children and families without legal papers; victims of child sexual abuse or trafficking; children in conflict with the law.',
      'Trẻ em và gia đình chưa có giấy tờ; nạn nhân bị xâm hại tình dục trẻ em hoặc bị mua bán; trẻ em vi phạm pháp luật.'),
    how: T('Email info@bdcf.org and explain the problem. Blue Dragon decides whether it can take the case.', 'Gửi email tới info@bdcf.org kể vấn đề. Rồng Xanh sẽ cho biết có nhận hỗ trợ được không.'),
    where: T('By email; head office in Hanoi.', 'Qua email; văn phòng chính ở Hà Nội.'),
    docs: [],
    ask: [
      T('I do not have a birth certificate. Can you help me register?', 'Mình chưa có giấy khai sinh. Anh chị giúp mình đăng ký được không?'),
      T('Can a lawyer come with me to the police or court?', 'Có luật sư đi cùng mình đến công an hoặc tòa án được không?')
    ],
    caution: T('The state also gives free legal aid (trợ giúp pháp lý) to children and other groups — ask at your province\'s legal aid centre too.',
      'Nhà nước cũng có trợ giúp pháp lý miễn phí cho trẻ em và một số nhóm khác — bạn có thể hỏi thêm Trung tâm trợ giúp pháp lý của tỉnh.'),
    supporter: T('Blue Dragon legal team: legal representation for victims of child sexual assault, human trafficking and children in conflict with the law; help registering necessary legal papers (e.g. birth certificates) and rights training.',
      'Nhóm pháp lý Rồng Xanh: đại diện pháp lý cho nạn nhân bị xâm hại tình dục trẻ em, mua bán người và trẻ em vi phạm pháp luật; hỗ trợ đăng ký giấy tờ cần thiết (như giấy khai sinh) và tập huấn về quyền.'),
    effort: 'mid',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: BD_CONTACT_OBJ,
    locations: [],
    source: src(BD, BD_CRISIS),
    sources2: [{ org: BD, url: BD_PROTECT }],
    verifiedBy: BY
  },

  /* =============================== Training and jobs =============================== */

  {
    id: 'vn-ngo-koto',
    name: T('KOTO: free 2-year hospitality training with a place to live', 'KOTO: học nghề nhà hàng – khách sạn 2 năm miễn phí, có chỗ ở'),
    hook: T('I am 18–24 and want a real job in a kitchen or hotel', 'Mình 18–24 tuổi và muốn có nghề thật trong bếp hay khách sạn'),
    summary: T(
      'KOTO gives young people aged 18–24 a full 2-year scholarship in cooking or hotel and restaurant service, plus English, life skills and computer skills. You live and eat at KOTO\'s dorm for free, do internships, and get help into a job.',
      'KOTO cấp học bổng toàn phần 2 năm cho bạn trẻ 18–24 tuổi học nấu ăn hoặc nghiệp vụ nhà hàng – khách sạn, kèm tiếng Anh, kỹ năng sống và tin học. Bạn được ăn ở miễn phí tại ký túc xá, đi thực tập và được hỗ trợ có việc làm.'),
    cat: ['work', 'education', 'housing'],
    kind: 'service', basis: 'npo', right: false,
    amount: T('Free: 2-year course, dorm, meals and health care', 'Miễn phí: khóa học 2 năm, chỗ ở, ăn uống và chăm sóc sức khỏe'),
    repay: 'none',
    who: T('Young people aged 18–24 without hospitality training, especially from hard backgrounds or remote areas.',
      'Bạn trẻ 18–24 tuổi chưa học nghề nhà hàng – khách sạn, ưu tiên bạn có hoàn cảnh khó khăn hoặc ở vùng xa.'),
    how: T('Fill in KOTO\'s online form, then come to an interview. Applications are open all year; courses start in May, August and November. Call or Zalo 0866 564 468 or email tuyensinh@koto.com.au.',
      'Điền mẫu đơn trực tuyến của KOTO rồi đi phỏng vấn. Nhận hồ sơ quanh năm; khai giảng tháng 5, tháng 8 và tháng 11. Gọi hoặc nhắn Zalo 0866 564 468, hoặc email tuyensinh@koto.com.au.'),
    where: T('KOTO Training Centre, Tiên Du commune, Bắc Ninh.', 'Trung tâm Dạy nghề Nhân đạo KOTO, xã Tiên Du, Bắc Ninh.'),
    docs: [],
    ask: [
      T('When is the next intake and when should I apply?', 'Đợt tuyển tiếp theo là khi nào, mình nên nộp hồ sơ lúc nào?'),
      T('Can I choose cooking or hotel service?', 'Mình được chọn học nấu ăn hay nghiệp vụ nhà hàng – khách sạn?')
    ],
    caution: T('About 50 places per intake. It is a 2-year full-time course, so plan how you will manage before you start.',
      'Mỗi đợt khoảng 50 suất. Đây là khóa học toàn thời gian 2 năm, nên hãy tính trước việc sắp xếp cuộc sống.'),
    supporter: T('KOTO (Know One, Teach One), Vietnam\'s first social enterprise for at-risk youth. Become-a-trainee page: age 18–24; 3 intakes/year (May, Aug, Nov), 50 places each; applications year-round; full 2-year scholarship: Commercial Cookery or Hospitality Operations (1,200+ hours, internationally accredited), 420 h English, 420 h life skills, 250 h computer skills; free dorm and meals, health care, internships at top hotels, guaranteed job placement, alumni network. Recruitment: Mr Cao Trí Thành, 0866 564 468 (Zalo/call/SMS), tuyensinh@koto.com.au. News posts dated 2026 on koto.com.au.',
      'KOTO (Know One, Teach One) – doanh nghiệp xã hội đầu tiên của Việt Nam cho thanh niên yếu thế. Trang tuyển học viên: 18–24 tuổi; 3 đợt/năm (tháng 5, 8, 11), mỗi đợt 50 suất; nhận hồ sơ quanh năm; học bổng toàn phần 2 năm: Nấu ăn thương mại hoặc Nghiệp vụ nhà hàng khách sạn (trên 1.200 giờ, giáo trình quốc tế), 420 giờ tiếng Anh, 420 giờ kỹ năng sống, 250 giờ tin học; ăn ở miễn phí tại KTX, chăm sóc sức khỏe, thực tập tại khách sạn lớn, đảm bảo việc làm sau tốt nghiệp. Tuyển sinh: anh Cao Trí Thành, 0866 564 468 (Zalo/gọi/SMS), tuyensinh@koto.com.au.'),
    effort: 'mid',
    for: { stages: [], paths: ['study', 'work', 'unsure'], care: [], careOnly: false, age: { min: 18, max: 24 }, areas: [] },
    deadline: { en: 'Applications all year; courses start in May, August and November.', vi: 'Nhận hồ sơ quanh năm; khai giảng tháng 5, 8 và 11.', leaveMonths: -6, months: null, always: true },
    contact: { phone: '0866 564 468', phoneLabel: T('KOTO trainee recruitment (call, SMS or Zalo)', 'Tuyển sinh KOTO (gọi, SMS hoặc Zalo)'), line: null, chat: null,
      web: 'https://koto.com.au/koto-foundation/become-a-trainee', hours: null, zalo: null, facebook: 'https://www.facebook.com/know.one.teach.one' },
    locations: [loc('Trung tâm Dạy nghề Nhân đạo KOTO', '24', 'Xã Tiên Du, Bắc Ninh', null, null, '0866 564 468', null,
      T('Exact address not published; ask when you apply.', 'Địa chỉ cụ thể không công bố; hỏi khi nộp hồ sơ.'))],
    source: src('KOTO', 'https://koto.com.au/koto-foundation/become-a-trainee'),
    sources2: [{ org: 'KOTO – News', url: 'https://koto.com.au/news-media' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-hoasua',
    name: T('Hoa Sữa School: free vocational training for young people in hardship', 'Trường Hoa Sữa: học nghề miễn phí cho thanh niên khó khăn'),
    hook: T('I want to learn to cook or work in a hotel, but I cannot pay', 'Mình muốn học nấu ăn, làm khách sạn nhưng không có tiền học'),
    summary: T(
      'Hoa Sữa is a vocational school in Hanoi for cooking, baking, restaurant and hotel work. Young people in hardship study for free, with meals, a place to stay and help to find a job.',
      'Hoa Sữa là trường trung cấp nghề ở Hà Nội, dạy nấu ăn, làm bánh, phục vụ nhà hàng – khách sạn. Thanh niên có hoàn cảnh khó khăn được học miễn phí, có ăn, có chỗ ở và được giới thiệu việc làm.'),
    cat: ['education', 'work', 'housing'],
    kind: 'service', basis: 'npo', right: false,
    amount: T('Free for young people in hardship: training, meals, housing and job referral', 'Miễn phí cho thanh niên yếu thế: đào tạo, ăn, ở và giới thiệu việc làm'),
    repay: 'none',
    who: T('Young people who finished lower or upper secondary school. Training, food and housing are free for young people in hardship (thanh niên yếu thế).',
      'Bạn đã học xong THCS hoặc THPT. Thanh niên yếu thế được miễn phí đào tạo, ăn và ở.'),
    how: T('Call the school or come to the office and ask about the free place for young people in hardship. The school published its 2026 admissions notice in January 2026.',
      'Gọi điện hoặc đến văn phòng trường, hỏi về suất học miễn phí cho thanh niên yếu thế. Trường đã ra thông báo tuyển sinh năm 2026 vào tháng 1/2026.'),
    where: T('1118 Nguyễn Khoái, Hanoi.', 'Số 1118 Nguyễn Khoái, Hà Nội.'),
    docs: [],
    ask: [
      T('I grew up in a centre / with relatives. Can I get a free place?', 'Mình lớn lên ở trung tâm / với họ hàng. Mình có được học miễn phí không?'),
      T('How long is the course if I only finished grade 9?', 'Nếu mình mới học xong lớp 9 thì khóa học kéo dài bao lâu?')
    ],
    caution: T('Who counts as "in hardship" is decided by the school — ask what papers they need.', 'Thế nào là "yếu thế" do trường xét — hãy hỏi trường cần những giấy tờ gì.'),
    supporter: T('Trường Trung cấp Kinh tế – Du lịch Hoa Sữa (since 2018 under the Hanoi labour department, per the school). Site: "Thanh niên yếu thế được miễn phí (Đào tạo + Ăn + Ở + Giới thiệu việc làm)"; trung cấp 1–1.5 years after THPT, 1.5–2 years after THCS; on-the-job training at partner restaurants/hotels. Admissions notice 2026 dated 21/01/2026. Contacts: 024 3643 4731, 0904 724 968 (Mr Thanh), 0987 499 786 (Ms Thuy), Hoasuaschool@gmail.com.',
      'Trường Trung cấp Kinh tế – Du lịch Hoa Sữa (từ 2018 chuyển cơ quan chủ quản sang Sở LĐ-TB&XH Hà Nội, theo trang trường). Trang trường: "Thanh niên yếu thế được miễn phí (Đào tạo + Ăn + Ở + Giới thiệu việc làm)"; hệ trung cấp 1–1,5 năm (tốt nghiệp THPT), 1,5–2 năm (tốt nghiệp THCS); thực hành tại doanh nghiệp đối tác. Thông báo tuyển sinh 2026 đăng ngày 21/01/2026. Liên hệ: 024 3643 4731, 0904 724 968 (thầy Thanh), 0987 499 786 (cô Thủy), Hoasuaschool@gmail.com.'),
    effort: 'mid',
    for: { stages: ['jhs3', 'hs12', 'hs3', 'left0', 'left1', 'nohs'], paths: ['hs', 'study', 'work', 'unsure'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: { en: 'Admissions are announced each year (2026 notice: January).', vi: 'Trường thông báo tuyển sinh hằng năm (năm 2026: tháng 1).', leaveMonths: -6, months: null, always: true },
    contact: HS_CONTACT,
    locations: HS_LOC,
    source: src(HS, 'https://hoasuaschool.edu.vn/truong-tc-kinh-te-du-lich-hoa-sua-thong-bao-tuyen-sinh-nam-2026'),
    sources2: [{ org: HS, url: 'https://hoasuaschool.edu.vn/nhung-dieu-can-biet-ve-thong-tin-tuyen-sinh-1' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-hoasua-disability',
    name: T('Hoa Sữa: free training for deaf young people and those with disabilities', 'Hoa Sữa: học nghề miễn phí cho bạn khiếm thính, khuyết tật'),
    hook: T('I am deaf or have a disability and want a trade', 'Mình khiếm thính hoặc khuyết tật và muốn có một nghề'),
    summary: T(
      'Hoa Sữa\'s centre for people with disabilities teaches sewing, and baking for deaf students and students with mild autism, for free. After the course the school helps you find a job.',
      'Trung tâm dành cho người khuyết tật của trường Hoa Sữa dạy may, và dạy làm bánh cho bạn khiếm thính, tự kỷ nhẹ, miễn phí. Học xong, trường giới thiệu bạn đi làm.'),
    cat: ['education', 'work'],
    kind: 'service', basis: 'npo', right: false,
    amount: T('Free training and job referral', 'Học miễn phí và được giới thiệu việc làm'),
    repay: 'none',
    who: T('Deaf young people, young people with mild physical disabilities, and (in the baking pilot) young people with mild autism.',
      'Bạn khiếm thính, khuyết tật vận động nhẹ, và (lớp làm bánh thí điểm) bạn tự kỷ nhẹ.'),
    how: T('Call the school and ask about the centre for people with disabilities (trung tâm dành cho người khuyết tật).', 'Gọi cho trường và hỏi về "trung tâm dành cho người khuyết tật".'),
    where: T('Hoa Sữa School, 1118 Nguyễn Khoái, Hanoi.', 'Trường Hoa Sữa, số 1118 Nguyễn Khoái, Hà Nội.'),
    docs: [],
    ask: [
      T('Is there a sign-language teacher?', 'Lớp có giáo viên dùng ngôn ngữ ký hiệu không?'),
      T('Where have past students found work?', 'Các bạn học trước đã đi làm ở đâu?')
    ],
    caution: null,
    supporter: T('Hoa Sữa centre for people with disabilities, founded 1997: "Đào tạo và giới thiệu việc làm miễn phí" for deaf students and those with mild motor disabilities (sewing); baking course 18 months (pilot for deaf students and mild autism); model "Đào tạo – Thực hành – Thực hành lại"; after graduating, placement at partner workshops with a promised wage of 3,500,000–4,000,000 đ/month (sewing).',
      'Trung tâm dành cho người khuyết tật trực thuộc trường Hoa Sữa, thành lập 1997: "Đào tạo và giới thiệu việc làm miễn phí" cho học sinh khiếm thính, khuyết tật vận động nhẹ (nghề May); nghề Bánh mỳ 18 tháng (thí điểm cho học sinh khiếm thính, tự kỷ thể nhẹ); mô hình "Đào tạo – Thực hành – Thực hành lại"; sau tốt nghiệp giới thiệu việc làm, lương cam kết 3.500.000–4.000.000 đ/tháng (nghề May).'),
    effort: 'mid',
    for: { stages: ['jhs3', 'hs12', 'hs3', 'left0', 'left1', 'nohs'], paths: ['hs', 'study', 'work', 'unsure'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: HS_CONTACT,
    locations: HS_LOC,
    source: src(HS, 'https://hoasuaschool.edu.vn/khuyet-tat-tu-ky'),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-pnv',
    name: T('Passerelles Numériques: free 3-year IT training in Da Nang', 'Passerelles Numériques: học CNTT 3 năm miễn phí tại Đà Nẵng'),
    hook: T('I like computers and want to become a programmer', 'Mình thích máy tính và muốn làm lập trình viên'),
    summary: T(
      'PNV trains young people from poor families for 3 years in web development, mobile development or software testing, with a college degree. Housing, food and health care are covered while you study.',
      'PNV đào tạo 3 năm cho bạn trẻ nhà nghèo về lập trình web, lập trình di động hoặc kiểm thử phần mềm, có bằng cao đẳng. Trong thời gian học, bạn được lo chỗ ở, ăn uống và chăm sóc sức khỏe.'),
    cat: ['education', 'work', 'housing'],
    kind: 'service', basis: 'npo', right: false,
    amount: T('Training plus housing, food and health care covered', 'Miễn phí học, được lo chỗ ở, ăn uống và y tế'),
    repay: 'none',
    who: T('Young people from disadvantaged families, mostly from remote and poor areas across Vietnam (about half from ethnic minorities). About 55 students are chosen each year.',
      'Bạn trẻ từ gia đình khó khăn, phần lớn ở vùng xa, vùng nghèo trên cả nước (khoảng một nửa là người dân tộc thiểu số). Mỗi năm chọn khoảng 55 bạn.'),
    how: T('Selection runs from December to August each year: information session, written test (English, logic, maths, about 3 hours), a home visit, then a selection committee. PNV works with partner high schools and NGOs, so ask your school or call PNV.',
      'Tuyển chọn từ tháng 12 đến tháng 8 hằng năm: buổi giới thiệu, bài thi viết (tiếng Anh, logic, toán, khoảng 3 giờ), thăm gia đình, rồi hội đồng xét chọn. PNV làm việc với trường THPT và tổ chức đối tác, nên hãy hỏi trường hoặc gọi PNV.'),
    where: T('PNV training centre, Da Nang.', 'Trung tâm PNV, Đà Nẵng.'),
    docs: [],
    ask: [
      T('Does PNV hold an information session in my province?', 'PNV có tổ chức buổi giới thiệu ở tỉnh mình không?'),
      T('I live in a social protection centre. How do you do the home visit?', 'Mình sống ở trung tâm bảo trợ xã hội. PNV thăm gia đình thế nào?')
    ],
    caution: T('Places are few and the test is real — start preparing English and maths early.', 'Số suất ít và có thi thật — hãy ôn tiếng Anh và toán sớm.'),
    supporter: T('Passerelles Numériques Vietnam (PNV): 3-year IT programme (Software Development & Testing: Web, Mobile, Automation Testing) with Da Nang Vocational Training College (partner since 2017); basic needs (housing, food, medical care, wellbeing) covered; ~55 students/year; 4-step selection Dec–Aug with home visits assessing housing, siblings, parents\' work, income per capita. Office: 4th floor, building B, 99 Tô Hiến Thành, Đà Nẵng; +84 236 3888 503; info.vietnam@passerellesnumeriques.org.',
      'Passerelles Numériques Việt Nam (PNV): chương trình CNTT 3 năm (Phát triển & Kiểm thử phần mềm: Web, Mobile, Kiểm thử tự động) liên kết Trường Cao đẳng Nghề Đà Nẵng (từ 2017); được lo nhu cầu cơ bản (ở, ăn, y tế); khoảng 55 sinh viên/năm; tuyển chọn 4 bước từ tháng 12 đến tháng 8, có thăm gia đình (nhà ở, số anh chị em, nghề cha mẹ, thu nhập bình quân). Văn phòng: tầng 4, nhà B, 99 Tô Hiến Thành, Đà Nẵng; +84 236 3888 503; info.vietnam@passerellesnumeriques.org.'),
    effort: 'high',
    for: { stages: STAGES_LATE, paths: ['study', 'work'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: { en: 'Selection runs December to August each year.', vi: 'Tuyển chọn từ tháng 12 đến tháng 8 hằng năm.', leaveMonths: -9, months: [12, 1, 2, 3, 4, 5, 6, 7, 8], always: false },
    contact: { phone: '+84 236 3888 503', phoneLabel: T('PNV office, Da Nang', 'Văn phòng PNV, Đà Nẵng'), line: null, chat: null,
      web: 'https://www.passerellesnumeriques.org/what-we-do/vietnam/', hours: null, zalo: null, facebook: 'https://www.facebook.com/passerelles.numeriques' },
    locations: [loc('Passerelles Numériques Việt Nam', '48', 'Tầng 4, nhà B, 99 Tô Hiến Thành, TP. Đà Nẵng', 16.060891, 108.24342, '+84 236 3888 503', null,
      T('Map point is the street.', 'Điểm trên bản đồ là con đường.'))],
    source: src('Passerelles Numériques', 'https://www.passerellesnumeriques.org/what-we-do/vietnam/'),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-streets',
    name: T('STREETS International: free cooking and hospitality training in Hội An', 'STREETS: học nấu ăn, nhà hàng – khách sạn miễn phí ở Hội An'),
    hook: T('I grew up in a shelter and want a career in hotels', 'Mình lớn lên ở trung tâm và muốn làm nghề khách sạn'),
    summary: T(
      'STREETS gives free culinary and hospitality training to disadvantaged young people — including orphans and young people from shelters — and to single mothers. Graduates have gone on to work in 5-star hotels and resorts.',
      'STREETS dạy miễn phí nghề nấu ăn và nhà hàng – khách sạn cho thanh thiếu niên khó khăn — kể cả trẻ mồ côi, bạn sống ở trung tâm tình thương — và mẹ đơn thân. Nhiều bạn tốt nghiệp đã làm ở khách sạn, khu nghỉ dưỡng 5 sao.'),
    cat: ['education', 'work'],
    kind: 'service', basis: 'npo', right: false,
    amount: T('Free training', 'Học miễn phí'),
    repay: 'none',
    who: T('Disadvantaged young people from across Vietnam: poor, orphaned, living in care centres, or who left school early to work; and single mothers.',
      'Thanh thiếu niên khó khăn trên cả nước: nhà nghèo, mồ côi, sống ở trung tâm tình thương, phải bỏ học sớm để mưu sinh; và mẹ đơn thân.'),
    how: T('Email info@streetsinternational.org to ask about the next intake. There is an interview.', 'Gửi email tới info@streetsinternational.org để hỏi đợt tuyển tiếp theo. Có vòng phỏng vấn.'),
    where: T('Hội An (Da Nang city).', 'Hội An (TP. Đà Nẵng).'),
    docs: [],
    ask: [
      T('Is there a place to live during the course?', 'Trong thời gian học có chỗ ở không?'),
      T('How long is the course and when does the next one start?', 'Khóa học bao lâu và khi nào khai giảng?')
    ],
    caution: T('Course length, housing and intake dates are not published on the website — ask before you move.', 'Thời gian học, chỗ ở và lịch tuyển không có trên trang web — hãy hỏi trước khi chuyển đến.'),
    supporter: T('STREETS International (social enterprise; restaurant income funds the programme). VN admin office: 32 Lưu Trọng Lư, phường Hội An Tây, Đà Nẵng; restaurant café: 512 Hai Bà Trưng, Hội An Tây (reservations +84 942 016 787). Email info@streetsinternational.org. Blog posts dated July 2025.',
      'STREETS International (doanh nghiệp xã hội; thu nhập nhà hàng nuôi chương trình). Văn phòng: 32 Lưu Trọng Lư, phường Hội An Tây, Đà Nẵng; nhà hàng: 512 Hai Bà Trưng, Hội An Tây (đặt bàn +84 942 016 787). Email info@streetsinternational.org. Bài viết gần nhất tháng 7/2025.'),
    effort: 'mid',
    for: { stages: [], paths: ['study', 'work', 'unsure'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://vi.streetsinternational.org/', hours: null, zalo: null,
      facebook: 'https://www.facebook.com/StreetsInternational/' },
    locations: [loc('STREETS International (văn phòng)', '48', '32 Lưu Trọng Lư, phường Hội An Tây, TP. Đà Nẵng', 15.890643, 108.321827, null, null,
      T('Map point is the street.', 'Điểm trên bản đồ là con đường.'))],
    source: src('STREETS International', 'https://vi.streetsinternational.org/'),
    sources2: [{ org: 'STREETS International – Contact', url: 'https://www.streetsinternational.org/contact-us' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-maisonchance-home',
    name: T('Maison Chance: a home for street children, orphans and people with disabilities', 'Nhà May Mắn: mái nhà cho trẻ đường phố, trẻ mồ côi, người khuyết tật'),
    hook: T('I have nowhere to live and I use a wheelchair', 'Mình không có chỗ ở và đang phải ngồi xe lăn'),
    summary: T(
      'Maison Chance in Ho Chi Minh City gives a free home to street children, orphans and people with disabilities who cannot support themselves. You can stay until you can stand on your own feet financially.',
      'Nhà May Mắn ở TP. Hồ Chí Minh cho trẻ đường phố, trẻ mồ côi và người khuyết tật không tự lo được cuộc sống một chỗ ở miễn phí. Bạn được ở cho đến khi tự lập được về tài chính.'),
    cat: ['housing'],
    kind: 'place', basis: 'npo', right: false,
    amount: T('Free housing', 'Chỗ ở miễn phí'),
    repay: 'none',
    who: T('Street children, orphans and people with disabilities in very difficult situations.', 'Trẻ đường phố, trẻ mồ côi và người khuyết tật có hoàn cảnh đặc biệt khó khăn.'),
    how: T('Call the 24/7 hotline and explain your situation.', 'Gọi đường dây nóng 24/7 và kể hoàn cảnh của bạn.'),
    where: T('Bình Hưng Hòa ward, Ho Chi Minh City.', 'Phường Bình Hưng Hòa, TP. Hồ Chí Minh.'),
    docs: [],
    ask: [
      T('Is there a place for me now, and how long can I stay?', 'Hiện có chỗ cho mình không, mình được ở bao lâu?'),
      T('Can I study or learn a trade while I live here?', 'Ở đây mình có được đi học hoặc học nghề không?')
    ],
    caution: T('Places are limited (about 40 people live in the main house).', 'Số chỗ có hạn (nhà chính có khoảng 40 người).'),
    supporter: T('Maison Chance (Nhà May Mắn), HCMC: Nhà May Mắn = home for street children, orphans and people with disabilities; free housing until financial independence; Làng May Mắn (since 2011) = wheelchair-accessible apartments; Trung tâm Chắp Cánh (2006) = vocational training. Site shows a 2025–2026 school-year review. Hotline 24/7: +84 28 6265 9566.',
      'Maison Chance (Nhà May Mắn), TP.HCM: Nhà May Mắn là mái nhà cho trẻ đường phố, trẻ mồ côi, người khuyết tật; chỗ ở miễn phí đến khi tự lập tài chính; Làng May Mắn (từ 2011) là căn hộ cho người dùng xe lăn; Trung tâm Chắp Cánh (2006) đào tạo nghề. Trang có bài tổng kết năm học 2025–2026. Đường dây nóng 24/7: +84 28 6265 9566.'),
    effort: 'mid',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: ['79'] },
    deadline: ALWAYS,
    contact: MC_CONTACT,
    locations: MC_LOC,
    source: src(MC, 'https://maison-chance.org/chuong-trinh-hoat-dong/nha-o'),
    sources2: [{ org: MC, url: 'https://maison-chance.org/' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-maisonchance-training',
    name: T('Maison Chance: vocational training for people with disabilities', 'Nhà May Mắn: học nghề cho người khuyết tật'),
    hook: T('I have a disability and want to earn my own money', 'Mình bị khuyết tật và muốn tự kiếm tiền'),
    summary: T(
      'At its Chắp Cánh centre, Maison Chance teaches trades that fit your abilities — painting, sewing and more — in a building designed for wheelchairs. The aim is a job and a life in the community.',
      'Tại Trung tâm Chắp Cánh, Nhà May Mắn dạy nghề phù hợp với sức khỏe và khả năng của bạn — vẽ tranh, may và nhiều nghề khác — trong tòa nhà thiết kế cho xe lăn. Mục tiêu là có việc làm và hòa nhập cộng đồng.'),
    cat: ['education', 'work'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('People with disabilities supported by Maison Chance.', 'Người khuyết tật được Nhà May Mắn hỗ trợ.'),
    how: T('Call the hotline and ask about training at Trung tâm Chắp Cánh.', 'Gọi đường dây nóng và hỏi về học nghề tại Trung tâm Chắp Cánh.'),
    where: T('Bình Hưng Hòa ward, Ho Chi Minh City.', 'Phường Bình Hưng Hòa, TP. Hồ Chí Minh.'),
    docs: [],
    ask: [
      T('Which trades can I learn, and is it free?', 'Mình học được nghề gì, có mất tiền không?'),
      T('Do you help with a job afterwards?', 'Học xong có hỗ trợ tìm việc không?')
    ],
    caution: T('Fees are not stated on the website — ask.', 'Trang web không ghi học phí — hãy hỏi.'),
    supporter: T('Trung tâm Chắp Cánh opened 18/2/2006, 1,200 m², ramps for wheelchair users; workshops include painting (oil painting, portraits, cards) and sewing (stuffed toys, clothes, bags), preparing trainees for community integration.',
      'Trung tâm Chắp Cánh khánh thành 18/2/2006, 1.200 m², có ram dốc cho xe lăn; các xưởng gồm vẽ tranh (sơn dầu, chân dung, thiệp) và may (thú nhồi bông, quần áo, túi xách), giúp học viên chuẩn bị hòa nhập cộng đồng.'),
    effort: 'mid',
    for: { stages: [], paths: ['study', 'work', 'unsure'], care: [], careOnly: false, age: { min: null, max: null }, areas: ['79'] },
    deadline: ALWAYS,
    contact: MC_CONTACT,
    locations: MC_LOC,
    source: src(MC, 'https://maison-chance.org/chuong-trinh-hoat-dong/dao-tao'),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-pacificlinks-paxu',
    name: T('PAXU app: check jobs and costs before you move for work', 'Ứng dụng PAXU: tính trước chi phí, xem kỹ việc làm trước khi đi làm xa'),
    hook: T('I got a job offer far away and I am not sure it is real', 'Mình được mời đi làm ở xa và không chắc có thật không'),
    summary: T(
      'PAXU is a free phone app from Pacific Links. It helps you compare living costs in different places, work out loan repayments, learn about safe migration and read other workers\' reviews of employers.',
      'PAXU là ứng dụng điện thoại miễn phí của Pacific Links. Ứng dụng giúp bạn so sánh chi phí sống ở các nơi, tính tiền trả nợ, tìm hiểu cách đi làm xa an toàn và đọc đánh giá của người lao động về chủ thuê.'),
    cat: ['work', 'money'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Job seekers, factory workers and anyone moving for work.', 'Người đang tìm việc, công nhân và bất kỳ ai đi làm xa.'),
    how: T('Download PAXU from Google Play or the App Store.', 'Tải PAXU trên Google Play hoặc App Store.'),
    where: T('On your phone.', 'Trên điện thoại.'),
    docs: [],
    ask: [],
    caution: T('An app cannot rescue you. If you are being forced to work, call Pacific Links\' line +84 988 488 000, or 113 in danger.',
      'Ứng dụng không giải cứu được bạn. Nếu bạn đang bị ép làm việc, hãy gọi Pacific Links +84 988 488 000, hoặc 113 khi gặp nguy hiểm.'),
    supporter: T('PAXU® (Pacific Links Foundation): calculators for living costs and debt repayment, vetted safe-migration information, peer forum and employer/service-provider ratings; used in trainings for factory workers, job seekers and migrants.',
      'PAXU® (Pacific Links Foundation): công cụ tính chi phí sống và trả nợ, thông tin di cư an toàn đã kiểm chứng, diễn đàn và đánh giá chủ sử dụng lao động/dịch vụ; dùng trong các lớp tập huấn cho công nhân, người tìm việc, người di cư.'),
    effort: 'low',
    for: { stages: [], paths: ['work', 'unsure'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://pacificlinks.org/paxu/', hours: null, zalo: null, facebook: 'https://www.facebook.com/PacificLinks' },
    locations: [],
    source: src(PL, 'https://pacificlinks.org/paxu/'),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-pacificlinks-scholarships',
    name: T('Pacific Links GEMS and SEEDS scholarships for secondary students', 'Học bổng GEMS và SEEDS của Pacific Links cho học sinh THCS, THPT'),
    hook: T('My family is poor and I might have to leave school to work', 'Nhà mình nghèo và mình có thể phải nghỉ học đi làm'),
    summary: T(
      'Pacific Links gives long-term scholarships to middle and high school students in poor border areas (GEMS, for girls) and in central Vietnam (SEEDS). They cover school fees, supplies, tutoring, health insurance, internet and tablets, plus English and career workshops.',
      'Pacific Links cấp học bổng dài hạn cho học sinh THCS, THPT ở vùng biên giới nghèo (GEMS, dành cho nữ sinh) và miền Trung (SEEDS). Học bổng lo học phí, đồ dùng học tập, học kèm, bảo hiểm y tế, internet và máy tính bảng, kèm lớp tiếng Anh và hướng nghiệp.'),
    cat: ['money', 'education'],
    kind: 'grant', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Students at Pacific Links\' partner schools (20+ schools in border regions for GEMS; central Vietnam for SEEDS) from very poor families.',
      'Học sinh nhà rất khó khăn ở các trường đối tác của Pacific Links (hơn 20 trường vùng biên giới với GEMS; miền Trung với SEEDS).'),
    how: T('You cannot apply on your own: students are chosen through partner schools, with home visits. Ask your homeroom teacher whether your school takes part.',
      'Bạn không tự nộp đơn được: học sinh được chọn qua trường đối tác, có thăm gia đình. Hãy hỏi giáo viên chủ nhiệm xem trường bạn có tham gia không.'),
    where: T('Through your school.', 'Qua trường của bạn.'),
    docs: [],
    ask: [T('Is our school a Pacific Links partner school?', 'Trường mình có phải trường đối tác của Pacific Links không?')],
    caution: T('The list of partner schools and the amounts are not published.', 'Danh sách trường đối tác và mức học bổng không được công bố.'),
    supporter: T('Pacific Links Foundation education programmes: GEMS — scholarships and development for middle and high school girls in 20+ schools in the poorest border regions (school fees, supplies, bicycles, tutoring, health insurance, internet, tablets; family engagement; life-skills and career workshops; summer camp). SEEDS — long-term scholarships for disadvantaged students in Central Vietnam (uniforms, books, supplies, fees, tutoring, health insurance, internet, tablets; career summer camp; summer English).',
      'Chương trình giáo dục của Pacific Links Foundation: GEMS — học bổng và phát triển cho nữ sinh THCS, THPT ở hơn 20 trường vùng biên giới nghèo nhất (học phí, đồ dùng, xe đạp, học kèm, BHYT, internet, máy tính bảng; gắn kết gia đình; kỹ năng sống, hướng nghiệp; trại hè). SEEDS — học bổng dài hạn cho học sinh khó khăn ở miền Trung (đồng phục, sách vở, học phí, học kèm, BHYT, internet, máy tính bảng; trại hè hướng nghiệp; tiếng Anh hè).'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3'], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://pacificlinks.org/gems/', hours: null, zalo: null, facebook: 'https://www.facebook.com/PacificLinks' },
    locations: [],
    source: src(PL, 'https://pacificlinks.org/gems/'),
    sources2: [{ org: PL + ' – SEEDS', url: 'https://pacificlinks.org/seeds/' }],
    verifiedBy: BY
  },

  /* =============================== Abuse, trafficking, safe places =============================== */

  {
    id: 'vn-ngo-hagar',
    name: T('Hagar: safe shelter and counselling after trafficking or abuse', 'Hagar: nơi tạm lánh an toàn và tư vấn sau khi bị mua bán, bạo lực'),
    hook: T('I escaped from trafficking or violence and I am scared', 'Mình vừa thoát khỏi bị mua bán hoặc bạo lực và đang rất sợ'),
    summary: T(
      'Hagar helps women and children who survived trafficking or violence with a crisis shelter, trauma counselling and care in the community. Their free hotline is open 24 hours.',
      'Hagar hỗ trợ phụ nữ và trẻ em là nạn nhân mua bán người hoặc bạo lực: nơi tạm lánh khẩn cấp, tư vấn sang chấn tâm lý và chăm sóc tại cộng đồng. Đường dây nóng miễn phí trực 24 giờ.'),
    cat: ['housing', 'consult'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Women and children who survived trafficking, exploitation or violence, including online exploitation.', 'Phụ nữ và trẻ em là nạn nhân mua bán người, bóc lột hoặc bạo lực, kể cả bị bóc lột qua mạng.'),
    how: T('Call 1800 8284 (free, 24/7, inside Vietnam) or 0934 111 967 (calls and Zalo, also from abroad).', 'Gọi 1800 8284 (miễn phí, 24/7, trong Việt Nam) hoặc 0934 111 967 (gọi và Zalo, gọi được cả từ nước ngoài).'),
    where: T('Office in Hanoi; shelter addresses are kept private.', 'Văn phòng ở Hà Nội; địa chỉ nơi tạm lánh được giữ kín.'),
    docs: [],
    ask: [
      T('Can I stay somewhere safe today?', 'Hôm nay mình có thể ở một nơi an toàn không?'),
      T('Will what I tell you stay private?', 'Những gì mình kể có được giữ bí mật không?')
    ],
    caution: T('In immediate danger, call 113.', 'Nếu đang gặp nguy hiểm ngay, hãy gọi 113.'),
    supporter: T('Hagar International in Vietnam (Hagar is a federation of independently registered charities). Crisis shelter, trauma counselling, community-based care "for as long as it takes"; Leadership Program for survivors; prevention training on job-offer red flags; works especially with rural, mountainous, ethnic-minority communities. News dated June, Sept and Nov 2026. Office: 152 Âu Cơ, phường Hồng Hà, Hà Nội.',
      'Hagar International tại Việt Nam (Hagar là liên đoàn các tổ chức từ thiện đăng ký độc lập). Nơi tạm lánh khẩn cấp, tư vấn sang chấn, chăm sóc tại cộng đồng đến khi nạn nhân an toàn và tự đứng vững; chương trình Lãnh đạo cho người sống sót; phòng ngừa (nhận biết dấu hiệu lời mời việc làm lừa đảo); tập trung vùng nông thôn, miền núi, dân tộc thiểu số. Tin tức ngày 6, 9 và 11/2026. Văn phòng: 152 Âu Cơ, phường Hồng Hà, Hà Nội.'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: HAGAR_CONTACT,
    locations: HAGAR_LOC,
    source: src(HAGAR, HAGAR_URL),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-hagar-legal',
    name: T('Hagar: help with papers and court cases', 'Hagar: hỗ trợ giấy tờ và vụ án'),
    hook: T('I lost my papers while I was trafficked and now I have to go to court', 'Mình mất giấy tờ khi bị mua bán và giờ phải ra tòa'),
    summary: T(
      'Hagar stays with survivors through the legal process: getting back papers lost while trafficked, and support through a criminal case. They work with government agencies and law firms.',
      'Hagar đồng hành cùng nạn nhân trong suốt quá trình pháp lý: làm lại giấy tờ bị mất khi bị mua bán, và hỗ trợ khi tham gia vụ án hình sự. Hagar phối hợp với cơ quan nhà nước và công ty luật.'),
    cat: ['procedures', 'consult'],
    kind: 'consult', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Survivors of trafficking and abuse that Hagar supports.', 'Nạn nhân mua bán người và bạo lực được Hagar hỗ trợ.'),
    how: T('Call the Hagar hotline 1800 8284 and say you need help with papers or a court case.', 'Gọi đường dây nóng Hagar 1800 8284 và nói bạn cần hỗ trợ giấy tờ hoặc vụ án.'),
    where: T('Office in Hanoi.', 'Văn phòng ở Hà Nội.'),
    docs: [],
    ask: [
      T('Can someone come with me when I give my statement?', 'Có người đi cùng mình khi lấy lời khai không?'),
      T('How do I get a new ID card or birth certificate?', 'Làm sao để làm lại căn cước hoặc giấy khai sinh?')
    ],
    caution: null,
    supporter: T('Hagar Vietnam legal support: recovering identity documents lost during trafficking; accompaniment through criminal proceedings; cooperation with government agencies and law firms.',
      'Hỗ trợ pháp lý của Hagar Việt Nam: làm lại giấy tờ tùy thân bị mất khi bị mua bán; đồng hành trong tố tụng hình sự; phối hợp với cơ quan nhà nước và công ty luật.'),
    effort: 'mid',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: HAGAR_CONTACT,
    locations: HAGAR_LOC,
    source: src(HAGAR, HAGAR_URL),
    sources2: [],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-pacificlinks-help',
    name: T('Pacific Links: help line and support after trafficking', 'Pacific Links: đường dây hỗ trợ và giúp tái hòa nhập sau khi bị mua bán'),
    hook: T('I am being forced to work or to run online scams', 'Mình đang bị ép làm việc hoặc bị ép lừa đảo qua mạng'),
    summary: T(
      'If you or someone you know is trafficked, forced to work or forced into online scams, call Pacific Links. After you return, they help with travel home, counselling, school, training, a job and legal papers.',
      'Nếu bạn hoặc người quen bị mua bán, bị ép làm việc hay bị ép lừa đảo qua mạng, hãy gọi Pacific Links. Khi bạn đã về, họ hỗ trợ đi lại về nhà, tư vấn tâm lý, học tập, học nghề, việc làm và giấy tờ pháp lý.'),
    cat: ['consult', 'work', 'procedures'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Survivors of trafficking and forced labour, and people at risk.', 'Nạn nhân mua bán người, lao động cưỡng bức và người có nguy cơ.'),
    how: T('Call +84 988 488 000. In danger right now, call 113.', 'Gọi +84 988 488 000. Nếu đang gặp nguy hiểm, gọi 113.'),
    where: T('Offices in Ho Chi Minh City and Da Nang; Compassion House in Lào Cai, on the China border.', 'Văn phòng ở TP. Hồ Chí Minh và Đà Nẵng; Nhà Compassion House ở Lào Cai, sát biên giới Trung Quốc.'),
    docs: [],
    ask: [
      T('My sister is held in a scam centre abroad. What should I do first?', 'Em gái mình bị giữ ở trung tâm lừa đảo nước ngoài. Mình nên làm gì trước?'),
      T('Can you help me with travel costs and a job after I come home?', 'Anh chị có giúp tiền đi lại và việc làm sau khi mình về không?')
    ],
    caution: null,
    supporter: T('Pacific Links Foundation reintegration: Lào Cai Compassion House (long-term individualised assistance); transportation home, emotional support, vocational training, education, health care, life skills, job placement, legal assistance, family support, referrals; RISE care package on return (clothes, hygiene items, travel costs, referrals). Help line for trafficking / forced labour / forced online scams: +84 988 488 000. Reintegration email: reintegration@pacificlinks.org. Posts dated Feb 2026.',
      'Pacific Links Foundation – tái hòa nhập: Nhà Compassion House Lào Cai (hỗ trợ lâu dài, theo từng người); đưa về nhà, hỗ trợ tinh thần, học nghề, học văn hóa, y tế, kỹ năng sống, giới thiệu việc làm, hỗ trợ pháp lý, hỗ trợ gia đình, chuyển gửi; gói RISE khi trở về (quần áo, vật dụng vệ sinh, chi phí đi lại, chuyển gửi). Số hỗ trợ khi bị mua bán / lao động cưỡng bức / bị ép lừa đảo trực tuyến: +84 988 488 000. Email: reintegration@pacificlinks.org. Bài đăng tháng 2/2026.'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: { phone: '+84 988 488 000', phoneLabel: T('Pacific Links help line (trafficking, forced work, scams)', 'Số hỗ trợ Pacific Links (mua bán người, ép làm việc, lừa đảo)'),
      line: null, chat: null, web: PL_CONTACT_URL, hours: null, zalo: null, facebook: 'https://www.facebook.com/PacificLinks' },
    locations: PL_LOCS,
    source: src(PL, 'https://pacificlinks.org/reintegration/'),
    sources2: [{ org: PL + ' – Contact', url: PL_CONTACT_URL }, { org: PL + ' – Posts', url: 'https://pacificlinks.org/posts/' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-peacehouse',
    name: T('Peace House (Ngôi nhà Bình Yên): secret shelter and 24/7 line', 'Ngôi nhà Bình Yên: nhà tạm lánh bí mật và tổng đài 24/7'),
    hook: T('I am being hurt at home and need a safe place to go', 'Mình đang bị bạo hành ở nhà và cần một nơi an toàn'),
    summary: T(
      'Peace House gives women and children free, safe shelter after domestic violence, sexual abuse or trafficking. It has two shelters in Hanoi and one in Cần Thơ, a counselling room and a 24/7 phone line.',
      'Ngôi nhà Bình Yên cho phụ nữ và trẻ em bị bạo lực gia đình, xâm hại tình dục hoặc bị mua bán một nơi tạm lánh an toàn, miễn phí. Có hai nhà tạm lánh ở Hà Nội, một ở Cần Thơ, phòng tham vấn và tổng đài 24/7.'),
    cat: ['housing', 'consult'],
    kind: 'place', basis: 'npo', right: false,
    amount: T('Free', 'Miễn phí'), repay: 'none',
    who: T('Women and children who suffered domestic violence or sexual abuse, or who came back after being trafficked.', 'Phụ nữ và trẻ em bị bạo lực gia đình, bị xâm hại tình dục, hoặc trở về sau khi bị mua bán.'),
    how: T('Call 1900 969 680 at any time. Staff will talk with you and arrange a safe place.', 'Gọi 1900 969 680 bất cứ lúc nào. Nhân viên sẽ nói chuyện với bạn và sắp xếp chỗ an toàn.'),
    where: T('Counselling room at 20 Thụy Khuê, Hanoi. Shelter addresses are secret.', 'Phòng tham vấn tại 20 Thụy Khuê, Hà Nội. Địa chỉ nhà tạm lánh được giữ bí mật.'),
    docs: [],
    ask: [
      T('Can I come tonight? Can I bring my little sibling?', 'Tối nay mình đến được không? Mình đưa em nhỏ đi cùng được không?'),
      T('How long can I stay?', 'Mình được ở bao lâu?')
    ],
    caution: T('1900 numbers are usually charged per minute. If you cannot pay, or you are in danger now, call 113 or 111 (free).',
      'Số 1900 thường tính cước theo phút. Nếu bạn không có tiền gọi, hoặc đang gặp nguy hiểm, hãy gọi 113 hoặc 111 (miễn phí).'),
    supporter: T('Ngôi nhà Bình Yên: started 2007 by the Center for Women and Development (CWD, Vietnam Women\'s Union); licensed as a social assistance centre in Hanoi in 2023; per Tiền Phong (21/05/2026) now a unit under the Office of the Central Committee of the Vietnam Fatherland Front, with 2 safe shelters in Hanoi and 1 in Cần Thơ, counselling room at 20 Thụy Khuê, hotline 1900 96 96 80 (24/7), services free and comprehensive. CWD page lists Cần Thơ Peace House (Trung tâm Vì sự phát triển phụ nữ ĐBSCL), hotline 0919 480 908 — not re-checked for 2026.',
      'Ngôi nhà Bình Yên: do Trung tâm Phụ nữ và Phát triển (CWD, Hội LHPN Việt Nam) lập năm 2007; được cấp phép là cơ sở trợ giúp xã hội tại Hà Nội năm 2023; theo Báo Tiền Phong (21/05/2026) hiện là đơn vị trực thuộc Văn phòng Cơ quan UBTW MTTQ Việt Nam, gồm 2 nhà tạm lánh ở Hà Nội và 1 ở Cần Thơ, phòng tham vấn tại 20 Thụy Khuê, tổng đài 1900 96 96 80 (24/7), dịch vụ miễn phí, toàn diện. Trang CWD còn ghi Ngôi nhà Bình Yên Cần Thơ (Trung tâm Vì sự phát triển phụ nữ ĐBSCL), hotline 0919 480 908 — chưa kiểm tra lại cho năm 2026.'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: { phone: '1900 969 680', phoneLabel: T('Peace House line, 24/7 (charged)', 'Tổng đài Ngôi nhà Bình Yên, 24/7 (có tính cước)'), line: null, chat: null,
      web: 'https://cwd.vn/nha-binh-yen', hours: T('24/7', '24/7'), zalo: null, facebook: null },
    locations: [loc('Ngôi nhà Bình Yên – phòng tham vấn', '01', 'Số 20 Thụy Khuê, phường Tây Hồ, TP. Hà Nội', 21.041115, 105.828061, '1900 969 680', T('24/7 by phone', 'Tổng đài 24/7'),
      T('Counselling room only; shelters are secret.', 'Chỉ là phòng tham vấn; nhà tạm lánh được giữ bí mật.'))],
    source: src('Trung tâm Phụ nữ và Phát triển (CWD)', 'https://cwd.vn/nha-binh-yen'),
    sources2: [{ org: 'Báo Tiền Phong (21/05/2026)', url: 'https://tienphong.vn/ho-tro-phu-nu-va-tre-em-qua-du-an-cong-dong-y-nghia-post1845201.tpo' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-csaga',
    name: T('CSAGA: free counselling line on violence and LGBTQ+ issues', 'CSAGA: tổng đài tư vấn miễn phí về bạo lực và LGBTQ+'),
    hook: T('Someone is hurting me, or I need to talk about who I love', 'Có người đang làm tổn thương mình, hoặc mình cần nói chuyện về người mình yêu'),
    summary: T(
      'CSAGA runs a free counselling line about gender-based violence, domestic violence, sexual abuse and LGBTQ+ life (including women who love women). You can call or message their Facebook page.',
      'CSAGA có tổng đài tư vấn miễn phí về bạo lực giới, bạo lực gia đình, xâm hại tình dục và chuyện LGBTQ+ (cả nữ yêu nữ). Bạn có thể gọi điện hoặc nhắn tin qua Facebook.'),
    cat: ['consult'],
    kind: 'hotline', basis: 'npo', right: false,
    amount: T('Free', 'Miễn phí'), repay: 'none',
    who: T('Anyone, including teenagers, facing violence or abuse, and LGBTQ+ people.', 'Bất kỳ ai, kể cả tuổi teen, đang gặp bạo lực, xâm hại, và người LGBTQ+.'),
    how: T('Call 024 3333 5599 or message facebook.com/CsagaVietnam.', 'Gọi 024 3333 5599 hoặc nhắn tin facebook.com/CsagaVietnam.'),
    where: T('By phone or online; office in Hanoi.', 'Qua điện thoại hoặc online; văn phòng ở Hà Nội.'),
    docs: [],
    ask: [
      T('Can I talk without giving my name?', 'Mình có thể nói chuyện mà không cần nói tên không?')
    ],
    caution: T('Opening hours are not published. In danger, call 113; under 16, you can also call 111.', 'Giờ trực không được công bố. Khi gặp nguy hiểm hãy gọi 113; nếu dưới 16 tuổi, bạn có thể gọi 111.'),
    supporter: T('CSAGA – Trung tâm Nghiên cứu & Ứng dụng khoa học về Giới – Gia đình – Phụ nữ và Vị thành niên (private science & technology organisation). Free hotline on GBV, domestic violence, LGBTQ – nữ yêu nữ: 024 3333 55 99; csaga@csaga.org.vn; recruitment of counsellors posted Sept–Nov 2026.',
      'CSAGA – Trung tâm Nghiên cứu & Ứng dụng khoa học về Giới – Gia đình – Phụ nữ và Vị thành niên (tổ chức KH&CN tư nhân). Hotline tư vấn miễn phí về bạo lực giới, bạo lực gia đình, LGBTQ – nữ yêu nữ: 024 3333 55 99; csaga@csaga.org.vn; tin tuyển cán bộ tư vấn tháng 9–11/2026.'),
    effort: 'low',
    for: { stages: [], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: ALWAYS,
    contact: { phone: '024 3333 5599', phoneLabel: T('CSAGA free counselling line', 'Tổng đài tư vấn miễn phí CSAGA'), line: null,
      chat: 'https://www.facebook.com/messages/t/CsagaVietnam', web: 'https://csaga.org.vn/', hours: null, zalo: null, facebook: 'https://www.facebook.com/CsagaVietnam/' },
    locations: [loc('CSAGA', '01', 'Số 35, ngõ 66 Dịch Vọng Hậu, phường Cầu Giấy, TP. Hà Nội', 21.031612, 105.784929, '024 3333 5599', null,
      T('Map point is the lane.', 'Điểm trên bản đồ là con ngõ.'))],
    source: src('CSAGA', 'https://csaga.org.vn/'),
    sources2: [],
    verifiedBy: BY
  },

  /* =============================== Local support =============================== */

  {
    id: 'vn-ngo-thaodan',
    name: T('Thảo Đàn: school support, tutoring and social workers in Ho Chi Minh City', 'Thảo Đàn: hỗ trợ đi học, học kèm và nhân viên xã hội ở TP. Hồ Chí Minh'),
    hook: T('I am struggling to stay in school in Saigon', 'Mình đang chật vật để tiếp tục đi học ở Sài Gòn'),
    summary: T(
      'Thảo Đàn is a social protection centre for children in hardship in Ho Chi Minh City. Social workers help you stay in school with scholarships, school supplies, health insurance, meals, evening tutoring, counselling and career guidance.',
      'Thảo Đàn là cơ sở bảo trợ xã hội cho trẻ em có hoàn cảnh khó khăn ở TP. Hồ Chí Minh. Nhân viên xã hội giúp bạn tiếp tục đi học: học bổng, sách vở, bảo hiểm y tế, bữa ăn, lớp học kèm buổi tối, tư vấn tâm lý và hướng nghiệp.'),
    cat: ['education', 'consult', 'money'],
    kind: 'service', basis: 'npo', right: false,
    amount: null, repay: 'none',
    who: T('Children and teenagers in especially difficult circumstances in Ho Chi Minh City, and their families.', 'Trẻ em, thiếu niên có hoàn cảnh đặc biệt khó khăn ở TP. Hồ Chí Minh và gia đình các em.'),
    how: T('Call 0865 374 844 or come in (Monday to Saturday, 8:00–18:00).', 'Gọi 0865 374 844 hoặc đến trực tiếp (thứ 2 đến thứ 7, 8:00–18:00).'),
    where: T('451/1 Hai Bà Trưng, Xuân Hòa ward, Ho Chi Minh City.', '451/1 Hai Bà Trưng, phường Xuân Hòa, TP. Hồ Chí Minh.'),
    docs: [],
    ask: [
      T('Can I join the evening tutoring class?', 'Mình có thể vào lớp học kèm buổi tối không?'),
      T('Can I talk to a counsellor about my plans after school?', 'Mình có thể nói chuyện với chuyên viên tư vấn về dự định sau khi học xong không?')
    ],
    caution: T('Scholarship amounts and dates are not published.', 'Mức học bổng và thời gian xét không được công bố.'),
    supporter: T('Cơ sở Bảo trợ Xã hội Trẻ em Thảo Đàn (30+ years, social-work practice). Programmes: Tiếp sức đến trường (scholarships + health insurance, books, uniforms), Học cùng em (semi-boarding class with meals, evening/weekend tutoring), life skills, psychological counselling & health care, career guidance & employment. Address updated to the post-2025 ward name; blog posts Sept 2025. Contact: 0865 374 844, info@thaodancenter.org.vn.',
      'Cơ sở Bảo trợ Xã hội Trẻ em Thảo Đàn (hơn 30 năm, thực hành công tác xã hội). Chương trình: Tiếp sức đến trường (học bổng + BHYT, sách, đồng phục), Học cùng em (lớp bán trú có bữa ăn, học kèm tối/cuối tuần), kỹ năng sống, tư vấn tâm lý & chăm sóc sức khỏe, hướng nghiệp & việc làm. Địa chỉ đã theo tên phường mới sau 2025; bài đăng tháng 9/2025. Liên hệ: 0865 374 844, info@thaodancenter.org.vn.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'nohs'], paths: [], care: [], careOnly: false, age: { min: null, max: null }, areas: ['79'] },
    deadline: ALWAYS,
    contact: { phone: '0865 374 844', phoneLabel: T('Thảo Đàn', 'Thảo Đàn'), line: null, chat: null, web: 'https://www.thaodan.org.vn/lien-he',
      hours: T('Mon–Sat 8:00–18:00', 'Thứ 2 – Thứ 7, 8:00–18:00'), zalo: null, facebook: 'https://www.facebook.com/ThaoDanCentre' },
    locations: [loc('Cơ sở Bảo trợ Xã hội Thảo Đàn', '79', '451/1 Hai Bà Trưng, phường Xuân Hòa, TP. Hồ Chí Minh', 10.792101, 106.686639, '0865 374 844',
      T('Mon–Sat 8:00–18:00', 'Thứ 2 – Thứ 7, 8:00–18:00'), T('Map point is the street.', 'Điểm trên bản đồ là con đường.'))],
    source: src('Cơ sở Bảo trợ Xã hội Trẻ em Thảo Đàn', 'https://www.thaodan.org.vn/lien-he'),
    sources2: [{ org: 'Thảo Đàn – Đồng hành giáo dục', url: 'https://www.thaodan.org.vn/ho-tro-sinh-ke' }, { org: 'Thảo Đàn – blog feed', url: 'https://www.thaodan.org.vn/blog-feed.xml' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-huehelp-university',
    name: T('Hue Help: full university funding for young people from Hue Children\'s Shelter', 'Hue Help: tài trợ toàn bộ đại học cho bạn từ Trung tâm nuôi dạy trẻ ở Huế'),
    hook: T('I grew up at the children\'s shelter in Huế and got into university', 'Mình lớn lên ở trung tâm nuôi dạy trẻ ở Huế và đã đỗ đại học'),
    summary: T(
      'Hue Help works with the state-run Hue Children\'s Shelter. They help you apply to university and fully fund anyone from the shelter who is accepted; they also help find vocational training.',
      'Hue Help làm việc cùng Trung tâm nuôi dạy trẻ (Hue Children\'s Shelter) do nhà nước quản lý. Họ giúp bạn nộp hồ sơ đại học và tài trợ toàn bộ cho bạn nào từ trung tâm đỗ đại học; họ cũng giúp tìm chỗ học nghề.'),
    cat: ['education', 'money'],
    kind: 'grant', basis: 'npo', right: false,
    amount: T('Full funding for university study', 'Tài trợ toàn bộ chi phí học đại học'),
    repay: 'none',
    who: T('Young people living at, or leaving, Hue Children\'s Shelter.', 'Bạn đang sống ở, hoặc sắp rời, Hue Children\'s Shelter (Huế).'),
    how: T('Talk to the shelter staff or Hue Help\'s team before your university applications.', 'Nói với cô chú ở trung tâm hoặc nhóm Hue Help trước khi nộp hồ sơ đại học.'),
    where: T('Hue Help office, 140 Tạ Quang Bửu, Huế (by appointment).', 'Văn phòng Hue Help, 140 Tạ Quang Bửu, Huế (hẹn trước).'),
    docs: [],
    ask: [
      T('Can you help me choose a university and fill in the forms?', 'Anh chị giúp mình chọn trường và làm hồ sơ được không?'),
      T('If I choose vocational school instead, can you still help?', 'Nếu mình chọn học nghề thì anh chị có hỗ trợ không?')
    ],
    caution: null,
    supporter: T('Hue Help (since 2006) supports Hue Children\'s Shelter, managed by local authorities, in cooperation with the (former) Thừa Thiên Huế DOLISA: tutors incl. SEN tutor, life-skills training (first aid, water safety, anti-trafficking), recreation; "We help with university applications and provide full funding for anyone accepted in to university study from Hue Children\'s Shelter. We also help find vocational training." Office: 140 Tạ Quang Bửu, Huế; (+84) 0234 3501 936. Activity reports dated 2025–2026.',
      'Hue Help (từ 2006) hỗ trợ Trung tâm nuôi dạy trẻ ở Huế do chính quyền địa phương quản lý, phối hợp với Sở LĐ-TB&XH Thừa Thiên Huế (cũ): gia sư (có gia sư giáo dục đặc biệt), kỹ năng sống (sơ cứu, an toàn dưới nước, phòng chống mua bán người), vui chơi; hỗ trợ làm hồ sơ đại học và tài trợ toàn bộ cho người từ trung tâm đỗ đại học; giúp tìm học nghề. Văn phòng: 140 Tạ Quang Bửu, Huế; (+84) 0234 3501 936. Có tin hoạt động năm 2025–2026.'),
    effort: 'mid',
    for: { stages: ['hs12', 'hs3', 'left0', 'left1'], paths: ['study'], care: ['facility'], careOnly: true, age: { min: null, max: null }, areas: ['46'] },
    deadline: { en: 'Talk to them in grade 11–12, before university applications.', vi: 'Hãy nói chuyện từ lớp 11–12, trước khi nộp hồ sơ đại học.', leaveMonths: -12, months: null, always: false },
    contact: { phone: '0234 3501 936', phoneLabel: T('Hue Help office', 'Văn phòng Hue Help'), line: null, chat: null, web: 'https://huehelp.org/our-work/hue-childrens-shelter/', hours: null, zalo: null, facebook: null },
    locations: [loc('Hue Help', '46', '140 Tạ Quang Bửu, Thuận Thành, TP. Huế', 16.477894, 107.573372, '0234 3501 936', null,
      T('Office; visits by appointment. Map point is the street.', 'Văn phòng; đến thăm cần hẹn trước. Điểm trên bản đồ là con đường.'))],
    source: src('Hue Help', 'https://huehelp.org/our-work/hue-childrens-shelter/'),
    sources2: [{ org: 'Hue Help – Contact', url: 'https://huehelp.org/contact-us/' }],
    verifiedBy: BY
  },

  /* =============================== Scholarships =============================== */

  {
    id: 'vn-ngo-tiepsuc',
    name: T('"Tiếp sức đến trường" scholarship for new university and college students', 'Học bổng "Tiếp sức đến trường" cho tân sinh viên'),
    hook: T('I got into university but cannot pay for the first year', 'Mình đỗ đại học rồi nhưng không đủ tiền nhập học'),
    summary: T(
      'Every summer Tuổi Trẻ newspaper gives scholarships to new university and college students in hardship. Orphans are a priority. In 2026 a scholarship was 15 million đồng, and some special ones were 50 million đồng over 4 years.',
      'Mỗi mùa hè, Báo Tuổi Trẻ trao học bổng cho tân sinh viên đại học, cao đẳng có hoàn cảnh khó khăn. Bạn mồ côi được ưu tiên. Năm 2026, mỗi suất 15 triệu đồng; một số suất đặc biệt 50 triệu đồng cho 4 năm.'),
    cat: ['money', 'education'],
    kind: 'grant', basis: 'npo', right: false,
    amount: T('2026: 15,000,000 VND (special awards 50,000,000 VND over 4 years)', 'Năm 2026: 15.000.000 đ/suất (suất đặc biệt 50.000.000 đ/4 năm)'),
    repay: 'none',
    who: T('New students admitted to a university or college that year, in hard circumstances: orphans, poor or near-poor households, disability, disaster areas, family crisis.',
      'Tân sinh viên trúng tuyển đại học, cao đẳng năm đó, có hoàn cảnh khó khăn: mồ côi, hộ nghèo, cận nghèo, khuyết tật, vùng thiên tai, gia đình gặp biến cố.'),
    how: T('Apply online at tiepsucdentruong.web.app (you or someone who knows you can fill it in). You need your admission letter. The organisers check with your commune or school.',
      'Đăng ký online tại tiepsucdentruong.web.app (bạn hoặc người biết hoàn cảnh bạn điền giúp). Cần giấy báo nhập học. Ban tổ chức sẽ xác minh với địa phương hoặc nhà trường.'),
    where: T('Online; awards across all 34 provinces.', 'Online; trao ở cả 34 tỉnh, thành.'),
    docs: [
      T('University or college admission letter', 'Giấy báo nhập học / xác nhận nhập học'),
      T('Confirmation of your situation from your commune or school (for very hard cases)', 'Xác nhận hoàn cảnh của địa phương hoặc nhà trường (trường hợp đặc biệt khó khăn)')
    ],
    ask: [
      T('I grew up in a social protection centre. Who can confirm my situation?', 'Mình lớn lên ở trung tâm bảo trợ xã hội. Ai có thể xác nhận hoàn cảnh cho mình?')
    ],
    caution: T('The window is short — in 2026 it opened in mid-August and closed on 16 September. Watch tuoitre.vn from August.',
      'Thời gian nhận hồ sơ ngắn — năm 2026 mở giữa tháng 8 và đóng ngày 16/9. Hãy theo dõi tuoitre.vn từ tháng 8.'),
    supporter: T('Báo Tuổi Trẻ "Tiếp sức đến trường" (since 2003). 2026: ~1,175 scholarships × 15,000,000 đ + 25 special × 50,000,000 đ/4 years; priority: orphans, poor/near-poor, disaster areas, disability, seriously ill parents, family crisis; eligibility: admitted to university/college for 2026–2027 with admission confirmation; online form tiepsucdentruong.web.app; Tuổi Trẻ phone 028 3997 3838. Some private universities take applications directly. Tuổi Trẻ is a newspaper; the programme is funded by donors.',
      'Báo Tuổi Trẻ, chương trình "Tiếp sức đến trường" (từ 2003). Năm 2026: khoảng 1.175 suất × 15.000.000 đ + 25 suất đặc biệt × 50.000.000 đ/4 năm; ưu tiên mồ côi, hộ nghèo, cận nghèo, vùng thiên tai, khuyết tật, cha mẹ bệnh nặng, gia đình biến cố; điều kiện: trúng tuyển ĐH/CĐ năm học 2026–2027, có giấy xác nhận nhập học; đăng ký tại tiepsucdentruong.web.app; ĐT Tuổi Trẻ 028 3997 3838. Một số trường ngoài công lập nhận hồ sơ trực tiếp. Kinh phí từ nhà tài trợ, bạn đọc.'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1'], paths: ['study'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: { en: 'In 2026: mid-August to 16 September.', vi: 'Năm 2026: từ giữa tháng 8 đến 16/9.', leaveMonths: null, months: [8, 9], always: false },
    contact: { phone: '028 3997 3838', phoneLabel: T('Tuổi Trẻ newspaper', 'Báo Tuổi Trẻ'), line: null, chat: null, web: 'https://tiepsucdentruong.web.app', hours: null, zalo: null, facebook: null },
    locations: [],
    source: src('Báo Tuổi Trẻ', 'https://tuoitre.vn/da-co-360-ho-so-gui-den-hoc-bong-tiep-suc-den-truong-2026-cach-thuc-dang-ky-ra-sao-100260817135646437.htm'),
    sources2: [{ org: 'Báo Đại biểu Nhân dân (09/2026)', url: 'https://daibieunhandan.vn/binh-dien-tiep-tuc-trao-5-ty-dong-tiep-suc-den-truong-nam-2026-10430359.html' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-thapsangniemtin',
    name: T('"Thắp Sáng Niềm Tin" full university scholarship', 'Học bổng toàn phần "Thắp Sáng Niềm Tin"'),
    hook: T('I am in grade 12, my grades are good, but university is too expensive', 'Mình học lớp 12, học khá nhưng đại học quá tốn tiền'),
    summary: T(
      'This charity fund, linked to Vietnam\'s banks, gives up to 100 full scholarships a year to grade-12 students in very hard circumstances. Each is worth up to 30 million đồng a year, for all 4–6 years of university.',
      'Quỹ từ thiện này (gắn với các ngân hàng Việt Nam) mỗi năm trao tối đa 100 suất học bổng toàn phần cho học sinh lớp 12 có hoàn cảnh đặc biệt khó khăn. Mỗi suất đến 30 triệu đồng/năm học, suốt 4–6 năm đại học.'),
    cat: ['money', 'education'],
    kind: 'grant', basis: 'npo', right: false,
    amount: T('Up to 30,000,000 VND per school year, for 4–6 years', 'Đến 30.000.000 đ/năm học, trong 4–6 năm'),
    repay: 'none',
    who: T('Grade-12 students in especially difficult circumstances, with "good" (khá) or better results in all 3 years of upper secondary.',
      'Học sinh lớp 12 có hoàn cảnh đặc biệt khó khăn, học lực từ khá trở lên trong cả 3 năm THPT.'),
    how: T('Register online on the fund\'s website during the application window. There are several rounds, including a home visit.',
      'Đăng ký online trên website của Quỹ trong thời gian nhận hồ sơ. Xét nhiều vòng, có bước xác minh thực tế.'),
    where: T('Online, nationwide.', 'Online, toàn quốc.'),
    docs: [],
    ask: [
      T('I live in a social protection centre. Who can confirm my circumstances?', 'Mình ở trung tâm bảo trợ xã hội. Ai sẽ xác nhận hoàn cảnh cho mình?')
    ],
    caution: T('Only 100 places in the whole country. In 2026 applications were 20 March – 30 April; the 2027 dates are not out yet.',
      'Cả nước chỉ 100 suất. Năm 2026 nhận hồ sơ từ 20/3 đến 30/4; lịch năm 2027 chưa công bố.'),
    supporter: T('Quỹ học bổng Thắp Sáng Niềm Tin (formerly "PVFC – Thắp Sáng Niềm Tin", founded 21/5/2007); announcement on the Vietnam Banks Association site: 2026 round, up to 100 full scholarships for grade-12 students (school year 2025–2026), up to 30,000,000 đ/school year for 4–6 years; criteria: especially difficult circumstances, khá or above for 3 years of THPT, priority for outstanding achievements; multi-round selection incl. field verification; online registration 20/3–30/4/2026. Email hocbong@thapsangniemtin.vn. Award ceremony for the north held 7/12/2026.',
      'Quỹ học bổng Thắp Sáng Niềm Tin (tiền thân "PVFC – Thắp Sáng Niềm Tin", thành lập 21/5/2007); thông báo trên trang Hiệp hội Ngân hàng Việt Nam: năm 2026 xét tối đa 100 suất toàn phần cho học sinh lớp 12 năm học 2025–2026, đến 30.000.000 đ/năm học, trong 4–6 năm; tiêu chí: hoàn cảnh đặc biệt khó khăn, học lực khá trở lên 3 năm THPT, ưu tiên thành tích nổi bật; xét nhiều vòng, có xác minh thực tế; nhận hồ sơ online 20/3–30/4/2026. Email hocbong@thapsangniemtin.vn. Lễ trao học bổng khu vực phía Bắc ngày 7/12/2026.'),
    effort: 'high',
    for: { stages: ['hs3'], paths: ['study'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: { en: 'In 2026: 20 March – 30 April (grade 12).', vi: 'Năm 2026: 20/3 – 30/4 (lớp 12).', leaveMonths: null, months: [3, 4], always: false },
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://thapsangniemtin.vn/', hours: null, zalo: null, facebook: null },
    locations: [],
    source: src('Hiệp hội Ngân hàng Việt Nam (VNBA)', 'https://vnba.org.vn/vi/quy-thap-sang-niem-tin-trien-khai-xet-cap-hoc-bong-nam-2026-21252.htm'),
    sources2: [{ org: 'Quỹ học bổng Thắp Sáng Niềm Tin', url: 'https://thapsangniemtin.vn/' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-viethope',
    name: T('VietHope Student Development Program (VSDP) scholarship', 'Học bổng Phát triển Sinh viên VietHope (VSDP)'),
    hook: T('I am starting university in HCMC, Huế or Cần Thơ and money is a problem', 'Mình sắp vào đại học ở TP.HCM, Huế hoặc Cần Thơ và lo tiền học'),
    summary: T(
      'VietHope gives first-year students in hardship at 9 partner universities money for 2–3 years, plus a summer camp, mentoring and career help. The amount depends on the city and the subject.',
      'VietHope hỗ trợ tân sinh viên khó khăn ở 9 trường đại học đối tác: tiền học trong 2–3 năm, kèm trại hè, cố vấn 1:1 và hỗ trợ nghề nghiệp. Mức tiền tùy thành phố và ngành học.'),
    cat: ['money', 'education'],
    kind: 'grant', basis: 'npo', right: false,
    amount: T('HCMC: 20,850,000–24,750,000 VND over 2 years; Huế: 16,950,000 VND; Huế medicine: up to 56,000,000 VND over 3 years', 'TP.HCM: 20.850.000–24.750.000 đ/2 năm; Huế: 16.950.000 đ; Y đa khoa Huế: đến 56.000.000 đ/3 năm'),
    repay: 'none',
    who: T('First-year, full-time students at a partner university, from families that cannot cover study costs, with good results in upper secondary. Not for teacher-training (sư phạm) majors.',
      'Sinh viên năm nhất hệ chính quy tại trường đối tác, gia đình không đủ chi phí học, học lực khá giỏi ở THPT. Không áp dụng cho ngành sư phạm.'),
    how: T('Fill in the online form (log in with Gmail) and attach: photo, 2026 national exam result, grade-12 transcript, and if you have them, awards, a teacher\'s letter and a poverty or hardship certificate. Copies do not need notarising.',
      'Điền đơn online (đăng nhập Gmail) và đính kèm: ảnh chân dung, giấy chứng nhận kết quả thi THPT, học bạ lớp 12, và nếu có: giấy khen, thư giới thiệu của giáo viên, giấy chứng nhận hộ nghèo/cận nghèo hoặc xác nhận hoàn cảnh. Bản sao không cần công chứng.'),
    where: T('Partner universities: University of Science, Economics, Agriculture & Forestry, Medicine & Pharmacy (Hue University); University of Science and University of Social Sciences & Humanities (VNU-HCM); UEH; Sài Gòn University; Cần Thơ University.',
      'Trường đối tác: ĐH Khoa học, Kinh tế, Nông Lâm, Y – Dược (Đại học Huế); ĐH Khoa học Tự nhiên và ĐH KHXH&NV (ĐHQG TP.HCM); ĐH Kinh tế TP.HCM (UEH); ĐH Sài Gòn; ĐH Cần Thơ.'),
    docs: [
      T('Portrait photo (last 6 months)', 'Ảnh chân dung (trong 6 tháng gần nhất)'),
      T('National high-school exam result certificate', 'Giấy chứng nhận kết quả thi THPT'),
      T('Grade-12 transcript (học bạ)', 'Học bạ lớp 12'),
      T('Poverty / near-poverty certificate or hardship confirmation (if you have it)', 'Giấy chứng nhận hộ nghèo/cận nghèo hoặc xác nhận hoàn cảnh (nếu có)')
    ],
    ask: [
      T('I am not poor on paper but I have no family support. Can I still apply?', 'Mình không thuộc hộ nghèo nhưng không có gia đình hỗ trợ. Mình vẫn nộp được chứ?')
    ],
    caution: T('Only for first-year students at the 9 partner schools. You must keep up your results to get year 2 and 3 money.',
      'Chỉ dành cho sinh viên năm nhất ở 9 trường đối tác. Phải giữ kết quả học tập để nhận tiền năm 2 và năm 3.'),
    supporter: T('VietHope (US 501(c)(3)). VSDP 2026 financial support: HCMC partner schools USD 950 (24,750,000 đ: Y1 16,500,000, Y2 8,250,000) or USD 800 (20,850,000 đ) depending on school; Huế (except Medicine & Pharmacy) USD 650 (16,950,000 đ); Huế Medicine USD 2,150 (56,000,000 đ over 3 years); Nursing USD 1,100 (28,600,000 đ). Capacity building worth USD 500 (13,000,000 đ): Summer Summit, 1:1 mentoring, career skills. FAQ: students without a poverty certificate can ask the commune/ward People\'s Committee to confirm hardship. Interviews held in Cần Thơ and Huế (2026).',
      'VietHope (tổ chức 501(c)(3) Hoa Kỳ). Hỗ trợ tài chính VSDP 2026: trường đối tác TP.HCM 950 USD (24.750.000 đ: năm 1 16.500.000, năm 2 8.250.000) hoặc 800 USD (20.850.000 đ) tùy trường; Huế (trừ Y – Dược) 650 USD (16.950.000 đ); Y đa khoa Huế 2.150 USD (56.000.000 đ/3 năm); Điều dưỡng 1.100 USD (28.600.000 đ). Phát triển năng lực trị giá 500 USD (13.000.000 đ): Summer Summit, cố vấn 1:1, kỹ năng nghề nghiệp. Hỏi–đáp: không có giấy hộ nghèo có thể xin UBND xã/phường xác nhận hoàn cảnh. Phỏng vấn tại Cần Thơ và Huế (2026).'),
    effort: 'high',
    for: { stages: ['hs3', 'left0', 'left1'], paths: ['study'], care: [], careOnly: false, age: { min: null, max: null }, areas: ['79', '46', '92'] },
    deadline: { en: 'For first-year students; check the site for the yearly timeline.', vi: 'Dành cho sinh viên năm nhất; xem lịch hằng năm trên trang web.', leaveMonths: null, months: null, always: false },
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://viethope.org/programs/vsdp2026/', hours: null, zalo: null, facebook: null },
    locations: [],
    source: src('VietHope', 'https://viethope.org/programs/vsdp2026/'),
    sources2: [{ org: 'VietHope', url: 'https://viethope.org/' }],
    verifiedBy: BY
  },

  {
    id: 'vn-ngo-vnhelp-nguyentruongto',
    name: T('Nguyễn Trường Tộ scholarship (VNHELP) through your university', 'Học bổng Nguyễn Trường Tộ (VNHELP) qua trường đại học'),
    hook: T('I am a new student and I need help to pay for my studies', 'Mình là tân sinh viên và cần hỗ trợ tiền học'),
    summary: T(
      'VNHELP, a charity, gives Nguyễn Trường Tộ scholarships every year to students in hardship through partner universities. If your grades stay as good or better, it can continue the next year.',
      'Quỹ từ thiện VNHELP mỗi năm trao học bổng Nguyễn Trường Tộ cho sinh viên khó khăn qua các trường đại học đối tác. Nếu kết quả học tập giữ được hoặc tốt hơn, bạn có thể được xét tiếp năm sau.'),
    cat: ['money', 'education'],
    kind: 'grant', basis: 'npo', right: false,
    amount: T('Cần Thơ University 2025: 5,000,000 VND a year (other schools may differ)', 'ĐH Cần Thơ năm 2025: 5.000.000 đ/năm (trường khác có thể khác)'),
    repay: 'none',
    who: T('New students in hard circumstances at universities that take part (for example Cần Thơ University, Hanoi Metropolitan University).', 'Tân sinh viên có hoàn cảnh khó khăn ở các trường tham gia (ví dụ ĐH Cần Thơ, ĐH Thủ đô Hà Nội).'),
    how: T('Ask your university\'s student affairs office (phòng công tác sinh viên) in October. At Cần Thơ University you hand in the papers to the office and also fill in an online form.',
      'Hỏi phòng công tác sinh viên của trường vào khoảng tháng 10. Ở ĐH Cần Thơ, bạn nộp hồ sơ tại phòng và điền thêm đơn online.'),
    where: T('At your university.', 'Tại trường đại học của bạn.'),
    docs: [
      T('Application form (typed, A4, school\'s template)', 'Đơn xin dự tuyển học bổng (đánh máy, A4, theo mẫu)'),
      T('Copy of poverty / near-poverty book or hardship confirmation', 'Bản photo sổ hộ nghèo/cận nghèo hoặc giấy xác nhận hoàn cảnh khó khăn'),
      T('Copy of your admission letter', 'Bản photo giấy báo nhập học')
    ],
    ask: [
      T('Does our school give the Nguyễn Trường Tộ scholarship this year?', 'Trường mình năm nay có xét học bổng Nguyễn Trường Tộ không?')
    ],
    caution: T('Not every university takes part, and the deadline is set by each school (Cần Thơ 2025: 20 October).',
      'Không phải trường nào cũng tham gia, và hạn nộp do từng trường đặt (ĐH Cần Thơ 2025: 20/10).'),
    supporter: T('VNHELP (Quỹ Y tế, Giáo dục và Văn hóa Việt Nam, California). Cần Thơ University notice 374/TB-CTSV (07/10/2025): new K51 students, 20 new places, 5,000,000 đ each, annual and renewable if results equal or better; papers to student affairs by 20/10/2025 plus online form; envelope "HỌC BỔNG NGUYỄN TRƯỜNG TỘ - VNHELP 2025"; forms also to hocbong@vnhelp.org. Hanoi Metropolitan University award ceremony 29/10/2026 (15 scholarships, with Quỹ Khuyến học Việt Nam).',
      'VNHELP (Quỹ Y tế, Giáo dục và Văn hóa Việt Nam, California). Thông báo 374/TB-CTSV ĐH Cần Thơ (07/10/2025): tân sinh viên K51, 20 suất mới, 5.000.000 đ/suất, thường niên, xét tiếp nếu kết quả bằng hoặc tốt hơn; nộp phòng CTSV trước 20/10/2025 và nộp online; ngoài túi hồ sơ ghi "HỌC BỔNG NGUYỄN TRƯỜNG TỘ - VNHELP 2025"; gửi đơn về hocbong@vnhelp.org. ĐH Thủ đô Hà Nội trao 15 suất ngày 29/10/2026 (cùng Quỹ Khuyến học Việt Nam).'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1'], paths: ['study'], care: [], careOnly: false, age: { min: null, max: null }, areas: [] },
    deadline: { en: 'Usually October, set by each university.', vi: 'Thường vào tháng 10, do từng trường đặt.', leaveMonths: null, months: [10], always: false },
    contact: { phone: null, phoneLabel: null, line: null, chat: null, web: 'https://vnhelp.org/', hours: null, zalo: null, facebook: null },
    locations: [],
    source: src('Trường Đại học Cần Thơ – Phòng Công tác Sinh viên', 'https://cse.ctu.edu.vn/images/upload/sinhvien/chinhquy/2025/07-10-2025-TB-hoc-bong-Nguyen-Truong-To_2025.pdf'),
    sources2: [{ org: 'Trường Đại học Thủ đô Hà Nội (29/10/2026)', url: 'https://hnmu.edu.vn/en/nguyen-truong-scholarship-award-ceremony-2025-2026-academic-year' }, { org: 'VNHELP', url: 'https://vnhelp.org/' }],
    verifiedBy: BY
  }

  );
})();
