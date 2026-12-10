/* Peta Keluar Sarang (Malaysia edition) — data/learn.js (owner: CONTENT)
 * Belajar: short money lessons. Route #/learn and #/learn/ID (view: js/views/learn.js).
 *
 * SM.data.lessons = [{
 *   id, order, title:{en,ms}, lead:{en,ms}, level:'jr'|'hs'|'all', minutes, cat (SM.CATS key),
 *   steps:[ step, … ]   (4–7 per lesson)
 *   recap:[{en,ms}, …]          2–3 one-line takeaways for the last screen
 *   related:[programIds]        ids in data/programs-my-*.js or data/sos.js lines (views skip ids that do not exist)
 *   cta?:{ href, label:{en,ms} }
 *   sources:[{ org, url }]      official / reputable pages read on `checked`
 *   checked:'2026-12-10'
 * }]
 * level: 'jr' = Tingkatan 1–3, 'hs' = Tingkatan 4–5 and before leaving care, 'all' = everyone.
 *
 * Step types (every text object is {en, ms}):
 *   { type:'text', head?, en, ms, mark?:{en,ms}, big?:{en,ms,label?} }
 *       mark = the one phrase to highlight (a substring of the text in the same language); big = one large number.
 *   { type:'compare', head?, left:SIDE, right:SIDE, note? }
 *       SIDE = { title, tone:'free'|'loan'|'neutral', big?:{en,ms}, body?, points?:[…] }
 *   { type:'quiz', q, options:[{ en, ms, correct:bool, why }] }   exactly one correct option
 *   { type:'calc', kind:'interest'|'takehome'|'budget', head?, init:{…}, note? }
 *       interest: init { principal, rate (%/year), monthly }       → SM.data.learnCalc.interest(init)
 *       takehome: init { gross (gaji kasar sebulan), social (caruman ditolak oleh majikan) } → learnCalc.takehome(gross, opts)
 *       budget:   init { income, preset (SM.data.sim.presets key), rent } → learnCalc.budget(init)
 *
 * Every number in a lesson comes from a page listed in that lesson's sources (all opened on 2026-12-10).
 * Amounts are RM. SM.data.learnFacts keeps the numbers the calculators use, with their sources.
 * takehome() keeps the field names the view reads: pension = EPF/KWSP, health = SOCSO/PERKESO, unemp = EIS/SIP
 * (aliases epf / socso / eis are returned too).
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var CHECKED = '2026-12-10';
  function t(ms, en) { return { ms: ms, en: en }; }
  function o(ms, en, correct, why) { return { ms: ms, en: en, correct: !!correct, why: why }; }

  /* ------------------------------------------------------------------ sources (all opened on CHECKED) */
  var S = {
    pua376: { org: 'Perintah Gaji Minimum 2024, P.U.(A) 376/2024 (salinan warta)', url: 'https://amcham.com.my/wp-content/uploads/PUA-376.pdf' },
    minWageRtm: { org: 'Portal Berita RTM — Perintah gaji minimum RM1,700 berkuat kuasa (1 Feb 2025)', url: 'https://berita.rtm.gov.my/?p=137771' },
    minWage2027: { org: 'BERNAMA — Belanjawan 2027: gaji minimum dinaikkan kepada RM2,000 (9 Okt 2026)', url: 'https://www.bernama.com/bm/news.php?id=2617635' },
    epfRate: { org: 'Portal Rasmi Kerajaan Malaysia — Caruman KWSP sebagai hak pekerja', url: 'https://www.malaysia.gov.my/my/categories/kerjaya/hak-dan-manfaat-pekerja/caruman-kwsp-sebagai-hak-pekerja' },
    epfAcc: { org: 'Portal Rasmi Kerajaan Malaysia — Jenis akaun simpanan KWSP', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/pengurusan-kewangan-bagi-individu-mula-bekerja/jenis-akaun-simpanan-kwsp' },
    socsoRate: { org: 'MIDA — Caruman berkanun (KWSP, PERKESO, SIP)', url: 'https://www.mida.gov.my/ms/setting-up-content/caruman-berkanun/' },
    socsoCeiling: { org: 'Portal Berita RTM — siling gaji caruman PERKESO RM6,000 mulai 1 Okt 2024', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/kuat-kuasa-had-siling-gaji-baharu-tujuan-caruman-mulai-1-oktober/' },
    socsoReg: { org: 'Portal Rasmi Kerajaan Malaysia — Caruman PERKESO sebagai hak pekerja', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/hak-dan-manfaat-pekerja/caruman-perkeso-sebagai-hak-pekerja' },
    taxRates: { org: 'LHDN (HASiL) — Kadar cukai individu, Tahun Taksiran 2023–2025', url: 'https://www.hasil.gov.my/individu/kadar-cukai/' },
    taxRelief: { org: 'LHDN (HASiL) — Pelepasan cukai individu, Tahun Taksiran 2025', url: 'https://www.hasil.gov.my/individu/pelepasan-cukai/' },
    taxRebate: { org: 'LHDN (HASiL) — Rebat cukai', url: 'https://www.hasil.gov.my/individu/rebat/' },
    pcb: { org: 'Portal Rasmi Kerajaan Malaysia — Potongan Cukai Bulanan (PCB)', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/pengurusan-kewangan-bagi-individu-mula-bekerja/potongan-cukai-bulanan-pcb' },
    mytax: { org: 'Portal Rasmi Kerajaan Malaysia — Portal MyTax', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/pengurusan-kewangan-bagi-individu-mula-bekerja/portal-mytax' },
    bnmBsa: { org: 'Bank Negara Malaysia — Akaun Simpanan Asas (Basic Savings Account)', url: 'https://www.bnm.gov.my/-/banking-institutions-to-offer-basic-savings-account-and-basic-current-account' },
    bsn: { org: 'BSN — BSN Basic Savings', url: 'https://bsn.com.my/page/bsn-basic-savings' },
    uobBsa: { org: 'UOB Malaysia — Basic Savings Account (syarat umur)', url: 'https://www.uob.com.my/personal/save/savings/basic-savings-account.page' },
    pidm: { org: 'PIDM — Soalan lazim sistem insurans deposit', url: 'https://www.pidm.gov.my/general/faqs/deposit-insurance-system' },
    pidmNot: { org: 'PIDM — How we protect you (produk yang tidak dilindungi)', url: 'https://www.pidm.gov.my/general/how-we-protect-you' },
    bnmMule: { org: 'Bank Negara Malaysia — Mule Account (akaun keldai)', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/mule-account/' },
    bnmScam: { org: 'Bank Negara Malaysia — Scams and Fraud (NSRC 997)', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/' },
    bnmMacau: { org: 'Bank Negara Malaysia — Macau Scam', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/macau-scam/' },
    s424b: { org: 'BERNAMA — kes mahkamah di bawah Seksyen 424B Kanun Keseksaan (27 Feb 2026)', url: 'https://bernama.com/misc/rss/news.php?id=2528377' },
    wisma: { org: 'The Star — Wisma Putra: 60 rakyat Malaysia diselamatkan daripada sindiket penipuan kerja di Kemboja', url: 'https://www.thestar.com.my/news/nation/2025/02/26/60-malaysians-rescued-from-job-scam-syndicate-in-cambodia-says-wisma-putra' },
    moneylender: { org: 'Berita Harian — KPKT: had faedah pemberi pinjam wang berlesen (Akta 400)', url: 'https://www.bharian.com.my/amp/berita/nasional/2025/11/1467814/bhplus' },
    ikredit: { org: 'Portal Berita RTM — KPKT: semak status lesen melalui i-Kredit', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/252-aduan-pemberi-pinjam-wang-kpkt-keluarkan-83-kompaun/' },
    akpk: { org: 'Bank Negara Malaysia — AKPK mula beroperasi (perkhidmatan percuma, 1800 88 2575)', url: 'https://www.bnm.gov.my/-/agensi-kaunseling-dan-pengurusan-kredit-commences-operations' },
    akpkRtm: { org: 'Portal Berita RTM — AKPK: Program Pengurusan Kredit (PPK)', url: 'https://berita.rtm.gov.my/?p=87485' },
    cca: { org: 'RinggitPlus — Akta Kredit Pengguna 2025 berkuat kuasa 1 Mac 2026 (BNPL)', url: 'https://ringgitplus.com/en/blog/personal-finance-news/bnpl-use-among-malaysian-youth-raises-concern-as-new-consumer-credit-law-takes-effect.html' },
    ccElig: { org: 'UOB Malaysia — Garis panduan BNM kad kredit (umur 21, RM24,000 setahun)', url: 'https://www.uob.com.my/personal/cards/bnm-guidelines.page' },
    ccCharge: { org: 'Bank Negara Malaysia — Guidelines on credit card operations (caj kewangan maksimum 18% setahun)', url: 'https://www.bnm.gov.my/-/guidelines-on-credit-card-operations' },
    ea: { org: 'Akta Kerja 1955 (Akta 265), seksyen 10, 19, 24 — teks cetakan semula (LawPlayer)', url: 'https://lawplayer.com/my/act/act-265' },
    eaMyGov: { org: 'Portal Rasmi Kerajaan Malaysia — Undang-undang buruh (Akta Kerja 1955 pindaan 2022)', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/hak-dan-manfaat-pekerja/undang-undang-buruh' },
    jtk: { org: 'Portal Rasmi Kerajaan Malaysia — Peranan Jabatan Tenaga Kerja (JTK)', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/hak-dan-manfaat-pekerja/peranan-jabatan-tenaga-kerja-jtk' },
    act350: { org: 'Akta Kanak-Kanak dan Orang Muda (Pekerjaan) 1966 (Akta 350), seksyen 2, 4–6 — teks cetakan semula (LawPlayer)', url: 'https://lawplayer.com/my/act/act-350' },
    act350Age: { org: 'WageIndicator Malaysia — Akta A1586 (2019): takrif kanak-kanak dan orang muda', url: 'https://wageindicator.org/ms-my/bekerja-di-malaysia/undang-undang-buruh/layanan-adil/bawah-umur-dan-belia' },
    contracts: { org: 'Akta Kontrak 1950 (Akta 136), seksyen 11 — teks cetakan semula (LawPlayer)', url: 'https://lawplayer.com/my/act/act-136' },
    majority: { org: 'Akta Umur Dewasa 1971 (Akta 21) — teks cetakan semula (LawPlayer)', url: 'https://lawplayer.com/my/act/act-21' },
    ptptn: { org: 'PTPTN — Pinjaman pendidikan (syarat dan jumlah pinjaman)', url: 'https://www.ptptn.gov.my/pinjaman-pendidikan/' },
    ptptnPay: { org: 'PTPTN — Bayaran balik', url: 'https://www.ptptn.gov.my/bayaran-balik/' },
    ptptn2027: { org: 'PTPTN — Belanjawan 2027: inisiatif PTPTN', url: 'https://www.ptptn.gov.my/belanjawan-2027-inisiatif-ptptn-perkukuh-kebajikan-peminjam-dan-kelestarian-pembiayaan-pendidikan/' },
    bkp: { org: 'Portal Rasmi Kerajaan Malaysia — Bantuan kewangan pengajian tinggi', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/laluan-pendidikan-akademik/bantuan-kewangan-pengajian-tinggi' },
    matrik: { org: 'Portal Rasmi Kerajaan Malaysia — Matrikulasi KPM', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/laluan-pendidikan-akademik/matrikulasi-kpm' },
    edgeRent: { org: 'The Edge Malaysia — cadangan Akta Penyewaan Kediaman dan amalan deposit sekarang', url: 'https://theedgemalaysia.com/node/744311' },
    sim: { org: 'The Star — MCMC: had lima SIM prabayar bagi setiap telco (26 Feb 2026)', url: 'https://www.thestar.com.my/tech/tech-news/2026/02/26/malaysians-can-hold-up-to-five-prepaid-sim-cards-each-per-telco-under-new-mcmc-framework' },
    jpnFaq: { org: 'JPN — Soalan lazim kad pengenalan', url: 'https://www.jpn.gov.my/soalan-lazim/slkadpengenalan/' },
    jpnLahir: { org: 'JPN — Soalan lazim kelahiran (cabutan sijil kelahiran)', url: 'https://www.jpn.gov.my/soalan-lazim/slkelahiran/' },
    mykad18: { org: 'Portal Rasmi Kerajaan Malaysia — Penggantian MyKad 18 tahun', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/merancang-masa-depan/penggantian-mykad-18-tahun' },
    jbg: { org: 'Portal Rasmi Kerajaan Malaysia — Fi dan sumbangan bantuan guaman (JBG)', url: 'https://www.malaysia.gov.my/my/topics/fi-dan-sumbangan-bantuan-guaman' },
    dosm: { org: 'DOSM — Household Expenditure Survey Report 2024 (8 Okt 2025)', url: 'https://www.dosm.gov.my/uploads/release-content/file_20260312093657.pdf' }
  };

  /* ------------------------------------------------------------------ facts (one place to update) */
  SM.data.learnFacts = {
    checked: CHECKED,
    // Perintah Gaji Minimum 2024 (P.U.(A) 376/2024): RM1,700 a month from 1 Feb 2025 (employers with 5+ workers and
    // professional activities) and from 1 Aug 2025 for all other employers. Daily rate for a 6-day week RM65.38,
    // hourly RM8.72. Not for domestic servants. Budget 2027 (9 Oct 2026) announced RM2,000 from June 2027, MSMEs with
    // sales under RM50 million exempt — not yet gazetted on the checked date.
    minWage: {
      from: '2025-02-01', order: 'P.U.(A) 376/2024', source: S.pua376,
      month: 1700, hour: 8.72, day6: 65.38, day5: 78.46, day4: 98.08,
      regions: { national: { month: 1700, hour: 8.72 } },
      next: { month: 2000, from: '2027-06', note: 'Belanjawan 2027 — diumumkan, belum diwartakan', source: S.minWage2027 }
    },
    // employee shares: EPF 11% (Third Schedule, KWSP Act 1991, under 60); SOCSO first category 0.5% and EIS 0.2%
    // "mengikut jadual caruman" (wage bands), wage ceiling RM6,000 a month from 1 Oct 2024. The calculator uses the
    // percentages, so a payslip may differ by a few sen.
    insurance: { epf: 0.11, socso: 0.005, eis: 0.002, ceiling: 6000, sources: [S.epfRate, S.socsoRate, S.socsoCeiling] },
    // LHDN, YA 2023–2025 resident rates (chargeable income bands, RM/year)
    taxBrackets: {
      upTo: [5000, 20000, 35000, 50000, 70000, 100000, 400000, 600000, 2000000, Infinity],
      rate: [0, 0.01, 0.03, 0.06, 0.11, 0.19, 0.25, 0.26, 0.28, 0.30], source: S.taxRates
    },
    // YA 2025 reliefs: self RM9,000; EPF up to RM4,000; SOCSO/EIS up to RM350. Rebate RM400 if chargeable ≤ RM35,000.
    taxRelief: { self: 9000, epfMax: 4000, socsoMax: 350, rebate: 400, rebateUpTo: 35000, sources: [S.taxRelief, S.taxRebate] },
    pcbFrom: { year: 37333, source: S.pcb },
    // licensed moneylenders (Akta Pemberi Pinjam Wang 1951): 12%/yr with collateral, 18%/yr without
    loanCap: { rate: 18, note: t('Had pemberi pinjam wang berlesen tanpa cagaran: 18% setahun (12% jika bercagar).', 'Licensed moneylender limit without collateral: 18% a year (12% with collateral).'), source: S.moneylender },
    usury: { rate: 100, note: 'contoh kadar Ah Long untuk perbandingan, bukan had undang-undang' },
    creditCard: { minAge: 21, minIncome: 24000, maxRate: 18, sources: [S.ccElig, S.ccCharge] },
    depositInsurance: { rm: 250000, note: 'setiap pendeposit, setiap bank ahli, termasuk faedah', source: S.pidm },
    // DOSM HES 2024: mean monthly HOUSEHOLD consumption expenditure (not per person)
    household2024: { all: 5566, food: 876, housing: 1307, transport: 611, source: S.dosm }
  };

  /* ------------------------------------------------------------------ calculators (pure; used by the calc steps) */
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function taxOf(chargeable) {
    var F = SM.data.learnFacts.taxBrackets, tax = 0, low = 0;
    chargeable = Math.max(0, chargeable);
    for (var i = 0; i < F.upTo.length && chargeable > low; i++) {
      var hi = Math.min(chargeable, F.upTo[i]);
      tax += (hi - low) * F.rate[i];
      low = F.upTo[i];
    }
    return tax;
  }
  /** yearly income tax for one resident person with no dependants: reliefs for self, EPF and SOCSO/EIS, then the rebate */
  function yearTax(annualGross, annualEpf, annualSocsoEis) {
    var R = SM.data.learnFacts.taxRelief;
    var chargeable = Math.max(0, annualGross - R.self - Math.min(annualEpf, R.epfMax) - Math.min(annualSocsoEis, R.socsoMax));
    var tax = taxOf(chargeable);
    if (chargeable <= R.rebateUpTo) tax = Math.max(0, tax - R.rebate);
    return tax;
  }

  SM.data.learnCalc = {
    /** Fixed monthly repayment of a loan. Returns { months, total, interest, firstInterest, never }.
     *  never = true when the monthly payment does not even cover the first month's interest. */
    interest: function (o) {
      o = o || {};
      var P = Math.max(0, num(o.principal, 0)), r = Math.max(0, num(o.rate, 0)) / 100 / 12, A = Math.max(0, num(o.monthly, 0));
      var first = r2(P * r);
      if (!P) return { months: 0, total: 0, interest: 0, firstInterest: 0, never: false };
      if (A <= first) return { months: Infinity, total: Infinity, interest: Infinity, firstInterest: first, never: true };
      var b = P, m = 0, total = 0;
      while (b > 0.004 && m < 1200) {
        var i = r2(b * r), pay = Math.min(A, r2(b + i));
        b = r2(b + i - pay); total = r2(total + pay); m++;
      }
      return { months: m, total: total, interest: r2(total - P), firstInterest: first, never: false };
    },
    /** simple interest for `years` years at `rate` %/year */
    simple: function (principal, rate, years) {
      return r2(num(principal, 0) * num(rate, 0) / 100 * num(years, 1));
    },
    /** Rough monthly take-home pay in Malaysia (rules checked 2026-12-10), one resident person, under 60, no dependants.
     *  opts: { social:true (EPF/SOCSO/EIS deducted by the employer) }
     *  Returns { gross, pension (EPF 11%), health (SOCSO 0.5%), unemp (EIS 0.2%), social, incomeTax, net } + epf/socso/eis.
     *  SOCSO and EIS are worked out on the wage up to the RM6,000 ceiling; the official tables use wage bands, so a payslip
     *  can differ by a few sen. incomeTax = the year's estimated tax ÷ 12 (not the official PCB table). */
    takehome: function (gross, opts) {
      opts = opts || {};
      var F = SM.data.learnFacts, R = F.insurance;
      var g = Math.max(0, r2(num(gross, 0)));
      var inSocial = opts.social !== false;
      var capped = Math.min(g, R.ceiling);
      var epf = inSocial ? Math.ceil(g * R.epf) : 0;
      var socso = inSocial ? r2(capped * R.socso) : 0;
      var eis = inSocial ? r2(capped * R.eis) : 0;
      var social = r2(epf + socso + eis);
      var incomeTax = r2(yearTax(g * 12, epf * 12, (socso + eis) * 12) / 12);
      return { gross: g, pension: epf, health: socso, unemp: eis, epf: epf, socso: socso, eis: eis,
        social: social, incomeTax: incomeTax, net: r2(g - social - incomeTax) };
    },
    /** Monthly budget from the money-tool presets (data/tools.js). Returns { income, items:[{k,label,value}], total, left }. */
    budget: function (o) {
      o = o || {};
      var sim = SM.data.sim || {}, presets = sim.presets || {};
      var p = presets[o.preset] || presets[sim.defaultPreset] || {};
      var items = (sim.expenses || []).map(function (e) {
        var v = (e.k === 'rent' && o.rent != null) ? num(o.rent, 0) : num(p[e.k], 0);
        return { k: e.k, label: e.short || e.label, value: v };
      });
      var total = items.reduce(function (s, x) { return s + x.value; }, 0);
      var income = num(o.income, num(p.income, 0));
      return { income: income, items: items, total: total, left: income - total };
    },
    tax: yearTax
  };

  /* ------------------------------------------------------------------ lessons */
  SM.data.lessons = [

    /* 01 ---------------------------------------------------------------- first bank account */
    {
      id: 'akaun-bank-pertama', order: 1, level: 'all', minutes: 3, cat: 'money',
      title: t('Akaun bank pertama kamu', 'Your first bank account'),
      lead: t('Gaji, biasiswa dan bantuan semuanya masuk ke akaun bank. Akaun atas nama kamu adalah untuk kamu seorang.',
        'Wages, scholarships and support payments all go into a bank account. An account in your name is for you alone.'),
      steps: [
        { type: 'text', head: t('Akaun Simpanan Asas', 'The Basic Savings Account'),
          ms: 'Bank Negara Malaysia mewajibkan bank menawarkan Akaun Simpanan Asas kepada warganegara dan penduduk tetap. Deposit permulaan tidak lebih daripada RM20, dan akaun ini tetap dapat faedah walaupun bakinya kecil.',
          en: 'Bank Negara Malaysia requires banks to offer a Basic Savings Account to citizens and permanent residents. The opening deposit is no more than RM20, and it still earns interest even with a small balance.',
          big: { ms: 'RM20', en: 'RM20', label: t('deposit permulaan paling tinggi', 'highest opening deposit') },
          mark: t('tidak lebih daripada RM20', 'no more than RM20') },
        { type: 'text', head: t('Umur kamu penting', 'Your age matters'),
          ms: 'Setiap bank ada syarat umur sendiri. Contohnya BSN membuka akaun individu dari umur 7 tahun dan memberi kad debit dari umur 13 tahun, tetapi di UOB akaun bawah 18 tahun mesti dipegang secara amanah oleh ibu bapa atau penjaga sah. Kalau kamu tinggal di rumah kanak-kanak, minta penjaga temankan kamu.',
          en: 'Each bank sets its own age rules. BSN, for example, opens an account in your own name from age 7 and gives a debit card from 13, while at UOB an account for anyone under 18 must be held in trust by a parent or legal guardian. If you live in a children’s home, ask a carer to come with you.',
          mark: t('Setiap bank ada syarat umur sendiri', 'Each bank sets its own age rules') },
        { type: 'text', head: t('Wang kamu dilindungi', 'Your money is protected'),
          ms: 'Simpanan di bank ahli PIDM dilindungi sehingga RM250,000 bagi setiap pendeposit di setiap bank, termasuk faedah. Kamu tidak perlu memohon atau membayar untuk perlindungan ini.',
          en: 'Savings at a PIDM member bank are protected up to RM250,000 per depositor per bank, interest included. You do not need to apply or pay for this.',
          mark: t('tidak perlu memohon atau membayar', 'do not need to apply or pay') },
        { type: 'compare', head: t('Akaun bank dan e-dompet', 'Bank account and e-wallet'),
          left: { title: t('Akaun bank', 'Bank account'), tone: 'neutral',
            body: t('Tempat gaji, biasiswa dan bantuan dibayar.', 'Where wages, scholarships and support are paid.'),
            points: [t('Dilindungi PIDM di bank ahli', 'Protected by PIDM at a member bank'), t('Rahsiakan PIN, kata laluan dan TAC', 'Keep your PIN, password and TAC secret')] },
          right: { title: t('E-dompet (TNG, GrabPay dan lain-lain)', 'E-wallet (TNG, GrabPay and others)'), tone: 'neutral',
            body: t('Senang untuk bayaran kecil. E-dompet juga terikat dengan identiti kamu.', 'Handy for small payments. It is tied to your identity too.'),
            points: [t('Jangan benarkan orang lain guna e-dompet kamu', 'Never let anyone else use your e-wallet'), t('Penipu juga guna e-dompet sebagai akaun keldai', 'Scammers use e-wallets as mule accounts too')] } },
        { type: 'quiz', q: t('Bank tanya nombor telefon untuk TAC. Nombor siapa patut kamu beri?', 'The bank asks for a phone number for TAC codes. Whose number should you give?'),
          options: [
            o('Nombor kawan, sebab telefon saya selalu habis kredit', 'A friend’s, because my phone is often out of credit', false,
              t('Kod TAC membenarkan pemindahan wang. Sesiapa yang pegang telefon itu boleh mengawal akaun kamu.', 'TAC codes approve transfers. Whoever holds that phone can control your account.')),
            o('Nombor saya sendiri, yang didaftarkan atas nama saya', 'My own number, registered in my name', true,
              t('Betul. Akaun dan nombor telefon kamu mesti di tangan kamu sendiri.', 'Right. Your account and your phone number must stay in your own hands.'))
          ] }
      ],
      recap: [
        t('Akaun Simpanan Asas: deposit permulaan paling tinggi RM20.', 'Basic Savings Account: opening deposit of RM20 at most.'),
        t('Syarat umur berbeza ikut bank. Tanya dulu, bawa penjaga jika bawah 18.', 'Age rules differ by bank. Ask first, and bring a carer if you are under 18.'),
        t('Simpanan dilindungi PIDM sehingga RM250,000.', 'Savings are protected by PIDM up to RM250,000.')
      ],
      related: [],
      sources: [S.bnmBsa, S.bsn, S.uobBsa, S.pidm, S.bnmMule],
      checked: CHECKED
    },

    /* 02 ---------------------------------------------------------------- money mule */
    {
      id: 'akaun-keldai', order: 2, level: 'all', minutes: 3, cat: 'money',
      title: t('Jangan jual atau pinjamkan akaun kamu', 'Never sell or lend your account'),
      lead: t('“Sewa akaun kamu, dapat duit senang.” Inilah cara orang muda dijadikan akaun keldai.',
        '“Rent out your account, easy money.” This is how young people get turned into money mules.'),
      steps: [
        { type: 'text', head: t('Apa itu akaun keldai?', 'What is a mule account?'),
          ms: 'Akaun keldai ialah akaun bank kamu yang digunakan orang lain untuk menerima atau memindahkan wang. Wang itu mungkin dicuri atau hasil jenayah. Jika tertangkap, akaun kamu boleh ditutup dan kamu mungkin susah buka akaun bank lagi.',
          en: 'A mule account is your bank account being used by others to receive or move money. That money may be stolen or come from crime. If caught, your account can be closed and you may struggle to open a bank account again.',
          mark: t('susah buka akaun bank lagi', 'struggle to open a bank account again') },
        { type: 'text', head: t('Undang-undangnya berat', 'The law is tough'),
          ms: 'Memberi orang lain kawalan ke atas akaun kamu tanpa sebab yang sah adalah kesalahan di bawah Seksyen 424B Kanun Keseksaan: denda RM10,000 hingga RM100,000, atau penjara 1 hingga 7 tahun. Pada Februari 2026, seorang lelaki di Kuantan didenda RM10,000 kerana kesalahan ini.',
          en: 'Giving someone else control of your account without lawful reason is an offence under Section 424B of the Penal Code: a fine of RM10,000 to RM100,000, or 1 to 7 years in prison. In February 2026 a man in Kuantan was fined RM10,000 for this.',
          big: { ms: 'RM100,000', en: 'RM100,000', label: t('denda paling tinggi, Seksyen 424B', 'highest fine, Section 424B') } },
        { type: 'text', head: t('Tiga umpan biasa', 'Three common baits'),
          ms: 'Bank Negara memberi amaran: tawaran untuk “sewa” akaun (kadang-kadang daripada kawan atau saudara), tawaran kerja lumayan yang minta kad ATM atau kata laluan perbankan, dan pemberi pinjam wang tanpa lesen yang minta kad ATM sebagai cagaran.',
          en: 'Bank Negara warns about: offers to “rent” your account (sometimes from friends or relatives), well-paid job offers that ask for your ATM card or online banking password, and unlicensed lenders who take your ATM card as collateral.',
          mark: t('minta kad ATM', 'ask for your ATM card') },
        { type: 'quiz', q: t('Kawan kata: “Bagi aku guna akaun kau seminggu, aku bayar RM300.” Apa kamu buat?', 'A friend says: “Let me use your account for a week, I’ll pay you RM300.” What do you do?'),
          options: [
            o('Setuju, sebab dia kawan', 'Agree, he is a friend', false,
              t('Bank Negara kata tawaran begini boleh datang daripada kawan atau keluarga. Kalau wang jenayah masuk, kamu yang bertanggungjawab.', 'Bank Negara says these offers can come from friends or family. If crime money goes through, you are the one held responsible.')),
            o('Tolak. Jangan beri kad, PIN, kata laluan atau TAC kepada sesiapa', 'Refuse. Never give your card, PIN, password or TAC to anyone', true,
              t('Betul. Walaupun dibayar, jangan benarkan orang lain akses akaun kamu.', 'Right. Even for money, never let anyone else into your account.')),
            o('Setuju sekali saja, lepas itu tukar kata laluan', 'Agree once, then change the password', false,
              t('Sekali pun cukup untuk wang jenayah melalui akaun kamu.', 'Once is enough for criminal money to pass through your account.'))
          ] },
        { type: 'text', head: t('Sudah terlanjur?', 'Already done it?'),
          ms: 'Hubungi talian scam bank kamu dan laporkan kepada polis dengan segera. Pantau transaksi akaun, dan beritahu orang dewasa yang kamu percaya. Lebih cepat lebih baik.',
          en: 'Call your bank’s scam hotline and report to the police straight away. Watch your account’s transactions, and tell an adult you trust. The sooner the better.',
          mark: t('dengan segera', 'straight away') }
      ],
      recap: [
        t('Akaun keldai = akaun kamu digunakan orang lain untuk wang jenayah.', 'A mule account = your account used by others for crime money.'),
        t('Seksyen 424B: denda sehingga RM100,000 atau penjara sehingga 7 tahun.', 'Section 424B: fines up to RM100,000 or up to 7 years in prison.'),
        t('Jangan beri kad, PIN, kata laluan atau TAC kepada sesiapa.', 'Never hand over your card, PIN, password or TAC.')
      ],
      related: ['my-nsrc-997'],
      sources: [S.bnmMule, S.s424b, S.bnmScam],
      checked: CHECKED
    },

    /* 03 ---------------------------------------------------------------- monthly budget */
    {
      id: 'bajet-gaji-bulanan', order: 3, level: 'all', minutes: 3, cat: 'money',
      title: t('Bahagikan gaji sebulan', 'Splitting a month’s pay'),
      lead: t('Gaji masuk sekali, tetapi mesti cukup sebulan. Bahagikan dari hari pertama.',
        'Pay arrives once, but it has to last the whole month. Split it on day one.'),
      steps: [
        { type: 'text', head: t('Berapa isi rumah belanja?', 'What households spend'),
          ms: 'Pada 2024, purata isi rumah di Malaysia berbelanja RM5,566 sebulan. Perbelanjaan terbesar ialah perumahan, air, elektrik dan bahan api (RM1,307), kemudian makan di luar, dan makanan di rumah (RM876). Ini angka untuk seluruh isi rumah, bukan seorang.',
          en: 'In 2024 the average Malaysian household spent RM5,566 a month. The biggest item was housing, water, electricity and fuel (RM1,307), then eating out, then food at home (RM876). These are figures for a whole household, not one person.',
          big: { ms: 'RM5,566', en: 'RM5,566', label: t('purata isi rumah sebulan (2024)', 'average household, per month (2024)') },
          mark: t('bukan seorang', 'not one person') },
        { type: 'text', head: t('Tiga bekas', 'Three pots'),
          ms: 'Hari gaji masuk, terus bahagikan: wang yang wajib dibayar (sewa, bil, makan), wang simpanan (walaupun sedikit), dan baru wang untuk berseronok.',
          en: 'On payday, split it at once: money you must pay (rent, bills, food), money you save (even a little), and only then money to enjoy.',
          mark: t('wang simpanan', 'money you save') },
        { type: 'calc', kind: 'budget', head: t('Cuba dengan nombor kamu', 'Try it with your numbers'),
          init: { preset: 'ft', income: 1501.10, rent: 0 },
          note: t('Pendapatan contoh ialah gaji minimum RM1,700 tolak anggaran caruman pekerja KWSP, PERKESO dan SIP. Tiada angka rasmi kos hidup untuk seorang, jadi masukkan sewa, makan dan kos lain kamu sendiri.',
            'The sample income is the RM1,700 minimum wage minus an estimate of the worker’s EPF, SOCSO and EIS share. There is no official cost-of-living figure for one person, so type in your own rent, food and other costs.') },
        { type: 'quiz', q: t('Bulan ini kamu kurang RM200. Apa yang patut dibuat dulu?', 'You are RM200 short this month. What should you do first?'),
          options: [
            o('Pinjam cepat dengan “Ah Long” atau aplikasi pinjaman tak dikenali', 'Borrow fast from an “Ah Long” or an unknown loan app', false,
              t('Pinjaman tanpa lesen biasanya mahal dan cara kutipannya mengugut. Itu perangkap.', 'Unlicensed loans are usually costly and collected with threats. It is a trap.')),
            o('Semak apa yang boleh dipotong, dan cakap dengan orang yang kamu percaya', 'Look for what you can cut, and talk to someone you trust', true,
              t('Betul. Kurang wang bukan salah kamu. Penjaga, cikgu atau program bantuan boleh menolong.', 'Right. Being short is not your fault. Carers, teachers or support programmes can help.')),
            o('Tak bayar sewa bulan ini', 'Skip this month’s rent', false,
              t('Sewa tertunggak boleh buat kamu hilang bilik dan deposit. Bercakap awal dengan tuan rumah dan orang yang menyokong kamu.', 'Unpaid rent can cost you your room and your deposit. Talk early with the landlord and with someone who supports you.'))
          ] }
      ],
      recap: [
        t('Bahagikan wang pada hari gaji.', 'Split your money on payday.'),
        t('Simpan dulu, belanja kemudian.', 'Save first, spend after.'),
        t('Kalau tak cukup, tanya orang yang dipercayai, bukan Ah Long.', 'If you are short, ask someone you trust, not a loan shark.')
      ],
      related: ['my-gaji-minimum', 'my-str-bujang'],
      cta: { href: '#/tools/money', label: t('Buka kalkulator wang', 'Open the money calculator') },
      sources: [S.dosm, S.pua376, S.epfRate, S.socsoRate],
      checked: CHECKED
    },

    /* 04 ---------------------------------------------------------------- minimum wage */
    {
      id: 'gaji-minimum', order: 4, level: 'all', minutes: 3, cat: 'work',
      title: t('Gaji minimum', 'The minimum wage'),
      lead: t('Tiada majikan boleh bayar kamu kurang daripada ini, walaupun kamu baru bekerja.',
        'No employer may pay you less than this, even if you are new.'),
      steps: [
        { type: 'text', head: t('RM1,700 sebulan', 'RM1,700 a month'),
          ms: 'Perintah Gaji Minimum 2024 menetapkan RM1,700 sebulan. Ia berkuat kuasa 1 Februari 2025 untuk majikan dengan 5 pekerja atau lebih, dan 1 Ogos 2025 untuk semua majikan lain. Sekarang semua majikan mesti ikut.',
          en: 'The Minimum Wages Order 2024 sets RM1,700 a month. It started on 1 February 2025 for employers with 5 or more workers, and on 1 August 2025 for all other employers. Now every employer must follow it.',
          big: { ms: 'RM1,700', en: 'RM1,700', label: t('gaji minimum sebulan', 'minimum wage per month') } },
        { type: 'text', head: t('Kerja ikut jam atau hari', 'Paid by the hour or day'),
          ms: 'Kalau dibayar ikut jam, gaji minimum ialah RM8.72 sejam. Kalau ikut hari dan kamu bekerja 6 hari seminggu, RM65.38 sehari (5 hari seminggu: RM78.46).',
          en: 'If you are paid by the hour, the minimum is RM8.72 an hour. If paid by the day and you work 6 days a week, it is RM65.38 a day (5 days a week: RM78.46).',
          mark: t('RM8.72 sejam', 'RM8.72 an hour') },
        { type: 'quiz', q: t('Kedai makan bayar kamu RM6 sejam. Itu…', 'A restaurant pays you RM6 an hour. That is…'),
          options: [
            o('Biasa, sebab kamu baru', 'Normal, because you are new', false,
              t('Pekerja baru juga berhak gaji minimum: RM8.72 sejam.', 'New workers are owed the minimum too: RM8.72 an hour.')),
            o('Kurang daripada gaji minimum', 'Below the minimum wage', true,
              t('Betul. RM6 kurang daripada RM8.72 sejam. Kamu boleh bertanya, dan minta bantuan orang dewasa atau Jabatan Tenaga Kerja.', 'Right. RM6 is below RM8.72 an hour. You can question it and ask an adult or the Labour Department for help.')),
            o('Boleh, kalau kamu bawah 18 tahun', 'Fine if you are under 18', false,
              t('Perintah itu tidak membuat pengecualian umur. Pengecualian yang disebut hanya untuk pembantu rumah.', 'The Order makes no exception for age. The exception it names is domestic servants.'))
          ] },
        { type: 'text', head: t('Akan naik pada 2027', 'Going up in 2027'),
          ms: 'Dalam Belanjawan 2027 (9 Oktober 2026), kerajaan mengumumkan gaji minimum akan naik kepada RM2,000 mulai Jun 2027, tetapi PMKS dengan jualan bawah RM50 juta dikecualikan. Semak perintah baharu apabila ia diwartakan.',
          en: 'In Budget 2027 (9 October 2026) the government announced the minimum wage will rise to RM2,000 from June 2027, but small and medium businesses with sales under RM50 million are exempt. Check the new order once it is gazetted.',
          mark: t('RM2,000 mulai Jun 2027', 'RM2,000 from June 2027') },
        { type: 'text', head: t('Simpan rekod', 'Keep a record'),
          ms: 'Catat jam kerja setiap hari dan simpan slip gaji. Majikan mesti bayar gaji tidak lewat daripada hari ke-7 selepas tamat tempoh gaji.',
          en: 'Write down your hours every day and keep your payslips. The employer must pay your wages no later than the 7th day after the end of each wage period.',
          mark: t('hari ke-7', '7th day') }
      ],
      recap: [
        t('Gaji minimum: RM1,700 sebulan, RM8.72 sejam.', 'Minimum wage: RM1,700 a month, RM8.72 an hour.'),
        t('RM2,000 diumumkan mulai Jun 2027 (bukan semua majikan).', 'RM2,000 announced from June 2027 (not every employer).'),
        t('Catat jam kerja, simpan slip gaji.', 'Log your hours, keep your payslips.')
      ],
      related: ['my-gaji-minimum', 'my-myfuturejobs'],
      cta: { href: '#/tools/money', label: t('Kira gaji kerja ikut jam', 'Work out pay from an hourly wage') },
      sources: [S.pua376, S.minWageRtm, S.minWage2027, S.ea],
      checked: CHECKED
    },

    /* 05 ---------------------------------------------------------------- payslip: EPF / SOCSO / EIS */
    {
      id: 'slip-gaji-kwsp-perkeso', order: 5, level: 'hs', minutes: 4, cat: 'work',
      title: t('Slip gaji: KWSP, PERKESO, SIP', 'Your payslip: EPF, SOCSO, EIS'),
      lead: t('Gaji kasar bukan jumlah yang masuk ke akaun. Ini sebabnya, dan ke mana wang itu pergi.',
        'Your gross pay is not what reaches your account. Here is why, and where the money goes.'),
      steps: [
        { type: 'text', head: t('KWSP: 11% untuk masa depan kamu', 'EPF: 11% for your future'),
          ms: 'Majikan menolak 11% daripada gaji kamu untuk KWSP, dan menambah bahagian mereka sendiri: 13% jika gaji RM5,000 ke bawah. Wang itu tetap milik kamu.',
          en: 'Your employer takes 11% of your pay for EPF (KWSP) and adds their own share: 13% if you earn RM5,000 or less. That money is still yours.',
          big: { ms: '11% + 13%', en: '11% + 13%', label: t('kamu + majikan (gaji RM5,000 ke bawah)', 'you + employer (pay of RM5,000 or less)') } },
        { type: 'text', head: t('Tiga akaun KWSP', 'Three EPF accounts'),
          ms: 'Caruman dibahagi kepada Akaun Persaraan (75%, dikeluarkan pada umur 55), Akaun Sejahtera (15%, untuk rumah, rawatan, pendidikan dan lain-lain dengan syarat) dan Akaun Fleksibel (10%, boleh diakses bila perlu dengan syarat).',
          en: 'Contributions are split into the Retirement Account (75%, paid out at 55), the Well-being Account (15%, for a home, treatment, education and more, with conditions) and the Flexible Account (10%, can be reached when needed, with conditions).',
          mark: t('Akaun Fleksibel (10%', 'Flexible Account (10%') },
        { type: 'text', head: t('PERKESO dan SIP', 'SOCSO and EIS'),
          ms: 'PERKESO melindungi kamu jika cedera atau sakit kerana kerja: bahagian pekerja kira-kira 0.5% gaji. SIP membantu jika kamu hilang kerja: 0.2%. Kedua-duanya ikut jadual caruman, untuk gaji sehingga RM6,000 sebulan. Majikan wajib daftarkan kamu dengan PERKESO dalam 30 hari.',
          en: 'SOCSO protects you if you are injured or fall ill because of work: the worker’s share is about 0.5% of pay. EIS helps if you lose your job: 0.2%. Both follow a contribution table, on pay up to RM6,000 a month. Your employer must register you with SOCSO within 30 days.',
          mark: t('dalam 30 hari', 'within 30 days') },
        { type: 'calc', kind: 'takehome', head: t('Kira gaji bersih', 'Work out take-home pay'),
          init: { gross: 1700, social: true },
          note: t('Anggaran sahaja: KWSP 11%, PERKESO 0.5%, SIP 0.2%. Jadual rasmi guna julat gaji, jadi slip gaji kamu mungkin beza beberapa sen. Cukai dikira untuk seorang tanpa tanggungan.',
            'An estimate only: EPF 11%, SOCSO 0.5%, EIS 0.2%. The official tables use pay bands, so your payslip may differ by a few sen. Tax is worked out for one person with no dependants.') },
        { type: 'quiz', q: t('Kamu bekerja 3 bulan, tetapi slip gaji tiada potongan KWSP atau PERKESO. Maksudnya…', 'You have worked 3 months, but your payslip shows no EPF or SOCSO deduction. That means…'),
          options: [
            o('Untung, gaji bersih lebih banyak', 'Lucky, more take-home pay', false,
              t('Tanpa PERKESO kamu tidak dilindungi jika cedera, dan tanpa KWSP simpanan kamu kosong.', 'Without SOCSO you are not covered if injured, and without EPF your savings stay empty.')),
            o('Tanya majikan, dan semak akaun KWSP kamu', 'Ask your employer, and check your EPF account', true,
              t('Betul. Caruman ini hak pekerja. Jika masih tiada, hubungi KWSP, PERKESO atau Jabatan Tenaga Kerja.', 'Right. These contributions are a worker’s right. If they are still missing, contact EPF, SOCSO or the Labour Department.'))
          ] }
      ],
      recap: [
        t('KWSP 11% (pekerja) + 13% (majikan) untuk gaji RM5,000 ke bawah.', 'EPF 11% (you) + 13% (employer) on pay of RM5,000 or less.'),
        t('PERKESO kira-kira 0.5% dan SIP 0.2%, gaji sehingga RM6,000.', 'SOCSO about 0.5% and EIS 0.2%, on pay up to RM6,000.'),
        t('Tiada potongan? Tanya majikan.', 'No deductions? Ask your employer.')
      ],
      related: ['my-kwsp', 'my-perkeso', 'my-sip-hilang-kerja'],
      sources: [S.epfRate, S.epfAcc, S.socsoRate, S.socsoCeiling, S.socsoReg, S.taxRates],
      checked: CHECKED
    },

    /* 06 ---------------------------------------------------------------- first job contract */
    {
      id: 'kontrak-kerja-pertama', order: 6, level: 'hs', minutes: 3, cat: 'work',
      title: t('Kontrak kerja pertama', 'Your first job contract'),
      lead: t('Kontrak melindungi kamu. Baca sebelum tandatangan, dan simpan satu salinan.',
        'A contract protects you. Read it before you sign, and keep a copy.'),
      steps: [
        { type: 'text', head: t('Kerja lebih sebulan? Mesti bertulis', 'Over a month? It must be written'),
          ms: 'Di bawah Akta Kerja 1955 (seksyen 10), kontrak untuk tempoh lebih sebulan mesti bertulis, dan mesti ada cara menamatkannya.',
          en: 'Under the Employment Act 1955 (section 10), a contract for more than a month must be in writing, and must say how it can be ended.',
          mark: t('mesti bertulis', 'must be in writing') },
        { type: 'text', head: t('Hak asas', 'Basic rights'),
          ms: 'Waktu kerja biasa tidak lebih 45 jam seminggu. Kurang 2 tahun bekerja: cuti tahunan 8 hari dan cuti sakit 14 hari. Gaji mesti dibayar tidak lewat daripada hari ke-7 selepas tempoh gaji.',
          en: 'Normal working hours are no more than 45 a week. With under 2 years’ service: 8 days of annual leave and 14 days of sick leave. Wages must be paid no later than the 7th day after the wage period.',
          big: { ms: '45 jam', en: '45 hours', label: t('waktu kerja biasa seminggu', 'normal working hours a week') } },
        { type: 'text', head: t('Potongan gaji ada had', 'Deductions have limits'),
          ms: 'Majikan hanya boleh potong gaji seperti yang dibenarkan Akta Kerja (seksyen 24), contohnya caruman yang diwajibkan undang-undang. Potongan lain perlu permintaan bertulis daripada kamu.',
          en: 'Your employer may only take money from your pay as the Employment Act allows (section 24), for example contributions required by law. Other deductions need your written request.',
          mark: t('permintaan bertulis daripada kamu', 'your written request') },
        { type: 'compare', head: t('Tanda kontrak yang baik dan yang bahaya', 'Good contract and warning signs'),
          left: { title: t('Baik', 'Good'), tone: 'free',
            points: [t('Gaji, waktu kerja dan tarikh gaji ditulis jelas', 'Pay, hours and payday written clearly'), t('Nama majikan dan alamat sebenar', 'The employer’s real name and address'), t('Kamu dapat satu salinan', 'You get a copy')] },
          right: { title: t('Bahaya', 'Warning signs'), tone: 'loan',
            points: [t('Disuruh tandatangan kertas kosong', 'Asked to sign a blank page'), t('Majikan simpan MyKad asal kamu', 'The employer keeps your original MyKad'), t('Disuruh bayar wang untuk dapat kerja', 'Asked to pay to get the job')] } },
        { type: 'text', head: t('Ada masalah?', 'A problem?'),
          ms: 'Gaji tidak dibayar atau dibuang kerja secara tidak adil? Buat aduan di pejabat Jabatan Tenaga Kerja (JTK) terdekat atau melalui aplikasi Working for Workers (WFW).',
          en: 'Wages not paid, or dismissed unfairly? Make a complaint at the nearest Labour Department (JTK) office or through the Working for Workers (WFW) app.',
          mark: t('Jabatan Tenaga Kerja (JTK)', 'Labour Department (JTK)') }
      ],
      recap: [
        t('Kerja lebih sebulan: kontrak mesti bertulis.', 'Work of more than a month: the contract must be written.'),
        t('45 jam seminggu; gaji dibayar dalam 7 hari selepas tempoh gaji.', '45 hours a week; pay within 7 days after the wage period.'),
        t('Masalah gaji: aduan ke JTK atau aplikasi WFW.', 'Pay problems: complain to JTK or the WFW app.')
      ],
      related: ['my-gaji-minimum', 'my-jbg-bantuan-guaman'],
      sources: [S.ea, S.eaMyGov, S.jtk],
      checked: CHECKED
    },

    /* 07 ---------------------------------------------------------------- working under 18 */
    {
      id: 'kerja-bawah-18', order: 7, level: 'jr', minutes: 3, cat: 'work',
      title: t('Kerja sambilan bawah 18 tahun', 'Part-time work under 18'),
      lead: t('Kamu boleh bekerja, tetapi undang-undang mengehadkan jam dan jenis kerja untuk melindungi kamu.',
        'You can work, but the law limits the hours and kinds of work to protect you.'),
      steps: [
        { type: 'text', head: t('Kanak-kanak dan orang muda', 'Children and young persons'),
          ms: 'Akta Kanak-Kanak dan Orang Muda (Pekerjaan) 1966 terpakai di Semenanjung Malaysia. Selepas pindaan 2019, “kanak-kanak” ialah bawah 15 tahun dan “orang muda” ialah 15 hingga bawah 18 tahun. Sabah dan Sarawak ada ordinan buruh sendiri.',
          en: 'The Children and Young Persons (Employment) Act 1966 applies in Peninsular Malaysia. Since the 2019 amendment, a “child” is under 15 and a “young person” is 15 to under 18. Sabah and Sarawak have their own labour ordinances.',
          mark: t('Semenanjung Malaysia', 'Peninsular Malaysia') },
        { type: 'text', head: t('Had untuk orang muda (15–17)', 'Limits for young persons (15–17)'),
          ms: 'Tidak bekerja antara 8 malam dan 6 pagi. Paling lama 7 jam sehari, atau 8 jam termasuk waktu sekolah. Rehat sekurang-kurangnya 30 minit selepas 4 jam. Tidak lebih 6 hari dalam 7 hari.',
          en: 'No work between 8 pm and 6 am. At most 7 hours a day, or 8 hours counting school time. A break of at least 30 minutes after 4 hours. No more than 6 days in any 7.',
          big: { ms: '7 jam', en: '7 hours', label: t('paling lama sehari (15–17 tahun)', 'longest working day (age 15–17)') } },
        { type: 'text', head: t('Bawah 15 tahun', 'Under 15'),
          ms: 'Kanak-kanak hanya boleh buat kerja ringan dalam usaha keluarga, persembahan berlesen, kerja yang diluluskan kerajaan di sekolah atau institusi latihan, atau sebagai perantis dengan kontrak bertulis. Tiada kerja antara 8 malam dan 7 pagi.',
          en: 'A child may only do light work in a family business, licensed performances, government-approved work at a school or training institution, or an apprenticeship with a written contract. No work between 8 pm and 7 am.',
          mark: t('kerja ringan', 'light work') },
        { type: 'quiz', q: t('Kamu 16 tahun. Kafe minta kamu kerja syif 6 petang hingga 11 malam. Bolehkah?', 'You are 16. A café wants you on a 6 pm to 11 pm shift. Is that allowed?'),
          options: [
            o('Boleh, kalau dibayar lebih', 'Yes, if they pay more', false,
              t('Bayaran lebih tidak mengubah undang-undang. Orang muda tidak boleh bekerja antara 8 malam dan 6 pagi.', 'Extra pay does not change the law. Young persons may not work between 8 pm and 6 am.')),
            o('Tidak. Selepas 8 malam tidak dibenarkan', 'No. After 8 pm is not allowed', true,
              t('Betul. Minta syif yang tamat sebelum 8 malam, dan cakap dengan penjaga atau cikgu kalau majikan mendesak.', 'Right. Ask for a shift that ends before 8 pm, and tell a carer or teacher if the employer pushes.'))
          ] },
        { type: 'text', head: t('Gaji tetap gaji minimum', 'Pay is still the minimum wage'),
          ms: 'Perintah Gaji Minimum tidak membuat pengecualian umur: RM8.72 sejam. Tunjukkan tawaran kerja kepada orang dewasa yang kamu percaya sebelum bermula.',
          en: 'The Minimum Wages Order makes no exception for age: RM8.72 an hour. Show any job offer to an adult you trust before you start.',
          mark: t('RM8.72 sejam', 'RM8.72 an hour') }
      ],
      recap: [
        t('15–17 tahun: paling lama 7 jam sehari, tiada kerja 8 malam–6 pagi.', 'Age 15–17: 7 hours a day at most, no work 8 pm–6 am.'),
        t('Bawah 15: kerja ringan dan yang dibenarkan sahaja.', 'Under 15: light and permitted work only.'),
        t('Gaji minimum tetap RM8.72 sejam.', 'The minimum wage is still RM8.72 an hour.')
      ],
      related: ['my-gaji-minimum', 'my-talian-kasih'],
      cta: { href: '#/tools/money', label: t('Kira wang saku dan gaji sambilan', 'Work out pocket money and part-time pay') },
      sources: [S.act350, S.act350Age, S.pua376],
      checked: CHECKED
    },

    /* 08 ---------------------------------------------------------------- PTPTN and scholarships */
    {
      id: 'ptptn-biasiswa', order: 8, level: 'hs', minutes: 4, cat: 'education',
      title: t('PTPTN, biasiswa dan bantuan', 'PTPTN, scholarships and grants'),
      lead: t('Biasiswa dan bantuan tidak perlu dibayar balik. Pinjaman perlu. Cari yang percuma dulu.',
        'Scholarships and grants do not have to be paid back. Loans do. Look for the free money first.'),
      steps: [
        { type: 'compare', head: t('Bantuan dan pinjaman', 'Grant and loan'),
          left: { title: t('Biasiswa / bantuan', 'Scholarship / grant'), tone: 'free',
            body: t('Tidak perlu dibayar balik.', 'Not paid back.'),
            points: [t('Dermasiswa B40 (JPA) untuk diploma', 'Dermasiswa B40 (JPA) for diplomas'), t('BKPKK untuk pelajar kolej komuniti', 'BKPKK for community college students'), t('Matrikulasi KPM: yuran dan asrama percuma', 'KPM matriculation: free fees and hostel')] },
          right: { title: t('Pinjaman PTPTN', 'PTPTN loan'), tone: 'loan',
            body: t('Perlu dibayar balik selepas belajar.', 'Paid back after you study.'),
            points: [t('Kos upah (ujrah) 1% setahun', 'A 1% yearly service charge (ujrah)'), t('Mula bayar 12 bulan selepas tamat belajar', 'Repayment starts 12 months after you finish')] } },
        { type: 'text', head: t('Syarat PTPTN', 'PTPTN conditions'),
          ms: 'Warganegara, ada tawaran ke IPTA, IPTS atau politeknik untuk kursus yang diluluskan, dan sudah buka akaun Simpan SSPN. Jika kamu atau penjaga kamu penerima STR, kamu layak jumlah pinjaman maksimum.',
          en: 'A citizen, with an offer to a public or private university or polytechnic for an approved course, and a Simpan SSPN account already opened. If you or your guardian receive STR, you qualify for the maximum loan amount.',
          mark: t('akaun Simpan SSPN', 'Simpan SSPN account') },
        { type: 'text', head: t('Berapa banyak?', 'How much?'),
          ms: 'Contoh pinjaman maksimum setahun: diploma di universiti awam, politeknik atau kolej komuniti RM4,750; ijazah sarjana muda (sains) di universiti awam RM6,650.',
          en: 'Example maximum loans a year: a diploma at a public university, polytechnic or community college RM4,750; a science bachelor’s degree at a public university RM6,650.',
          big: { ms: 'RM4,750', en: 'RM4,750', label: t('diploma awam, maksimum setahun', 'public diploma, maximum a year') } },
        { type: 'text', head: t('Selepas belajar', 'After you study'),
          ms: 'Mula bayar 12 bulan selepas tamat belajar, tanpa menunggu notis. Bayar awal dalam 12 bulan itu, tiada kos upah. Belanjawan 2027 umumkan penangguhan bayaran untuk peminjam bergaji sehingga RM2,500 sebulan pada 2027, dan diskaun 10% untuk yang bayar secara teratur.',
          en: 'Start paying 12 months after you finish, without waiting for a notice. Pay early within those 12 months and there is no service charge. Budget 2027 announced a repayment deferral in 2027 for borrowers earning up to RM2,500 a month, and a 10% discount for those who pay regularly.',
          mark: t('12 bulan selepas tamat belajar', '12 months after you finish') },
        { type: 'quiz', q: t('Kamu dapat tawaran diploma. Apa yang patut dibuat dulu?', 'You get a diploma offer. What should you do first?'),
          options: [
            o('Terus mohon PTPTN penuh', 'Apply for the full PTPTN loan at once', false,
              t('Pinjaman mesti dibayar balik. Semak bantuan percuma dulu, kemudian pinjam hanya apa yang perlu.', 'A loan must be paid back. Check free help first, then borrow only what you need.')),
            o('Semak biasiswa dan bantuan dulu, kemudian pinjam yang perlu saja', 'Check scholarships and grants first, then borrow only what you need', true,
              t('Betul. Tanya kaunselor sekolah dan pejabat kebajikan tentang bantuan untuk kamu.', 'Right. Ask your school counsellor and the welfare office about help for you.'))
          ] }
      ],
      recap: [
        t('Bantuan dan biasiswa tidak dibayar balik; PTPTN dibayar balik.', 'Grants and scholarships are not repaid; PTPTN is.'),
        t('PTPTN: kos upah 1%, mula bayar 12 bulan selepas tamat.', 'PTPTN: 1% service charge, repayment starts 12 months after you finish.'),
        t('Buka akaun Simpan SSPN sebelum memohon.', 'Open a Simpan SSPN account before you apply.')
      ],
      related: ['my-ptptn', 'my-dermasiswa-b40', 'my-tvet-perdana', 'my-ptpk'],
      sources: [S.ptptn, S.ptptnPay, S.ptptn2027, S.bkp, S.matrik],
      checked: CHECKED
    },

    /* 09 ---------------------------------------------------------------- BNPL and credit cards */
    {
      id: 'bnpl-kad-kredit', order: 9, level: 'hs', minutes: 3, cat: 'money',
      title: t('Beli Sekarang Bayar Kemudian dan kad kredit', 'Buy Now Pay Later and credit cards'),
      lead: t('Bayar ansuran terasa ringan, tetapi ia tetap hutang.',
        'Paying in instalments feels light, but it is still debt.'),
      steps: [
        { type: 'text', head: t('BNPL ialah kredit', 'BNPL is credit'),
          ms: 'Syarikat BNPL ialah pemberi kredit. Akta Kredit Pengguna 2025 berkuat kuasa 1 Mac 2026, dan Suruhanjaya Kredit Pengguna kini mengawal selia BNPL, agensi kutipan hutang dan lain-lain.',
          en: 'BNPL companies are credit providers. The Consumer Credit Act 2025 took effect on 1 March 2026, and the Consumer Credit Commission now regulates BNPL, debt collectors and others.',
          mark: t('pemberi kredit', 'credit providers') },
        { type: 'text', head: t('Kad kredit', 'Credit cards'),
          ms: 'Pemegang kad utama mesti berumur sekurang-kurangnya 21 tahun dengan pendapatan sekurang-kurangnya RM24,000 setahun. Baki yang tidak dibayar penuh dikenakan caj kewangan, sehingga 18% setahun.',
          en: 'A principal cardholder must be at least 21 and earn at least RM24,000 a year. Any balance not paid in full is charged interest, up to 18% a year.',
          big: { ms: '18%', en: '18%', label: t('caj kewangan paling tinggi setahun', 'highest finance charge a year') } },
        { type: 'calc', kind: 'interest', head: t('Cuba kira', 'Try the numbers'),
          init: { principal: 2000, rate: 18, monthly: 100 },
          note: t('Ubah bayaran bulanan dan lihat berapa lama hutang habis. Bayar minimum saja, hutang lambat habis.', 'Change the monthly payment and see how long the debt lasts. Paying only the minimum makes it last a long time.') },
        { type: 'quiz', q: t('Telefon baharu RM2,400, “bayar 12 bulan, tiada faedah” dengan BNPL. Apa yang patut kamu semak?', 'A new phone, RM2,400, “12 months, no interest” with BNPL. What should you check?'),
          options: [
            o('Tiada apa, sebab tiada faedah', 'Nothing, there is no interest', false,
              t('Lewat bayar biasanya kena caj. Dan RM200 sebulan selama setahun mesti muat dalam bajet kamu.', 'Late payments usually carry fees. And RM200 a month for a year has to fit your budget.')),
            o('Caj lewat bayar, dan sama ada RM200 sebulan muat dalam bajet', 'Late fees, and whether RM200 a month fits my budget', true,
              t('Betul. Baca terma, dan kira dulu dengan kalkulator wang.', 'Right. Read the terms, and work it out first with the money calculator.'))
          ] }
      ],
      recap: [
        t('BNPL dan kad kredit tetap hutang.', 'BNPL and credit cards are still debt.'),
        t('Kad kredit: umur 21+, pendapatan RM24,000 setahun, caj sehingga 18%.', 'Credit card: age 21+, income RM24,000 a year, charges up to 18%.'),
        t('Semak caj lewat sebelum setuju.', 'Check late fees before you agree.')
      ],
      related: [],
      sources: [S.cca, S.ccElig, S.ccCharge],
      checked: CHECKED
    },

    /* 10 ---------------------------------------------------------------- AKPK */
    {
      id: 'akpk-bantuan-hutang', order: 10, level: 'all', minutes: 2, cat: 'money',
      title: t('Terbeban hutang? AKPK boleh bantu', 'Stuck with debt? AKPK can help'),
      lead: t('Hutang yang menimbun bukan tanda kamu gagal. Ada agensi percuma untuk membantu.',
        'Debt piling up does not mean you failed. There is a free agency to help.'),
      steps: [
        { type: 'text', head: t('Siapa AKPK?', 'Who is AKPK?'),
          ms: 'Agensi Kaunseling dan Pengurusan Kredit (AKPK) ditubuhkan oleh Bank Negara Malaysia. Ia memberi nasihat, kaunseling dan pendidikan kewangan, dan membantu menyusun semula hutang. Perkhidmatannya percuma.',
          en: 'The Credit Counselling and Debt Management Agency (AKPK) was set up by Bank Negara Malaysia. It gives advice, counselling and money education, and helps restructure debts. Its services are free.',
          mark: t('percuma', 'free') },
        { type: 'text', head: t('Program Pengurusan Kredit', 'Debt Management Programme'),
          ms: 'Untuk hutang daripada institusi yang dikawal Bank Negara, seperti kad kredit, sewa beli atau pinjaman peribadi, AKPK boleh berunding dengan bank untuk susun semula bayaran kamu (tempoh penyertaan sehingga 10 tahun).',
          en: 'For debts from institutions regulated by Bank Negara, such as credit cards, hire purchase or personal loans, AKPK can work with the banks to restructure your payments (taking part for up to 10 years).',
          mark: t('susun semula bayaran', 'restructure your payments') },
        { type: 'text', head: t('Talian bebas tol', 'Toll-free line'),
          ms: 'Hubungi AKPK di 1800 88 2575. Hati-hati dengan syarikat yang minta bayaran untuk “uruskan hutang” kamu.',
          en: 'Call AKPK on 1800 88 2575. Be careful of companies that charge you to “sort out” your debt.',
          big: { ms: '1800 88 2575', en: '1800 88 2575', label: t('AKPK, bebas tol', 'AKPK, toll-free') } },
        { type: 'quiz', q: t('Seseorang kata dia boleh “padam” hutang kad kredit kamu dengan bayaran RM500. Apa kamu buat?', 'Someone says they can “wipe” your credit card debt for RM500. What do you do?'),
          options: [
            o('Bayar, sebab cepat', 'Pay, it is quick', false,
              t('Tiada sesiapa boleh padam hutang begitu saja. Ini mungkin penipuan.', 'Nobody can just wipe a debt like that. This may be a scam.')),
            o('Hubungi AKPK, yang percuma', 'Contact AKPK, which is free', true,
              t('Betul. AKPK ialah agensi Bank Negara dan tidak mengenakan bayaran.', 'Right. AKPK is a Bank Negara agency and charges nothing.'))
          ] }
      ],
      recap: [
        t('AKPK: agensi Bank Negara, perkhidmatan percuma.', 'AKPK: a Bank Negara agency, free services.'),
        t('Talian 1800 88 2575.', 'Line: 1800 88 2575.'),
        t('Jangan bayar sesiapa untuk “padam” hutang.', 'Never pay anyone to “wipe” a debt.')
      ],
      related: ['my-jbg-bantuan-guaman'],
      sources: [S.akpk, S.akpkRtm],
      checked: CHECKED
    },

    /* 11 ---------------------------------------------------------------- online scams */
    {
      id: 'scam-dalam-talian', order: 11, level: 'all', minutes: 3, cat: 'consult',
      title: t('Scam Macau dan penipuan dalam talian', 'Macau scams and online fraud'),
      lead: t('Penipu buat kamu panik, suruh rahsiakan, kemudian suruh pindah wang.',
        'Scammers make you panic, tell you to keep it secret, then tell you to move money.'),
      steps: [
        { type: 'text', head: t('Apa itu scam Macau?', 'What is a Macau scam?'),
          ms: 'Penipu menelefon dan menyamar sebagai bank, polis atau pegawai kerajaan. Mereka cakap kamu ada hutang cukai, akaun dibekukan atau terlibat jenayah, dan suruh kamu pindah wang segera ke akaun lain.',
          en: 'Scammers phone pretending to be a bank, the police or a government officer. They say you owe tax, your account is frozen or you are linked to a crime, and tell you to move money urgently to another account.',
          mark: t('pindah wang segera', 'move money urgently') },
        { type: 'text', head: t('Pihak berkuasa sebenar tak buat begini', 'Real authorities never do this'),
          ms: 'Bank Negara kata BNM, LHDN, MCMC dan PDRM tidak akan meminta kamu pindah wang segera ke akaun lain, dan bank tidak akan minta PIN atau kata laluan melalui telefon.',
          en: 'Bank Negara says BNM, LHDN, MCMC and the police (PDRM) will never ask you to urgently transfer money to another account, and banks never ask for your PIN or password over the phone.',
          mark: t('tidak akan meminta kamu pindah wang', 'will never ask you to urgently transfer money') },
        { type: 'quiz', q: t('Pemanggil kata: “Ini polis. Jangan beritahu sesiapa. Pindahkan wang kamu ke akaun selamat sekarang.” Apa kamu buat?', 'A caller says: “This is the police. Tell no one. Move your money to a safe account now.” What do you do?'),
          options: [
            o('Ikut supaya tak ditangkap', 'Do it so you are not arrested', false,
              t('Inilah scam Macau. Panik dan rahsia ialah senjata penipu.', 'This is a Macau scam. Panic and secrecy are the scammer’s tools.')),
            o('Letak telefon, beritahu orang yang dipercayai, semak sendiri', 'Hang up, tell someone you trust, check for yourself', true,
              t('Betul. Jika pemanggil tak boleh kenalkan diri dengan betul, letak telefon.', 'Right. If the caller cannot identify themselves properly, hang up.')),
            o('Pindah sedikit dulu untuk tunjuk kamu jujur', 'Send a little first to show you are honest', false,
              t('Sekali pindah akan diikuti permintaan lain. Jangan pindah apa-apa.', 'One transfer leads to more demands. Do not send anything.'))
          ] },
        { type: 'text', head: t('Sudah tertipu? Hubungi 997', 'Already scammed? Call 997'),
          ms: 'Bertindak segera: hubungi talian scam bank kamu, dan Pusat Respons Scam Kebangsaan (NSRC) di 997. Simpan mesej, nombor telefon dan resit. Ini bukan salah kamu.',
          en: 'Act fast: call your bank’s scam line, and the National Scam Response Centre (NSRC) on 997. Keep the messages, phone numbers and receipts. It is not your fault.',
          big: { ms: '997', en: '997', label: t('Pusat Respons Scam Kebangsaan (NSRC)', 'National Scam Response Centre (NSRC)') } }
      ],
      recap: [
        t('Pihak berkuasa tidak suruh kamu pindah wang segera.', 'Authorities never tell you to move money urgently.'),
        t('Disuruh rahsiakan = tanda scam.', 'Being told to keep it secret = a scam sign.'),
        t('Tertipu? Hubungi bank dan NSRC 997 segera.', 'Scammed? Call your bank and NSRC 997 at once.')
      ],
      related: ['my-nsrc-997'],
      sources: [S.bnmMacau, S.bnmScam],
      checked: CHECKED
    },

    /* 12 ---------------------------------------------------------------- job scams abroad */
    {
      id: 'kerja-luar-negara', order: 12, level: 'hs', minutes: 3, cat: 'work',
      title: t('“Kerja mudah, gaji lumayan” di luar negara', '“Easy job, big pay” abroad'),
      lead: t('Ada tawaran kerja yang sebenarnya perangkap ke sindiket penipuan dan pemerdagangan manusia.',
        'Some job offers are really traps that lead to scam gangs and human trafficking.'),
      steps: [
        { type: 'text', head: t('Ia benar-benar berlaku', 'It really happens'),
          ms: 'Pada Februari 2025, Wisma Putra mengesahkan 60 rakyat Malaysia diselamatkan daripada kompleks sindiket penipuan di Poipet, Kemboja, selepas menjadi mangsa tawaran kerja palsu. Satu lagi kumpulan 15 orang dibawa pulang dari Myanmar.',
          en: 'In February 2025, Wisma Putra confirmed 60 Malaysians were rescued from a scam compound in Poipet, Cambodia, after falling for fake job offers. Another group of 15 was brought home from Myanmar.',
          big: { ms: '60 orang', en: '60 people', label: t('diselamatkan di Kemboja, Februari 2025', 'rescued in Cambodia, February 2025') } },
        { type: 'compare', head: t('Tawaran sebenar dan perangkap', 'Real offer and trap'),
          left: { title: t('Tawaran sebenar', 'Real offer'), tone: 'free',
            points: [t('Syarikat boleh disemak, kontrak bertulis', 'A company you can check, a written contract'), t('Gaji munasabah untuk kerja itu', 'Pay that fits the job'), t('Tiada bayaran untuk dapat kerja', 'No fee to get the job')] },
          right: { title: t('Perangkap', 'Trap'), tone: 'loan',
            points: [t('Hanya berhubung melalui media sosial atau WhatsApp', 'Contact only through social media or WhatsApp'), t('Tiada kemahiran diperlukan, gaji sangat tinggi', 'No skills needed, very high pay'), t('Tiket dibayar, disuruh pergi segera dan rahsiakan', 'Tickets paid, told to go fast and keep it secret')] } },
        { type: 'text', head: t('Semak dulu', 'Check first'),
          ms: 'Wisma Putra menggesa sesiapa yang mencari kerja di luar negara supaya berhati-hati dan mengesahkan tawaran melalui saluran rasmi. Tunjukkan tawaran kepada orang dewasa yang kamu percaya sebelum memberi pasport atau MyKad.',
          en: 'Wisma Putra urges anyone looking for work abroad to be careful and verify offers through official channels. Show the offer to an adult you trust before you hand over your passport or MyKad.',
          mark: t('mengesahkan tawaran melalui saluran rasmi', 'verify offers through official channels') },
        { type: 'quiz', q: t('Orang di Telegram tawar kerja “admin” di luar negara, RM8,000 sebulan, tiket percuma, berlepas minggu depan. Apa kamu buat?', 'Someone on Telegram offers an “admin” job abroad, RM8,000 a month, free ticket, leaving next week. What do you do?'),
          options: [
            o('Terima cepat sebelum orang lain ambil', 'Accept fast before someone else does', false,
              t('Desakan dan gaji terlalu tinggi ialah tanda perangkap.', 'Pressure and pay that is too high are trap signs.')),
            o('Jangan hantar dokumen. Beritahu orang dewasa dan semak syarikat itu', 'Send no documents. Tell an adult and check the company', true,
              t('Betul. Jika rasa bahaya, tekan Kecemasan untuk talian bantuan.', 'Right. If it feels dangerous, tap SOS for a helpline.'))
          ] }
      ],
      recap: [
        t('Gaji terlalu tinggi untuk kerja mudah = tanda bahaya.', 'Very high pay for easy work = a danger sign.'),
        t('Jangan beri pasport atau MyKad kepada orang tak dikenali.', 'Never give your passport or MyKad to a stranger.'),
        t('Semak tawaran melalui saluran rasmi.', 'Verify offers through official channels.')
      ],
      related: ['my-myfuturejobs', 'my-nsrc-997', 'my-999'],
      sources: [S.wisma, S.bnmMule],
      checked: CHECKED
    },

    /* 13 ---------------------------------------------------------------- loan sharks */
    {
      id: 'ah-long', order: 13, level: 'all', minutes: 3, cat: 'money',
      title: t('Ah Long dan pemberi pinjam berlesen', 'Loan sharks and licensed lenders'),
      lead: t('“Pinjaman cepat, tanpa dokumen.” Cepat memang cepat, tetapi harganya sangat mahal.',
        '“Fast loan, no documents.” Fast, yes. But the price is very high.'),
      steps: [
        { type: 'text', head: t('Faedah ialah sewa wang', 'Interest is rent for money'),
          ms: 'Pinjam RM1,000 pada 18% setahun dan bayar balik selepas setahun, kamu bayar kira-kira RM1,180. RM180 itu ialah faedah.',
          en: 'Borrow RM1,000 at 18% a year and repay after one year, and you pay about RM1,180. That extra RM180 is interest.',
          big: { ms: '+RM180', en: '+RM180', label: t('RM1,000 · 18% setahun · 1 tahun', 'RM1,000 · 18% a year · 1 year') } },
        { type: 'text', head: t('Had untuk pemberi pinjam berlesen', 'Limits for licensed lenders'),
          ms: 'Di bawah Akta Pemberi Pinjam Wang 1951, pinjaman bercagar paling tinggi 12% setahun dan tanpa cagaran 18% setahun. Semak status lesen melalui portal i-Kredit KPKT sebelum berurusan.',
          en: 'Under the Moneylenders Act 1951, a secured loan may charge at most 12% a year and an unsecured one 18% a year. Check the licence on KPKT’s i-Kredit portal before you deal with a lender.',
          mark: t('18% setahun', '18% a year') },
        { type: 'calc', kind: 'interest', head: t('Cuba kira', 'Try the numbers'),
          init: { principal: 1000, rate: 18, monthly: 100 },
          note: t('Tukar kadar kepada 100% dan lihat apa jadi pada jumlah bayaran.', 'Change the rate to 100% and see what happens to the total you repay.') },
        { type: 'text', head: t('Tanda Ah Long', 'Loan shark signs'),
          ms: 'Bank Negara memberi amaran: pemberi pinjam tanpa lesen mungkin minta kad ATM kamu sebagai cagaran, lalu guna akaun kamu untuk memindahkan wang. Itu menjadikan kamu akaun keldai.',
          en: 'Bank Negara warns: unlicensed lenders may take your ATM card as collateral and use your account to move money. That turns you into a mule account.',
          mark: t('minta kad ATM kamu sebagai cagaran', 'take your ATM card as collateral') },
        { type: 'quiz', q: t('Iklan WhatsApp: “Pinjam RM2,000, lulus 1 jam, serahkan kad ATM.” Apa kamu buat?', 'A WhatsApp ad: “Borrow RM2,000, approved in 1 hour, hand over your ATM card.” What do you do?'),
          options: [
            o('Ambil, sebab perlu cepat', 'Take it, I need it fast', false,
              t('Menyerahkan kad ATM boleh menjadikan kamu akaun keldai, dan kutipan hutang Ah Long sering mengugut.', 'Handing over your ATM card can make you a mule account, and loan sharks often collect with threats.')),
            o('Jangan. Cakap dengan orang dipercayai atau AKPK', 'No. Talk to someone you trust or AKPK', true,
              t('Betul. AKPK percuma. Pemberi pinjam berlesen boleh disemak di i-Kredit.', 'Right. AKPK is free. Licensed lenders can be checked on i-Kredit.'))
          ] }
      ],
      recap: [
        t('Pemberi pinjam berlesen: had 12% (bercagar) atau 18% (tanpa cagaran) setahun.', 'Licensed lenders: 12% (secured) or 18% (unsecured) a year at most.'),
        t('Semak lesen di i-Kredit.', 'Check the licence on i-Kredit.'),
        t('Jangan serahkan kad ATM sebagai cagaran.', 'Never hand over your ATM card as collateral.')
      ],
      related: ['my-jbg-bantuan-guaman', 'my-nsrc-997'],
      sources: [S.moneylender, S.ikredit, S.bnmMule],
      checked: CHECKED
    },

    /* 14 ---------------------------------------------------------------- renting a room */
    {
      id: 'sewa-bilik', order: 14, level: 'hs', minutes: 3, cat: 'housing',
      title: t('Menyewa bilik', 'Renting a room'),
      lead: t('Sebelum bayar deposit, faham apa yang kamu tandatangan.',
        'Before you pay a deposit, understand what you are signing.'),
      steps: [
        { type: 'text', head: t('Deposit “2+1”', 'The “2+1” deposit'),
          ms: 'Biasanya penyewa bayar deposit keselamatan 2 bulan sewa dan deposit utiliti setengah hingga sebulan sewa. Tuan rumah yang simpan wang ini.',
          en: 'Usually a tenant pays a security deposit of 2 months’ rent and a utility deposit of half to one month’s rent. The landlord keeps this money.',
          big: { ms: '2 + 1', en: '2 + 1', label: t('bulan sewa untuk deposit (amalan biasa)', 'months of rent as deposit (common practice)') } },
        { type: 'text', head: t('Belum ada akta sewaan', 'No tenancy act yet'),
          ms: 'Akta Penyewaan Kediaman yang dicadangkan oleh KPKT masih belum berkuat kuasa. Jadi perjanjian sewa kamu sangat penting: ia yang menentukan bila deposit dipulangkan.',
          en: 'The Residential Tenancy Act proposed by KPKT is not in force yet. So your tenancy agreement matters a lot: it decides when the deposit comes back.',
          mark: t('perjanjian sewa kamu sangat penting', 'your tenancy agreement matters a lot') },
        { type: 'compare', head: t('Sebelum bayar', 'Before you pay'),
          left: { title: t('Buat', 'Do'), tone: 'free',
            points: [t('Lihat bilik sendiri dulu', 'See the room yourself first'), t('Minta perjanjian bertulis dan resit', 'Ask for a written agreement and receipts'), t('Ambil gambar keadaan bilik', 'Take photos of the room’s condition')] },
          right: { title: t('Elak', 'Avoid'), tone: 'loan',
            points: [t('Bayar deposit dalam talian sebelum lihat bilik', 'Paying a deposit online before seeing the room'), t('Didesak buat keputusan hari ini', 'Being pushed to decide today'), t('Tiada resit untuk wang tunai', 'No receipt for cash')] } },
        { type: 'quiz', q: t('Iklan bilik murah minta kamu pindah deposit dulu, “ramai nak”. Apa kamu buat?', 'A cheap room ad asks for the deposit first, “lots of people want it”. What do you do?'),
          options: [
            o('Pindah cepat supaya tak terlepas', 'Transfer fast so you don’t miss it', false,
              t('Desakan dan bayar sebelum lihat ialah tanda penipuan sewa.', 'Pressure and paying before viewing are signs of a rental scam.')),
            o('Lihat bilik dulu, dan bayar hanya dengan perjanjian dan resit', 'See the room first, and pay only with an agreement and a receipt', true,
              t('Betul. Bawa penjaga atau orang dewasa yang kamu percaya semasa melihat bilik.', 'Right. Bring a carer or an adult you trust to the viewing.'))
          ] }
      ],
      recap: [
        t('Biasanya deposit 2 bulan + deposit utiliti.', 'Usually 2 months’ deposit + a utility deposit.'),
        t('Tiada akta sewaan lagi: perjanjian bertulis sangat penting.', 'No tenancy act yet: the written agreement matters.'),
        t('Lihat dulu, bayar kemudian, simpan resit.', 'View first, pay after, keep the receipt.')
      ],
      related: ['my-ppr', 'my-jbg-bantuan-guaman'],
      cta: { href: '#/tools/check', label: t('Semak tawaran sewa', 'Check a rental offer') },
      sources: [S.edgeRent],
      checked: CHECKED
    },

    /* 15 ---------------------------------------------------------------- phone line */
    {
      id: 'talian-telefon', order: 15, level: 'all', minutes: 2, cat: 'procedures',
      title: t('Talian telefon atas nama kamu', 'A phone line in your own name'),
      lead: t('Nombor telefon kamu terikat pada bank, e-dompet dan MyDigital ID. Ia mesti milik kamu seorang.',
        'Your number is tied to your bank, e-wallet and MyDigital ID. It must belong to you alone.'),
      steps: [
        { type: 'text', head: t('Pendaftaran prabayar', 'Prepaid registration'),
          ms: 'Mulai 26 Februari 2026, rakyat Malaysia boleh daftar sehingga 5 SIM prabayar bagi setiap telco. Pendaftaran guna dokumen asal dan cap jari MyKad, atau MyDigital ID jika daftar sendiri dalam talian.',
          en: 'From 26 February 2026, Malaysians can register up to 5 prepaid SIMs per telco. Registration uses the original document and a MyKad fingerprint check, or MyDigital ID for online self-registration.',
          big: { ms: '5 SIM', en: '5 SIMs', label: t('had prabayar bagi setiap telco', 'prepaid limit per telco') } },
        { type: 'text', head: t('Kenapa SIM dihadkan?', 'Why the limit?'),
          ms: 'MCMC mengetatkan peraturan ini kerana SIM disalah guna untuk scam dalam talian dan kesalahan identiti. SIM atas nama kamu yang diguna penipu boleh membawa masalah kepada kamu.',
          en: 'MCMC tightened the rules because SIMs were misused for online scams and identity crimes. A SIM in your name used by scammers can bring trouble to you.',
          mark: t('disalah guna untuk scam', 'misused for online scams') },
        { type: 'quiz', q: t('Orang asing minta kamu daftar SIM guna MyKad kamu, dibayar RM50. Bagaimana?', 'A stranger asks you to register a SIM with your MyKad for RM50. What do you think?'),
          options: [
            o('Duit mudah, tiada masalah', 'Easy money, no problem', false,
              t('SIM itu boleh digunakan untuk menipu orang, dan ia terikat pada nama kamu.', 'That SIM can be used to cheat people, and it is tied to your name.')),
            o('Tolak. MyKad dan cap jari kamu untuk kamu sahaja', 'Refuse. Your MyKad and fingerprint are for you only', true,
              t('Betul. Jangan daftar SIM, akaun atau e-dompet untuk orang lain.', 'Right. Never register a SIM, account or e-wallet for someone else.'))
          ] },
        { type: 'text', head: t('Pascabayar ialah kontrak', 'Postpaid is a contract'),
          ms: 'Pelan pascabayar dan telefon “percuma” biasanya ada kontrak bulanan untuk satu tempoh. Baca jumlah sebulan dan caj jika berhenti awal sebelum tandatangan. Tukar nombor? Kemas kini di bank dan e-dompet segera.',
          en: 'Postpaid plans and “free” phones usually come with a monthly contract for a set period. Read the monthly total and the early-exit charge before you sign. New number? Update your bank and e-wallet at once.',
          mark: t('caj jika berhenti awal', 'early-exit charge') }
      ],
      recap: [
        t('Sehingga 5 SIM prabayar setiap telco, dengan cap jari MyKad.', 'Up to 5 prepaid SIMs per telco, with a MyKad fingerprint.'),
        t('Jangan daftar SIM untuk orang lain.', 'Never register a SIM for someone else.'),
        t('Pascabayar: baca kontrak dan caj berhenti awal.', 'Postpaid: read the contract and exit charge.')
      ],
      related: [],
      sources: [S.sim],
      checked: CHECKED
    },

    /* 16 ---------------------------------------------------------------- savings and interest */
    {
      id: 'simpanan-faedah', order: 16, level: 'jr', minutes: 3, cat: 'money',
      title: t('Menyimpan dan faedah', 'Saving and interest'),
      lead: t('Simpanan kecil setiap bulan jadi besar. Bank pula bayar kamu faedah.',
        'Small savings every month add up. And the bank pays you interest.'),
      steps: [
        { type: 'text', head: t('Sikit-sikit, lama-lama jadi bukit', 'Little by little'),
          ms: 'Simpan RM20 sebulan, selepas setahun kamu ada RM240, sebelum faedah. Mulakan dengan jumlah yang kamu mampu.',
          en: 'Save RM20 a month and after a year you have RM240, before interest. Start with an amount you can manage.',
          big: { ms: 'RM240', en: 'RM240', label: t('RM20 × 12 bulan', 'RM20 × 12 months') } },
        { type: 'text', head: t('Faedah simpanan', 'Savings interest'),
          ms: 'Bank bayar faedah ke atas simpanan. Contoh: RM1,000 pada 2% setahun memberi RM20 setahun. Kadar sebenar berbeza ikut bank dan akaun, jadi tanya bank kamu.',
          en: 'Banks pay interest on savings. Example: RM1,000 at 2% a year earns RM20 a year. Real rates differ by bank and account, so ask your bank.',
          mark: t('Kadar sebenar berbeza ikut bank', 'Real rates differ by bank') },
        { type: 'compare', head: t('Simpanan bank dan pelaburan', 'Bank savings and investments'),
          left: { title: t('Akaun simpanan bank', 'Bank savings account'), tone: 'free',
            body: t('Dilindungi PIDM sehingga RM250,000.', 'Protected by PIDM up to RM250,000.') },
          right: { title: t('Unit amanah, saham, emas, kripto', 'Unit trusts, shares, gold, crypto'), tone: 'neutral',
            body: t('Tidak dilindungi PIDM. Pulangan boleh naik dan turun.', 'Not protected by PIDM. Returns can go up and down.') } },
        { type: 'quiz', q: t('Kawan ajak sertai “pelaburan” yang janji untung 30% sebulan. Ini…', 'A friend invites you to an “investment” promising 30% profit a month. This is…'),
          options: [
            o('Peluang bagus, cepat kaya', 'A great chance to get rich fast', false,
              t('Janji untung tinggi dan pasti ialah tanda skim haram. Bank Negara menyenaraikan syarikat begini dalam Senarai Amaran Pengguna Kewangan.', 'Promised high, sure profits are the sign of an illegal scheme. Bank Negara lists such firms on its Financial Consumer Alert List.')),
            o('Tanda bahaya. Semak dulu, jangan masukkan wang', 'A danger sign. Check first, put no money in', true,
              t('Betul. Hanya institusi berlesen boleh menerima deposit.', 'Right. Only licensed institutions may take deposits.'))
          ] }
      ],
      recap: [
        t('Simpan sedikit setiap bulan.', 'Save a little every month.'),
        t('Simpanan bank dilindungi PIDM; unit amanah dan saham tidak.', 'Bank savings are PIDM-protected; unit trusts and shares are not.'),
        t('Untung tinggi dan pasti = tanda bahaya.', 'High, sure profits = a danger sign.')
      ],
      related: [],
      sources: [S.pidm, S.pidmNot, S.bnmScam],
      checked: CHECKED
    },

    /* 17 ---------------------------------------------------------------- income tax */
    {
      id: 'cukai-pendapatan', order: 17, level: 'hs', minutes: 3, cat: 'work',
      title: t('Cukai pendapatan: bila kena?', 'Income tax: when does it start?'),
      lead: t('Kebanyakan orang muda dengan gaji pertama belum kena cukai. Ini cara mengetahuinya.',
        'Most young people on a first wage pay no tax yet. Here is how to tell.'),
      steps: [
        { type: 'text', head: t('PCB bermula pada RM37,333', 'PCB starts at RM37,333'),
          ms: 'Potongan Cukai Bulanan (PCB) ditolak terus daripada gaji. Ia dikenakan bila pendapatan penggajian tahunan sekurang-kurangnya RM37,333, iaitu kira-kira RM3,111 sebulan.',
          en: 'Monthly Tax Deduction (PCB) is taken straight from your pay. It applies when yearly employment income is at least RM37,333, about RM3,111 a month.',
          big: { ms: 'RM37,333', en: 'RM37,333', label: t('pendapatan setahun, mula PCB', 'yearly income where PCB starts') } },
        { type: 'text', head: t('Pelepasan dan rebat', 'Reliefs and rebate'),
          ms: 'Setiap orang dapat pelepasan diri RM9,000. Caruman KWSP (sehingga RM4,000) dan PERKESO/SIP (sehingga RM350) juga ditolak. Jika pendapatan bercukai RM35,000 ke bawah, ada rebat RM400.',
          en: 'Everyone gets a personal relief of RM9,000. EPF contributions (up to RM4,000) and SOCSO/EIS (up to RM350) are taken off too. If chargeable income is RM35,000 or less, there is a RM400 rebate.',
          mark: t('rebat RM400', 'RM400 rebate') },
        { type: 'text', head: t('Kadar bertingkat', 'Rates in steps'),
          ms: 'RM5,000 pertama pendapatan bercukai: 0%. RM5,001–20,000: 1%. RM20,001–35,000: 3%. RM35,001–50,000: 6%. Semakin tinggi pendapatan, semakin tinggi kadar untuk bahagian itu sahaja.',
          en: 'The first RM5,000 of chargeable income: 0%. RM5,001–20,000: 1%. RM20,001–35,000: 3%. RM35,001–50,000: 6%. Higher income pays a higher rate on that part only.',
          mark: t('untuk bahagian itu sahaja', 'on that part only') },
        { type: 'calc', kind: 'takehome', head: t('Cuba dengan gaji lebih tinggi', 'Try a higher salary'),
          init: { gross: 3500, social: true },
          note: t('Anggaran cukai setahun dibahagi 12, untuk seorang tanpa tanggungan. PCB sebenar ikut jadual LHDN.', 'The year’s estimated tax divided by 12, for one person with no dependants. Real PCB follows LHDN’s schedule.') },
        { type: 'quiz', q: t('Kamu mula kerja dengan gaji RM1,700. Perlu risau tentang cukai sekarang?', 'You start work on RM1,700. Do you need to worry about tax now?'),
          options: [
            o('Ya, cukai besar akan dipotong', 'Yes, big tax will be taken', false,
              t('Pada RM1,700 sebulan pendapatan setahun jauh bawah RM37,333, jadi tiada PCB.', 'At RM1,700 a month your yearly income is far below RM37,333, so there is no PCB.')),
            o('Belum, tetapi simpan slip gaji dan borang EA', 'Not yet, but keep your payslips and EA form', true,
              t('Betul. Bila gaji naik, daftar cukai melalui e-Daftar di portal MyTax.', 'Right. When your pay rises, register for tax through e-Daftar on the MyTax portal.'))
          ] }
      ],
      recap: [
        t('PCB bermula pada pendapatan RM37,333 setahun.', 'PCB starts at RM37,333 a year.'),
        t('Pelepasan diri RM9,000; rebat RM400 jika bercukai RM35,000 ke bawah.', 'Self relief RM9,000; RM400 rebate if chargeable is RM35,000 or less.'),
        t('Daftar cukai melalui e-Daftar (MyTax).', 'Register through e-Daftar (MyTax).')
      ],
      related: ['my-kwsp'],
      sources: [S.pcb, S.taxRates, S.taxRelief, S.taxRebate, S.mytax],
      checked: CHECKED
    },

    /* 18 ---------------------------------------------------------------- game spending */
    {
      id: 'belanja-game', order: 18, level: 'jr', minutes: 2, cat: 'money',
      title: t('Top-up game dan belanja dalam aplikasi', 'Game top-ups and in-app spending'),
      lead: t('RM5 di sini, RM10 di sana. Sebulan kemudian, ke mana duit pergi?',
        'RM5 here, RM10 there. A month later, where did the money go?'),
      steps: [
        { type: 'text', head: t('Kecil tapi kerap', 'Small but often'),
          ms: 'Top-up RM10 seminggu ialah RM40 sebulan, RM480 setahun. Catat setiap top-up selama sebulan dan lihat jumlahnya.',
          en: 'A RM10 top-up each week is RM40 a month, RM480 a year. Write down every top-up for one month and look at the total.',
          big: { ms: 'RM480', en: 'RM480', label: t('RM10 seminggu × 48 minggu', 'RM10 a week × 48 weeks') } },
        { type: 'text', head: t('Bawah 18 dan kontrak', 'Under 18 and contracts'),
          ms: 'Di Malaysia umur dewasa ialah 18 tahun, dan hanya orang dewasa layak membuat kontrak di bawah Akta Kontrak 1950. Jadi jangan guna kad atau akaun orang lain untuk beli dalam aplikasi, dan bincang dengan penjaga dulu.',
          en: 'In Malaysia the age of majority is 18, and only adults are competent to contract under the Contracts Act 1950. So never use someone else’s card or account for in-app buys, and talk to your carer first.',
          mark: t('umur dewasa ialah 18 tahun', 'the age of majority is 18') },
        { type: 'quiz', q: t('Orang dalam game tawar “diamond murah”, minta log masuk akaun kamu. Apa kamu buat?', 'Someone in a game offers “cheap diamonds” and asks for your account login. What do you do?'),
          options: [
            o('Beri, sebab murah', 'Give it, it is cheap', false,
              t('Penipu boleh curi akaun dan apa-apa kad yang dipautkan.', 'Scammers can steal the account and any card linked to it.')),
            o('Tolak. Jangan kongsi kata laluan atau kod', 'Refuse. Never share a password or code', true,
              t('Betul. Beli hanya melalui kedai rasmi dalam aplikasi.', 'Right. Buy only through the official in-app store.'))
          ] },
        { type: 'text', head: t('Perlu atau mahu?', 'Need or want?'),
          ms: 'Sebelum beli, tanya: “Aku perlu ini, atau cuma mahu?” Tetapkan had sebulan dan simpan bakinya untuk matlamat yang lebih besar.',
          en: 'Before you buy, ask: “Do I need this, or just want it?” Set a monthly limit and save the rest for a bigger goal.',
          mark: t('Tetapkan had sebulan', 'Set a monthly limit') }
      ],
      recap: [
        t('Top-up kecil jadi besar dalam setahun.', 'Small top-ups add up over a year.'),
        t('Jangan kongsi log masuk atau kad.', 'Never share a login or a card.'),
        t('Tetapkan had sebulan.', 'Set a monthly limit.')
      ],
      related: ['my-nsrc-997'],
      cta: { href: '#/tools/money', label: t('Kira wang saku', 'Plan your pocket money') },
      sources: [S.majority, S.contracts],
      checked: CHECKED
    },

    /* 19 ---------------------------------------------------------------- MyKad and documents */
    {
      id: 'mykad-dokumen', order: 19, level: 'all', minutes: 3, cat: 'procedures',
      title: t('MyKad dan dokumen kamu', 'Your MyKad and papers'),
      lead: t('Hampir semua urusan selepas keluar jagaan perlukan MyKad dan sijil lahir.',
        'Almost everything after leaving care needs your MyKad and birth certificate.'),
      steps: [
        { type: 'text', head: t('MyKad pada 12 dan 18', 'MyKad at 12 and 18'),
          ms: 'Kamu dapat kad pengenalan pertama pada umur 12 tahun, dan wajib menggantinya apabila berumur 18 tahun. Jika ditukar antara umur 18 hingga 25 tahun, tiada denda. Bawa MyKad asal ke cawangan JPN.',
          en: 'You get your first identity card at 12, and must replace it when you turn 18. Replace it between 18 and 25 and there is no fine. Bring your original MyKad to a JPN branch.',
          big: { ms: '18 tahun', en: 'Age 18', label: t('wajib tukar MyKad', 'MyKad must be replaced') } },
        { type: 'text', head: t('Sijil lahir', 'Birth certificate'),
          ms: 'Sijil lahir hilang atau rosak? Mohon Cabutan Sijil Kelahiran di pejabat JPN dengan MyKad dan Borang JPN.LM12. Bayarannya RM5 setiap satu.',
          en: 'Birth certificate lost or damaged? Apply for a birth certificate extract (Cabutan Sijil Kelahiran) at a JPN office with your MyKad and form JPN.LM12. It costs RM5 each.',
          mark: t('RM5 setiap satu', 'RM5 each') },
        { type: 'text', head: t('MyKad Generasi Baharu', 'The new-generation MyKad'),
          ms: 'Sejak 17 September 2026 JPN mengeluarkan MyKad Generasi Baharu. MyKad lama yang tidak rosak tidak perlu ditukar, dan nombor kad pengenalan kamu tidak berubah.',
          en: 'Since 17 September 2026 JPN issues the new-generation MyKad. An old MyKad that is not damaged does not need changing, and your IC number stays the same.',
          mark: t('tidak perlu ditukar', 'does not need changing') },
        { type: 'quiz', q: t('Majikan baharu mahu simpan MyKad asal kamu “untuk keselamatan”. Apa kamu buat?', 'A new employer wants to keep your original MyKad “for safety”. What do you do?'),
          options: [
            o('Beri, sebab dia bos', 'Hand it over, he is the boss', false,
              t('MyKad asal kamu perlukan setiap hari. Tanpanya kamu susah urus bank, klinik atau polis.', 'You need your original MyKad every day. Without it, banks, clinics and the police become hard.')),
            o('Tunjuk saja, atau beri salinan', 'Show it, or give a copy', true,
              t('Betul. Simpan kad asal bersama kamu. Jika didesak, minta nasihat orang dewasa atau JTK.', 'Right. Keep the original with you. If pushed, ask an adult or the Labour Department for advice.'))
          ] },
        { type: 'text', head: t('Hilang MyKad?', 'Lost your MyKad?'),
          ms: 'Laporkan dan mohon gantian di JPN. Bayaran bergantung pada berapa kali kad hilang; kali kedua, bawa laporan polis yang menerangkan sebabnya.',
          en: 'Report it and apply for a replacement at JPN. The fee depends on how many times the card has been lost; the second time, bring a police report explaining why.',
          mark: t('laporan polis', 'police report') }
      ],
      recap: [
        t('MyKad pertama pada 12; wajib tukar pada 18 (tiada denda hingga 25).', 'First MyKad at 12; replace at 18 (no fine until 25).'),
        t('Cabutan sijil lahir: RM5 di JPN.', 'Birth certificate extract: RM5 at JPN.'),
        t('Jangan serahkan MyKad asal kepada majikan.', 'Never hand your original MyKad to an employer.')
      ],
      related: ['my-mykad-12', 'my-mykad-18', 'my-cabutan-sijil-lahir'],
      sources: [S.jpnFaq, S.mykad18, S.jpnLahir],
      checked: CHECKED
    },

    /* 20 ---------------------------------------------------------------- legal help */
    {
      id: 'bantuan-guaman', order: 20, level: 'all', minutes: 2, cat: 'consult',
      title: t('Bila perlukan bantuan guaman', 'When you need legal help'),
      lead: t('Kontrak, hutang, majikan atau tuan rumah yang tak adil? Kamu tak perlu hadapinya seorang.',
        'A contract, a debt, an unfair employer or landlord? You do not have to face it alone.'),
      steps: [
        { type: 'text', head: t('Jabatan Bantuan Guaman (JBG)', 'Legal Aid Department (JBG)'),
          ms: 'JBG memberi nasihat guaman, bantuan guaman (sivil, syariah, jenayah), pengantaraan dan pendamping guaman. Fi pendaftaran hanya RM10 jika permohonan diluluskan.',
          en: 'JBG gives legal advice, legal aid (civil, syariah and criminal cases), mediation and legal companions. The registration fee is only RM10 once the application is approved.',
          big: { ms: 'RM10', en: 'RM10', label: t('fi pendaftaran JBG', 'JBG registration fee') } },
        { type: 'text', head: t('Siapa layak bantuan penuh?', 'Who gets full aid?'),
          ms: 'Bantuan penuh untuk mereka dengan sumber kewangan RM50,000 setahun ke bawah. RM50,001 hingga RM70,000: bantuan separa.',
          en: 'Full aid is for people with financial resources of RM50,000 a year or less. RM50,001 to RM70,000: partial aid.',
          mark: t('RM50,000 setahun ke bawah', 'RM50,000 a year or less') },
        { type: 'compare', head: t('Ke mana pergi?', 'Where to go'),
          left: { title: t('Masalah kerja', 'Work problems'), tone: 'neutral',
            points: [t('Gaji tak dibayar, buang kerja: Jabatan Tenaga Kerja', 'Unpaid wages, dismissal: Labour Department (JTK)')] },
          right: { title: t('Masalah undang-undang lain', 'Other legal problems'), tone: 'neutral',
            points: [t('Kontrak, hutang, sewa: Jabatan Bantuan Guaman', 'Contracts, debts, rent: Legal Aid Department (JBG)'), t('Hutang bank: AKPK', 'Bank debts: AKPK')] } },
        { type: 'quiz', q: t('Tuan rumah enggan pulangkan deposit tanpa sebab. Langkah pertama?', 'Your landlord refuses to return the deposit for no reason. First step?'),
          options: [
            o('Diam saja, tak boleh buat apa', 'Stay quiet, nothing can be done', false,
              t('Kamu ada pilihan. Perjanjian sewa dan resit kamu ialah bukti.', 'You have options. Your tenancy agreement and receipts are evidence.')),
            o('Kumpul perjanjian dan resit, kemudian minta nasihat JBG', 'Gather the agreement and receipts, then ask JBG for advice', true,
              t('Betul. Bawa juga penjaga atau orang dewasa yang kamu percaya.', 'Right. Bring a carer or an adult you trust too.'))
          ] }
      ],
      recap: [
        t('JBG: fi pendaftaran RM10.', 'JBG: RM10 registration fee.'),
        t('Bantuan penuh jika RM50,000 setahun ke bawah.', 'Full aid at RM50,000 a year or less.'),
        t('Masalah kerja: JTK. Hutang bank: AKPK.', 'Work problems: JTK. Bank debts: AKPK.')
      ],
      related: ['my-jbg-bantuan-guaman', 'my-jbg'],
      sources: [S.jbg, S.jtk, S.akpk],
      checked: CHECKED
    }
  ];
})();
