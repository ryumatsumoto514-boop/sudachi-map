/* Peta Keluar Sarang (Malaysia edition) — data/timeline.js (owner: CONTENT; read by js/views/plan.js)
 * Timelines used by #/plan. SM.data.timeline holds groups from TWO tracks — always filter by `track`:
 *
 *  track:'leaving'  anchored to "Hari keluar / Leaving day" (SM.state.leaveDate):
 *     m     = months before (-) / after (+) the leaving day
 *     title = what this period is about,  sub = one kind line (optional)
 *     short = the station name on the desktop roadmap (≤ 2 short lines, | = the one line-break point)
 *     tasks = [{ id, en, ms (the long line, fallback), p:[program ids], paths:['study'|'work'] (optional: only shown
 *                for that path), href:'#/…' (optional) + hrefLabel:{en,ms} }]
 *     task contract (all optional, plan.js falls back to the long en/ms line):
 *                title:{en,ms} (short, verb-first) · why:{en,ms} (one sentence) ·
 *                who:'staff'|'teacher'|'school'|'city'(government counter: JPN, JKM, LHDN)|'police'|'bank'|'self'|'org'
 *                say:{en,ms} (one spoken line, only where asking someone is the task)
 *                due:{kind:'offset',days,from:'leave'} | {kind:'text',en,ms} (only where an official rule gives one)
 *                src:{org,url,checked} (+ optional src2, same shape) — every task whose why/due states a fact (an age, a
 *                     law, a date, an amount) carries the page that fact was checked on. Advice-only tasks have no src.
 *     Task keys stored in SM.state.done are 'tl:<m>:<id>' (see js/views/plan.js).
 *
 *  track:'junior'   the "masuk Tingkatan 4 / into Form 4" timeline for lower-secondary students (SM.isJunior()).
 *     NOT anchored to the leaving day — it follows the Malaysian school year, which from 2026 runs January → December
 *     again (2026: Group A states open 11 Jan, Group B 12 Jan; ends 31 Dec). Form 3 → Form 4 has no national exam;
 *     the choices are the Form 4 stream, or a Kolej Vokasional / special school (entry test PKSK).
 *     Junior groups have NO `m`.
 *     id     = stable group id ('j12', 'j3-a', …) — done key: 'jr:<id>:<taskId>'
 *     seq    = display order (0…)
 *     grade  = 'jhs12' (Tingkatan 1–2) | 'jhs3' (Tingkatan 3) | 'hs1' (Tingkatan 4, the year after)
 *     months = calendar months this group covers, e.g. [1,2,3,4]; null = any time. NOTE: the Malaysian school year is
 *              the calendar year (January–December), so all months of one group belong to the same calendar year.
 *     when   = {en,ms} short label for the period
 *     title, sub (optional), tasks = same contract as above.
 *
 *  SM.data.timelineTrack('leaving'|'junior') returns that track's groups in display order.
 *  Content checked 2026-12-10. Care orders under the Child Act 2001 (Akta 611) do not run past the child's 18th
 *  birthday (s. 13), so tasks are written for leaving at about 18; the reader only meets "penjaga / kakitangan".
 *  Program ids in `p` must exist in data/programs-my-*.js; ids that do not exist are dropped (left empty this round). */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var C = '2026-12-10';
  /* the pages each fact was checked on */
  var S = {
    childAct: { org: 'Akta Kanak-Kanak 2001 (Akta 611), seksyen 2, 13, 30 — teks cetakan semula (LawPlayer)', url: 'https://lawplayer.com/my/act/act-611', checked: C },
    jpnFaq: { org: 'JPN — Soalan lazim kad pengenalan', url: 'https://www.jpn.gov.my/soalan-lazim/slkadpengenalan/', checked: C },
    mykad18: { org: 'Portal Rasmi Kerajaan Malaysia — Penggantian MyKad 18 tahun', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/merancang-masa-depan/penggantian-mykad-18-tahun', checked: C },
    mykad12: { org: 'JPN — Permohonan kad pengenalan Web 12 tahun', url: 'https://web12tahun.jpn.gov.my/', checked: C },
    lahir: { org: 'JPN — Soalan lazim kelahiran (cabutan sijil kelahiran)', url: 'https://www.jpn.gov.my/soalan-lazim/slkelahiran/', checked: C },
    sim: { org: 'The Star — MCMC Mandatory Standards pendaftaran prabayar (26 Feb 2026)', url: 'https://www.thestar.com.my/tech/tech-news/2026/02/26/malaysians-can-hold-up-to-five-prepaid-sim-cards-each-per-telco-under-new-mcmc-framework', checked: C },
    spm: { org: 'Portal Berita RTM — SPM 2026 bermula 26 Oktober', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/spm-2026-bermula-26-oktober-ini/', checked: C },
    spmResult: { org: 'Portal Berita RTM — Keputusan SPM 2025 diumum 31 Mac', url: 'https://berita.rtm.gov.my/?p=559431', checked: C },
    upu: { org: 'Portal Berita RTM — Permohonan UPUOnline lepasan SPM dilanjutkan 12 April', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/permohonan-upuonline-lepasan-spm-dilanjutkan-12-april/', checked: C },
    matrik: { org: 'Portal Rasmi Kerajaan Malaysia — Matrikulasi KPM', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/laluan-pendidikan-akademik/matrikulasi-kpm', checked: C },
    matrikDate: { org: 'Portal Berita RTM — Permohonan program matrikulasi sesi 2025/2026 dibuka 1 Disember', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/permohonan-program-matrikulasi-sesi-2025-2026-dibuka-mulai-1-disember/', checked: C },
    form6: { org: 'Portal Rasmi Kerajaan Malaysia — Tingkatan Enam', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/laluan-pendidikan-akademik/tingkatan-enam', checked: C },
    tvet: { org: 'Portal Rasmi Kerajaan Malaysia — TVET Perdana', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/laluan-pendidikan-tvet/tvet-perdana', checked: C },
    ptptn: { org: 'PTPTN — Pinjaman pendidikan', url: 'https://www.ptptn.gov.my/pinjaman-pendidikan/', checked: C },
    ptptnPay: { org: 'PTPTN — Bayaran balik', url: 'https://www.ptptn.gov.my/bayaran-balik/', checked: C },
    bkp: { org: 'Portal Rasmi Kerajaan Malaysia — Bantuan kewangan pengajian tinggi', url: 'https://www.malaysia.gov.my/my/personas/lepasan-menengah/laluan-pendidikan-akademik/bantuan-kewangan-pengajian-tinggi', checked: C },
    bsa: { org: 'Bank Negara Malaysia — Akaun Simpanan Asas', url: 'https://www.bnm.gov.my/-/banking-institutions-to-offer-basic-savings-account-and-basic-current-account', checked: C },
    bsn: { org: 'BSN — BSN Basic Savings', url: 'https://bsn.com.my/page/bsn-basic-savings', checked: C },
    mule: { org: 'Bank Negara Malaysia — Mule Account', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/mule-account/', checked: C },
    scam: { org: 'Bank Negara Malaysia — Scams and Fraud (NSRC 997)', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/', checked: C },
    rent: { org: 'The Edge Malaysia — amalan deposit sewa', url: 'https://theedgemalaysia.com/node/744311', checked: C },
    ea: { org: 'Akta Kerja 1955, seksyen 10 dan 19 (LawPlayer)', url: 'https://lawplayer.com/my/act/act-265', checked: C },
    minWage: { org: 'Perintah Gaji Minimum 2024, P.U.(A) 376/2024 (salinan warta)', url: 'https://amcham.com.my/wp-content/uploads/PUA-376.pdf', checked: C },
    epf: { org: 'Portal Rasmi Kerajaan Malaysia — Caruman KWSP sebagai hak pekerja', url: 'https://www.malaysia.gov.my/my/categories/kerjaya/hak-dan-manfaat-pekerja/caruman-kwsp-sebagai-hak-pekerja', checked: C },
    socso: { org: 'Portal Rasmi Kerajaan Malaysia — Caruman PERKESO sebagai hak pekerja', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/hak-dan-manfaat-pekerja/caruman-perkeso-sebagai-hak-pekerja', checked: C },
    str: { org: 'Portal Rasmi Kerajaan Malaysia — Sumbangan Tunai Rahmah (STR)', url: 'https://www.malaysia.gov.my/my/topics/sumbangan-tunai-rahmah-str', checked: C },
    pcb: { org: 'Portal Rasmi Kerajaan Malaysia — Potongan Cukai Bulanan (PCB)', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/pengurusan-kewangan-bagi-individu-mula-bekerja/potongan-cukai-bulanan-pcb', checked: C },
    mytax: { org: 'Portal Rasmi Kerajaan Malaysia — Portal MyTax (e-Daftar)', url: 'https://www.malaysia.gov.my/my/personas/tenaga-kerja-muda/pengurusan-kewangan-bagi-individu-mula-bekerja/portal-mytax', checked: C },
    akpk: { org: 'Bank Negara Malaysia — AKPK (perkhidmatan percuma, 1800 88 2575)', url: 'https://www.bnm.gov.my/-/agensi-kaunseling-dan-pengurusan-kredit-commences-operations', checked: C },
    spr: { org: 'SPR — Soalan lazim pengundi 18 tahun dan pendaftaran pemilih automatik', url: 'https://spr.gov.my/wp-content/uploads/2024/10/Final-FAQ-Pengundi-18-Tahun-dan-PPSA_0.pdf', checked: C },
    lesen: { org: 'Portal Rasmi Kerajaan Malaysia — Lesen memandu', url: 'https://www.malaysia.gov.my/my/categories/pengangkutan/lesen-memandu', checked: C },
    jbg: { org: 'Portal Rasmi Kerajaan Malaysia — Fi dan sumbangan bantuan guaman (JBG)', url: 'https://www.malaysia.gov.my/my/topics/fi-dan-sumbangan-bantuan-guaman', checked: C },
    kalendar: { org: 'Portal Berita RTM — Sesi persekolahan 2026 bermula Januari', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/kpm-umum-sesi-persekolahan-bermula-januari-tahun-depan/', checked: C },
    kv: { org: 'Portal Rasmi Kerajaan Malaysia — Kolej Vokasional (KV)', url: 'https://www.malaysia.gov.my/my/topics/kolej-vokasional-kv', checked: C },
    act350: { org: 'Akta Kanak-Kanak dan Orang Muda (Pekerjaan) 1966, seksyen 4–6 (LawPlayer)', url: 'https://lawplayer.com/my/act/act-350', checked: C }
  };

  SM.data.timeline = [
    {
      track: 'leaving',
      m: -12,
      title: { en: 'Start talking about life after care', ms: 'Mula berbincang tentang hidup selepas jagaan' },
      short: { en: 'Start|talking', ms: 'Mula|berbincang' },
      sub: { en: 'Still early, and that is good. Talking early opens more doors.', ms: 'Masih awal, dan itu bagus. Bercakap awal membuka lebih banyak jalan.' },
      tasks: [
        { id: 'talk', en: 'Talk with a carer or teacher about what you want after leaving', ms: 'Bincang dengan penjaga atau cikgu tentang apa yang kamu mahu selepas keluar', p: [],
          title: { en: 'Talk about life after leaving', ms: 'Bincang tentang hidup selepas keluar' },
          why: { en: 'The earlier you talk, the more time there is to sort out papers, study and a place to live.', ms: 'Lebih awal kamu bercakap, lebih banyak masa untuk urus dokumen, pelajaran dan tempat tinggal.' },
          who: 'staff',
          say: { en: 'I’d like to talk about what I want after I leave. Can we set a time?', ms: 'Saya nak bincang tentang apa yang saya mahu selepas keluar. Boleh kita tetapkan masa?' } },
        { id: 'until', en: 'Ask until when you can stay, and what help there is after 18', ms: 'Tanya sampai bila kamu boleh tinggal, dan bantuan apa ada selepas 18 tahun', p: ['my-jkm-jagaan-perlindungan'],
          title: { en: 'Ask until when you can stay', ms: 'Tanya sampai bila boleh tinggal' },
          why: { en: 'Under the Child Act 2001 a “child” is under 18, and care orders do not run past your 18th birthday; ask early what happens next for you.', ms: 'Di bawah Akta Kanak-Kanak 2001, “kanak-kanak” ialah bawah 18 tahun, dan perintah jagaan tidak melebihi hari lahir ke-18; tanya awal apa langkah seterusnya untuk kamu.' },
          who: 'staff',
          say: { en: 'Until when can I stay here? Is there any help after I turn 18?', ms: 'Sampai bila saya boleh tinggal di sini? Ada bantuan selepas saya berumur 18 tahun?' },
          src: S.childAct },
        { id: 'mykad', en: 'Check you have your MyKad, and know you must replace it at 18', ms: 'Pastikan kamu ada MyKad, dan tahu kamu wajib menukarnya pada umur 18', p: ['my-mykad-18'],
          title: { en: 'Check your MyKad', ms: 'Semak MyKad kamu' },
          why: { en: 'You get your first card at 12 and must replace it at 18 (no fine if done by 25); almost every step after leaving needs it.', ms: 'Kad pertama diperoleh pada umur 12 dan wajib ditukar pada umur 18 (tiada denda jika sebelum 25); hampir semua urusan selepas keluar perlukannya.' },
          who: 'city',
          say: { en: 'I’m turning 18 soon. What do I need to replace my MyKad?', ms: 'Saya akan berumur 18 tahun. Apa yang saya perlu untuk tukar MyKad?' },
          src: S.jpnFaq, src2: S.mykad18 }
      ]
    },
    {
      track: 'leaving',
      m: -10,
      title: { en: 'Get your papers in your own hands', ms: 'Pegang dokumen kamu sendiri' },
      short: { en: 'Your|papers', ms: 'Dokumen|kamu' },
      sub: { en: 'Papers in your own name are the key to everything else.', ms: 'Dokumen atas nama kamu ialah kunci untuk semua urusan lain.' },
      tasks: [
        { id: 'where', en: 'Ask staff where your papers are kept (birth certificate, MyKad, school records, health records)', ms: 'Tanya penjaga di mana dokumen kamu disimpan (sijil lahir, MyKad, rekod sekolah, rekod kesihatan)', p: [],
          title: { en: 'Ask where your papers are', ms: 'Tanya di mana dokumen kamu' },
          why: { en: 'You will need the originals when you leave, so find out now what exists and what is missing.', ms: 'Kamu perlukan dokumen asal bila keluar, jadi semak sekarang apa yang ada dan apa yang tiada.' },
          who: 'staff',
          say: { en: 'Where are my birth certificate, MyKad and school records kept? Is anything missing?', ms: 'Di mana sijil lahir, MyKad dan rekod sekolah saya disimpan? Ada yang tiada?' } },
        { id: 'lahir', en: 'Get a birth certificate extract (Cabutan Sijil Kelahiran) if the original is lost', ms: 'Mohon Cabutan Sijil Kelahiran jika yang asal hilang', p: ['my-cabutan-sijil-lahir'],
          title: { en: 'Get a birth certificate extract', ms: 'Mohon cabutan sijil lahir' },
          why: { en: 'At a JPN office, with your MyKad and form JPN.LM12, each extract costs RM5.', ms: 'Di pejabat JPN, dengan MyKad dan Borang JPN.LM12, setiap cabutan berharga RM5.' },
          who: 'city',
          say: { en: 'I’d like an extract of my birth certificate. Here is my MyKad.', ms: 'Saya nak mohon cabutan sijil kelahiran. Ini MyKad saya.' },
          src: S.lahir },
        { id: 'health', en: 'Ask for a copy or summary of your health records and vaccination card', ms: 'Minta salinan atau ringkasan rekod kesihatan dan kad imunisasi kamu', p: ['my-klinik-kesihatan'],
          title: { en: 'Ask for your health records', ms: 'Minta rekod kesihatan kamu' },
          why: { en: 'A new clinic or employer may ask about allergies, illnesses or vaccinations.', ms: 'Klinik baharu atau majikan mungkin bertanya tentang alahan, penyakit atau suntikan.' },
          who: 'staff',
          say: { en: 'Could I have a copy of my health record and vaccination card before I leave?', ms: 'Boleh saya dapat salinan rekod kesihatan dan kad imunisasi saya sebelum keluar?' } },
        { id: 'sim', en: 'Make sure your phone line is registered in your own name', ms: 'Pastikan talian telefon kamu didaftarkan atas nama kamu sendiri', p: [],
          title: { en: 'Put your phone line in your name', ms: 'Daftar talian atas nama sendiri' },
          why: { en: 'Prepaid SIMs are registered with your original MyKad and a fingerprint check (up to 5 per telco); your bank sends codes to this number.', ms: 'SIM prabayar didaftarkan dengan MyKad asal dan semakan cap jari (sehingga 5 bagi setiap telco); bank hantar kod ke nombor ini.' },
          who: 'org',
          say: { en: 'I’d like this line registered in my own name. Here is my MyKad.', ms: 'Saya nak daftar talian ini atas nama saya. Ini MyKad saya.' },
          src: S.sim }
      ]
    },
    {
      track: 'leaving',
      m: -8,
      title: { en: 'Choose your next step', ms: 'Pilih langkah seterusnya' },
      short: { en: 'Choose|a path', ms: 'Pilih|laluan' },
      sub: { en: 'Study, training or work: there is more than one good road.', ms: 'Belajar, latihan atau kerja: ada lebih daripada satu jalan yang baik.' },
      tasks: [
        { id: 'path', en: 'Talk with your school counsellor about study, TVET or work', ms: 'Bincang dengan kaunselor sekolah tentang belajar, TVET atau bekerja', p: [],
          title: { en: 'Talk about your path', ms: 'Bincang tentang laluan kamu' },
          why: { en: 'A counsellor knows the deadlines and can match courses to your results and interests.', ms: 'Kaunselor tahu tarikh akhir dan boleh padankan kursus dengan keputusan dan minat kamu.' },
          who: 'teacher',
          say: { en: 'Could we talk about which road suits me: Form 6, matriculation, diploma, TVET or work?', ms: 'Boleh kita bincang laluan mana sesuai untuk saya: Tingkatan 6, matrikulasi, diploma, TVET atau kerja?' } },
        { id: 'spm', en: 'Know your SPM dates and how results come out', ms: 'Tahu tarikh SPM dan bagaimana keputusan diumumkan', p: [],
          title: { en: 'Know the SPM dates', ms: 'Tahu tarikh SPM' },
          why: { en: 'SPM 2026 ran from 26 October to 17 December; SPM 2025 results came out on 31 March, at school or online.', ms: 'SPM 2026 berlangsung dari 26 Oktober hingga 17 Disember; keputusan SPM 2025 diumumkan pada 31 Mac, di sekolah atau dalam talian.' },
          who: 'teacher',
          src: S.spm, src2: S.spmResult },
        { id: 'matrik', en: 'Studying further? Look at Form 6 and KPM matriculation', ms: 'Nak sambung belajar? Lihat Tingkatan 6 dan matrikulasi KPM', p: [], paths: ['study'],
          title: { en: 'Look at Form 6 and matriculation', ms: 'Lihat Tingkatan 6 dan matrikulasi' },
          why: { en: 'Matriculation has free fees and hostel (current SPM candidates, aged 20 or under); Form 6 is offered automatically if you meet the conditions.', ms: 'Matrikulasi percuma yuran dan asrama (calon SPM semasa, umur 20 ke bawah); Tingkatan 6 ditawarkan secara automatik jika kamu memenuhi syarat.' },
          who: 'teacher',
          say: { en: 'When does the matriculation application open, and do I meet the Form 6 conditions?', ms: 'Bila permohonan matrikulasi dibuka, dan adakah saya memenuhi syarat Tingkatan 6?' },
          due: { kind: 'text', en: 'Matriculation phase 1 has opened in December in past years (e.g. 1 Dec 2024–28 Feb 2025)', ms: 'Fasa 1 matrikulasi dibuka pada bulan Disember tahun-tahun lepas (cth. 1 Dis 2024–28 Feb 2025)' },
          src: S.matrik, src2: S.matrikDate },
        { id: 'tvet', en: 'Prefer hands-on skills? Look at TVET Perdana', ms: 'Suka kemahiran praktikal? Lihat TVET Perdana', p: ['my-tvet-perdana', 'my-giatmara', 'my-ptpk'], paths: ['work', 'study'],
          title: { en: 'Look at TVET courses', ms: 'Lihat kursus TVET' },
          why: { en: 'TVET Perdana is full-time skills training for SPM leavers, with a Malaysian Skills Certificate (SKM) and two intakes a year (January and July).', ms: 'TVET Perdana ialah latihan kemahiran sepenuh masa untuk lepasan SPM, dengan Sijil Kemahiran Malaysia (SKM) dan dua ambilan setahun (Januari dan Julai).' },
          who: 'teacher',
          src: S.tvet }
      ]
    },
    {
      track: 'leaving',
      m: -6,
      title: { en: 'Money basics', ms: 'Asas pengurusan wang' },
      short: { en: 'Money|basics', ms: 'Asas|wang' },
      sub: { en: 'A bank account and a simple plan go a long way.', ms: 'Akaun bank dan rancangan mudah sangat membantu.' },
      tasks: [
        { id: 'bank', en: 'Open a bank account in your own name (a Basic Savings Account is fine)', ms: 'Buka akaun bank atas nama sendiri (Akaun Simpanan Asas pun memadai)', p: [],
          title: { en: 'Open a bank account', ms: 'Buka akaun bank' },
          why: { en: 'Banks must offer a Basic Savings Account with an opening deposit of no more than RM20; age rules differ by bank, so bring a carer if you are under 18.', ms: 'Bank wajib menawarkan Akaun Simpanan Asas dengan deposit permulaan tidak lebih RM20; syarat umur berbeza ikut bank, jadi bawa penjaga jika bawah 18.' },
          who: 'bank',
          say: { en: 'I’d like to open a Basic Savings Account. What do I need to bring?', ms: 'Saya nak buka Akaun Simpanan Asas. Apa yang perlu saya bawa?' },
          src: S.bsa },
        { id: 'budget', en: 'Make a first monthly budget with the money tool', ms: 'Buat bajet bulanan pertama dengan kalkulator wang', p: [], href: '#/tools/money', hrefLabel: { en: 'Open the money tool', ms: 'Buka kalkulator wang' },
          title: { en: 'Make a monthly budget', ms: 'Buat bajet bulanan' },
          why: { en: 'Seeing rent, food and transport on one screen shows what your pay can cover.', ms: 'Melihat sewa, makan dan pengangkutan dalam satu skrin menunjukkan apa yang gaji kamu mampu tanggung.' },
          who: 'self' },
        { id: 'mule', en: 'Promise yourself: never lend, rent or sell your bank account or e-wallet', ms: 'Janji pada diri: jangan pinjam, sewa atau jual akaun bank atau e-dompet', p: [],
          title: { en: 'Never lend your account', ms: 'Jangan pinjamkan akaun' },
          why: { en: 'A mule account can be closed and can bring criminal charges; Bank Negara warns offers come even from friends and family.', ms: 'Akaun keldai boleh ditutup dan boleh membawa pertuduhan jenayah; Bank Negara memberi amaran tawaran datang walaupun daripada kawan dan keluarga.' },
          who: 'self',
          src: S.mule },
        { id: 'scam', en: 'Save the scam number: NSRC 997', ms: 'Simpan nombor scam: NSRC 997', p: [],
          title: { en: 'Save NSRC 997', ms: 'Simpan NSRC 997' },
          why: { en: 'If you are scammed, call your bank’s scam line and the National Scam Response Centre on 997 straight away.', ms: 'Jika tertipu, hubungi talian scam bank kamu dan Pusat Respons Scam Kebangsaan di 997 dengan segera.' },
          who: 'self',
          src: S.scam }
      ]
    },
    {
      track: 'leaving',
      m: -4,
      title: { en: 'Applications and money for study', ms: 'Permohonan dan wang untuk belajar' },
      short: { en: 'Apply|on time', ms: 'Mohon|tepat masa' },
      sub: { en: 'Windows are short. Put the dates in your calendar.', ms: 'Tempoh permohonan pendek. Catat tarikh dalam kalendar.' },
      tasks: [
        { id: 'upu', en: 'Apply through UPUOnline for public universities, polytechnics and community colleges', ms: 'Mohon melalui UPUOnline untuk universiti awam, politeknik dan kolej komuniti', p: [], paths: ['study'],
          title: { en: 'Apply through UPUOnline', ms: 'Mohon melalui UPUOnline' },
          why: { en: 'For the 2026/2027 session the SPM-leaver window closed on 12 April; the PIN is bought at BSN for RM10.60.', ms: 'Bagi sesi 2026/2027, permohonan lepasan SPM ditutup pada 12 April; nombor PIN dibeli di BSN dengan harga RM10.60.' },
          who: 'teacher',
          say: { en: 'Could you help me check my UPU choices before I submit?', ms: 'Boleh cikgu tolong semak pilihan UPU saya sebelum saya hantar?' },
          due: { kind: 'text', en: 'Usually after SPM results (2026: closed 12 April)', ms: 'Biasanya selepas keputusan SPM (2026: tutup 12 April)' },
          src: S.upu },
        { id: 'grant', en: 'Look for grants first: Dermasiswa B40, BKPKK and others', ms: 'Cari bantuan dulu: Dermasiswa B40, BKPKK dan lain-lain', p: ['my-dermasiswa-b40', 'my-zakat-asnaf'], paths: ['study'],
          title: { en: 'Look for grants first', ms: 'Cari bantuan dulu' },
          why: { en: 'Grants are not paid back; JPA’s Dermasiswa B40 covers diplomas, and BKPKK helps community college students from families earning RM3,000 or less.', ms: 'Bantuan tidak perlu dibayar balik; Dermasiswa B40 JPA untuk diploma, dan BKPKK membantu pelajar kolej komuniti daripada keluarga berpendapatan RM3,000 ke bawah.' },
          who: 'teacher',
          src: S.bkp },
        { id: 'ptptn', en: 'Open a Simpan SSPN account, then apply for PTPTN once you have an offer', ms: 'Buka akaun Simpan SSPN, kemudian mohon PTPTN bila dapat tawaran', p: ['my-ptptn'], paths: ['study'],
          title: { en: 'Prepare your PTPTN application', ms: 'Sedia permohonan PTPTN' },
          why: { en: 'PTPTN needs an offer for an approved course and a Simpan SSPN account; STR households get the maximum amount.', ms: 'PTPTN perlukan tawaran untuk kursus yang diluluskan dan akaun Simpan SSPN; isi rumah penerima STR layak jumlah maksimum.' },
          who: 'self',
          src: S.ptptn },
        { id: 'cv', en: 'Going to work? Write a simple CV and practise an interview', ms: 'Nak bekerja? Tulis resume ringkas dan berlatih temu duga', p: ['my-myfuturejobs', 'my-mystep'], paths: ['work'],
          title: { en: 'Write a CV', ms: 'Tulis resume' },
          why: { en: 'A one-page CV with your skills and a contact number makes applying much easier.', ms: 'Resume satu muka surat dengan kemahiran dan nombor telefon memudahkan permohonan kerja.' },
          who: 'teacher',
          say: { en: 'Could you help me write a CV and practise an interview?', ms: 'Boleh tolong saya tulis resume dan berlatih temu duga?' } }
      ]
    },
    {
      track: 'leaving',
      m: -3,
      title: { en: 'A place to live', ms: 'Tempat tinggal' },
      short: { en: 'A place|to live', ms: 'Tempat|tinggal' },
      sub: { en: 'Know where you will sleep on the first night after leaving.', ms: 'Tahu di mana kamu akan tidur pada malam pertama selepas keluar.' },
      tasks: [
        { id: 'home', en: 'Make a housing plan with staff: hostel, family, shared room or supported housing', ms: 'Buat rancangan tempat tinggal dengan penjaga: asrama, keluarga, bilik kongsi atau rumah transit', p: ['my-ppr'],
          title: { en: 'Make a housing plan', ms: 'Buat rancangan tempat tinggal' },
          why: { en: 'A plan B matters too, in case the first option falls through.', ms: 'Rancangan B juga penting, jika pilihan pertama tidak menjadi.' },
          who: 'staff',
          say: { en: 'Where could I live after I leave? Could we make a plan B too?', ms: 'Di mana saya boleh tinggal selepas keluar? Boleh kita buat rancangan B juga?' } },
        { id: 'deposit', en: 'Save for a deposit: usually 2 months’ rent plus a utility deposit', ms: 'Simpan untuk deposit: biasanya sewa 2 bulan dan deposit utiliti', p: [],
          title: { en: 'Save for a deposit', ms: 'Simpan untuk deposit' },
          why: { en: 'The usual practice is 2 months’ security deposit and half to one month’s utility deposit, paid before you move in.', ms: 'Amalan biasa ialah deposit keselamatan 2 bulan dan deposit utiliti setengah hingga sebulan, dibayar sebelum masuk.' },
          who: 'self', href: '#/tools/money', hrefLabel: { en: 'Open the money tool', ms: 'Buka kalkulator wang' },
          src: S.rent },
        { id: 'agree', en: 'Never pay before viewing; ask for a written tenancy agreement and receipts', ms: 'Jangan bayar sebelum lihat bilik; minta perjanjian sewa bertulis dan resit', p: [], href: '#/tools/check', hrefLabel: { en: 'Check the offer', ms: 'Semak tawaran' },
          title: { en: 'Get a written agreement', ms: 'Dapatkan perjanjian bertulis' },
          why: { en: 'There is no residential tenancy act in force yet, so your agreement decides when the deposit comes back.', ms: 'Belum ada akta penyewaan kediaman yang berkuat kuasa, jadi perjanjian kamu menentukan bila deposit dipulangkan.' },
          who: 'self',
          src: S.rent }
      ]
    },
    {
      track: 'leaving',
      m: -2,
      title: { en: 'Get ready for work', ms: 'Bersedia untuk bekerja' },
      short: { en: 'Ready|for work', ms: 'Sedia|bekerja' },
      sub: { en: 'Know your rights before your first payday.', ms: 'Tahu hak kamu sebelum gaji pertama.' },
      tasks: [
        { id: 'wage', en: 'Know the minimum wage: RM1,700 a month, RM8.72 an hour', ms: 'Tahu gaji minimum: RM1,700 sebulan, RM8.72 sejam', p: ['my-gaji-minimum'],
          title: { en: 'Know the minimum wage', ms: 'Tahu gaji minimum' },
          why: { en: 'The Minimum Wages Order 2024 applies to every employer from 1 August 2025; less is against the law.', ms: 'Perintah Gaji Minimum 2024 terpakai kepada semua majikan mulai 1 Ogos 2025; kurang daripada itu menyalahi undang-undang.' },
          who: 'self',
          src: S.minWage },
        { id: 'contract', en: 'Ask for a written contract and read it before you sign', ms: 'Minta kontrak bertulis dan baca sebelum tandatangan', p: [], href: '#/tools/check', hrefLabel: { en: 'Check a job offer', ms: 'Semak tawaran kerja' },
          title: { en: 'Get a written contract', ms: 'Dapatkan kontrak bertulis' },
          why: { en: 'A contract for more than a month must be in writing, and wages are due no later than the 7th day after each wage period.', ms: 'Kontrak lebih sebulan mesti bertulis, dan gaji mesti dibayar tidak lewat daripada hari ke-7 selepas setiap tempoh gaji.' },
          who: 'self',
          say: { en: 'Could I have the contract to read before I sign?', ms: 'Boleh saya baca kontrak dulu sebelum tandatangan?' },
          src: S.ea },
        { id: 'epf', en: 'Know what EPF, SOCSO and EIS are before your first payslip', ms: 'Faham KWSP, PERKESO dan SIP sebelum slip gaji pertama', p: ['my-kwsp', 'my-perkeso'], href: '#/learn/slip-gaji-kwsp-perkeso', hrefLabel: { en: 'Open the lesson', ms: 'Buka pelajaran' },
          title: { en: 'Understand your payslip', ms: 'Faham slip gaji' },
          why: { en: 'Your employer takes 11% for EPF and adds 13% (pay of RM5,000 or less), and must register you with SOCSO within 30 days.', ms: 'Majikan tolak 11% untuk KWSP dan tambah 13% (gaji RM5,000 ke bawah), dan wajib daftarkan kamu dengan PERKESO dalam 30 hari.' },
          who: 'self',
          src: S.epf, src2: S.socso }
      ]
    },
    {
      track: 'leaving',
      m: -1,
      title: { en: 'Final checks', ms: 'Semakan akhir' },
      short: { en: 'Final|checks', ms: 'Semakan|akhir' },
      sub: { en: 'One month to go. Small things now save big trouble later.', ms: 'Tinggal sebulan. Perkara kecil sekarang elak masalah besar nanti.' },
      tasks: [
        { id: 'originals', en: 'Collect the originals of your papers in one folder', ms: 'Kumpul dokumen asal dalam satu fail', p: [],
          title: { en: 'Put your originals in one folder', ms: 'Simpan dokumen asal dalam satu fail' },
          why: { en: 'MyKad, birth certificate, school certificates and bank card in one safe place make every counter easier.', ms: 'MyKad, sijil lahir, sijil sekolah dan kad bank di satu tempat selamat memudahkan urusan di mana-mana kaunter.' },
          who: 'staff',
          say: { en: 'Can I have my original papers before I leave, or copies of the ones you keep?', ms: 'Boleh saya dapat dokumen asal sebelum keluar, atau salinan yang disimpan di sini?' } },
        { id: 'contacts', en: 'Write down the numbers of people and services you can call', ms: 'Catat nombor orang dan perkhidmatan yang boleh kamu hubungi', p: [],
          title: { en: 'Make a contact list', ms: 'Buat senarai nombor penting' },
          why: { en: 'Carers, a teacher, your welfare officer, a friend: a short list on paper too, in case your phone is lost.', ms: 'Penjaga, cikgu, pegawai kebajikan, kawan: senarai pendek di atas kertas juga, jika telefon hilang.' },
          who: 'self' },
        { id: 'clinic', en: 'Find the government clinic (Klinik Kesihatan) nearest your new home', ms: 'Cari Klinik Kesihatan kerajaan paling dekat dengan rumah baharu', p: ['my-klinik-kesihatan', 'my-skim-perubatan-madani'],
          title: { en: 'Find your nearest clinic', ms: 'Cari klinik terdekat' },
          why: { en: 'Knowing where to go before you are ill saves time and stress.', ms: 'Tahu ke mana nak pergi sebelum sakit menjimatkan masa dan risau.' },
          who: 'self' },
        { id: 'sos', en: 'Check the SOS screen and save 999 and the helplines', ms: 'Semak skrin Kecemasan dan simpan 999 serta talian bantuan', p: [], href: '#/sos', hrefLabel: { en: 'Open SOS', ms: 'Buka Kecemasan' },
          title: { en: 'Save the emergency numbers', ms: 'Simpan nombor kecemasan' },
          why: { en: 'In a crisis there is no time to search; have the numbers ready.', ms: 'Dalam kecemasan tiada masa untuk mencari; sediakan nombor lebih awal.' },
          who: 'self' }
      ]
    },
    {
      track: 'leaving',
      m: 0,
      title: { en: 'Leaving day', ms: 'Hari keluar' },
      short: { en: 'Leaving|day', ms: 'Hari|keluar' },
      sub: { en: 'A big day. You don’t have to do it alone.', ms: 'Hari yang besar. Kamu tak perlu lalui seorang diri.' },
      tasks: [
        { id: 'folder', en: 'Take your papers folder, bank card and phone charger', ms: 'Bawa fail dokumen, kad bank dan pengecas telefon', p: [],
          title: { en: 'Take your papers', ms: 'Bawa dokumen kamu' },
          why: { en: 'Everything else can be replaced more easily than your MyKad and certificates.', ms: 'Barang lain lebih mudah diganti berbanding MyKad dan sijil-sijil kamu.' },
          who: 'self' },
        { id: 'firstnight', en: 'Agree who you will call on the first night if something goes wrong', ms: 'Setuju siapa yang kamu akan hubungi pada malam pertama jika ada masalah', p: [],
          title: { en: 'Plan the first night', ms: 'Rancang malam pertama' },
          why: { en: 'Knowing one person will answer makes the first night much easier.', ms: 'Tahu ada seorang yang akan menjawab panggilan sangat memudahkan malam pertama.' },
          who: 'staff',
          say: { en: 'If something goes wrong on my first night, who can I call?', ms: 'Kalau ada masalah pada malam pertama, siapa boleh saya hubungi?' } },
        { id: 'keepin', en: 'Ask staff if you can stay in touch and visit', ms: 'Tanya penjaga sama ada kamu boleh terus berhubung dan datang melawat', p: [],
          title: { en: 'Keep in touch', ms: 'Terus berhubung' },
          why: { en: 'Many young people say an old carer was the first person they called for advice.', ms: 'Ramai orang muda kata penjaga lama ialah orang pertama yang mereka hubungi untuk nasihat.' },
          who: 'staff',
          say: { en: 'Can I keep in touch with you after I leave?', ms: 'Boleh saya terus berhubung dengan penjaga selepas saya keluar?' } }
      ]
    },
    {
      track: 'leaving',
      m: 1,
      title: { en: 'Your first month', ms: 'Bulan pertama' },
      short: { en: 'First|month', ms: 'Bulan|pertama' },
      sub: { en: 'Set up the basics, then breathe.', ms: 'Uruskan perkara asas, kemudian tarik nafas.' },
      tasks: [
        { id: 'address', en: 'Update your address on your MyKad at JPN', ms: 'Kemas kini alamat MyKad di JPN', p: ['my-mykad-18'],
          title: { en: 'Update your MyKad address', ms: 'Kemas kini alamat MyKad' },
          why: { en: 'The address on the chip cannot be changed without a replacement card, and your voting area follows your JPN address.', ms: 'Alamat dalam cip tidak boleh ditukar tanpa kad gantian, dan kawasan mengundi kamu ikut alamat di JPN.' },
          who: 'city',
          say: { en: 'I’ve moved and want to change the address on my MyKad.', ms: 'Saya sudah pindah dan nak tukar alamat pada MyKad.' },
          src: S.jpnFaq, src2: S.spr },
        { id: 'payslip', en: 'Check your first payslip: EPF, SOCSO and EIS deductions', ms: 'Semak slip gaji pertama: potongan KWSP, PERKESO dan SIP', p: ['my-kwsp', 'my-perkeso', 'my-sip-hilang-kerja'], paths: ['work'],
          title: { en: 'Check your first payslip', ms: 'Semak slip gaji pertama' },
          why: { en: 'The employer must pay within 7 days after the wage period and register you with SOCSO within 30 days.', ms: 'Majikan mesti bayar gaji dalam 7 hari selepas tempoh gaji dan daftarkan kamu dengan PERKESO dalam 30 hari.' },
          who: 'self',
          src: S.ea, src2: S.socso },
        { id: 'rent', en: 'Pay rent on time and keep every receipt', ms: 'Bayar sewa tepat masa dan simpan setiap resit', p: [],
          title: { en: 'Keep your rent receipts', ms: 'Simpan resit sewa' },
          why: { en: 'Receipts are your proof if there is ever a dispute about the deposit.', ms: 'Resit ialah bukti kamu jika ada pertikaian tentang deposit.' },
          who: 'self' },
        { id: 'check', en: 'Compare your real spending with your budget', ms: 'Bandingkan perbelanjaan sebenar dengan bajet', p: [], href: '#/tools/money', hrefLabel: { en: 'Open the money tool', ms: 'Buka kalkulator wang' },
          title: { en: 'Check your budget', ms: 'Semak bajet kamu' },
          why: { en: 'The first month shows where the money really goes; adjust early.', ms: 'Bulan pertama menunjukkan ke mana wang sebenarnya pergi; ubah suai awal.' },
          who: 'self' }
      ]
    },
    {
      track: 'leaving',
      m: 3,
      title: { en: 'Settling in', ms: 'Menyesuaikan diri' },
      short: { en: 'Settling|in', ms: 'Sesuaikan|diri' },
      sub: { en: 'You’ve done the hardest part. Now look at support you may be owed.', ms: 'Bahagian paling sukar sudah lepas. Sekarang lihat bantuan yang mungkin kamu layak.' },
      tasks: [
        { id: 'str', en: 'From 21, check whether you qualify for STR', ms: 'Mulai umur 21, semak sama ada kamu layak STR', p: ['my-str-bujang', 'my-sara'],
          title: { en: 'Check STR at 21', ms: 'Semak STR pada umur 21' },
          why: { en: 'Single people aged 21–59 earning RM2,500 a month or less, and not full-time students, can get STR (RM600 a year).', ms: 'Bujang berumur 21–59 tahun dengan pendapatan RM2,500 sebulan ke bawah, dan bukan pelajar sepenuh masa, boleh dapat STR (RM600 setahun).' },
          who: 'city',
          src: S.str },
        { id: 'tax', en: 'Earning more? Know when to register for income tax', ms: 'Gaji naik? Tahu bila perlu daftar cukai pendapatan', p: [], paths: ['work'],
          title: { en: 'Know when tax starts', ms: 'Tahu bila cukai bermula' },
          why: { en: 'Monthly tax deduction (PCB) starts at RM37,333 a year in employment income; you register through e-Daftar on MyTax.', ms: 'Potongan Cukai Bulanan (PCB) bermula pada pendapatan penggajian RM37,333 setahun; daftar melalui e-Daftar di MyTax.' },
          who: 'self',
          src: S.pcb, src2: S.mytax },
        { id: 'debt', en: 'Debts piling up? Call AKPK, which is free', ms: 'Hutang menimbun? Hubungi AKPK, yang percuma', p: [],
          title: { en: 'Get free debt help', ms: 'Dapatkan bantuan hutang percuma' },
          why: { en: 'AKPK, set up by Bank Negara, gives free counselling and debt restructuring (1800 88 2575).', ms: 'AKPK, ditubuhkan oleh Bank Negara, memberi kaunseling dan penyusunan semula hutang secara percuma (1800 88 2575).' },
          who: 'org',
          say: { en: 'I’m struggling with my repayments. Can you help me make a plan?', ms: 'Saya susah nak bayar hutang. Boleh bantu saya buat rancangan?' },
          src: S.akpk }
      ]
    },
    {
      track: 'leaving',
      m: 6,
      title: { en: 'Six months on', ms: 'Enam bulan kemudian' },
      short: { en: 'Six|months', ms: 'Enam|bulan' },
      sub: { en: 'Look back at how far you have come, and plan the next step.', ms: 'Lihat betapa jauh kamu sudah sampai, dan rancang langkah seterusnya.' },
      tasks: [
        { id: 'vote', en: 'Check your voter registration', ms: 'Semak pendaftaran pemilih kamu', p: [],
          title: { en: 'Check you can vote', ms: 'Semak status pengundi' },
          why: { en: 'Since 15 December 2021 citizens are registered as voters automatically at 18 from JPN records; your voting area follows your MyKad address.', ms: 'Sejak 15 Disember 2021 warganegara didaftarkan sebagai pemilih secara automatik pada umur 18 berdasarkan rekod JPN; kawasan mengundi ikut alamat MyKad.' },
          who: 'self',
          src: S.spr },
        { id: 'licence', en: 'Thinking of a driving licence? Know the steps and ages', ms: 'Nak ambil lesen memandu? Tahu langkah dan had umur', p: [],
          title: { en: 'Plan a driving licence', ms: 'Rancang lesen memandu' },
          why: { en: 'A motorcycle licence starts from 16 and a car licence from 17, through a JPJ-registered driving institute; budget for it first.', ms: 'Lesen motosikal boleh bermula pada umur 16 dan kereta pada umur 17, melalui institut memandu berdaftar JPJ; buat bajet dulu.' },
          who: 'self',
          src: S.lesen },
        { id: 'ptptnpay', en: 'Finished studying? Know when PTPTN repayment starts', ms: 'Sudah tamat belajar? Tahu bila bayaran balik PTPTN bermula', p: ['my-ptptn'], paths: ['study'],
          title: { en: 'Know when PTPTN repayment starts', ms: 'Tahu bila bayar balik PTPTN' },
          why: { en: 'Repayment starts 12 months after you finish, without waiting for a notice; paying early in those 12 months has no service charge.', ms: 'Bayaran balik bermula 12 bulan selepas tamat belajar, tanpa menunggu notis; bayar awal dalam 12 bulan itu tiada kos upah.' },
          who: 'self',
          src: S.ptptnPay },
        { id: 'legal', en: 'A problem with a landlord, contract or debt? Know about free legal aid', ms: 'Masalah dengan tuan rumah, kontrak atau hutang? Tahu tentang bantuan guaman', p: ['my-jbg-bantuan-guaman'],
          title: { en: 'Know where to get legal help', ms: 'Tahu di mana dapat bantuan guaman' },
          why: { en: 'The Legal Aid Department (JBG) charges a RM10 registration fee and gives full aid to people with RM50,000 a year or less.', ms: 'Jabatan Bantuan Guaman (JBG) mengenakan fi pendaftaran RM10 dan memberi bantuan penuh kepada mereka dengan RM50,000 setahun ke bawah.' },
          who: 'city',
          src: S.jbg }
      ]
    },

    /* ================================================================ track: junior (Tingkatan 1–3 → Tingkatan 4) */
    {
      track: 'junior', id: 'j12', seq: 0, grade: 'jhs12', months: null,
      when: { en: 'Form 1–2, any time', ms: 'Tingkatan 1–2, bila-bila masa' },
      title: { en: 'Small habits that help later', ms: 'Tabiat kecil yang membantu nanti' },
      short: { en: 'Small|habits', ms: 'Tabiat|kecil' },
      sub: { en: 'No rush. A few small steps now make Form 4 easier.', ms: 'Tak perlu tergesa. Beberapa langkah kecil sekarang memudahkan Tingkatan 4.' },
      tasks: [
        { id: 'mykad', en: 'Got your MyKad at 12? Keep it safe and know where it is', ms: 'Sudah dapat MyKad pada umur 12? Simpan dengan selamat dan tahu di mana ia', p: ['my-mykad-12'],
          title: { en: 'Keep your MyKad safe', ms: 'Simpan MyKad dengan selamat' },
          why: { en: 'Your first identity card comes at 12, and you replace it at 18; a lost card means a trip to JPN and a fee.', ms: 'Kad pengenalan pertama diperoleh pada umur 12, dan ditukar pada umur 18; kad hilang bermakna perlu ke JPN dan bayar.' },
          who: 'staff',
          say: { en: 'Do I have my MyKad yet, and where is it kept?', ms: 'Saya sudah ada MyKad? Di mana ia disimpan?' },
          src: S.jpnFaq, src2: S.mykad12 },
        { id: 'save', en: 'Start a small savings habit (BSN opens accounts in your own name from 7)', ms: 'Mula tabiat menyimpan (BSN buka akaun atas nama sendiri dari umur 7)', p: [],
          title: { en: 'Start saving a little', ms: 'Mula menyimpan sedikit' },
          why: { en: 'BSN Basic Savings opens an account in your own name from age 7, with no minimum balance; ask a carer to come with you.', ms: 'BSN Basic Savings membuka akaun atas nama sendiri dari umur 7 tahun, tanpa baki minimum; minta penjaga temankan kamu.' },
          who: 'staff',
          src: S.bsn },
        { id: 'pocket', en: 'Plan your pocket money with the money tool', ms: 'Rancang wang saku dengan kalkulator wang', p: [], href: '#/tools/money', hrefLabel: { en: 'Open the money tool', ms: 'Buka kalkulator wang' },
          title: { en: 'Plan your pocket money', ms: 'Rancang wang saku' },
          why: { en: 'Seeing a month of snacks and top-ups on one screen helps you choose.', ms: 'Melihat belanja makanan ringan dan top-up sebulan dalam satu skrin membantu kamu memilih.' },
          who: 'self' }
      ]
    },
    {
      track: 'junior', id: 'j3-a', seq: 1, grade: 'jhs3', months: [1, 2, 3, 4],
      when: { en: 'Form 3, Jan–Apr', ms: 'Tingkatan 3, Jan–Apr' },
      title: { en: 'Think about Form 4', ms: 'Fikir tentang Tingkatan 4' },
      short: { en: 'Think|ahead', ms: 'Fikir|awal' },
      sub: { en: 'Science, arts, vocational: what do you enjoy?', ms: 'Sains, sastera, vokasional: apa yang kamu minat?' },
      tasks: [
        { id: 'stream', en: 'Talk with your counsellor about Form 4 streams and vocational options', ms: 'Bincang dengan kaunselor tentang aliran Tingkatan 4 dan pilihan vokasional', p: [],
          title: { en: 'Talk about Form 4 streams', ms: 'Bincang aliran Tingkatan 4' },
          why: { en: 'Your Form 4 subjects shape which SPM-leaver courses you can apply for later.', ms: 'Mata pelajaran Tingkatan 4 menentukan kursus lepasan SPM yang boleh kamu mohon nanti.' },
          who: 'teacher',
          say: { en: 'Which Form 4 stream would suit me, and what can I do with it after SPM?', ms: 'Aliran Tingkatan 4 mana sesuai untuk saya, dan apa yang boleh saya buat dengannya selepas SPM?' } },
        { id: 'interest', en: 'Write down three things you enjoy or are good at', ms: 'Tulis tiga perkara yang kamu minat atau mahir', p: [],
          title: { en: 'List what you enjoy', ms: 'Senaraikan minat kamu' },
          why: { en: 'It gives your counsellor and carers something real to work with.', ms: 'Ia memberi kaunselor dan penjaga sesuatu yang nyata untuk dibincangkan.' },
          who: 'self' }
      ]
    },
    {
      track: 'junior', id: 'j3-b', seq: 2, grade: 'jhs3', months: [5, 6, 7, 8],
      when: { en: 'Form 3, May–Aug', ms: 'Tingkatan 3, Mei–Ogo' },
      title: { en: 'Vocational college and part-time work', ms: 'Kolej Vokasional dan kerja sambilan' },
      short: { en: 'Check|options', ms: 'Semak|pilihan' },
      sub: { en: 'Some choices have entry tests. Ask early.', ms: 'Sesetengah pilihan ada ujian kemasukan. Tanya awal.' },
      tasks: [
        { id: 'kv', en: 'Interested in a Kolej Vokasional? Ask about the PKSK entry test', ms: 'Berminat dengan Kolej Vokasional? Tanya tentang ujian PKSK', p: [],
          title: { en: 'Ask about Kolej Vokasional', ms: 'Tanya tentang Kolej Vokasional' },
          why: { en: 'KV entry is for Form 4 and needs the special-school entry test (PKSK); students earn the SVM (equal to SPM) and SKM Level 3.', ms: 'Kemasukan KV adalah untuk Tingkatan 4 dan perlukan Pentaksiran Kemasukan Sekolah Khusus (PKSK); pelajar mendapat SVM (setara SPM) dan SKM Tahap 3.' },
          who: 'teacher',
          say: { en: 'How do I apply for a Kolej Vokasional, and when is the PKSK test?', ms: 'Bagaimana saya mohon Kolej Vokasional, dan bila ujian PKSK?' },
          src: S.kv },
        { id: 'parttime', en: 'Thinking of a holiday job? Know the limits for your age', ms: 'Nak kerja cuti sekolah? Tahu had untuk umur kamu', p: [], href: '#/learn/kerja-bawah-18', hrefLabel: { en: 'Open the lesson', ms: 'Buka pelajaran' },
          title: { en: 'Know the work limits', ms: 'Tahu had bekerja' },
          why: { en: 'Under 15 only permitted light work; at 15–17 no work between 8 pm and 6 am and at most 7 hours a day.', ms: 'Bawah 15 tahun hanya kerja ringan yang dibenarkan; 15–17 tahun tiada kerja antara 8 malam dan 6 pagi dan paling lama 7 jam sehari.' },
          who: 'self',
          src: S.act350 },
        { id: 'scam', en: 'Learn the signs of game and online scams', ms: 'Belajar tanda penipuan game dan dalam talian', p: [], href: '#/tools/check', hrefLabel: { en: 'Open the check', ms: 'Buka semakan' },
          title: { en: 'Spot online scams', ms: 'Kenal penipuan dalam talian' },
          why: { en: 'Never share a login, TAC code or card; real offers never rush you.', ms: 'Jangan kongsi log masuk, kod TAC atau kad; tawaran sebenar tidak mendesak kamu.' },
          who: 'self' }
      ]
    },
    {
      track: 'junior', id: 'j3-c', seq: 3, grade: 'jhs3', months: [9, 10, 11, 12],
      when: { en: 'Form 3, Sep–Dec', ms: 'Tingkatan 3, Sep–Dis' },
      title: { en: 'Get ready for Form 4', ms: 'Bersedia untuk Tingkatan 4' },
      short: { en: 'Get|ready', ms: 'Ber|sedia' },
      sub: { en: 'The new school year starts in January.', ms: 'Sesi persekolahan baharu bermula pada Januari.' },
      tasks: [
        { id: 'confirm', en: 'Confirm your Form 4 class or college place', ms: 'Sahkan kelas Tingkatan 4 atau tempat di kolej', p: [],
          title: { en: 'Confirm your Form 4 place', ms: 'Sahkan tempat Tingkatan 4' },
          why: { en: 'From 2026 the school year runs January to December again, so places are settled before the year ends.', ms: 'Mulai 2026 sesi persekolahan kembali bermula Januari hingga Disember, jadi tempat ditetapkan sebelum tahun berakhir.' },
          who: 'teacher',
          say: { en: 'Is my Form 4 place confirmed, and what do I need for the first day?', ms: 'Tempat Tingkatan 4 saya sudah disahkan? Apa yang saya perlu untuk hari pertama?' },
          src: S.kalendar },
        { id: 'costs', en: 'Ask staff about uniforms, books and hostel costs for next year', ms: 'Tanya penjaga tentang kos pakaian seragam, buku dan asrama untuk tahun depan', p: [],
          title: { en: 'Ask about next year’s costs', ms: 'Tanya kos tahun depan' },
          why: { en: 'Knowing the costs early gives time to find help.', ms: 'Tahu kos awal memberi masa untuk mencari bantuan.' },
          who: 'staff',
          say: { en: 'What will I need to buy for Form 4, and can the home help with it?', ms: 'Apa yang saya perlu beli untuk Tingkatan 4, dan bolehkah rumah ini bantu?' } }
      ]
    },
    {
      track: 'junior', id: 'h1-a', seq: 4, grade: 'hs1', months: [1, 2, 3],
      when: { en: 'Form 4, Jan–Mar', ms: 'Tingkatan 4, Jan–Mac' },
      title: { en: 'Settle into Form 4', ms: 'Menyesuaikan diri di Tingkatan 4' },
      short: { en: 'Settle|in', ms: 'Sesuai|kan diri' },
      sub: { en: 'New subjects, new faces. Ask once, and it gets easier.', ms: 'Subjek baharu, kawan baharu. Tanya sekali, selepas itu lebih mudah.' },
      tasks: [
        { id: 'adult', en: 'Have one teacher you trust who knows your situation', ms: 'Ada seorang cikgu yang kamu percaya dan tahu keadaan kamu', p: [],
          title: { en: 'Have one teacher who knows', ms: 'Ada seorang cikgu yang faham' },
          why: { en: 'One adult at school who knows you can step in early when something goes wrong.', ms: 'Seorang dewasa di sekolah yang kenal kamu boleh membantu awal bila ada masalah.' },
          who: 'self' },
        { id: 'aid', en: 'Ask the school which fees and costs can be helped with', ms: 'Tanya sekolah yuran dan kos mana yang boleh dibantu', p: ['my-bantuan-awal-persekolahan', 'my-bantuan-kanak-kanak'],
          title: { en: 'Ask about school help', ms: 'Tanya bantuan sekolah' },
          why: { en: 'Schools often know about help for pupils from children’s homes; asking is free.', ms: 'Sekolah selalunya tahu tentang bantuan untuk murid dari rumah kanak-kanak; bertanya tidak rugi.' },
          who: 'school',
          say: { en: 'I live in a children’s home. Is there help with school costs for me?', ms: 'Saya tinggal di rumah kanak-kanak. Ada bantuan kos sekolah untuk saya?' } }
      ]
    },
    {
      track: 'junior', id: 'h1-b', seq: 5, grade: 'hs1', months: [4, 5, 6, 7, 8, 9, 10, 11, 12],
      when: { en: 'Form 4, Apr–Dec', ms: 'Tingkatan 4, Apr–Dis' },
      title: { en: 'Look one step further', ms: 'Lihat selangkah ke depan' },
      short: { en: 'Look|ahead', ms: 'Lihat|ke depan' },
      sub: { en: 'SPM is next year. Start small now.', ms: 'SPM tahun depan. Mula sedikit-sedikit sekarang.' },
      tasks: [
        { id: 'spm', en: 'Know roughly when SPM happens', ms: 'Tahu lebih kurang bila SPM diadakan', p: [],
          title: { en: 'Know the SPM timing', ms: 'Tahu masa SPM' },
          why: { en: 'SPM 2026 ran from 26 October to 17 December, with oral tests first; your year will be similar but check the official dates.', ms: 'SPM 2026 berlangsung dari 26 Oktober hingga 17 Disember, bermula dengan ujian lisan; tahun kamu mungkin hampir sama, tetapi semak tarikh rasmi.' },
          who: 'teacher',
          src: S.spm }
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
