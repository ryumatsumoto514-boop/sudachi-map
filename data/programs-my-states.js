/* Peta Keluar Sarang — pejabat peringkat negeri (owner: GOV)
 * One record per office, basis 'pref' with the ISO 3166-2:MY state code (01–16, see data/areas.js).
 *  - Jabatan Bantuan Guaman (JBG, Legal Aid Department): all 16 states/FTs, from the official branch list
 *    https://www.jbg.gov.my/index.php/ms-my/hubungi-kami/ibupejabatdancawangan (opened 2026-12-10). Extra branches
 *    (Muar, Raub, Gua Musang, Taiping, Langkawi, Miri, Sibu) are extra `locations` of the state record.
 *  - Jabatan Kebajikan Masyarakat (JKM) Negeri: only Selangor could be confirmed on a page we opened
 *    (Selangor state government directory). jkm.gov.my was unreachable (503) from the build machine, so the other
 *    15 JKM state offices are NOT here — see notes-my/GOV.md for the numbers that need a phone check.
 * Addresses are copied as published. Coordinates: OpenStreetMap Nominatim, kept only when the match was the
 * building or the exact street; otherwise lat/lng null (address kept).
 * National explanation of legal aid: programs-my-national.js → my-jbg-bantuan-guaman.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  SM.data.programs = SM.data.programs || [];

  var CHECKED = '2026-12-10';
  var BY = 'GOV agent (Malaysia round)';
  function T(en, ms) { return { en: en, ms: ms }; }
  var JBG_LIST = 'https://www.jbg.gov.my/index.php/ms-my/hubungi-kami/ibupejabatdancawangan';
  var JBG_HOW = 'https://www.jbg.gov.my/index.php/ms-my/info-jbg/bantuan-guaman/tatacara-mendapatkan-bantuan-guaman';
  var MEANS_TEST = 'https://aplikasi.jbg.gov.my/means_test/';

  function loc(name, pref, addr, lat, lng, phone) {
    return { name: name, pref: pref, addr: addr, lat: lat, lng: lng, phone: phone, hours: null, note: null };
  }

  /* ---------- Jabatan Bantuan Guaman (Legal Aid Department) ---------- */
  function jbg(o) {
    var locs = [loc('Jabatan Bantuan Guaman ' + o.ms, o.pref, o.addr, o.lat, o.lng, o.phone)].concat(o.more || []);
    return {
      id: 'my-jbg-' + o.slug,
      name: T('Legal Aid Department (JBG) — ' + o.en, 'Jabatan Bantuan Guaman (JBG) ' + o.ms),
      hook: T('I need a lawyer in ' + o.en + ' but cannot pay much', 'Saya perlukan peguam di ' + o.ms + ' tetapi tak mampu bayar mahal'),
      summary: T(
        'The government legal aid office for ' + o.en + '. Legal advice, a lawyer for civil, syariah and some criminal cases, and mediation, for people on low and middle incomes. Child victims of sexual crime get a free legal companion.',
        'Pejabat bantuan guaman kerajaan untuk ' + o.ms + '. Nasihat guaman, peguam untuk kes sivil, syariah dan sebahagian kes jenayah, serta pengantaraan, untuk orang berpendapatan rendah dan sederhana. Kanak-kanak mangsa jenayah seksual dapat pendamping guaman percuma.'
      ),
      cat: ['consult', 'procedures'],
      kind: 'place', basis: 'pref', pref: o.pref, right: true,
      amount: T('RM10 registration fee (full aid if yearly means ≤ RM50,000)', 'Fi pendaftaran RM10 (bantuan penuh jika sumber kewangan tahunan ≤ RM50,000)'),
      repay: null,
      who: T('People whose yearly means pass the JBG means test; children under 18 who are victims of sexual crime (legal companion).',
        'Orang yang lulus ujian kemampuan JBG; kanak-kanak bawah 18 tahun mangsa jenayah seksual (pendamping guaman).'),
      how: T('Do the means test online, then call or go to the office with your MyKad and papers. You will be interviewed; a decision usually comes within about 3 days.',
        'Buat ujian kemampuan dalam talian, kemudian telefon atau pergi ke pejabat dengan MyKad dan dokumen kamu. Kamu akan ditemu duga; keputusan biasanya dalam kira-kira 3 hari.'),
      where: T(o.addr, o.addr),
      docs: [T('MyKad (or birth certificate if you have no MyKad yet)', 'MyKad (atau sijil kelahiran jika belum ada MyKad)'),
        T('Papers about your case (letters, summons, police report)', 'Dokumen berkaitan kes (surat, saman, laporan polis)')],
      ask: [T('I need legal advice (khidmat nasihat guaman). Am I eligible for bantuan guaman?', 'Saya perlukan khidmat nasihat guaman. Adakah saya layak bantuan guaman?')],
      caution: null,
      supporter: T(
        'Legal Aid Act 1971 [Act 26]; Legal Aid (Fees and Contributions) (Amendment) Regulations 2023 [P.U.(A) 129/2023]: full aid ≤ RM50,000 annual means, partial RM50,001–70,000. Branch address/phone from the JBG branch list (opened 2026-12-10).' + (o.noteEn ? ' ' + o.noteEn : ''),
        'Akta Bantuan Guaman 1971 [Akta 26]; P.U.(A) 129/2023: bantuan penuh ≤ RM50,000 setahun, separa RM50,001–70,000. Alamat/telefon cawangan daripada senarai cawangan JBG (dibuka 2026-12-10).' + (o.noteMs ? ' ' + o.noteMs : '')
      ),
      effort: 'low',
      for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: [o.pref] },
      deadline: null,
      contact: { phone: o.phone, phoneLabel: o.phoneLabel || null, line: null, chat: null, web: MEANS_TEST, hours: null },
      locations: locs,
      source: { org: 'Jabatan Bantuan Guaman — Ibu Pejabat dan Cawangan', url: JBG_LIST, checked: CHECKED },
      sources2: [{ org: 'Jabatan Bantuan Guaman — Tatacara Mendapatkan Bantuan Guaman', url: JBG_HOW }],
      verifiedBy: BY
    };
  }
  function PL(en, ms) { return T(en, ms); }

  SM.data.programs.push(

    jbg({ slug: 'putrajaya', pref: '16', en: 'Putrajaya (head office)', ms: 'Putrajaya (Ibu Pejabat)',
      addr: 'Aras 1, Bangunan Hal Ehwal Undang Undang, Presint 3, 62692 Putrajaya', lat: 2.918063, lng: 101.682486,
      phone: '03-8885 1827', phoneLabel: PL('Civil; 03-8885 1826 for syariah', 'Sivil; 03-8885 1826 untuk syariah') }),

    jbg({ slug: 'kuala-lumpur', pref: '14', en: 'Kuala Lumpur', ms: 'W.P. Kuala Lumpur',
      addr: 'Tingkat 28, Menara TH Perdana, 1001 Jalan Sultan Ismail, 50250 Kuala Lumpur', lat: 3.159936, lng: 101.696142,
      phone: '03-2694 2700' }),

    jbg({ slug: 'selangor', pref: '10', en: 'Selangor', ms: 'Negeri Selangor',
      addr: 'Lot F-50, Tingkat 1, Pusat Komersial IDCC, Jalan Pahat L 15/L, Seksyen 15, 40200 Shah Alam, Selangor', lat: 3.066062, lng: 101.526589,
      phone: '03-5545 3398', phoneLabel: PL('Also 03-5545 3497', 'Juga 03-5545 3497') }),

    jbg({ slug: 'negeri-sembilan', pref: '05', en: 'Negeri Sembilan', ms: 'Negeri Sembilan',
      addr: 'Tingkat 7, Wisma Persekutuan, Jalan Dato\' Abdul Kadir, 70000 Seremban, Negeri Sembilan', lat: 2.725218, lng: 101.942173,
      phone: '06-763 0457', phoneLabel: PL('Also 06-763 7230', 'Juga 06-763 7230') }),

    jbg({ slug: 'melaka', pref: '04', en: 'Melaka', ms: 'Melaka',
      addr: 'Tingkat 6, Menara Persekutuan, Jalan Persekutuan, MITC, Hang Tuah Jaya, 75450 Ayer Keroh, Melaka', lat: 2.269565, lng: 102.286737,
      phone: '06-234 5277', phoneLabel: PL('Also 06-234 5288', 'Juga 06-234 5288') }),

    jbg({ slug: 'johor', pref: '01', en: 'Johor', ms: 'Johor',
      addr: 'Lot L4-01, Tingkat 4, Menara Landmark, No. 12 Jalan Ngee Heng, 80888 Johor Bahru, Johor', lat: 1.465301, lng: 103.759719,
      phone: '07-223 4960', phoneLabel: PL('Johor Bahru; also 07-223 7073', 'Johor Bahru; juga 07-223 7073'),
      more: [loc('Jabatan Bantuan Guaman Cawangan Muar', '01', 'Lot 2, Tingkat Mezzanine, Bangunan Muar Trade Centre, No. 16 Jalan Petrie, 84000 Muar, Johor', null, null, '069522410')],
      noteEn: 'Muar branch: 06-952 2410 / 06-952 8972.', noteMs: 'Cawangan Muar: 06-952 2410 / 06-952 8972.' }),

    jbg({ slug: 'pahang', pref: '06', en: 'Pahang', ms: 'Pahang',
      addr: 'Tingkat 8, Wisma Persekutuan, Jalan Gambut, Kuantan, Pahang', lat: 3.809007, lng: 103.326466,
      phone: '09-516 1135', phoneLabel: PL('Kuantan; also 09-516 2639', 'Kuantan; juga 09-516 2639'),
      more: [loc('Jabatan Bantuan Guaman Cawangan Raub', '06', 'Tingkat 2, Bangunan Gunasama Persekutuan, Jalan Tengku Abdul Samad, 27600 Raub, Pahang', null, null, '093553677')] }),

    jbg({ slug: 'terengganu', pref: '11', en: 'Terengganu', ms: 'Terengganu',
      addr: 'Aras 1, Wisma PERKESO, Lot 2467 Jalan Air Jernih, 20538 Kuala Terengganu, Terengganu', lat: 5.326481, lng: 103.135687,
      phone: '09-620 3240', phoneLabel: PL('Lines 09-620 3240 to 3243', 'Talian 09-620 3240 hingga 3243') }),

    jbg({ slug: 'kelantan', pref: '03', en: 'Kelantan', ms: 'Kelantan',
      addr: 'Lot PT84 & PT85, Wisma Mustapha, Seksyen 15, Jalan Sultanah Zainab, 15050 Kota Bharu, Kelantan', lat: null, lng: null,
      phone: '09-748 2548', phoneLabel: PL('Kota Bharu', 'Kota Bharu'),
      more: [loc('Jabatan Bantuan Guaman Cawangan Gua Musang', '03', 'Lot 6, Tingkat 1, Bangunan Tabung Haji, Bandar Baru Gua Musang, 18300 Gua Musang, Kelantan', null, null, '099123688')] }),

    jbg({ slug: 'perak', pref: '08', en: 'Perak', ms: 'Perak',
      addr: 'Tingkat Bawah, Blok A (A2), Bangunan Persekutuan Ipoh, Jalan Dato\' Ahmad Said (Greentown), 30450 Ipoh, Perak', lat: 4.601181, lng: 101.092553,
      phone: '05-254 4027', phoneLabel: PL('Ipoh; also 05-255 2240', 'Ipoh; juga 05-255 2240'),
      more: [loc('Jabatan Bantuan Guaman Cawangan Taiping', '08', 'Tingkat 1, Wisma Persekutuan, Jalan Istana Larut, 34000 Taiping, Perak', 4.857167, 100.739835, '058082701')],
      noteEn: 'Taiping branch: 05-808 2701 / 05-806 9452.', noteMs: 'Cawangan Taiping: 05-808 2701 / 05-806 9452.' }),

    jbg({ slug: 'pulau-pinang', pref: '07', en: 'Penang', ms: 'Pulau Pinang',
      addr: 'Aras 4, Bangunan Gunasama Persekutuan, Jalan Anson, 10400 George Town, Pulau Pinang', lat: null, lng: null,
      phone: '04-210 9100', phoneLabel: PL('Also 04-210 9107 / 9108', 'Juga 04-210 9107 / 9108') }),

    jbg({ slug: 'kedah', pref: '02', en: 'Kedah', ms: 'Kedah',
      addr: 'Aras 3, Zon A, Wisma Persekutuan, Pusat Pentadbiran Kerajaan Persekutuan, 06550 Bandar Muadzam Shah, Kedah', lat: null, lng: null,
      phone: '04-700 1553', phoneLabel: PL('Alor Setar area (Bandar Muadzam Shah)', 'Kawasan Alor Setar (Bandar Muadzam Shah)'),
      more: [loc('Jabatan Bantuan Guaman Cawangan Langkawi', '02', 'Lot 10B & 11B, Tingkat Bawah, Kompleks Cayman, Pekan Baru Kuah, 07000 Langkawi, Kedah', null, null, '049698180')] }),

    jbg({ slug: 'perlis', pref: '09', en: 'Perlis', ms: 'Perlis',
      addr: 'No. 8, 10, 12 Taman Temak Jaya, Jalan Kangar-Alor Star, 01000 Kangar, Perlis', lat: null, lng: null,
      phone: '04-976 7739' }),

    jbg({ slug: 'sabah', pref: '12', en: 'Sabah', ms: 'Sabah',
      addr: 'Aras 2, Menara MAA, No. 6 Lorong Api-Api 1, 88814 Kota Kinabalu, Sabah', lat: 5.973879, lng: 116.069309,
      phone: '088-488 434' }),

    jbg({ slug: 'labuan', pref: '15', en: 'Labuan', ms: 'W.P. Labuan',
      addr: 'Tingkat 9(A), Blok 4, Menara Pejabat Ujana Kewangan, Jalan Merdeka, 87018 Labuan', lat: null, lng: null,
      phone: '087-412 242' }),

    jbg({ slug: 'sarawak', pref: '13', en: 'Sarawak', ms: 'Sarawak',
      addr: 'Tingkat 6, Bangunan Sultan Iskandar, Jalan Simpang Tiga, 93504 Kuching, Sarawak', lat: 1.532991, lng: 110.359107,
      phone: '082-258 699', phoneLabel: PL('Kuching (admin/civil); 082-258416 or 082-238509 for syariah and mediation', 'Kuching (pentadbiran/sivil); 082-258416 atau 082-238509 untuk syariah dan pengantaraan'),
      more: [loc('Jabatan Bantuan Guaman Cawangan Miri', '13', 'Tingkat 13, Lot 97, Wisma Yulan, Jalan Brooke, 98008 Miri, Sarawak', null, null, '085423606'),
        loc('Jabatan Bantuan Guaman Cawangan Sibu', '13', 'Tingkat 10 (Section A), Wisma Vasty, Lot 445, Blok 5, No. 15 Jalan Pulau, 96000 Sibu, Sarawak', 2.288179, 111.825674, '084343978')] }),

    /* ---------- JKM Negeri Selangor (the only JKM state office confirmed on an opened page) ---------- */
    {
      id: 'my-jkm-negeri-selangor',
      name: T('State Welfare Department of Selangor (JKM Negeri Selangor)', 'Jabatan Kebajikan Masyarakat Negeri Selangor'),
      hook: T('I live in Selangor and need help from the welfare department', 'Saya tinggal di Selangor dan perlukan bantuan JKM'),
      summary: T(
        'The state office of the welfare department in Shah Alam. It oversees the district welfare offices, children\'s homes and child protection in Selangor. For applications (BKK, foster care, Bantuan Am) you normally go to your district office first; the state office can tell you which one.',
        'Pejabat JKM peringkat negeri di Shah Alam. Ia menyelia pejabat kebajikan daerah, rumah kanak-kanak dan perlindungan kanak-kanak di Selangor. Untuk permohonan (BKK, anak pelihara, Bantuan Am) biasanya kamu pergi ke pejabat daerah dahulu; pejabat negeri boleh beritahu pejabat mana.'
      ),
      cat: ['consult', 'money'],
      kind: 'place', basis: 'pref', pref: '10', right: false,
      amount: null, repay: null,
      who: T('Anyone in Selangor who needs welfare help, including children and young people in or leaving care.', 'Sesiapa di Selangor yang perlukan bantuan kebajikan, termasuk kanak-kanak dan orang muda dalam atau yang baru keluar dari jagaan.'),
      how: T('Call first and ask which district office (Pejabat Kebajikan Masyarakat Daerah) covers where you live. In danger? Call 999 or Talian Kasih 15999.',
        'Telefon dahulu dan tanya pejabat kebajikan daerah mana yang meliputi tempat tinggal kamu. Dalam bahaya? Telefon 999 atau Talian Kasih 15999.'),
      where: T('Unit G6, Tingkat Bawah, IDCC Shah Alam, Jalan Pahat L 15/L, Seksyen 15, 40200 Shah Alam', 'Unit G6, Tingkat Bawah, IDCC Shah Alam, Jalan Pahat L 15/L, Seksyen 15, 40200 Shah Alam'),
      docs: [T('MyKad or birth certificate', 'MyKad atau sijil kelahiran')],
      ask: [T('I live in [area]. Which district welfare office should I go to?', 'Saya tinggal di [kawasan]. Pejabat kebajikan daerah mana yang patut saya pergi?'),
        T('Who is my case officer, and what support is there after I turn 18?', 'Siapa pegawai kes saya, dan apa sokongan selepas saya berumur 18 tahun?')],
      caution: null,
      supporter: T('Address, phone (03-5545 2599) and fax (03-5545 5229) from the Selangor state government department directory, opened 2026-12-10. District office list: jkm.gov.my location page (could not be opened from the build machine).',
        'Alamat, telefon (03-5545 2599) dan faks (03-5545 5229) daripada direktori jabatan Kerajaan Negeri Selangor, dibuka 2026-12-10. Senarai pejabat daerah: halaman lokasi jkm.gov.my (tidak dapat dibuka dari mesin binaan).'),
      effort: 'low',
      for: { stages: [], paths: [], care: [], careOnly: false, age: null, areas: ['10'] },
      deadline: null,
      contact: { phone: '03-5545 2599', phoneLabel: null, line: null, chat: null, web: 'https://www.jkm.gov.my/main/location/pejabat-kebajikan-masyarakat-daerah', hours: null },
      locations: [loc('Jabatan Kebajikan Masyarakat Negeri Selangor', '10', 'Unit G6, Tingkat Bawah, IDCC Shah Alam, Jalan Pahat L 15/L, Seksyen 15, 40200 Shah Alam, Selangor', 3.066062, 101.526589, '0355452599')],
      source: { org: 'Kerajaan Negeri Selangor — Direktori Jabatan', url: 'https://www.selangor.gov.my/direktori-jabatan', checked: CHECKED },
      sources2: [],
      verifiedBy: BY
    }

  );
})();
