/* Bản đồ Rời Tổ (Vietnam edition) — data/learn.js (owner: LEARN)
 * Học: short money lessons. Route #/learn and #/learn/ID (view: js/views/learn.js).
 *
 * SM.data.lessons = [{
 *   id, order, title:{en,vi}, lead:{en,vi}, level:'jr'|'hs'|'all', minutes, cat (SM.CATS key),
 *   steps:[ step, … ]   (4–7 per lesson)
 *   recap:[{en,vi}, …]          2–3 one-line takeaways for the last screen
 *   related:[programIds]        ids in data/programs-vn-*.js (views skip ids that do not exist)
 *   sources:[{ org, url }]      official / reputable pages read on `checked`
 *   checked:'2026-12-08'
 * }]
 * level: 'jr' = Lớp 6–9 (THCS), 'hs' = Lớp 10–12 and before leaving care, 'all' = everyone.
 *
 * Step types (every text object is {en, vi}):
 *   { type:'text', head?, en, vi, mark?:{en,vi}, big?:{en,vi,label?} }
 *       mark = the one phrase to highlight (a substring of the text in the same language); big = one large number.
 *   { type:'compare', head?, left:SIDE, right:SIDE, note? }
 *       SIDE = { title, tone:'free'|'loan'|'neutral', big?:{en,vi}, body?, points?:[…] }
 *   { type:'quiz', q, options:[{ en, vi, correct:bool, why }] }   exactly one correct option
 *   { type:'calc', kind:'interest'|'takehome'|'budget', head?, init:{…}, note? }
 *       interest: init { principal, rate (%/year), monthly }       → SM.data.learnCalc.interest(init)
 *       takehome: init { gross (lương tháng), social (đóng BHXH qua công ty) } → learnCalc.takehome(gross, opts)
 *       budget:   init { income, preset (SM.data.sim.presets key), rent } → learnCalc.budget(init)
 *
 * Every number in a lesson comes from a page listed in that lesson's sources (all opened on 2026-12-08).
 * Amounts are VND. SM.data.learnFacts keeps the numbers the calculators use, with their sources.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var CHECKED = '2026-12-08';
  function t(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, correct, why) { return { vi: vi, en: en, correct: !!correct, why: why }; }

  /* ------------------------------------------------------------------ sources (all opened on CHECKED) */
  var S = {
    nd293: { org: 'Chính phủ — Nghị định 293/2025/NĐ-CP (văn bản PDF)', url: 'https://static3.luatvietnam.vn/uploaded/others/2025/11/11/nghi_dinh-293-2025-nd-cp_1111074354.pdf' },
    nd293News: { org: 'Cổng TTĐT Chính phủ (xaydungchinhsach.chinhphu.vn)', url: 'https://xaydungchinhsach.chinhphu.vn/nghi-dinh-so-293-2025-nd-cp-quy-dinh-muc-luong-toi-thieu-doi-voi-nguoi-lao-dong-lam-viec-theo-hop-dong-lao-dong-119251110172808433.htm' },
    blld: { org: 'Quốc hội — Bộ luật Lao động 2019, văn bản hợp nhất 125/VBHN-VPQH (2025)', url: 'https://static3.luatvietnam.vn/uploaded/vietlawfile/2025/9/s_125_vbhn_vpqh_2025_110925084034.pdf' },
    bhxhRate: { org: 'LuatVietnam — mức đóng BHXH, BHYT, BHTN 2026 (Luật BHXH 2024)', url: 'https://luatvietnam.vn/bao-hiem/tu-2026-muc-dong-bhxh-bhyt-bhtn-cua-nld-va-nsdld-duoc-tinh-nhu-the-nao-563-106906-article.html' },
    baseSalary: { org: 'Báo Đại biểu Nhân dân — lương cơ sở từ 1/7/2026 (Nghị định 161/2026/NĐ-CP)', url: 'https://daibieunhandan.vn/muc-dong-muc-huong-bhxh-bhyt-se-dieu-chinh-theo-luong-co-so-moi-10417707.html' },
    pit110: { org: 'LuatVietnam — Nghị quyết 110/2025/UBTVQH15 (giảm trừ gia cảnh)', url: 'https://luatvietnam.vn/tin-van-ban-moi/chinh-thuc-nang-muc-giam-tru-gia-canh-len-155-trieu-thang-ap-dung-tu-ky-tinh-thue-2026-186-104778-article.html' },
    pitBrackets: { org: 'Báo Văn hóa — biểu thuế TNCN 5 bậc từ 2026', url: 'https://baovanhoa.vn/doi-song/cach-tinh-thue-thu-nhap-ca-nhan-tu-nam-2026-195107.html' },
    pit253: { org: 'LuatVietnam — Nghị định 253/2026/NĐ-CP (khấu trừ 10%)', url: 'https://luatvietnam.vn/tin-van-ban-moi/chinh-thuc-nang-nguong-khau-tru-thue-thu-nhap-vang-lai-len-5-trieu-dong-lan-tu-01-7-2026-186-110066-article.html' },
    pit253b: { org: 'LuatVietnam — điểm mới Nghị định 253/2026/NĐ-CP', url: 'https://luatvietnam.vn/thue-phi-le-phi/diem-moi-cua-nghi-dinh-253-2026-nd-cp-ve-thue-thu-nhap-ca-nhan-565-110102-article.html' },
    nso2024: { org: 'Cục Thống kê (NSO) — Khảo sát mức sống dân cư 2024', url: 'https://nso.gov.vn/tin-tuc-thong-ke/2025/05/thong-cao-bao-chi-ket-qua-khao-sat-muc-song-dan-cu-nam-2024/' },
    tt17: { org: 'LuatVietnam — Thông tư 17/2024/TT-NHNN (mở tài khoản thanh toán)', url: 'https://luatvietnam.vn/tin-van-ban-moi/3-truong-hop-khong-duoc-mo-tai-khoan-thanh-toan-online-tu-01-10-2024-186-98469-article.html' },
    accWarn: { org: 'Cổng TTĐT Chính phủ — Bộ Công an cảnh báo vi phạm qua tài khoản ngân hàng', url: 'https://xaydungchinhsach.chinhphu.vn/canh-bao-vi-pham-phap-luat-thong-qua-tai-khoan-ngan-hang-doi-voi-doanh-nghiep-ho-kinh-doanh-ca-nhan-119260908145039367.htm' },
    accCase: { org: 'Bộ Công an — Công an Khánh Hòa xử phạt cho mượn tài khoản', url: 'https://bocongan.gov.vn/bai-viet/cong-an-tinh-khanh-hoa-xu-phat-125-trieu-dong-truong-hop-cho-muon-tai-khoan-ngan-hang-1792658594' },
    usury: { org: 'LuatVietnam — lãi suất 20%/năm và tội cho vay nặng lãi', url: 'https://luatvietnam.vn/hinh-su/toi-cho-vay-nang-lai-bi-xu-ly-nhu-the-nao-569-27243-article.html' },
    tdDen: { org: 'Bộ Công an — cảnh báo “tín dụng đen” trên không gian mạng', url: 'https://bocongan.gov.vn/bai-viet/canh-bao-hoat-dong-tin-dung-den-cho-vay-lai-nang-tren-khong-gian-mang-1766661176' },
    scam: { org: 'Bộ Công an — cảnh báo “bắt cóc online” nhằm vào người trẻ', url: 'https://bocongan.gov.vn/bai-viet/canh-bao-thu-doan-lua-dao-bat-coc-online-nham-vao-nguoi-tre-1793524412' },
    sim: { org: 'Tạp chí Luật sư Việt Nam — giấy tờ đăng ký thuê bao (Nghị định 163/2024/NĐ-CP)', url: 'https://lsvn.vn/giay-to-su-dung-de-dang-ky-thong-tin-thue-bao-di-dong-a152010.html' },
    bhytThuTuc: { org: 'Cổng TTĐT Chính phủ — thủ tục khám, chữa bệnh BHYT', url: 'https://xaydungchinhsach.chinhphu.vn/quy-dinh-thu-tuc-kham-chua-benh-bao-hiem-y-te-119250815064952805.htm' },
    bhytApp: { org: 'Cổng TTĐT Chính phủ — Chính sách online: đi khám không cần thẻ giấy', url: 'https://chinhsachonline.chinhphu.vn/ba-cach-di-kham-benh-khong-can-mang-theo-the-bhyt-69663.htm' },
    bhytMuc: { org: 'Cổng TTĐT Chính phủ — hiểu đúng về mức hưởng BHYT', url: 'https://xaydungchinhsach.chinhphu.vn/hieu-dung-ve-muc-huong-quyen-loi-bhyt-119261104104922277.htm' },
    bhytHssv: { org: 'Cổng TTĐT Chính phủ — mức đóng BHYT học sinh, sinh viên', url: 'https://xaydungchinhsach.chinhphu.vn/nang-muc-ho-tro-dong-bao-hiem-y-te-voi-hoc-sinh-sinh-vien-119250731081509142.htm' },
    legalAid: { org: 'LuatVietnam — người được trợ giúp pháp lý (Luật 2017, sửa đổi 2026)', url: 'https://luatvietnam.vn/linh-vuc-khac/diem-moi-luat-sua-doi-luat-tro-giup-phap-ly-883-108713-article.html' },
    div: { org: 'Bảo hiểm tiền gửi Việt Nam', url: 'https://www.div.gov.vn/tu-ngay-12-12-2021-han-muc-tra-tien-bao-hiem-la-125-trieu-dong' },
    card: { org: 'LuatVietnam — thẻ tín dụng và lãi suất', url: 'https://luatvietnam.vn/tin-phap-luat/the-tin-dung-230-30323-article.html' },
    deposit: { org: 'LuatVietnam — tiền đặt cọc thuê trọ (Điều 328 Bộ luật Dân sự)', url: 'https://luatvietnam.vn/dan-su/doi-lai-tien-dat-coc-khi-chu-tro-khong-chiu-tra-568-35604-article.html' },
    tamTru: { org: 'LuatVietnam — đăng ký tạm trú khi thuê trọ (Luật Cư trú 2020)', url: 'https://luatvietnam.vn/hanh-chinh/sinh-vien-sau-khi-thue-nha-tro-phai-lam-ngay-viec-nay-de-tranh-bi-phat-nang-570-111658-article.html' },
    vbsp: { org: 'Báo Chính phủ — Quyết định 50/2026/QĐ-TTg (tín dụng học sinh, sinh viên)', url: 'https://baochinhphu.vn/hoc-sinh-sinh-vien-kho-khan-duoc-vay-den-8-trieu-dong-thang-102261105160543706.htm' },
    abroadLaw: { org: 'LuatVietnam — Luật số 22/2026/QH16 (người lao động đi làm việc ở nước ngoài)', url: 'https://luatvietnam.vn/lao-dong-tien-luong/diem-moi-cua-luat-nguoi-lao-dong-viet-nam-di-lam-viec-o-nuoc-ngoai-sua-doi-2026-562-112551-article.html' },
    abroadWarn: { org: 'VietnamPlus (TTXVN) — Bộ Ngoại giao cảnh báo việc làm “việc nhẹ lương cao”', url: 'https://en.vietnamplus.vn/vietnam-warns-citizens-against-suspicious-online-job-offers-abroad-post342811.vnp' },
    civilMinor: { org: 'LuatVietnam — năng lực hành vi dân sự của người chưa thành niên (Điều 21 Bộ luật Dân sự)', url: 'https://luatvietnam.vn/dan-su/nang-luc-hanh-vi-dan-su-cua-nguoi-chua-thanh-nien-568-93299-article.html' },
    game: { org: 'Tạp chí Luật sư Việt Nam — Nghị định 147/2024/NĐ-CP (thời gian chơi game)', url: 'https://lsvn.vn/nguoi-duoi-18-tuoi-khong-duoc-choi-mot-game-qua-60-phut-ngay-a149774.html' }
  };

  /* ------------------------------------------------------------------ facts (one place to update) */
  SM.data.learnFacts = {
    checked: CHECKED,
    // Nghị định 293/2025/NĐ-CP, Điều 3 — in force from 2026-01-01
    minWage: {
      from: '2026-01-01', decree: '293/2025/NĐ-CP', source: S.nd293,
      regions: { I: { month: 5310000, hour: 25500 }, II: { month: 4730000, hour: 22700 }, III: { month: 4140000, hour: 20000 }, IV: { month: 3700000, hour: 17800 } }
    },
    // employee share, Luật BHXH 2024 (Điều 32–34): BHXH 8% · BHYT 1.5% · BHTN 1% (total 10.5%)
    insurance: { pension: 0.08, health: 0.015, unemployment: 0.01, source: S.bhxhRate },
    // contribution salary cap = 20 × mức tham chiếu (= lương cơ sở 2,530,000 from 2026-07-01) = 50,600,000
    baseSalary: { vnd: 2530000, from: '2026-07-01', capTimes: 20, source: S.baseSalary },
    // Nghị quyết 110/2025/UBTVQH15: 15.5 million/month for the taxpayer, 6.2 million per dependant (tax year 2026)
    pitDeduction: { self: 15500000, dependant: 6200000, source: S.pit110 },
    // 5 brackets (monthly taxable income), Luật Thuế TNCN 2025
    pitBrackets: { upTo: [10000000, 30000000, 60000000, 100000000, Infinity], rate: [0.05, 0.10, 0.20, 0.30, 0.35], source: S.pitBrackets },
    // Nghị định 253/2026/NĐ-CP from 2026-07-01: 10% withheld from payments ≥ 5 million without a contract of 3+ months
    casualWithholding: { from: '2026-07-01', threshold: 5000000, rate: 0.10, source: S.pit253 },
    loanCap: { rate: 20, note: 'Bộ luật Dân sự 2015, Điều 468', source: S.usury },
    usury: { rate: 100, note: 'Bộ luật Hình sự, Điều 201: từ 5 lần mức 20%/năm', source: S.usury },
    depositInsurance: { vnd: 125000000, note: 'Quyết định 32/2021/QĐ-TTg, gồm gốc và lãi, một người tại một tổ chức', source: S.div },
    spending2024: { all: 3000000, urban: 3800000, rural: 2500000, food: 1400000, income: 5400000, note: 'bình quân 1 người 1 tháng, số làm tròn của NSO (“gần”, “xấp xỉ”)', source: S.nso2024 }
  };

  /* ------------------------------------------------------------------ calculators (pure; used by the calc steps) */
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }
  function pitOf(taxable) {
    var F = SM.data.learnFacts.pitBrackets, tax = 0, low = 0;
    taxable = Math.max(0, taxable);
    for (var i = 0; i < F.upTo.length && taxable > low; i++) {
      var hi = Math.min(taxable, F.upTo[i]);
      tax += (hi - low) * F.rate[i];
      low = F.upTo[i];
    }
    return Math.round(tax);
  }

  SM.data.learnCalc = {
    /** Fixed monthly repayment of a loan. Returns { months, total, interest, firstInterest, never }.
     *  never = true when the monthly payment does not even cover the first month's interest. */
    interest: function (o) {
      o = o || {};
      var P = Math.max(0, num(o.principal, 0)), r = Math.max(0, num(o.rate, 0)) / 100 / 12, A = Math.max(0, num(o.monthly, 0));
      var first = Math.round(P * r);
      if (!P) return { months: 0, total: 0, interest: 0, firstInterest: 0, never: false };
      if (A <= first) return { months: Infinity, total: Infinity, interest: Infinity, firstInterest: first, never: true };
      var b = P, m = 0, total = 0;
      while (b > 0 && m < 1200) {
        var i = Math.round(b * r), pay = Math.min(A, b + i);
        b = b + i - pay; total += pay; m++;
      }
      return { months: m, total: total, interest: total - P, firstInterest: first, never: false };
    },
    /** simple interest for `years` years at `rate` %/year */
    simple: function (principal, rate, years) {
      return Math.round(num(principal, 0) * num(rate, 0) / 100 * num(years, 1));
    },
    /** Rough monthly take-home pay in Vietnam (2026 rules), one person, no dependants.
     *  opts: { social:true (BHXH/BHYT/BHTN deducted by the employer) }
     *  Returns { gross, pension (BHXH 8%), health (BHYT 1.5%), unemp (BHTN 1%), social, incomeTax, net }.
     *  The contribution salary is taken as the gross, capped at 20 × the reference level. */
    takehome: function (gross, opts) {
      opts = opts || {};
      var F = SM.data.learnFacts, R = F.insurance;
      var g = Math.max(0, Math.round(num(gross, 0)));
      var inSocial = opts.social !== false;
      var base = Math.min(g, F.baseSalary.vnd * F.baseSalary.capTimes);
      var pension = inSocial ? Math.round(base * R.pension) : 0;
      var health = inSocial ? Math.round(base * R.health) : 0;
      var unemp = inSocial ? Math.round(g * R.unemployment) : 0;
      var social = pension + health + unemp;
      var incomeTax = pitOf(g - social - F.pitDeduction.self);
      return { gross: g, pension: pension, health: health, unemp: unemp, social: social, incomeTax: incomeTax, net: g - social - incomeTax };
    },
    /** Monthly budget from the money-tool presets (data/tools.js). Returns { income, items:[{k,label,value}], total, left }. */
    budget: function (o) {
      o = o || {};
      var sim = SM.data.sim || {}, presets = sim.presets || {};
      var p = presets[o.preset] || presets[sim.defaultPreset] || {};
      var items = (sim.expenses || []).map(function (e) { return { k: e.k, label: e.short || e.label, value: num(p[e.k], 0) }; });
      var total = items.reduce(function (s, x) { return s + x.value; }, 0);
      var income = num(o.income, num(p.income, 0));
      return { income: income, items: items, total: total, left: income - total };
    },
    pit: pitOf
  };

  /* ------------------------------------------------------------------ lessons */
  SM.data.lessons = [

    /* 01 ---------------------------------------------------------------- bank account & e-wallet */
    {
      id: 'tai-khoan-ngan-hang', order: 1, level: 'all', minutes: 3, cat: 'money',
      title: t('Tài khoản ngân hàng đầu tiên', 'Your first bank account'),
      lead: t('Lương, học bổng, tiền hỗ trợ đều về tài khoản. Tài khoản đứng tên bạn thì chỉ bạn được dùng.',
        'Wages, scholarships and support money all go into an account. An account in your name is for you alone.'),
      steps: [
        { type: 'text', head: t('Từ 15 tuổi, bạn tự mở được', 'From 15 you can open one yourself'),
          vi: 'Từ đủ 15 đến dưới 18 tuổi, bạn được mở tài khoản thanh toán, nhưng phải đến quầy ngân hàng, không mở qua app. Dưới 15 tuổi thì người đại diện theo pháp luật mở giúp.',
          en: 'From 15 to under 18 you can open a payment account, but at a bank counter, not in an app. Under 15, your legal representative opens it for you.',
          mark: t('phải đến quầy ngân hàng', 'at a bank counter') },
        { type: 'text', head: t('Mang gì theo?', 'What to bring'),
          vi: 'Mang căn cước của bạn. Nếu bạn sống ở trung tâm hay mái ấm, hỏi cô chú phụ trách đi cùng. Hỏi ngân hàng: phí hằng tháng bao nhiêu, số dư tối thiểu bao nhiêu.',
          en: 'Bring your ID card. If you live in a centre or a home, ask a staff member to come with you. Ask the bank about monthly fees and any minimum balance.',
          mark: t('phí hằng tháng bao nhiêu', 'monthly fees') },
        { type: 'quiz', q: t('Một người quen nói: “Cho anh mượn tài khoản nhận tiền giúp, anh trả 500.000 đồng.” Bạn làm gì?',
          'Someone you know says: “Lend me your account to receive some money. I’ll pay you 500,000 VND.” What do you do?'),
          options: [
            o('Đồng ý, vì chỉ nhận tiền giúp thôi', 'Say yes, it is only receiving money', false,
              t('Không nên. Cho mượn, cho thuê, bán tài khoản là vi phạm pháp luật. Tài khoản của bạn có thể bị dùng để nhận tiền lừa đảo, và bạn phải chịu trách nhiệm.', 'No. Lending, renting or selling an account breaks the law. Your account can be used for scam money, and you are held responsible.')),
            o('Từ chối, không đưa thẻ, mật khẩu hay mã OTP cho ai', 'Refuse, and never hand over your card, password or OTP', true,
              t('Đúng rồi. Bộ Công an khuyến cáo tuyệt đối không cho mượn, cho thuê, mua bán tài khoản hoặc mở tài khoản rồi giao cho người khác dùng.', 'Right. The Ministry of Public Security says never lend, rent or sell an account, or open one for someone else to use.')),
            o('Chỉ cho mượn một lần rồi đổi mật khẩu', 'Lend it once, then change the password', false,
              t('Một lần cũng đủ để tài khoản dính vào tiền phạm tội. Khi đó chủ tài khoản có thể bị xác minh và xử lý.', 'Once is enough for criminal money to pass through. The account owner can then be investigated and punished.'))
          ] },
        { type: 'text', head: t('Phạt rất nặng', 'Heavy fines'),
          vi: 'Từ 9/2/2026, mua, bán, thuê, cho thuê, mượn, cho mượn tài khoản có thể bị phạt tiền đến 200 triệu đồng (Nghị định 340/2025/NĐ-CP), nặng hơn thì bị xử lý hình sự. Tháng 10/2026, một người ở Khánh Hòa bị phạt 125 triệu đồng vì cho mượn tài khoản.',
          en: 'Since 9 Feb 2026, buying, selling, renting or lending an account can be fined up to 200 million VND (Decree 340/2025), and serious cases are crimes. In October 2026 a person in Khánh Hòa was fined 125 million VND for lending an account.',
          big: { vi: '200 triệu ₫', en: '200M VND', label: t('mức phạt tối đa', 'maximum fine') },
          mark: t('phạt tiền đến 200 triệu đồng', 'fined up to 200 million VND') },
        { type: 'compare', head: t('Tài khoản ngân hàng và ví điện tử', 'Bank account and e-wallet'),
          left: { title: t('Tài khoản ngân hàng', 'Bank account'), tone: 'neutral',
            body: t('Nơi nhận lương, học bổng, tiền hỗ trợ.', 'Where wages, scholarships and support are paid.'),
            points: [t('Mở tại quầy nếu bạn dưới 18 tuổi', 'Open at the counter if you are under 18'), t('Giữ kín mật khẩu và mã OTP', 'Keep your password and OTP secret')] },
          right: { title: t('Ví điện tử', 'E-wallet'), tone: 'neutral',
            body: t('Tiện để trả tiền nhỏ. Ví cũng gắn với danh tính của bạn.', 'Handy for small payments. It is tied to your identity too.'),
            points: [t('Không cho người khác dùng ví của bạn', 'Do not let anyone else use your wallet'), t('Không bấm link lạ để “nhận tiền”', 'Never tap strange links to “receive money”')] } }
      ],
      recap: [
        t('15–18 tuổi: mở tài khoản tại quầy, mang căn cước.', 'Age 15–18: open an account at the counter, with your ID.'),
        t('Không cho mượn, thuê, bán tài khoản. Phạt đến 200 triệu đồng.', 'Never lend, rent or sell your account. Fines reach 200 million VND.'),
        t('Mật khẩu và OTP là của riêng bạn.', 'Your password and OTP are yours alone.')
      ],
      related: ['vn-111', 'vn-tgpl-1800'],
      sources: [S.tt17, S.accWarn, S.accCase],
      checked: CHECKED
    },

    /* 02 ---------------------------------------------------------------- monthly budget */
    {
      id: 'ngan-sach-thang', order: 2, level: 'all', minutes: 3, cat: 'money',
      title: t('Chia tiền lương một tháng', 'Splitting a month’s pay'),
      lead: t('Tiền về tài khoản một lần, nhưng phải đủ dùng cả tháng. Chia ngay từ ngày đầu.',
        'Pay arrives once, but it has to last the whole month. Split it on day one.'),
      steps: [
        { type: 'text', head: t('Người Việt tiêu bao nhiêu?', 'What people in Vietnam spend'),
          vi: 'Năm 2024, chi tiêu bình quân một người một tháng ở thành thị gần 3,8 triệu đồng, ở nông thôn xấp xỉ 2,5 triệu đồng. Riêng ăn uống gần 1,4 triệu đồng.',
          en: 'In 2024 the average person spent almost 3.8 million VND a month in towns and cities and about 2.5 million in the countryside. Food and drink alone was almost 1.4 million.',
          big: { vi: '3,8 triệu ₫', en: '3.8M VND', label: t('thành thị, 1 người, 1 tháng (2024)', 'urban, per person, per month (2024)') } },
        { type: 'text', head: t('Ba cái ví', 'Three pots'),
          vi: 'Ngày nhận lương, chia ngay: tiền phải trả (nhà, điện nước, ăn), tiền để dành (dù chỉ một ít), rồi mới đến tiền tiêu thoải mái.',
          en: 'On payday, split it at once: money you must pay (rent, bills, food), money you save (even a little), and only then money to enjoy.',
          mark: t('tiền để dành', 'money you save') },
        { type: 'calc', kind: 'budget', head: t('Thử với số của bạn', 'Try it with your numbers'),
          init: { preset: 'r1', income: 4752000, rent: 0 },
          note: t('Thu nhập mẫu là lương tối thiểu vùng I (5.310.000 đồng) sau khi trừ 10,5% bảo hiểm. Tiền ăn mẫu là số bình quân 1,4 triệu đồng của Cục Thống kê. Kéo thanh “Tiền nhà” tới giá phòng bạn định thuê.',
            'The sample income is the Region I minimum wage (5,310,000 VND) minus 10.5% insurance. The sample food cost is the 1.4 million VND national average. Move “Rent” to the price of the room you have in mind.') },
        { type: 'quiz', q: t('Tháng này bạn thiếu 300.000 đồng. Việc nào nên làm trước?', 'You are 300,000 VND short this month. What should you do first?'),
          options: [
            o('Vay qua app trên mạng cho nhanh', 'Borrow quickly through an online app', false,
              t('App vay không rõ nguồn gốc thường có lãi rất cao và đòi nợ bằng cách đe dọa. Đó là cái bẫy.', 'Unknown loan apps often charge huge interest and threaten you to collect. It is a trap.')),
            o('Xem lại khoản nào cắt được, và nói với người bạn tin', 'Look for what you can cut, and talk to someone you trust', true,
              t('Đúng rồi. Thiếu tiền không phải lỗi của bạn. Cô chú ở trung tâm, thầy cô, hoặc các chương trình hỗ trợ có thể giúp.', 'Right. Being short is not your fault. Staff, teachers or support programmes can help.')),
            o('Không đóng tiền nhà tháng này', 'Skip this month’s rent', false,
              t('Nợ tiền nhà dễ làm mất chỗ ở và mất tiền cọc. Hãy nói chuyện sớm với chủ nhà và người hỗ trợ bạn.', 'Unpaid rent can cost you your room and your deposit. Talk early to the landlord and to someone who supports you.'))
          ] }
      ],
      recap: [
        t('Chia tiền ngay ngày nhận lương.', 'Split your money on payday.'),
        t('Để dành trước, tiêu sau.', 'Save first, spend after.'),
        t('Thiếu tiền thì hỏi người tin cậy, đừng vay app lạ.', 'If you are short, ask someone you trust, not a loan app.')
      ],
      related: ['vn-roi-trung-tam-hoa-nhap', 'vn-vay-von-hoc-sinh-sinh-vien'],
      cta: { href: '#/tools/money', label: t('Mở công cụ tính tiền', 'Open the money calculator') },
      sources: [S.nso2024, S.nd293, S.bhxhRate],
      checked: CHECKED
    },

    /* 03 ---------------------------------------------------------------- regional minimum wage */
    {
      id: 'luong-toi-thieu', order: 3, level: 'all', minutes: 3, cat: 'work',
      title: t('Lương tối thiểu vùng', 'The regional minimum wage'),
      lead: t('Không ai được trả bạn thấp hơn mức này. Mức tùy theo nơi công ty hoạt động.',
        'Nobody may pay you less than this. The level depends on where the employer operates.'),
      steps: [
        { type: 'text', head: t('Bốn vùng, bốn mức', 'Four regions, four levels'),
          vi: 'Từ 1/1/2026 (Nghị định 293/2025/NĐ-CP): vùng I 5.310.000 đồng/tháng, vùng II 4.730.000, vùng III 4.140.000, vùng IV 3.700.000 đồng/tháng.',
          en: 'From 1 Jan 2026 (Decree 293/2025): Region I 5,310,000 VND a month, Region II 4,730,000, Region III 4,140,000 and Region IV 3,700,000.',
          big: { vi: '5.310.000 ₫', en: '5,310,000 VND', label: t('vùng I, mỗi tháng', 'Region I, per month') } },
        { type: 'text', head: t('Làm theo giờ', 'Paid by the hour'),
          vi: 'Làm thêm theo giờ cũng có mức sàn: vùng I 25.500 đồng/giờ, vùng II 22.700, vùng III 20.000, vùng IV 17.800 đồng/giờ.',
          en: 'Hourly work has a floor too: Region I 25,500 VND an hour, Region II 22,700, Region III 20,000 and Region IV 17,800.',
          mark: t('25.500 đồng/giờ', '25,500 VND an hour') },
        { type: 'text', head: t('Mình ở vùng nào?', 'Which region am I in?'),
          vi: 'Vùng tính theo nơi công ty hoạt động, không theo quê bạn. Mỗi tỉnh có nhiều vùng: ví dụ ở Hà Nội, các phường trung tâm và nhiều xã là vùng I, còn lại là vùng II.',
          en: 'The region is where the employer operates, not where you come from. One province can have several regions: in Hanoi, central wards and many communes are Region I, the rest Region II.',
          mark: t('nơi công ty hoạt động', 'where the employer operates') },
        { type: 'quiz', q: t('Quán cà phê ở vùng I trả bạn 18.000 đồng một giờ. Như vậy là…', 'A café in Region I pays you 18,000 VND an hour. That is…'),
          options: [
            o('Bình thường, vì bạn mới đi làm', 'Normal, because you are new', false,
              t('Mới đi làm vẫn được hưởng mức tối thiểu. Vùng I là 25.500 đồng/giờ.', 'New workers get the minimum too. Region I is 25,500 VND an hour.')),
            o('Thấp hơn mức tối thiểu vùng I', 'Below the Region I minimum', true,
              t('Đúng rồi. 18.000 đồng thấp hơn 25.500 đồng/giờ. Bạn có quyền hỏi lại, và nhờ người lớn hoặc tổng đài hỗ trợ.', 'Right. 18,000 is below 25,500 VND an hour. You can question it and ask an adult or a helpline for support.')),
            o('Được, nếu bạn dưới 18 tuổi', 'Fine if you are under 18', false,
              t('Luật không cho trả người dưới 18 tuổi thấp hơn mức tối thiểu.', 'The decree sets one floor for every worker under a labour contract, whatever their age.'))
          ] },
        { type: 'text', head: t('Lưu lại để đối chiếu', 'Keep a record'),
          vi: 'Ghi giờ làm mỗi ngày và chụp lại bảng lương. Mỗi lần trả lương, công ty phải đưa bảng kê ghi rõ tiền lương và các khoản bị trừ.',
          en: 'Write down your hours every day and keep your pay statements. Each payday the employer must give you a statement showing pay and any deductions.',
          mark: t('phải đưa bảng kê', 'must give you a statement') }
      ],
      recap: [
        t('Vùng I: 5.310.000 đồng/tháng, 25.500 đồng/giờ (từ 1/1/2026).', 'Region I: 5,310,000 VND/month, 25,500 VND/hour (from 1 Jan 2026).'),
        t('Vùng tính theo nơi công ty hoạt động.', 'The region is where the employer operates.'),
        t('Ghi giờ làm, giữ bảng lương.', 'Log your hours, keep your pay statements.')
      ],
      related: ['vn-trung-tam-dich-vu-viec-lam', 'vn-tgpl-1800'],
      cta: { href: '#/tools/money', label: t('Tính tiền làm thêm theo giờ', 'Work out pay from an hourly wage') },
      sources: [S.nd293, S.nd293News, S.blld],
      checked: CHECKED
    },

    /* 04 ---------------------------------------------------------------- online loans */
    {
      id: 'vay-online-tin-dung-den', order: 4, level: 'all', minutes: 3, cat: 'money',
      title: t('Vay online và “tín dụng đen”', 'Online loans and loan sharks'),
      lead: t('“Vay không cần gặp mặt, có tiền sau vài giờ.” Nhanh thì có, nhưng cái giá rất đắt.',
        '“No meeting, cash in a few hours.” Fast, yes. But the price is very high.'),
      steps: [
        { type: 'text', head: t('Lãi là tiền thuê tiền', 'Interest is a rental fee for money'),
          vi: 'Vay 10 triệu đồng với lãi 20%/năm, sau 1 năm bạn trả khoảng 12 triệu. Phần thêm 2 triệu là tiền lãi.',
          en: 'Borrow 10 million VND at 20% a year and after one year you repay about 12 million. The extra 2 million is interest.',
          big: { vi: '+2 triệu ₫', en: '+2M VND', label: t('10 triệu · 20%/năm · 1 năm', '10M · 20%/year · 1 year') } },
        { type: 'text', head: t('Luật đặt mức trần', 'The law sets a ceiling'),
          vi: 'Vay giữa người với người, lãi không được quá 20%/năm (Bộ luật Dân sự). Cho vay từ 5 lần mức đó, tức trên 100%/năm, có thể là tội cho vay nặng lãi.',
          en: 'For loans between people, interest may not exceed 20% a year (Civil Code). Lending at 5 times that, over 100% a year, can be the crime of usury.',
          mark: t('không được quá 20%/năm', 'may not exceed 20% a year') },
        { type: 'calc', kind: 'interest', head: t('Tính thử', 'Try the numbers'),
          init: { principal: 5000000, rate: 20, monthly: 500000 },
          note: t('Thử đổi lãi suất lên 100% và xem số tháng phải trả tăng thế nào.', 'Try raising the rate to 100% and see how the number of months grows.') },
        { type: 'text', head: t('Bẫy trên mạng', 'The online trap'),
          vi: 'Công an cảnh báo các nhóm trên mạng quảng cáo “hỗ trợ tài chính siêu tốc”, “không cần thế chấp”. Họ dùng sim rác, tài khoản ảo, thuê tài khoản ngân hàng để cho vay lãi nặng.',
          en: 'The police warn about online groups offering “super-fast money” and “no collateral”. They use throwaway SIMs, fake profiles and rented bank accounts to lend at crushing rates.',
          mark: t('“không cần thế chấp”', '“no collateral”') },
        { type: 'quiz', q: t('App vay yêu cầu quyền đọc danh bạ và ảnh căn cước của bạn. Bạn làm gì?', 'A loan app asks for access to your contacts and a photo of your ID. What do you do?'),
          options: [
            o('Cho phép, vì app nào cũng vậy', 'Allow it, every app does that', false,
              t('Danh bạ và giấy tờ có thể bị dùng để nhắn tin, gọi điện đe dọa người quen của bạn khi đòi nợ.', 'Your contacts and ID can be used to message and threaten the people you know when they collect.')),
            o('Không vay. Hỏi người bạn tin trước khi vay bất cứ đâu', 'Do not borrow. Ask someone you trust before borrowing anywhere', true,
              t('Đúng rồi. Công an khuyến cáo không vay qua ứng dụng, mạng xã hội hoặc đường link không rõ nguồn gốc.', 'Right. The police advise never borrowing through apps, social media or links of unknown origin.')),
            o('Vay ít thôi cho an toàn', 'Borrow just a little to be safe', false,
              t('Vay ít cũng có thể bị đòi lãi rất cao và bị đe dọa.', 'Even small loans can come with huge interest and threats.'))
          ] }
      ],
      recap: [
        t('Lãi vay giữa người với người tối đa 20%/năm.', 'Interest between people: 20% a year at most.'),
        t('Trên 100%/năm có thể là tội cho vay nặng lãi.', 'Over 100% a year can be the crime of usury.'),
        t('Không vay qua app, nhóm mạng, link lạ.', 'No loans through unknown apps, groups or links.')
      ],
      related: ['vn-tgpl-1800', 'vn-vay-von-hoc-sinh-sinh-vien'],
      sources: [S.usury, S.tdDen],
      checked: CHECKED
    },

    /* 05 ---------------------------------------------------------------- online scams */
    {
      id: 'lua-dao-online', order: 5, level: 'all', minutes: 3, cat: 'consult',
      title: t('Cuộc gọi “công an” và “bắt cóc online”', 'Fake police calls and “online kidnapping”'),
      lead: t('Kẻ lừa đảo nhắm vào người trẻ: làm bạn sợ, bắt giữ bí mật, rồi bắt chuyển tiền.',
        'Scammers target young people: they scare you, make you keep it secret, then make you send money.'),
      steps: [
        { type: 'text', head: t('Chuyện có thật', 'This really happens'),
          vi: 'Tháng 10/2026, một bạn sinh năm 2008 nhận cuộc gọi tự xưng là công an, nói bạn dính đường dây rửa tiền. Vì sợ, bạn đã chuyển hơn 1,98 tỷ đồng.',
          en: 'In October 2026, a young person born in 2008 got a call from someone claiming to be police, saying they were linked to money laundering. Out of fear, they sent over 1.98 billion VND.',
          big: { vi: '1,98 tỷ ₫', en: '1.98 billion VND', label: t('bị lừa trong một vụ (TP.HCM, 10/2026)', 'lost in one case (HCMC, Oct 2026)') } },
        { type: 'text', head: t('Công an thật không làm vậy', 'Real police never do this'),
          vi: 'Công an không yêu cầu chuyển tiền để chứng minh vô tội, không lấy lời khai qua ứng dụng gọi video, không bắt bạn thuê khách sạn hay cắt liên lạc với gia đình.',
          en: 'Police never ask you to send money to prove your innocence, never question you by video app, and never tell you to stay in a hotel or cut off your family.',
          mark: t('không yêu cầu chuyển tiền', 'never ask you to send money') },
        { type: 'quiz', q: t('Người gọi nói: “Đừng kể với ai, bật camera liên tục, đến khách sạn chờ lệnh.” Bạn làm gì?', 'The caller says: “Tell no one, keep your camera on, go to a hotel and wait.” What do you do?'),
          options: [
            o('Làm theo để không bị bắt', 'Do as told so you are not arrested', false,
              t('Đây đúng là “bắt cóc online”. Kẻ gian điều khiển bạn từ xa để lấy tiền.', 'This is exactly “online kidnapping”. Criminals control you from a distance to take your money.')),
            o('Cúp máy, kể cho người tin cậy, đến công an gần nhất', 'Hang up, tell someone you trust, go to the nearest police station', true,
              t('Đúng rồi. Bình tĩnh, chấm dứt liên lạc, và tự đến cơ quan công an để kiểm tra.', 'Right. Stay calm, end the contact, and go to a police station yourself to check.')),
            o('Chuyển một ít tiền để họ tin mình', 'Send a little money so they trust you', false,
              t('Một lần chuyển sẽ kéo theo nhiều lần nữa. Không chuyển bất kỳ khoản nào.', 'One transfer leads to more. Do not send anything.'))
          ] },
        { type: 'text', head: t('Dấu hiệu cần dừng ngay', 'Signs to stop at once'),
          vi: 'Đe dọa, bắt giữ bí mật, bắt đi một mình đến chỗ riêng, bắt bật camera liên tục, bắt chuyển tiền để “xác minh”. Gặp một dấu hiệu là đủ để dừng.',
          en: 'Threats, demands for secrecy, going alone somewhere private, keeping the camera on, sending money “to verify”. One sign is enough to stop.',
          mark: t('Gặp một dấu hiệu là đủ để dừng', 'One sign is enough to stop') },
        { type: 'text', head: t('Lỡ chuyển rồi thì sao?', 'Already sent money?'),
          vi: 'Không phải lỗi của bạn. Báo ngay cho ngân hàng và công an, giữ lại tin nhắn, số điện thoại, biên lai chuyển tiền. Nói với người lớn bạn tin.',
          en: 'It is not your fault. Tell your bank and the police straight away, and keep the messages, numbers and transfer receipts. Tell an adult you trust.',
          mark: t('Không phải lỗi của bạn', 'It is not your fault') }
      ],
      recap: [
        t('Công an thật không bắt chuyển tiền, không hỏi cung qua video.', 'Real police never ask for money or question you by video.'),
        t('Bị bắt giữ bí mật là dấu hiệu lừa đảo.', 'Being told to keep it secret is a scam sign.'),
        t('Cúp máy, kể với người tin cậy, đến công an.', 'Hang up, tell someone, go to the police.')
      ],
      related: ['vn-111', 'vn-113'],
      sources: [S.scam],
      checked: CHECKED
    },

    /* 06 ---------------------------------------------------------------- SIM in your own name */
    {
      id: 'sim-chinh-chu', order: 6, level: 'all', minutes: 2, cat: 'procedures',
      title: t('Số điện thoại đứng tên bạn', 'A phone number in your own name'),
      lead: t('Số điện thoại gắn với ngân hàng, ví, VNeID. Nó phải là của bạn, và chỉ của bạn.',
        'Your number is linked to your bank, e-wallet and VNeID. It must be yours, and yours alone.'),
      steps: [
        { type: 'text', head: t('Đăng ký theo tuổi', 'Registering by age'),
          vi: 'Từ đủ 6 đến dưới 15 tuổi, bạn đăng ký thuê bao được nếu có giấy tờ tùy thân, nhưng cần văn bản đồng ý của cha, mẹ hoặc người giám hộ. Dưới 6 tuổi thì người giám hộ đăng ký.',
          en: 'From 6 to under 15 you can register a number if you have ID, but you need written consent from a parent or guardian. Under 6, the guardian registers it.',
          mark: t('văn bản đồng ý', 'written consent') },
        { type: 'text', head: t('Sim thứ tư', 'The fourth SIM'),
          vi: 'Ba số đầu tiên chỉ cần xuất trình giấy tờ và ký xác nhận. Từ số thứ tư trở lên phải ký hợp đồng tại điểm giao dịch của nhà mạng.',
          en: 'For your first three numbers you show ID and sign a confirmation. From the fourth number you must sign a contract at the operator’s own shop.',
          mark: t('Từ số thứ tư', 'From the fourth number') },
        { type: 'quiz', q: t('Một người lạ nhờ bạn đăng ký sim bằng căn cước của bạn, trả 200.000 đồng. Bạn nghĩ sao?', 'A stranger asks you to register a SIM with your ID for 200,000 VND. What do you think?'),
          options: [
            o('Tiền dễ kiếm, không sao', 'Easy money, no problem', false,
              t('Sim đứng tên bạn có thể bị dùng để lừa đảo hay cho vay nặng lãi. Công an cho biết các nhóm tín dụng đen dùng “sim rác”.', 'A SIM in your name can be used for scams or loan sharking. Police say loan-shark groups use throwaway SIMs.')),
            o('Từ chối. Sim đứng tên ai thì người đó chịu trách nhiệm', 'Refuse. The person named on the SIM is responsible', true,
              t('Đúng rồi. Giữ giấy tờ của bạn cho riêng bạn.', 'Right. Keep your documents for yourself.'))
          ] },
        { type: 'text', head: t('Khi đổi số', 'When you change numbers'),
          vi: 'Đổi số thì cập nhật ngay ở ngân hàng, ví điện tử và các tài khoản quan trọng. Mã OTP gửi về số cũ có thể rơi vào tay người khác.',
          en: 'If you change numbers, update your bank, e-wallet and key accounts at once. OTP codes sent to an old number can reach someone else.',
          mark: t('cập nhật ngay', 'update … at once') }
      ],
      recap: [
        t('6–15 tuổi: cần văn bản đồng ý của người giám hộ.', 'Age 6–15: you need a guardian’s written consent.'),
        t('Không đăng ký sim hộ người khác.', 'Never register a SIM for someone else.'),
        t('Đổi số: cập nhật ngân hàng ngay.', 'New number: update your bank straight away.')
      ],
      related: [],
      sources: [S.sim, S.tdDen],
      checked: CHECKED
    },

    /* 07 ---------------------------------------------------------------- health insurance */
    {
      id: 'bhyt-di-kham', order: 7, level: 'all', minutes: 3, cat: 'procedures',
      title: t('Bảo hiểm y tế: đi khám thế nào', 'Health insurance: seeing a doctor'),
      lead: t('Có thẻ BHYT, phần lớn tiền khám chữa bệnh do quỹ trả. Bạn cần biết mang gì và đi đâu.',
        'With a health insurance card, the fund pays most of the bill. Know what to bring and where to go.'),
      steps: [
        { type: 'text', head: t('Không cần thẻ giấy', 'No paper card needed'),
          vi: 'Khi đi khám, bạn xuất trình căn cước, hoặc tài khoản VNeID mức 2 đã tích hợp thẻ BHYT, hoặc thẻ BHYT bản giấy hay bản điện tử (VssID).',
          en: 'At the clinic, show your ID card, or a level-2 VNeID account with your card added, or your health insurance card on paper or in the VssID app.',
          mark: t('căn cước', 'your ID card') },
        { type: 'text', head: t('Cấp cứu', 'Emergencies'),
          vi: 'Cấp cứu thì cứ vào viện trước. Bạn chỉ cần xuất trình thông tin thẻ BHYT trước khi kết thúc đợt điều trị.',
          en: 'In an emergency, go to hospital first. You only need to show your insurance details before the treatment ends.',
          mark: t('trước khi kết thúc đợt điều trị', 'before the treatment ends') },
        { type: 'compare', head: t('Mức hưởng không phải là toàn bộ hóa đơn', 'Coverage is not the whole bill'),
          left: { title: t('Quỹ BHYT trả', 'The fund pays'), tone: 'free', big: t('80% · 95% · 100%', '80% · 95% · 100%'),
            body: t('Tùy nhóm của bạn và nơi khám.', 'Depending on your group and where you go.') },
          right: { title: t('Bạn có thể phải trả', 'You may still pay'), tone: 'loan',
            body: t('Thuốc, dịch vụ ngoài danh mục, khám theo yêu cầu.', 'Items outside the list and “on request” services.') },
          note: t('Tự đến cơ sở cấp cao hơn khi không cấp cứu, mức hưởng có thể từ 30% đến 100%.', 'Going straight to a higher-level hospital when it is not an emergency can mean 30% to 100% coverage.') },
        { type: 'quiz', q: t('Học sinh, sinh viên đóng BHYT thế nào?', 'How do students pay for health insurance?'),
          options: [
            o('Tự đóng toàn bộ', 'They pay the full amount', false,
              t('Ngân sách nhà nước hỗ trợ tối thiểu 50% mức đóng cho học sinh, sinh viên (Nghị định 188/2025/NĐ-CP).', 'The State pays at least 50% for students (Decree 188/2025).')),
            o('Nhà nước hỗ trợ ít nhất một nửa', 'The State pays at least half', true,
              t('Đúng rồi. Mức đóng là 4,5% lương cơ sở mỗi tháng, nhà nước hỗ trợ tối thiểu 50%. Năm học 2025–2026, học sinh, sinh viên đóng tối đa 631.800 đồng/năm.', 'Right. The rate is 4.5% of the base salary a month and the State pays at least 50%. In 2025–2026, students paid at most 631,800 VND a year.')),
            o('Học sinh không cần BHYT', 'Students do not need it', false,
              t('Học sinh, sinh viên tham gia BHYT, thường đóng qua trường.', 'Students do join health insurance, usually through their school.'))
          ] },
        { type: 'text', head: t('Hỏi trước khi rời nơi chăm sóc', 'Ask before you leave care'),
          vi: 'Trước ngày rời tổ, hỏi cô chú: thẻ BHYT của mình hết hạn khi nào, ai đóng tiếp. Hết hạn thì đi khám phải tự trả toàn bộ.',
          en: 'Before your leaving day, ask staff when your card runs out and who pays next. With an expired card, you pay the full bill.',
          mark: t('hết hạn khi nào', 'when your card runs out') }
      ],
      recap: [
        t('Đi khám: mang căn cước hoặc mở VNeID/VssID.', 'At the clinic: show your ID card or VNeID/VssID.'),
        t('Cấp cứu: vào viện trước, giấy tờ sau.', 'Emergency: treatment first, papers later.'),
        t('Biết thẻ BHYT hết hạn khi nào.', 'Know when your card expires.')
      ],
      related: ['vn-the-bhyt-mien-phi', 'vn-roi-trung-tam-hoa-nhap'],
      sources: [S.bhytThuTuc, S.bhytApp, S.bhytMuc, S.bhytHssv],
      checked: CHECKED
    },

    /* 08 ---------------------------------------------------------------- legal aid / when to ask */
    {
      id: 'tro-giup-phap-ly', order: 8, level: 'all', minutes: 2, cat: 'consult',
      title: t('Khi nào cần nhờ giúp', 'When to ask for help'),
      lead: t('Bị nợ lương, bị lừa, bị đe dọa: bạn không phải tự xoay xở một mình.',
        'Unpaid wages, scams, threats: you do not have to handle it alone.'),
      steps: [
        { type: 'text', head: t('Trợ giúp pháp lý miễn phí', 'Free legal aid'),
          vi: 'Nhà nước có trợ giúp pháp lý miễn phí. Trẻ em, người thuộc hộ nghèo, hộ cận nghèo, nạn nhân mua bán người là những nhóm được trợ giúp.',
          en: 'The State provides free legal aid. Children, people from poor or near-poor households and victims of trafficking are among those who qualify.',
          mark: t('miễn phí', 'free') },
        { type: 'text', head: t('Từ 16 đến dưới 18 tuổi', 'Aged 16 to under 18'),
          vi: 'Nếu bạn từ đủ 16 đến dưới 18 tuổi và liên quan đến một vụ án hình sự, kể cả là người bị hại hay người làm chứng, bạn cũng được trợ giúp pháp lý.',
          en: 'If you are 16 or 17 and involved in a criminal case, including as a victim or a witness, you also qualify for legal aid.',
          mark: t('người bị hại hay người làm chứng', 'a victim or a witness') },
        { type: 'quiz', q: t('Chủ quán nợ lương bạn hai tháng. Bước đầu tiên là gì?', 'Your boss owes you two months’ pay. What is the first step?'),
          options: [
            o('Im lặng, vì sợ mất việc', 'Say nothing, you might lose the job', false,
              t('Im lặng làm số nợ lớn thêm. Luật cho phép nghỉ việc không cần báo trước khi không được trả đủ lương hoặc trả không đúng hạn.', 'Silence lets the debt grow. The law lets you quit without notice if you are not paid in full or on time.')),
            o('Gom bằng chứng (giờ làm, tin nhắn, bảng lương) rồi hỏi nơi hỗ trợ', 'Collect proof (hours, messages, pay statements) and ask for help', true,
              t('Đúng rồi. Bằng chứng giúp người hỗ trợ bạn làm việc nhanh hơn.', 'Right. Evidence helps the people supporting you act faster.'))
          ] },
        { type: 'text', head: t('Nguy hiểm ngay bây giờ?', 'In danger right now?'),
          vi: 'Nếu bạn đang gặp nguy hiểm, bấm nút Khẩn cấp ở đầu trang để gọi ngay. Ở đó có số điện thoại các đường dây nóng.',
          en: 'If you are in danger now, tap the SOS button at the top of the screen to call. The hotline numbers are there.',
          mark: t('nút Khẩn cấp', 'the SOS button') }
      ],
      recap: [
        t('Trẻ em và người khó khăn được trợ giúp pháp lý miễn phí.', 'Children and people in hardship get free legal aid.'),
        t('Giữ bằng chứng: tin nhắn, giờ làm, biên lai.', 'Keep proof: messages, hours, receipts.'),
        t('Nguy hiểm: bấm Khẩn cấp.', 'In danger: tap SOS.')
      ],
      related: ['vn-tgpl-1800', 'vn-111'],
      sources: [S.legalAid, S.blld],
      checked: CHECKED
    },

    /* 09 ---------------------------------------------------------------- working under 18 (jr) */
    {
      id: 'duoi-18-di-lam', order: 9, level: 'jr', minutes: 3, cat: 'work',
      title: t('Dưới 18 tuổi đi làm thêm', 'Part-time work under 18'),
      lead: t('Luật bảo vệ người lao động chưa thành niên. Biết luật để không bị ép làm quá sức.',
        'The law protects workers under 18. Know it so nobody overworks you.'),
      steps: [
        { type: 'text', head: t('Tuổi nào làm được gì', 'What you can do at each age'),
          vi: 'Dưới 13 tuổi chỉ được làm nghệ thuật, thể dục, thể thao, có cơ quan lao động tỉnh đồng ý. Từ 13 đến dưới 15 tuổi chỉ làm việc nhẹ theo danh mục của Bộ.',
          en: 'Under 13, only arts and sports work, with approval from the provincial labour office. From 13 to under 15, only light jobs on the ministry’s list.',
          mark: t('chỉ làm việc nhẹ', 'only light jobs') },
        { type: 'compare', head: t('Giờ làm tối đa', 'Maximum hours'),
          left: { title: t('Dưới 15 tuổi', 'Under 15'), tone: 'neutral', big: t('4 giờ/ngày', '4 h a day'),
            body: t('20 giờ/tuần. Không làm thêm giờ, không làm ban đêm.', '20 hours a week. No overtime, no night work.') },
          right: { title: t('15 đến dưới 18 tuổi', '15 to under 18'), tone: 'neutral', big: t('8 giờ/ngày', '8 h a day'),
            body: t('40 giờ/tuần.', '40 hours a week.') } },
        { type: 'text', head: t('Giấy tờ và sự đồng ý', 'Papers and consent'),
          vi: 'Công ty muốn nhận người dưới 18 tuổi phải có sự đồng ý của cha, mẹ hoặc người giám hộ. Dưới 15 tuổi phải ký hợp đồng bằng văn bản với cả bạn và người đại diện của bạn.',
          en: 'An employer needs a parent’s or guardian’s consent to hire anyone under 18. Under 15, there must be a written contract signed with you and your representative.',
          mark: t('sự đồng ý của cha, mẹ hoặc người giám hộ', 'a parent’s or guardian’s consent') },
        { type: 'quiz', q: t('Bạn 16 tuổi. Việc nào luật cấm?', 'You are 16. Which job does the law forbid?'),
          options: [
            o('Phụ bán hàng ở tiệm sách', 'Helping in a bookshop', false,
              t('Việc bán hàng nhẹ không nằm trong danh sách cấm.', 'Light shop work is not on the banned list.')),
            o('Làm ở công trường xây dựng', 'Working on a building site', true,
              t('Đúng rồi. Luật cấm người từ 15 đến dưới 18 tuổi làm ở công trường, dưới nước, dưới lòng đất, và làm việc với rượu, bia, thuốc lá.', 'Right. People aged 15–17 may not work on building sites, underwater or underground, or with alcohol, beer or tobacco.')),
            o('Dạy kèm cho em nhỏ', 'Tutoring a younger child', false,
              t('Dạy kèm không nằm trong danh sách cấm.', 'Tutoring is not on the banned list.'))
          ] },
        { type: 'text', head: t('Việc học đến trước', 'School comes first'),
          vi: 'Với người dưới 15 tuổi, công ty phải xếp giờ làm không ảnh hưởng giờ học. Người lao động chưa thành niên làm đủ 12 tháng được nghỉ phép năm 14 ngày.',
          en: 'For under-15s, the employer must set hours that do not clash with school. Workers under 18 get 14 days of paid leave after 12 months.',
          mark: t('không ảnh hưởng giờ học', 'do not clash with school') }
      ],
      recap: [
        t('13–15 tuổi: việc nhẹ, tối đa 4 giờ/ngày.', 'Age 13–15: light work, 4 hours a day at most.'),
        t('15–18 tuổi: tối đa 8 giờ/ngày, 40 giờ/tuần.', 'Age 15–18: 8 hours a day, 40 a week at most.'),
        t('Cần người giám hộ đồng ý.', 'Your guardian must agree.')
      ],
      related: ['vn-trung-tam-dich-vu-viec-lam', 'vn-111'],
      cta: { href: '#/tools/money', label: t('Tính tiền làm thêm', 'Work out part-time pay') },
      sources: [S.blld, S.nd293],
      checked: CHECKED
    },

    /* 10 ---------------------------------------------------------------- games & in-app spending (jr) */
    {
      id: 'nap-game', order: 10, level: 'jr', minutes: 2, cat: 'money',
      title: t('Nạp game và mua trong app', 'Game top-ups and in-app buys'),
      lead: t('Mỗi lần nạp chỉ vài chục nghìn, nhưng cộng lại cả tháng thì không nhỏ.',
        'Each top-up is small, but a month of them adds up.'),
      steps: [
        { type: 'text', head: t('Dưới 15 tuổi cần người đồng ý', 'Under 15 you need consent'),
          vi: 'Từ đủ 6 đến dưới 15 tuổi, giao dịch phải được người đại diện theo pháp luật đồng ý, trừ những giao dịch nhỏ phục vụ sinh hoạt hằng ngày phù hợp với lứa tuổi.',
          en: 'From 6 to under 15, deals need your legal representative’s consent, except small everyday ones suited to your age.',
          mark: t('được người đại diện theo pháp luật đồng ý', 'your legal representative’s consent') },
        { type: 'text', head: t('Giới hạn thời gian chơi', 'Playing-time limits'),
          vi: 'Theo Nghị định 147/2024/NĐ-CP, người dưới 18 tuổi chơi mỗi trò không quá 60 phút một ngày, tổng tất cả trò không quá 180 phút.',
          en: 'Under Decree 147/2024, under-18s may play each game for at most 60 minutes a day, and all games for at most 180 minutes in total.',
          big: { vi: '60 phút', en: '60 min', label: t('mỗi trò, mỗi ngày', 'per game, per day') } },
        { type: 'quiz', q: t('Một người lạ trên mạng rủ bạn mua tài khoản game “xịn” giá rẻ, chuyển khoản trước. Bạn làm gì?', 'A stranger online offers a cheap “premium” game account if you pay first. What do you do?'),
          options: [
            o('Chuyển tiền trước cho nhanh', 'Pay first to be quick', false,
              t('Mua bán với người lạ, trả trước, rất dễ mất tiền mà không nhận được gì.', 'Paying strangers in advance often means losing the money and getting nothing.')),
            o('Không mua, và kể với người lớn', 'Do not buy, and tell an adult', true,
              t('Đúng rồi. Nếu đã chuyển tiền, giữ lại tin nhắn và báo cho người lớn ngay.', 'Right. If you already paid, keep the messages and tell an adult at once.'))
          ] },
        { type: 'text', head: t('Đặt giới hạn cho mình', 'Set your own limit'),
          vi: 'Chọn trước một số tiền cho game mỗi tháng. Không lưu thẻ hay ví điện tử trong game. Hết tiền tháng này thì chờ tháng sau.',
          en: 'Pick a game budget for the month in advance. Do not save a card or e-wallet in the game. When it is gone, wait for next month.',
          mark: t('Không lưu thẻ hay ví điện tử', 'Do not save a card or e-wallet') }
      ],
      recap: [
        t('Dưới 15 tuổi: giao dịch lớn cần người đại diện đồng ý.', 'Under 15: bigger deals need your representative’s consent.'),
        t('Không trả trước cho người lạ.', 'Never pay strangers first.'),
        t('Đặt ngân sách game mỗi tháng.', 'Set a monthly game budget.')
      ],
      related: ['vn-111'],
      sources: [S.civilMinor, S.game],
      checked: CHECKED
    },

    /* 11 ---------------------------------------------------------------- saving & interest (jr) */
    {
      id: 'tiet-kiem-lai-suat', order: 11, level: 'jr', minutes: 2, cat: 'money',
      title: t('Để dành tiền và lãi tiết kiệm', 'Saving and savings interest'),
      lead: t('Lãi có thể làm bạn mất tiền khi vay, nhưng giúp tiền của bạn lớn lên khi gửi.',
        'Interest costs you money when you borrow, and grows your money when you save.'),
      steps: [
        { type: 'text', head: t('Để dành đều đặn', 'Save regularly'),
          vi: 'Mỗi tháng để dành 200.000 đồng, sau một năm bạn có 2.400.000 đồng, chưa tính lãi. Số nhỏ nhưng đều đặn quan trọng hơn số lớn thất thường.',
          en: 'Save 200,000 VND a month and after a year you have 2,400,000 VND before interest. Small and steady beats big and irregular.',
          big: { vi: '2.400.000 ₫', en: '2,400,000 VND', label: t('200.000 × 12 tháng', '200,000 × 12 months') } },
        { type: 'compare', head: t('Cùng là lãi, hai chiều ngược nhau', 'Same interest, opposite directions'),
          left: { title: t('Khi bạn gửi tiết kiệm', 'When you save'), tone: 'free',
            body: t('Ngân hàng trả lãi cho bạn.', 'The bank pays you interest.') },
          right: { title: t('Khi bạn vay', 'When you borrow'), tone: 'loan',
            body: t('Bạn trả lãi cho người cho vay.', 'You pay interest to the lender.') } },
        { type: 'text', head: t('Tiền gửi được bảo hiểm', 'Deposits are insured'),
          vi: 'Nếu ngân hàng gặp sự cố, tiền gửi của một người tại một ngân hàng được bảo hiểm tối đa 125 triệu đồng, gồm cả gốc và lãi.',
          en: 'If a bank fails, one person’s deposits at one bank are insured up to 125 million VND, principal and interest included.',
          mark: t('125 triệu đồng', '125 million VND') },
        { type: 'quiz', q: t('Ai đó hứa “gửi 1 triệu, mỗi tuần lãi 20%”. Đó là gì?', 'Someone promises “Put in 1 million, get 20% every week.” What is it?'),
          options: [
            o('Một cách để dành thông minh', 'A smart way to save', false,
              t('Lời hứa lãi cao bất thường là dấu hiệu lừa đảo. Ngân hàng không trả lãi như vậy.', 'Unusually high promised returns are a scam sign. Banks do not pay like that.')),
            o('Rất có thể là lừa đảo', 'Very likely a scam', true,
              t('Đúng rồi. Hỏi người lớn bạn tin trước khi đưa tiền cho bất kỳ ai.', 'Right. Ask an adult you trust before giving anyone money.'))
          ] }
      ],
      recap: [
        t('Để dành một ít, đều đặn mỗi tháng.', 'Save a little, every month.'),
        t('Tiền gửi được bảo hiểm đến 125 triệu đồng mỗi ngân hàng.', 'Deposits are insured up to 125 million VND per bank.'),
        t('Lãi hứa hẹn quá cao là dấu hiệu lừa đảo.', 'Promised returns that are too high mean a scam.')
      ],
      related: [],
      sources: [S.div],
      checked: CHECKED
    },

    /* 12 ---------------------------------------------------------------- labour contract */
    {
      id: 'hop-dong-lao-dong', order: 12, level: 'hs', minutes: 3, cat: 'work',
      title: t('Hợp đồng lao động đầu tiên', 'Your first labour contract'),
      lead: t('Trước khi bắt đầu làm, hãy có hợp đồng. Nó bảo vệ lương và quyền của bạn.',
        'Get a contract before you start. It protects your pay and your rights.'),
      steps: [
        { type: 'text', head: t('Hợp đồng phải bằng văn bản', 'In writing'),
          vi: 'Hợp đồng lao động phải làm bằng văn bản, hai bản, mỗi bên giữ một. Chỉ việc dưới 1 tháng mới được thỏa thuận bằng lời nói.',
          en: 'A labour contract must be in writing, in two copies, one for each side. Only jobs under 1 month may be agreed by word of mouth.',
          mark: t('mỗi bên giữ một', 'one for each side') },
        { type: 'text', head: t('Những điều công ty không được làm', 'What an employer may not do'),
          vi: 'Công ty không được giữ bản chính giấy tờ tùy thân, văn bằng của bạn, không được bắt bạn đặt cọc tiền, và không được bắt bạn làm việc để trừ nợ.',
          en: 'An employer may not keep your original ID or certificates, may not demand a cash deposit, and may not make you work to pay off a debt.',
          mark: t('không được giữ bản chính giấy tờ tùy thân', 'may not keep your original ID') },
        { type: 'compare', head: t('Thử việc', 'Probation'),
          left: { title: t('Thời gian', 'Length'), tone: 'neutral', big: t('tối đa 6 ngày làm việc', 'up to 6 working days'),
            body: t('Với công việc giản đơn. Chỉ thử việc một lần cho một công việc.', 'For simple jobs. Only one probation per job.') },
          right: { title: t('Tiền lương', 'Pay'), tone: 'neutral', big: t('ít nhất 85%', 'at least 85%'),
            body: t('Của mức lương công việc đó.', 'Of the normal pay for the job.') } },
        { type: 'quiz', q: t('Chủ nói: “Nộp bản gốc căn cước, chừng nào nghỉ thì trả.” Bạn làm gì?', 'The boss says: “Hand in your original ID, you get it back when you leave.” What do you do?'),
          options: [
            o('Nộp, vì ai cũng nộp', 'Hand it in, everyone does', false,
              t('Luật cấm công ty giữ bản chính giấy tờ tùy thân của người lao động.', 'The law forbids employers from keeping workers’ original ID documents.')),
            o('Từ chối, đưa bản sao nếu cần', 'Refuse, offer a copy if needed', true,
              t('Đúng rồi. Bản chính là của bạn. Nếu bị ép, đó là dấu hiệu đáng lo.', 'Right. The original is yours. Being pressured is a warning sign.'))
          ] },
        { type: 'text', head: t('Khi muốn nghỉ', 'When you want to quit'),
          vi: 'Hợp đồng dưới 12 tháng: báo trước ít nhất 3 ngày làm việc. Không được trả đủ lương, bị ngược đãi, bị quấy rối thì được nghỉ không cần báo trước.',
          en: 'Contracts under 12 months: give at least 3 working days’ notice. If you are not paid in full, mistreated or harassed, you can leave without notice.',
          mark: t('không cần báo trước', 'without notice') }
      ],
      recap: [
        t('Hợp đồng bằng văn bản, bạn giữ một bản.', 'A written contract, with your own copy.'),
        t('Không nộp bản gốc giấy tờ, không đặt cọc.', 'No original ID, no deposit.'),
        t('Thử việc: lương ít nhất 85%.', 'Probation pay: at least 85%.')
      ],
      related: ['vn-trung-tam-dich-vu-viec-lam', 'vn-tgpl-1800'],
      sources: [S.blld],
      checked: CHECKED
    },

    /* 13 ---------------------------------------------------------------- payslip & social insurance */
    {
      id: 'phieu-luong-bao-hiem', order: 13, level: 'hs', minutes: 3, cat: 'work',
      title: t('Đọc phiếu lương và tiền bảo hiểm', 'Reading your payslip'),
      lead: t('Lương ghi trong hợp đồng chưa phải số tiền về tài khoản. Có những khoản bị trừ trước.',
        'The pay in your contract is not what reaches your account. Some amounts come off first.'),
      steps: [
        { type: 'text', head: t('Ba khoản bảo hiểm', 'Three insurance deductions'),
          vi: 'Khi đóng bảo hiểm bắt buộc, mỗi tháng bạn bị trừ 10,5% tiền lương đóng bảo hiểm: 8% bảo hiểm xã hội (hưu trí, tử tuất), 1,5% bảo hiểm y tế, 1% bảo hiểm thất nghiệp.',
          en: 'With compulsory insurance, 10.5% of your insured wage comes off each month: 8% social insurance (pension), 1.5% health insurance, 1% unemployment insurance.',
          big: { vi: '10,5%', en: '10.5%', label: t('phần người lao động đóng', 'the worker’s share') } },
        { type: 'text', head: t('Công ty đóng nhiều hơn bạn', 'The employer pays more'),
          vi: 'Công ty đóng thêm 21,5% cho bạn. Số tiền này không trừ vào lương của bạn, và được ghi vào quá trình đóng bảo hiểm của bạn.',
          en: 'The employer adds another 21.5% for you. It does not come out of your pay, and it counts towards your insurance record.',
          mark: t('21,5%', '21.5%') },
        { type: 'calc', kind: 'takehome', head: t('Tính lương thực nhận', 'Work out your take-home pay'),
          init: { gross: 6000000, social: true },
          note: t('Ước tính cho một người, không có người phụ thuộc. Thuế thu nhập cá nhân chỉ tính khi thu nhập sau bảo hiểm vượt 15,5 triệu đồng/tháng.', 'An estimate for one person with no dependants. Income tax only starts when income after insurance passes 15.5 million VND a month.') },
        { type: 'quiz', q: t('Phiếu lương phải ghi những gì?', 'What must a pay statement show?'),
          options: [
            o('Chỉ số tiền thực nhận', 'Only the amount paid', false,
              t('Mỗi lần trả lương, công ty phải thông báo bảng kê ghi rõ tiền lương, tiền làm thêm giờ, làm đêm, và các khoản bị trừ.', 'Each payday the employer must give a statement showing pay, overtime, night pay and every deduction.')),
            o('Lương, làm thêm giờ, làm đêm và từng khoản bị trừ', 'Pay, overtime, night pay and every deduction', true,
              t('Đúng rồi. Không hiểu khoản nào thì hỏi. Bạn có quyền biết lý do bị trừ lương.', 'Right. Ask about anything unclear. You have the right to know why pay was deducted.'))
          ] },
        { type: 'text', head: t('Tiền làm thêm giờ', 'Overtime pay'),
          vi: 'Làm thêm ngày thường được trả ít nhất 150%, ngày nghỉ hằng tuần ít nhất 200%, ngày lễ, Tết ít nhất 300%.',
          en: 'Overtime on a normal day pays at least 150%, on your weekly day off at least 200%, and on public holidays and Tết at least 300%.',
          mark: t('ít nhất 150%', 'at least 150%') }
      ],
      recap: [
        t('Bạn đóng 10,5%: 8% BHXH, 1,5% BHYT, 1% BHTN.', 'You pay 10.5%: 8% social, 1.5% health, 1% unemployment.'),
        t('Mỗi kỳ lương phải có bảng kê.', 'Every payday comes with a statement.'),
        t('Làm thêm giờ: ít nhất 150%.', 'Overtime: at least 150%.')
      ],
      related: ['vn-trung-tam-dich-vu-viec-lam'],
      sources: [S.bhxhRate, S.baseSalary, S.blld],
      checked: CHECKED
    },

    /* 14 ---------------------------------------------------------------- personal income tax */
    {
      id: 'thue-thu-nhap-ca-nhan', order: 14, level: 'hs', minutes: 3, cat: 'work',
      title: t('Thuế thu nhập cá nhân', 'Personal income tax'),
      lead: t('Phần lớn người mới đi làm chưa phải đóng thuế. Nhưng hãy biết khi nào bị trừ 10%.',
        'Most new workers pay no income tax yet. But know when 10% gets held back.'),
      steps: [
        { type: 'text', head: t('Giảm trừ cho bản thân', 'Your personal allowance'),
          vi: 'Từ kỳ tính thuế 2026, mỗi người được giảm trừ 15,5 triệu đồng/tháng cho bản thân, và 6,2 triệu đồng cho mỗi người phụ thuộc (Nghị quyết 110/2025/UBTVQH15).',
          en: 'From tax year 2026, everyone gets a personal allowance of 15.5 million VND a month, plus 6.2 million per dependant (Resolution 110/2025).',
          big: { vi: '15,5 triệu ₫', en: '15.5M VND', label: t('mỗi tháng, chưa phải đóng thuế', 'a month, tax-free') } },
        { type: 'text', head: t('Năm bậc thuế', 'Five tax bands'),
          vi: 'Phần vượt mức được tính thuế theo 5 bậc: đến 10 triệu đồng/tháng là 5%, rồi 10%, 20%, 30%, và 35% cho phần trên 100 triệu đồng.',
          en: 'Income above the allowance is taxed in 5 bands: 5% up to 10 million VND a month, then 10%, 20%, 30%, and 35% above 100 million.',
          mark: t('5 bậc', '5 bands') },
        { type: 'calc', kind: 'takehome', head: t('Lương 17 triệu đồng có bị thuế không?', 'Is a 17 million VND salary taxed?'),
          init: { gross: 17000000, social: true },
          note: t('17 triệu trừ 10,5% bảo hiểm còn khoảng 15,2 triệu, thấp hơn 15,5 triệu, nên chưa phải đóng thuế.', '17 million minus 10.5% insurance leaves about 15.2 million, below 15.5 million, so no tax yet.') },
        { type: 'text', head: t('Việc làm ngắn hạn: bị giữ 10%', 'Short jobs: 10% held back'),
          vi: 'Từ 1/7/2026, không có hợp đồng hoặc hợp đồng dưới 3 tháng, mỗi lần được trả từ 5 triệu đồng trở lên thì bên trả phải khấu trừ 10% thuế.',
          en: 'Since 1 Jul 2026, with no contract or a contract under 3 months, any single payment of 5 million VND or more has 10% tax withheld.',
          mark: t('khấu trừ 10% thuế', '10% tax withheld') },
        { type: 'quiz', q: t('Bạn làm thời vụ, thu nhập cả năm chắc chắn dưới mức phải đóng thuế. Bạn có thể…', 'You do casual work and your yearly income will clearly be below the tax level. You can…'),
          options: [
            o('Làm bản cam kết gửi bên trả tiền để tạm chưa bị khấu trừ', 'Give the payer a commitment form so tax is not withheld for now', true,
              t('Đúng rồi. Nếu chỉ có thu nhập thuộc diện khấu trừ và ước tính chưa đến mức phải nộp thuế, bạn làm cam kết theo mẫu.', 'Right. If this is your only income of that kind and it will stay below the tax level, you can file the commitment form.')),
            o('Không làm gì, tiền bị giữ là mất luôn', 'Nothing; withheld money is lost', false,
              t('Không hẳn. Ngoài bản cam kết, tiền thuế đã bị khấu trừ có thể được xem lại khi quyết toán thuế.', 'Not so. Besides the commitment form, withheld tax can be reviewed when you settle your yearly tax.'))
          ] }
      ],
      recap: [
        t('Giảm trừ bản thân: 15,5 triệu đồng/tháng.', 'Personal allowance: 15.5 million VND a month.'),
        t('Việc ngắn hạn: trả từ 5 triệu/lần thì bị giữ 10%.', 'Short jobs: 10% held from payments of 5 million or more.'),
        t('Thu nhập thấp có thể làm bản cam kết.', 'On low income you can file a commitment form.')
      ],
      related: [],
      sources: [S.pit110, S.pitBrackets, S.pit253, S.pit253b],
      checked: CHECKED
    },

    /* 15 ---------------------------------------------------------------- credit cards & buy now pay later */
    {
      id: 'the-tin-dung-tra-sau', order: 15, level: 'hs', minutes: 3, cat: 'money',
      title: t('Thẻ tín dụng và “mua trước trả sau”', 'Credit cards and buy now, pay later'),
      lead: t('Quẹt thẻ không phải là tiêu tiền của bạn. Đó là vay của ngân hàng.',
        'Paying by credit card is not spending your money. It is borrowing from the bank.'),
      steps: [
        { type: 'text', head: t('Thời gian miễn lãi', 'The interest-free period'),
          vi: 'Thẻ tín dụng thường có thời gian miễn lãi khoảng 45–50 ngày, tùy ngân hàng. Trả đủ toàn bộ trong thời gian này thì không mất lãi.',
          en: 'Credit cards usually have an interest-free period of about 45–50 days, depending on the bank. Pay it all back in that time and you pay no interest.',
          mark: t('Trả đủ toàn bộ', 'Pay it all back') },
        { type: 'text', head: t('Trả thiếu thì sao?', 'If you pay only part'),
          vi: 'Sau thời gian miễn lãi, nếu chưa trả đủ, ngân hàng tính lãi trên số tiền đã dùng. Rút tiền mặt bằng thẻ còn mất phí khoảng 3–5% số tiền rút.',
          en: 'After the interest-free period, anything unpaid is charged interest on what you used. Taking cash out with the card costs a fee of about 3–5% too.',
          mark: t('3–5%', '3–5%') },
        { type: 'calc', kind: 'interest', head: t('Trả góp mỗi tháng một ít', 'Paying a little each month'),
          init: { principal: 10000000, rate: 20, monthly: 300000 },
          note: t('Đây chỉ là ví dụ với lãi 20%/năm. Lãi thẻ thật do từng ngân hàng quy định, hãy xem trong hợp đồng thẻ.', 'This is only an example at 20% a year. Real card rates are set by each bank; check your card contract.') },
        { type: 'text', head: t('Trễ hạn là nợ xấu', 'Late means bad debt'),
          vi: 'Trả trễ bị tính lãi quá hạn và phí trễ hạn, và khoản nợ có thể thành nợ xấu trên hệ thống thông tin tín dụng (CIC). Nợ xấu làm bạn khó vay sau này.',
          en: 'Late payment adds overdue interest and late fees, and the debt can be logged as bad debt with the credit information centre (CIC), making future loans hard.',
          mark: t('nợ xấu', 'bad debt') },
        { type: 'quiz', q: t('App mua sắm mời “mua trước trả sau, chia 4 kỳ”. Câu hỏi nào quan trọng nhất?', 'A shopping app offers “buy now, pay later in 4 parts”. Which question matters most?'),
          options: [
            o('Món này có đẹp không?', 'Does it look nice?', false,
              t('Mua trước trả sau cũng là một khoản vay. Hãy hỏi về tiền trước.', 'Buy now, pay later is a loan too. Ask about the money first.')),
            o('Tổng cộng trả bao nhiêu, phí trễ hạn là bao nhiêu?', 'What is the total, and what are the late fees?', true,
              t('Đúng rồi. Cộng tất cả các kỳ và phí, rồi so với tiền bạn chắc chắn có mỗi tháng.', 'Right. Add up every instalment and fee, and compare it with money you are sure to have each month.'))
          ] }
      ],
      recap: [
        t('Thẻ tín dụng là vay, không phải tiền của bạn.', 'A credit card is a loan, not your money.'),
        t('Trả đủ trong thời gian miễn lãi.', 'Pay in full within the interest-free period.'),
        t('Trễ hạn có thể thành nợ xấu (CIC).', 'Late payments can become bad debt (CIC).')
      ],
      related: [],
      sources: [S.card, S.usury],
      checked: CHECKED
    },

    /* 16 ---------------------------------------------------------------- renting a room & deposits */
    {
      id: 'thue-phong-dat-coc', order: 16, level: 'hs', minutes: 3, cat: 'housing',
      title: t('Thuê phòng trọ và tiền cọc', 'Renting a room and the deposit'),
      lead: t('Tiền cọc thường là khoản lớn nhất khi dọn vào. Hiểu luật để lấy lại khi dọn đi.',
        'The deposit is often the biggest cost of moving in. Know the rules so you get it back.'),
      steps: [
        { type: 'text', head: t('Luật nói gì về tiền cọc', 'What the law says'),
          vi: 'Khi hai bên đã ký và làm đúng hợp đồng thuê, tiền cọc được trả lại cho bạn hoặc trừ vào tiền thuê, trừ khi hai bên thỏa thuận khác (Điều 328 Bộ luật Dân sự).',
          en: 'When both sides sign and keep to the rental contract, the deposit is returned to you or set against the rent, unless both sides agreed otherwise (Civil Code, Article 328).',
          mark: t('trừ khi hai bên thỏa thuận khác', 'unless both sides agreed otherwise') },
        { type: 'compare', head: t('Nếu một bên đổi ý', 'If one side backs out'),
          left: { title: t('Bạn không thuê nữa', 'You back out'), tone: 'loan',
            body: t('Tiền cọc thuộc về chủ nhà.', 'The landlord keeps the deposit.') },
          right: { title: t('Chủ nhà không cho thuê', 'The landlord backs out'), tone: 'free',
            body: t('Chủ nhà trả lại cọc và thêm một khoản bằng tiền cọc.', 'The landlord returns the deposit plus the same amount again.') } },
        { type: 'text', head: t('Viết ra giấy', 'Put it in writing'),
          vi: 'Làm hợp đồng hoặc giấy cọc ghi rõ: số tiền cọc, khi nào trả lại, trường hợp nào bị trừ. Không có giấy tờ thì rất khó đòi lại.',
          en: 'Get a contract or deposit note saying how much, when it comes back, and what can be deducted. Without paper it is very hard to get back.',
          mark: t('Không có giấy tờ thì rất khó đòi lại', 'Without paper it is very hard to get back') },
        { type: 'quiz', q: t('Ngày dọn vào, việc nào giúp bạn giữ tiền cọc?', 'On moving-in day, what helps protect your deposit?'),
          options: [
            o('Chụp ảnh, quay video tình trạng phòng, gửi cho chủ nhà', 'Photograph and film the room and send it to the landlord', true,
              t('Đúng rồi. Ảnh có ngày giờ giúp chứng minh những hư hỏng có sẵn từ trước.', 'Right. Dated photos prove what was already damaged.')),
            o('Không cần, chủ nhà sẽ nhớ', 'No need, the landlord will remember', false,
              t('Khi có tranh chấp, bằng chứng như ghi âm, ghi hình là rất quan trọng.', 'In a dispute, evidence such as recordings and photos matters a lot.'))
          ] },
        { type: 'text', head: t('Ở từ 30 ngày: đăng ký tạm trú', '30 days or more: register'),
          vi: 'Ở trọ từ 30 ngày trở lên ngoài xã, phường nơi thường trú thì phải đăng ký tạm trú. Có thể làm trên VNeID. Không đăng ký có thể bị phạt 500.000 đến 1.000.000 đồng.',
          en: 'Staying 30 days or more outside the commune where you are registered means you must register temporary residence, which you can do in VNeID. Not doing it can mean a 500,000–1,000,000 VND fine.',
          mark: t('đăng ký tạm trú', 'register temporary residence') }
      ],
      recap: [
        t('Giấy cọc ghi rõ số tiền và điều kiện trả lại.', 'A deposit note with the amount and return terms.'),
        t('Chụp ảnh phòng ngày dọn vào.', 'Photograph the room on moving-in day.'),
        t('Ở từ 30 ngày: đăng ký tạm trú.', '30+ days: register temporary residence.')
      ],
      related: ['vn-tgpl-1800'],
      cta: { href: '#/tools/check', label: t('Kiểm tra trước khi ký', 'Check before you sign') },
      sources: [S.deposit, S.tamTru],
      checked: CHECKED
    },

    /* 17 ---------------------------------------------------------------- residence registration when moving */
    {
      id: 'tam-tru-chuyen-nha', order: 17, level: 'hs', minutes: 2, cat: 'procedures',
      title: t('Chuyển nhà: đăng ký tạm trú', 'Moving: registering where you live'),
      lead: t('Đăng ký nơi ở giúp bạn làm giấy tờ, đi học, đi làm, nhận hỗ trợ ở nơi mới.',
        'Registering your address lets you do paperwork, study, work and get support in your new place.'),
      steps: [
        { type: 'text', head: t('Khi nào phải đăng ký', 'When you must register'),
          vi: 'Đến sống ở chỗ ở hợp pháp ngoài xã, phường nơi đã đăng ký thường trú, để làm việc, học tập hay vì lý do khác, từ 30 ngày trở lên, thì phải đăng ký tạm trú.',
          en: 'If you live 30 days or more in a lawful home outside the commune where you are permanently registered, for work, study or any reason, you must register temporary residence.',
          big: { vi: '30 ngày', en: '30 days', label: t('ở từ chừng này trở lên', 'or longer') } },
        { type: 'text', head: t('Làm trên VNeID', 'Do it in VNeID'),
          vi: 'Với tài khoản VNeID mức 2, bạn tự đăng ký tạm trú trên điện thoại. Chuẩn bị hợp đồng thuê nhà hoặc giấy tờ chứng minh chỗ ở.',
          en: 'With a level-2 VNeID account you can register on your phone. Have your rental contract or other proof of address ready.',
          mark: t('hợp đồng thuê nhà', 'rental contract') },
        { type: 'quiz', q: t('Tạm trú có hạn bao lâu?', 'How long does temporary residence last?'),
          options: [
            o('Mãi mãi', 'For ever', false, t('Tạm trú có thời hạn và phải gia hạn.', 'It has an end date and must be renewed.')),
            o('Tối đa 2 năm, rồi gia hạn', 'Up to 2 years, then renew', true,
              t('Đúng rồi. Sau mỗi 2 năm phải gia hạn một lần.', 'Right. It has to be renewed every 2 years.'))
          ] },
        { type: 'text', head: t('Danh sách việc khi chuyển nhà', 'Moving checklist'),
          vi: 'Đăng ký tạm trú. Báo địa chỉ mới cho trường hoặc nơi làm. Cập nhật số điện thoại, địa chỉ ở ngân hàng. Giữ căn cước và hợp đồng thuê ở nơi an toàn.',
          en: 'Register your residence. Tell your school or employer your new address. Update your bank details. Keep your ID card and rental contract somewhere safe.',
          mark: t('Giữ căn cước', 'Keep your ID card') }
      ],
      recap: [
        t('Ở từ 30 ngày ngoài nơi thường trú: đăng ký tạm trú.', '30+ days away from home: register.'),
        t('Làm được trên VNeID mức 2.', 'You can do it in VNeID (level 2).'),
        t('Gia hạn sau mỗi 2 năm.', 'Renew every 2 years.')
      ],
      related: [],
      sources: [S.tamTru],
      checked: CHECKED
    },

    /* 18 ---------------------------------------------------------------- student loans vs grants */
    {
      id: 'vay-hoc-sinh-sinh-vien', order: 18, level: 'hs', minutes: 3, cat: 'education',
      title: t('Vay vốn đi học và học bổng', 'Student loans and scholarships'),
      lead: t('Tiền học có thể là tiền cho, hoặc tiền vay. Biết rõ cái nào phải trả lại.',
        'Study money can be a grant or a loan. Know which one you have to pay back.'),
      steps: [
        { type: 'compare', head: t('Học bổng và khoản vay', 'Scholarship and loan'),
          left: { title: t('Học bổng, trợ cấp', 'Scholarship, grant'), tone: 'free', big: t('trả lại 0 ₫', 'repay 0 VND'),
            body: t('Nhận rồi là của bạn. Thường có điều kiện về học tập.', 'Once you get it, it is yours. There are usually study conditions.') },
          right: { title: t('Vay vốn', 'Loan'), tone: 'loan', big: t('trả lại gốc + lãi', 'repay + interest'),
            body: t('Trả dần sau khi học xong.', 'You repay it after you finish studying.') } },
        { type: 'text', head: t('Vay từ Ngân hàng Chính sách xã hội', 'Loans from the Bank for Social Policies'),
          vi: 'Theo Quyết định 50/2026/QĐ-TTg, từ 1/1/2027, học sinh, sinh viên khó khăn được vay tối đa 8 triệu đồng mỗi tháng, áp dụng cho các khoản giải ngân mới.',
          en: 'Under Decision 50/2026, from 1 Jan 2027 students in hardship can borrow up to 8 million VND a month, for new disbursements.',
          big: { vi: '8 triệu ₫/tháng', en: '8M VND a month', label: t('mức vay tối đa từ 1/1/2027', 'maximum from 1 Jan 2027') } },
        { type: 'text', head: t('Ai được vay?', 'Who can borrow?'),
          vi: 'Trong các đối tượng có: mồ côi cả cha và mẹ; mồ côi cha hoặc mẹ mà người còn lại không có khả năng lao động; học sinh, sinh viên thuộc hộ nghèo. Không cần tài sản bảo đảm.',
          en: 'Those who qualify include: students who lost both parents; who lost one parent while the other cannot work; and students from poor households. No collateral is needed.',
          mark: t('mồ côi cả cha và mẹ', 'lost both parents') },
        { type: 'quiz', q: t('Khi nào bắt đầu trả khoản vay này?', 'When do you start repaying this loan?'),
          options: [
            o('Ngay tháng sau khi vay', 'The month after you borrow', false,
              t('Không phải. Trong lúc học bạn chưa phải trả kỳ đầu.', 'No. You do not make the first payment while studying.')),
            o('12 tháng sau khi kết thúc khóa học', '12 months after the course ends', true,
              t('Đúng rồi. Bạn cũng được trả trước hạn mà không bị phạt.', 'Right. You may also repay early with no penalty.'))
          ] },
        { type: 'text', head: t('Thứ tự nên dùng', 'The order to use them'),
          vi: 'Tìm học bổng và trợ cấp trước. Thiếu thì mới vay, và vay ở nơi chính thức như Ngân hàng Chính sách xã hội, không vay qua app lạ.',
          en: 'Look for scholarships and grants first. Borrow only for what is missing, and from official lenders such as the Bank for Social Policies, never unknown apps.',
          mark: t('Tìm học bổng và trợ cấp trước', 'scholarships and grants first') }
      ],
      recap: [
        t('Học bổng không phải trả, khoản vay thì phải trả.', 'Scholarships stay; loans go back.'),
        t('Từ 1/1/2027: vay tối đa 8 triệu đồng/tháng.', 'From 1 Jan 2027: up to 8 million VND a month.'),
        t('Bắt đầu trả 12 tháng sau khi học xong.', 'Repay from 12 months after you finish.')
      ],
      related: ['vn-vay-von-hoc-sinh-sinh-vien', 'vn-mien-hoc-phi-dai-hoc-nghe'],
      sources: [S.vbsp],
      checked: CHECKED
    },

    /* 19 ---------------------------------------------------------------- working abroad */
    {
      id: 'di-lam-nuoc-ngoai', order: 19, level: 'hs', minutes: 3, cat: 'work',
      title: t('“Việc nhẹ lương cao” ở nước ngoài', '“Easy job, high pay” abroad'),
      lead: t('Có con đường hợp pháp để đi làm ở nước ngoài, và có những cái bẫy dẫn tới bóc lột.',
        'There is a legal route to work abroad, and there are traps that lead to exploitation.'),
      steps: [
        { type: 'text', head: t('Lời cảnh báo của Bộ Ngoại giao', 'The Foreign Ministry’s warning'),
          vi: 'Việc không cần trình độ, không có hợp đồng chính thức, không qua doanh nghiệp được cấp phép có thể dẫn đến bóc lột, lao động cưỡng bức hoặc mua bán người.',
          en: 'Jobs that need no skills, have no formal contract or do not go through a licensed company can lead to exploitation, forced labour or human trafficking.',
          mark: t('không qua doanh nghiệp được cấp phép', 'do not go through a licensed company') },
        { type: 'text', head: t('Chuyện đang xảy ra', 'It is happening now'),
          vi: 'Từ 1/4/2026, cơ quan đại diện Việt Nam tại Campuchia đã phối hợp tiếp nhận gần 200 công dân Việt Nam về nước qua cửa khẩu.',
          en: 'Since 1 Apr 2026, Vietnam’s missions in Cambodia have helped bring nearly 200 Vietnamese citizens home through the border.',
          big: { vi: 'gần 200 người', en: 'nearly 200 people', label: t('được đưa về từ Campuchia từ 1/4/2026', 'brought home from Cambodia since 1 Apr 2026') } },
        { type: 'compare', head: t('Đường hợp pháp và cái bẫy', 'Legal route and trap'),
          left: { title: t('Hợp pháp', 'Legal'), tone: 'free',
            points: [t('Doanh nghiệp có giấy phép đưa người đi làm ở nước ngoài', 'A company licensed to send workers abroad'), t('Hợp đồng ký trực tiếp, có bản giấy', 'A contract signed in person, on paper'), t('Biên lai cho mọi khoản tiền', 'A receipt for every payment')] },
          right: { title: t('Cái bẫy', 'Trap'), tone: 'loan',
            points: [t('Chỉ liên lạc qua Facebook, Zalo, điện thoại', 'Contact only through Facebook, Zalo or phone'), t('Không cần kỹ năng mà lương rất cao', 'No skills needed, very high pay'), t('Bắt đóng tiền trước khi có hợp đồng', 'Money demanded before any contract')] } },
        { type: 'text', head: t('Luật mới năm 2026', 'The 2026 law change'),
          vi: 'Luật số 22/2026/QH16 cấm đi làm ở nước ngoài với công việc mát-xa. Từ 1/3/2027, doanh nghiệp chỉ được thu phí đào tạo sau khi bạn đã được chọn và ký hợp đồng.',
          en: 'Law 22/2026 bans going abroad for massage work. From 1 Mar 2027, companies may only charge training fees after you have been selected and signed a contract.',
          mark: t('sau khi bạn đã được chọn và ký hợp đồng', 'after you have been selected and signed a contract') },
        { type: 'quiz', q: t('Một người trên Zalo hứa việc ở nước ngoài lương cao, bảo bạn giữ bí mật và gửi hộ chiếu. Bạn làm gì?', 'Someone on Zalo promises a high-paid job abroad, tells you to keep it secret and send your passport. What do you do?'),
          options: [
            o('Đi ngay kẻo lỡ cơ hội', 'Go at once before you miss out', false,
              t('Vội vàng và bí mật là dấu hiệu của bẫy. Đừng gửi giấy tờ.', 'Hurry and secrecy are trap signs. Do not send documents.')),
            o('Không gửi gì, kể với người tin cậy, kiểm tra doanh nghiệp có giấy phép không', 'Send nothing, tell someone you trust, check whether the company is licensed', true,
              t('Đúng rồi. Nếu thấy nguy hiểm, bấm Khẩn cấp để gọi đường dây nóng.', 'Right. If it feels dangerous, tap SOS to call a hotline.'))
          ] }
      ],
      recap: [
        t('Chỉ đi qua doanh nghiệp được cấp phép.', 'Only go through a licensed company.'),
        t('Không gửi hộ chiếu, không đóng tiền trước hợp đồng.', 'No passport, no money before a contract.'),
        t('“Việc nhẹ lương cao” là dấu hiệu nguy hiểm.', '“Easy job, high pay” is a danger sign.')
      ],
      related: ['vn-111', 'vn-tgpl-1800'],
      sources: [S.abroadWarn, S.abroadLaw],
      checked: CHECKED
    }
  ];
})();
