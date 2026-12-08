/* Bản đồ Rời Tổ — cơ quan cấp tỉnh (owner: GOV)
 * One record per office: the province's public Job Service Centre (Trung tâm Dịch vụ việc làm, under Sở Nội vụ since 2025)
 * and the State Legal Aid Centre (Trung tâm Trợ giúp pháp lý nhà nước, under Sở Tư pháp).
 * Only offices whose post-merger (2025–2026) address or activity could be confirmed on a page we opened on 2026-12-08 are here.
 * Provinces / offices left out are listed in notes-vn/GOV.md. Addresses are copied as published.
 * Coordinates: OpenStreetMap Nominatim, only when it matched the house number; otherwise null (address kept).
 * The national explanation of each service is in programs-vn-national.js (vn-trung-tam-dich-vu-viec-lam, vn-tro-giup-phap-ly).
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  SM.data.programs = SM.data.programs || [];

  var CHECKED = '2026-12-08';
  var BY = 'Economix JP';
  function T(en, vi) { return { en: en, vi: vi }; }
  var OFFICE_HOURS = null; // not published on most pages — ask by phone

  /* ---------- Trung tâm Dịch vụ việc làm (Job Service Centre) ---------- */
  function jobCentre(o) {
    return {
      id: 'vn-dvvl-' + o.slug,
      name: T('Job Service Centre — ' + o.en, 'Trung tâm Dịch vụ việc làm ' + o.vi),
      hook: T('I need a job in ' + o.en, 'Mình cần tìm việc ở ' + o.vi),
      summary: T(
        'The public job centre of ' + o.en + '. Free job advice and job introductions, job fairs, information about vocational courses and unemployment insurance.',
        'Trung tâm việc làm công của ' + o.vi + '. Tư vấn, giới thiệu việc làm miễn phí, phiên giao dịch việc làm, thông tin học nghề và bảo hiểm thất nghiệp.'
      ),
      cat: ['work'],
      kind: 'place', basis: 'pref', pref: o.pref, right: false,
      amount: null, repay: null,
      who: T('Anyone looking for work in ' + o.en + '.', 'Bất kỳ ai đang tìm việc ở ' + o.vi + '.'),
      how: T('Call first or just go in with your ID card. Ask when the next job fair (phiên giao dịch việc làm) is.', 'Gọi trước hoặc đến thẳng, mang theo thẻ căn cước. Hỏi lịch phiên giao dịch việc làm tới.'),
      where: T(o.addr, o.addr),
      docs: [T('Citizen ID card', 'Thẻ căn cước'), T('CV and certificates if you have them', 'CV, bằng cấp nếu có')],
      ask: [T('I am looking for my first job. Can I get free job advice (tư vấn việc làm)?', 'Em đang tìm việc làm đầu tiên. Em có thể được tư vấn việc làm miễn phí không ạ?')],
      caution: null,
      supporter: T(
        'Public employment service organisation under the provincial Department of Home Affairs (Sở Nội vụ). Free counselling and placement: Law on Employment 2025 (74/2025/QH15) Art. 4.2.' + (o.noteEn ? ' ' + o.noteEn : ''),
        'Tổ chức dịch vụ việc làm công trực thuộc Sở Nội vụ. Tư vấn, giới thiệu việc làm miễn phí: khoản 2 Điều 4 Luật Việc làm 2025 (74/2025/QH15).' + (o.noteVi ? ' ' + o.noteVi : '')
      ),
      effort: 'low',
      for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['work', 'unsure'], care: [], careOnly: false, age: { min: 15, max: null }, areas: [o.pref] },
      deadline: null,
      contact: { phone: o.phone, phoneLabel: o.phoneLabel || null, line: null, chat: null, web: o.web, hours: o.hours || OFFICE_HOURS },
      locations: [{ name: 'Trung tâm Dịch vụ việc làm ' + o.vi, pref: o.pref, addr: o.addr, lat: o.lat, lng: o.lng, phone: o.phone, hours: o.hours || OFFICE_HOURS, note: null }],
      source: { org: 'Trung tâm Dịch vụ việc làm ' + o.vi, url: o.src, checked: CHECKED },
      sources2: [],
      verifiedBy: BY
    };
  }

  /* ---------- Trung tâm Trợ giúp pháp lý nhà nước (State Legal Aid Centre) ---------- */
  function legalAid(o) {
    return {
      id: 'vn-tgpl-' + o.slug,
      name: T('State Legal Aid Centre — ' + o.en, 'Trung tâm Trợ giúp pháp lý nhà nước ' + o.vi),
      hook: T('I need free legal help in ' + o.en, 'Mình cần được giúp về pháp luật miễn phí ở ' + o.vi),
      summary: T(
        'The state legal aid centre of ' + o.en + '. Children under 16 and other groups in the Law on Legal Aid get advice, and a legal aid officer or lawyer in court, for free.',
        'Trung tâm trợ giúp pháp lý của Nhà nước ở ' + o.vi + '. Trẻ em dưới 16 tuổi và các nhóm khác theo Luật Trợ giúp pháp lý được tư vấn, có trợ giúp viên pháp lý hoặc luật sư khi ra tòa, miễn phí.'
      ),
      cat: ['consult', 'procedures'],
      kind: 'place', basis: 'pref', pref: o.pref, right: true,
      amount: null, repay: 'none',
      who: T('Children under 16; young people 16–17 accused of a crime, or victims with financial difficulty; people from poor households; other groups in Art. 7 of the Law on Legal Aid.', 'Trẻ em dưới 16 tuổi; người 16–17 tuổi bị buộc tội, hoặc là bị hại có khó khăn về tài chính; người thuộc hộ nghèo; các nhóm khác ở Điều 7 Luật Trợ giúp pháp lý.'),
      how: T('Call or go to the centre with your papers. If you cannot reach them, call the national hotline 1800 1233 (free, Mon–Fri 8:00–17:00).', 'Gọi điện hoặc đến trung tâm mang theo giấy tờ. Nếu không liên lạc được, gọi đường dây nóng 1800 1233 (miễn phí, 8h–17h thứ Hai–Thứ Sáu).'),
      where: T(o.addr, o.addr),
      docs: [T('ID card or birth certificate', 'Thẻ căn cước hoặc giấy khai sinh'), T('Papers about your case', 'Giấy tờ về vụ việc')],
      ask: [T('I am under 16. I want free legal aid (trợ giúp pháp lý).', 'Em dưới 16 tuổi, em muốn được trợ giúp pháp lý miễn phí.')],
      caution: null,
      supporter: T(
        'Public legal aid centre under the provincial Department of Justice (Sở Tư pháp). Law on Legal Aid 2017 Art. 7–8; amending Law 05/2026/QH16 in force 01/01/2027.' + (o.noteEn ? ' ' + o.noteEn : ''),
        'Trung tâm trực thuộc Sở Tư pháp. Luật Trợ giúp pháp lý 2017 Điều 7–8; Luật sửa đổi 05/2026/QH16 hiệu lực 01/01/2027.' + (o.noteVi ? ' ' + o.noteVi : '')
      ),
      effort: 'low',
      for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: [o.pref] },
      deadline: null,
      contact: { phone: o.phone, phoneLabel: o.phoneLabel || null, line: null, chat: null, web: o.web, hours: null },
      locations: o.locations || [{ name: 'Trung tâm Trợ giúp pháp lý nhà nước ' + o.vi, pref: o.pref, addr: o.addr, lat: o.lat, lng: o.lng, phone: o.phone, hours: null, note: null }],
      source: { org: o.srcOrg, url: o.src, checked: CHECKED },
      sources2: [],
      verifiedBy: BY
    };
  }

  SM.data.programs.push(

    /* ===== Trung tâm Dịch vụ việc làm ===== */
    jobCentre({ slug: 'quang-ninh', pref: '22', en: 'Quảng Ninh', vi: 'Quảng Ninh',
      addr: 'Khu Đô Thị Cao Xanh - Hà Khánh B - Phường Cao Xanh, thành phố Quảng Ninh', lat: null, lng: null,
      phone: '02033835668', web: 'https://vieclam.quangninh.gov.vn/',
      hours: T('Mon–Fri 7:30–16:30', 'Thứ Hai–Thứ Sáu, 7h30–16h30'),
      src: 'https://vieclam.quangninh.gov.vn/' }),

    jobCentre({ slug: 'lai-chau', pref: '12', en: 'Lai Châu', vi: 'Lai Châu',
      addr: '301 đường Nguyễn Trãi, P. Quyết Thắng, TP. Lai Châu', lat: null, lng: null,
      phone: '0385898808', web: 'https://vieclam.laichau.gov.vn/',
      noteEn: 'The address on the site still uses the pre-2025 ward/city name.', noteVi: 'Địa chỉ trên trang vẫn ghi tên phường, thành phố trước sắp xếp 2025.',
      src: 'https://vieclam.laichau.gov.vn/' }),

    jobCentre({ slug: 'phu-tho', pref: '25', en: 'Phú Thọ', vi: 'Phú Thọ',
      addr: 'Số 3271, đường Hùng Vương, Khu 4, Phường Vân Phú, Tỉnh Phú Thọ', lat: null, lng: null,
      phone: '02103843475', web: 'https://vieclam.phutho.gov.vn/',
      src: 'https://vieclam.phutho.gov.vn/' }),

    jobCentre({ slug: 'quang-tri', pref: '44', en: 'Quảng Trị', vi: 'Quảng Trị',
      addr: 'Số 76 đường Hữu Nghị, phường Đồng Hới, tỉnh Quảng Trị', lat: 17.478326, lng: 106.603582,
      phone: '02326250999', web: 'https://vieclam.quangtri.gov.vn/',
      src: 'https://vieclam.quangtri.gov.vn/' }),

    jobCentre({ slug: 'nghe-an', pref: '40', en: 'Nghệ An', vi: 'Nghệ An',
      addr: 'Số 201, Đ. Phong Định Cảng, P. Trường Vinh, Nghệ An', lat: 18.670255, lng: 105.699506,
      phone: '02383550050', web: 'https://vieclamnghean.vn/',
      src: 'https://vieclamnghean.vn/' }),

    jobCentre({ slug: 'ninh-binh', pref: '37', en: 'Ninh Bình', vi: 'Ninh Bình',
      addr: 'Khu Làng Nghề Ninh Phong - Phường Nam Hoa Lư - Tỉnh Ninh Bình', lat: null, lng: null,
      phone: '02293886399', phoneLabel: T('Hotline', 'Đường dây nóng'), web: 'https://vieclamninhbinh.gov.vn/',
      src: 'https://vieclamninhbinh.gov.vn/' }),

    jobCentre({ slug: 'lang-son', pref: '20', en: 'Lạng Sơn', vi: 'Lạng Sơn',
      addr: '66 Lê Đại Hành, Phường Đông Kinh, Tỉnh Lạng Sơn', lat: null, lng: null,
      phone: '02056289289', web: 'https://vieclamlangson.gov.vn/',
      src: 'https://vieclamlangson.gov.vn/' }),

    jobCentre({ slug: 'dong-nai', pref: '75', en: 'Đồng Nai', vi: 'Đồng Nai',
      addr: 'Khu phố 15, phường Tam Hiệp, Thành phố Đồng Nai', lat: null, lng: null,
      phone: '02518823452', phoneLabel: T('Job advice and introductions', 'Tư vấn – giới thiệu việc làm'), web: 'https://vieclamdongnai.gov.vn/',
      src: 'https://vieclamdongnai.gov.vn/' }),

    jobCentre({ slug: 'tay-ninh', pref: '80', en: 'Tây Ninh', vi: 'Tây Ninh',
      addr: 'Số 78, Quốc lộ 1, Ấp 3, xã Bến Lức, tỉnh Tây Ninh', lat: null, lng: null,
      phone: '02723871711', web: 'https://vieclamtayninh.vn/',
      noteEn: 'Head office; the site also lists a second site and branches.', noteVi: 'Trụ sở chính; trang web còn ghi cơ sở 2 và các chi nhánh.',
      src: 'https://vieclamtayninh.vn/' }),

    jobCentre({ slug: 'can-tho', pref: '92', en: 'Cần Thơ', vi: 'thành phố Cần Thơ',
      addr: 'Số 160 đường 30 tháng 4, phường Ninh Kiều, thành phố Cần Thơ', lat: 10.028378, lng: 105.778331,
      phone: '0767938399', web: 'https://vieclamcantho.vn/',
      src: 'https://vieclamcantho.vn/' }),

    /* ===== Trung tâm Trợ giúp pháp lý nhà nước ===== */
    legalAid({ slug: 'an-giang', pref: '91', en: 'An Giang', vi: 'tỉnh An Giang',
      addr: 'Số 02 Nguyễn Công Trứ, Phường Rạch Giá, tỉnh An Giang', lat: null, lng: null,
      phone: '02973861627', web: 'https://tgpl.angiang.gov.vn/',
      srcOrg: 'Trung tâm Trợ giúp pháp lý nhà nước tỉnh An Giang', src: 'https://tgpl.angiang.gov.vn/Trang/TrangChu.aspx' }),

    legalAid({ slug: 'quang-ngai', pref: '51', en: 'Quảng Ngãi', vi: 'tỉnh Quảng Ngãi',
      addr: '63 Phan Đình Phùng, phường Cẩm Thành, tỉnh Quảng Ngãi', lat: null, lng: null,
      phone: null, web: 'https://stp.quangngai.gov.vn/danh-muc-cot-phai/phong-ban/trung-tam-tro-giup-phap-ly-nha-nuoc-tinh-so-1',
      noteEn: 'The department page lists only staff mobile numbers, so no office phone is given here.', noteVi: 'Trang của Sở chỉ ghi số di động của lãnh đạo, nên ở đây không ghi số điện thoại.',
      srcOrg: 'Sở Tư pháp tỉnh Quảng Ngãi', src: 'https://stp.quangngai.gov.vn/danh-muc-cot-phai/phong-ban/trung-tam-tro-giup-phap-ly-nha-nuoc-tinh-so-1' }),

    legalAid({ slug: 'tp-hcm', pref: '79', en: 'Ho Chi Minh City', vi: 'Thành phố Hồ Chí Minh',
      addr: 'Số 470 Nguyễn Tri Phương, phường Vườn Lài, TP. Hồ Chí Minh', lat: null, lng: null,
      phone: null, web: null,
      noteEn: 'Formed by merging the city\'s State Legal Aid Centres No. 1, 2 and 3.', noteVi: 'Hình thành trên cơ sở hợp nhất Trung tâm TGPL nhà nước số 1, 2, 3 của Thành phố.',
      locations: [
        { name: 'Trung tâm Trợ giúp pháp lý Nhà nước TP. Hồ Chí Minh — Trụ sở chính', pref: '79', addr: 'Số 470 Nguyễn Tri Phương, phường Vườn Lài, TP. Hồ Chí Minh', lat: null, lng: null, phone: null, hours: null, note: null },
        { name: 'Trung tâm Trợ giúp pháp lý Nhà nước TP. Hồ Chí Minh — Trụ sở 2', pref: '79', addr: 'Số 469 Đại lộ Bình Dương, phường Thủ Dầu Một, TP. Hồ Chí Minh', lat: null, lng: null, phone: null, hours: null, note: null },
        { name: 'Trung tâm Trợ giúp pháp lý Nhà nước TP. Hồ Chí Minh — Trụ sở 3', pref: '79', addr: 'Số 1939 Quốc lộ 55, xã Long Điền, TP. Hồ Chí Minh', lat: null, lng: null, phone: null, hours: null, note: null }
      ],
      srcOrg: 'Báo Pháp luật Việt Nam', src: 'https://baophapluat.vn/ra-mat-trung-tam-tro-giup-phap-ly-nha-nuoc-tp-hcm-sau-khi-hop-nhat-3-trung-tam.html' })

  );
})();
