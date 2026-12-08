/* Bản đồ Rời Tổ — SOS / đường dây nóng (owner: GOV). Contract: SPEC-vn.md §8.
 * Every line was checked on 2026-12-08 against the page in `source.url`.
 * Ordered by urgency inside each group; groups in order of urgency.
 * Unconfirmed hours / cost are null on purpose — do not fill them in by guessing.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var CHECKED = '2026-12-08';
  function src(org, url) { return { org: org, url: url, checked: CHECKED }; }

  var H24 = { en: '24 hours, every day', vi: '24 giờ, tất cả các ngày' };
  // Luật Viễn thông 2023, Điều 25 khoản 3 điểm c: nhà mạng phải cung cấp miễn phí dịch vụ khẩn cấp (113, 114, 115).
  var EMERGENCY_FREE = 'https://thuviennhadat.vn/phap-luat/dich-vu-vien-thong-khan-cap-duoc-cung-cap-mien-phi-co-dung-khong-627056.html';

  SM.data.sos = {
    groups: [
      { id: 'danger', title: { en: 'You are in danger right now', vi: 'Bạn đang gặp nguy hiểm ngay lúc này' } },
      { id: 'abuse', title: { en: 'Someone is hurting you, or you are being sold or tricked', vi: 'Có người làm hại bạn, hoặc bạn bị lừa, bị bán' } },
      { id: 'money', title: { en: 'Law, insurance and papers', vi: 'Pháp luật, bảo hiểm, giấy tờ' } }
    ],
    lines: [
      {
        id: 'vn-113', group: 'danger',
        name: { en: 'Police', vi: 'Công an' },
        num: '113', tel: '113',
        desc: {
          en: 'Someone is attacking you, threatening you, or you see a crime. Say where you are first.',
          vi: 'Có người tấn công, đe dọa bạn, hoặc bạn thấy có tội phạm. Nói trước tiên bạn đang ở đâu.'
        },
        hours: H24, free: true, also: null,
        source: src('Luật Viễn thông 2023, Điều 25 (bản trích dẫn)', EMERGENCY_FREE)
      },
      {
        id: 'vn-115', group: 'danger',
        name: { en: 'Ambulance', vi: 'Cấp cứu' },
        num: '115', tel: '115',
        desc: {
          en: 'Someone is badly hurt or very sick, or has taken something to hurt themselves.',
          vi: 'Có người bị thương nặng, ốm nặng, hoặc đã uống/dùng thứ gì đó để làm hại bản thân.'
        },
        hours: H24, free: true, also: null,
        source: src('Luật Viễn thông 2023, Điều 25 (bản trích dẫn)', EMERGENCY_FREE)
      },
      {
        id: 'vn-114', group: 'danger',
        name: { en: 'Fire and rescue', vi: 'Cứu hỏa, cứu nạn' },
        num: '114', tel: '114',
        desc: {
          en: 'Fire, someone drowning, trapped in a lift or under a fallen building.',
          vi: 'Cháy nổ, có người đuối nước, kẹt thang máy, bị sập nhà.'
        },
        hours: H24, free: true, also: null,
        source: src('Luật Viễn thông 2023, Điều 25 (bản trích dẫn)', EMERGENCY_FREE),
      },
      {
        id: 'vn-112', group: 'danger',
        name: { en: 'Disasters and search & rescue', vi: 'Thiên tai, sự cố, tìm kiếm cứu nạn' },
        num: '112', tel: '112',
        desc: {
          en: 'Floods, landslides, storms and other disasters. It is linked to 113, 114 and 115.',
          vi: 'Lũ lụt, sạt lở, bão và các thảm họa khác. Tổng đài này nối với 113, 114, 115.'
        },
        hours: H24, free: true, also: null,
        source: src('Báo Sài Gòn Giải Phóng (Nghị định 200/2025/NĐ-CP)', 'https://www.sggp.org.vn/tong-dai-112-so-dien-thoai-tiep-nhan-thong-tin-ve-su-co-tham-hoa-post803914.html')
      },
      {
        id: 'vn-111', group: 'abuse',
        name: { en: 'National Child Protection Hotline', vi: 'Tổng đài quốc gia bảo vệ trẻ em' },
        num: '111', tel: '111',
        desc: {
          en: 'If an adult hits you, touches you in a way you do not want, keeps you from school or tries to sell you. Also the national anti-trafficking line. Anyone can call, also adults who are worried about a child.',
          vi: 'Khi người lớn đánh bạn, đụng chạm cơ thể bạn khi bạn không muốn, bắt bạn nghỉ học hay tìm cách bán bạn. Đây cũng là tổng đài quốc gia chống mua bán người. Ai cũng gọi được, kể cả người lớn đang lo cho một bạn nhỏ.'
        },
        hours: H24, free: true,
        also: { web: 'https://tongdai111.vn/' },
        source: src('Tổng đài 111 — Cục Bà mẹ và Trẻ em, Bộ Y tế', 'https://tongdai111.vn/tin-tuc/phong-chong-mua-ban-nguoi--hotline-111')
      },
      {
        id: 'vn-117', group: 'abuse',
        name: { en: 'National Domestic Violence Hotline', vi: 'Tổng đài quốc gia phòng, chống bạo lực gia đình' },
        num: '117', tel: '117',
        desc: {
          en: 'Violence at home: from a parent, partner, relative or someone you live with. They check how safe you are and can call the police or a shelter for you.',
          vi: 'Bạo lực trong nhà: từ cha mẹ, người yêu, chồng/vợ, họ hàng hay người sống cùng. Họ hỏi bạn có an toàn không và có thể báo công an, nơi tạm lánh giúp bạn.'
        },
        hours: H24, free: true, also: null,
        source: src('Báo Pháp luật Việt Nam (Bộ Văn hóa, Thể thao và Du lịch, 8/9/2026)', 'https://baophapluat.vn/chinh-thuc-ra-mat-tong-dai-quoc-gia-117-diem-tua-an-toan-24-7-cho-nguoi-bi-bao-luc-gia-dinh.html')
      },
      {
        id: 'vn-csaga', group: 'abuse',
        name: { en: 'CSAGA hotline (gender-based violence)', vi: 'Đường dây tư vấn CSAGA (bạo lực giới)' },
        num: '024 3333 5599', tel: '02433335599',
        desc: {
          en: 'Free advice on gender-based violence, family violence and LGBTQ issues, from a Hanoi organisation.',
          vi: 'Tư vấn miễn phí về bạo lực giới, bạo lực gia đình và các vấn đề LGBTQ, do một tổ chức ở Hà Nội thực hiện.'
        },
        hours: null, free: null,
        also: { web: 'https://csaga.org.vn/' },
        source: src('CSAGA', 'https://csaga.org.vn/')
      },
      {
        id: 'vn-hagar-1800', group: 'abuse',
        name: { en: 'Hagar hotline (trafficking, violence)', vi: 'Đường dây nóng Hagar (mua bán người, bạo lực)' },
        num: '1800 8284', tel: '18008284',
        desc: {
          en: 'You were sold, forced to work, or badly hurt, and need a safe place. Hagar can arrange shelter and counselling. Calls only from inside Vietnam; Zalo 0934 111 967.',
          vi: 'Bạn bị bán, bị ép làm việc hay bị làm hại nặng và cần chỗ an toàn. Hagar có thể giúp nơi tạm lánh và tư vấn. Chỉ gọi được trong Việt Nam; Zalo 0934 111 967.'
        },
        hours: { en: '24 hours, every day', vi: '24 giờ, tất cả các ngày' },
        free: true,
        also: { web: 'https://hagarinternational.org/about-hagar/where-we-work/vietnam' },
        source: src('Hagar International', 'https://hagarinternational.org/about-hagar/where-we-work/vietnam')
      },
      {
        id: 'vn-tgpl-1800', group: 'money',
        name: { en: 'Free state legal aid hotline', vi: 'Đường dây nóng trợ giúp pháp lý miễn phí' },
        num: '1800 1233', tel: '18001233',
        desc: {
          en: 'Ask if you can get a free state lawyer or legal adviser, and where to go. Children under 16 always qualify.',
          vi: 'Hỏi xem bạn có được luật sư, trợ giúp viên pháp lý của Nhà nước giúp miễn phí không, và nên đến đâu. Trẻ em dưới 16 tuổi luôn thuộc diện được giúp.'
        },
        hours: { en: 'Mon–Fri 8:00–17:00 (not on public holidays)', vi: 'Thứ Hai–Thứ Sáu, 8h–17h (trừ ngày lễ, Tết)' },
        free: true, also: null,
        source: src('Tạp chí Luật sư Việt Nam (Cục Phổ biến, giáo dục pháp luật và Trợ giúp pháp lý, Bộ Tư pháp)', 'https://lsvn.vn/cong-bo-duong-day-nong-tro-giup-phap-ly-a166193.html')
      },
      {
        id: 'vn-bhxh-1900', group: 'money',
        name: { en: 'Social and health insurance helpline (VSS)', vi: 'Tổng đài Bảo hiểm xã hội Việt Nam' },
        num: '1900 9068', tel: '19009068',
        desc: {
          en: 'Questions about your health insurance card, social insurance number or the VssID app. Calls cost money (1,000 VND a minute). Beware of fake numbers: this is the only official one.',
          vi: 'Hỏi về thẻ bảo hiểm y tế, mã số bảo hiểm xã hội hay ứng dụng VssID. Gọi số này mất phí (1.000 đồng/phút). Cẩn thận số giả: đây là số tổng đài duy nhất của ngành.'
        },
        hours: { en: 'Office hours', vi: 'Giờ hành chính' },
        free: false, also: { web: 'https://baohiemxahoi.gov.vn/' },
        source: src('Tuổi Trẻ (Bảo hiểm xã hội TP.HCM, 4/2025)', 'https://tuoitre.vn/bao-hiem-xa-hoi-tp-hcm-huong-dan-xu-ly-loi-khi-cap-nhat-can-cuoc-cong-dan-20250411234337567.htm')
      }
    ]
  };
})();
