/* Peta Keluar Sarang (Malaysia edition) — data/tools.js (owner: CONTENT)
 *   SM.data.scripts  : phone / counter scripts       (#/tools/script)
 *   SM.data.checks   : contract & offer check         (#/tools/check)
 *   SM.data.sim      : money calculator, living alone (#/tools/money) — also read by learnCalc.budget (keep keys)
 *   SM.data.simJr    : pocket money & part-time pay, Tingkatan 1–5 (#/tools/money, mode "jr")
 * Extra: SM.data.scriptTips, SM.data.checkScenes, SM.data.checkInfo.
 * Every text object is {ms, en}. Program links use ids from data/programs-my-*.js or data/sos.js lines; the views
 * skip any id that does not exist.
 * Scripts are in Malay only on purpose: they are read aloud at a counter or on the phone in Malaysia. The young
 * person says "saya" and addresses staff as "Encik/Puan" (or "cikgu" for teachers), the usual polite form.
 * All facts were checked on 2026-12-10 against the pages named next to them.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var CHECKED = '2026-12-10';
  function t(ms, en) { return { ms: ms, en: en }; }
  /* trim a trailing full stop / comma so the template can add its own */
  function c(v) { return String(v == null ? '' : v).trim().replace(/[.,;:!]+$/, ''); }
  function open(mode, phone, visit) { return mode === 'visit' ? visit : phone; }

  var SRC = {
    contracts: { org: 'Akta Kontrak 1950, seksyen 11 dan Akta Umur Dewasa 1971 (LawPlayer)', url: 'https://lawplayer.com/my/act/act-136' },
    ea: { org: 'Akta Kerja 1955, seksyen 10, 12, 19, 24 (LawPlayer)', url: 'https://lawplayer.com/my/act/act-265' },
    mule: { org: 'Bank Negara Malaysia — Mule Account', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/mule-account/' },
    s424b: { org: 'BERNAMA — Seksyen 424B Kanun Keseksaan (27 Feb 2026)', url: 'https://bernama.com/misc/rss/news.php?id=2528377' },
    macau: { org: 'Bank Negara Malaysia — Macau Scam', url: 'https://www.bnm.gov.my/financial-consumers/scams-and-fraud/macau-scam/' },
    rent: { org: 'The Edge Malaysia — amalan deposit sewa dan cadangan Akta Penyewaan Kediaman', url: 'https://theedgemalaysia.com/node/744311' },
    wisma: { org: 'The Star — kenyataan Wisma Putra (26 Feb 2025)', url: 'https://www.thestar.com.my/news/nation/2025/02/26/60-malaysians-rescued-from-job-scam-syndicate-in-cambodia-says-wisma-putra' },
    lender: { org: 'Berita Harian — KPKT: had faedah Akta Pemberi Pinjam Wang 1951', url: 'https://www.bharian.com.my/amp/berita/nasional/2025/11/1467814/bhplus' },
    act350: { org: 'Akta Kanak-Kanak dan Orang Muda (Pekerjaan) 1966, seksyen 2, 4–6 (LawPlayer)', url: 'https://lawplayer.com/my/act/act-350' }
  };

  /* ===================================================================== scripts
   * fields: [{ k, label:{ms,en}, def (example value, Malay), hint? }]
   * tpl(f, o) -> string. o.mode = 'phone' | 'visit'. A line wholly in ( ) is a "help phrase", a line with ?
   * is a question — the view styles them differently. Field `nama` is pre-filled with a program's name.
   * jr: true = written for Tingkatan 1–3 (listed first for them). */
  SM.data.scripts = {
    program: {
      label: t('Tanya Pejabat Kebajikan Masyarakat Daerah tentang satu program', 'Ask the district welfare office (JKM) about a programme'),
      short: t('Tanya tentang program', 'Ask about a programme'),
      icon: 'document',
      modes: true,
      fields: [
        { k: 'nama', label: t('Nama program', 'Programme name'), def: 'bantuan untuk orang muda yang keluar dari rumah kanak-kanak' },
        { k: 'keadaan', label: t('Keadaan kamu', 'Your situation'), def: 'berumur 17 tahun, tinggal di rumah kanak-kanak, akan keluar tahun depan', hint: t('Sebut bila kamu keluar, dan sama ada kamu akan belajar atau bekerja', 'When you leave, and whether you will study or work') },
        { k: 'perlu', label: t('Perkara paling kamu mahu tahu', 'What you most want to know'), def: 'sama ada ada bantuan untuk sewa bilik' }
      ],
      tpl: function (f, o) {
        return open(o.mode,
          'Selamat pagi Encik/Puan, saya telefon untuk bertanya tentang ' + c(f.nama) + '.',
          'Selamat pagi Encik/Puan, saya datang untuk bertanya tentang ' + c(f.nama) + '.') +
          '\n\nSaya ' + c(f.keadaan) + '.\nSaya ingin tahu ' + c(f.perlu) + '.' +
          '\n\nAdakah saya layak?\nDokumen apa yang saya perlu bawa, dan apa langkahnya?' +
          '\n\n(Boleh cakap perlahan sedikit? Saya nak tulis)\n(Boleh ulang sekali lagi?)\n(Boleh saya tahu nama Encik/Puan?)';
      }
    },

    talian: {
      label: t('Hubungi talian bantuan buat kali pertama', 'Call a helpline for the first time'),
      short: t('Talian bantuan kali pertama', 'First call to a helpline'),
      icon: 'heart',
      modes: true,
      fields: [
        { k: 'hal', label: t('Perkara yang kamu mahu cakap', 'What you want to talk about'), def: 'masalah duit selepas tinggal sendiri', hint: t('Cakap secara umum pun tak apa. "Saya rasa risau" pun boleh', 'Rough is fine. "I just feel worried" is fine too') },
        { k: 'harap', label: t('Apa yang kamu harapkan', 'What you would like'), def: 'dengar cerita saya dulu' }
      ],
      tpl: function (f, o) {
        return open(o.mode,
          'Ini kali pertama saya telefon.\nSaya nak minta nasihat tentang ' + c(f.hal) + '.',
          'Ini kali pertama saya datang.\nSaya nak minta nasihat tentang ' + c(f.hal) + '.') +
          '\nMungkin saya tak pandai terangkan. Boleh dengar dulu?' +
          '\n\nSaya harap Encik/Puan boleh ' + c(f.harap) + '.' +
          '\n\n(Boleh saya tak beri nama?)\n(Bagi saya masa sekejap untuk fikir)\n(Hari ini cukup sampai sini dulu. Boleh saya hubungi lagi nanti?)';
      }
    },

    penjaga: {
      jr: true,
      label: t('Beritahu cikgu atau penjaga: saya nak bercakap', 'Ask a teacher or carer for a talk'),
      short: t('Cakap dengan orang dewasa', 'Talk to an adult'),
      icon: 'users',
      modes: false,
      fields: [
        { k: 'siapa', label: t('Orang yang kamu mahu cakap', 'Who'), def: 'cikgu', hint: t('Guru kelas, kaunselor sekolah, penjaga di rumah…', 'Class teacher, school counsellor, carer at the home') },
        { k: 'hal', label: t('Tentang apa', 'What about'), def: 'pilihan aliran Tingkatan 4', hint: t('Cakap secara umum pun tak apa', 'Rough is fine') }
      ],
      tpl: function (f) {
        var s = c(f.siapa) || 'cikgu';
        return 'Maaf ' + s + ', boleh saya minta masa sekejap?\nSaya ada perkara tentang ' + c(f.hal) + ' yang saya nak cakap.' +
          '\n\nMungkin saya tak pandai terangkan. Boleh ' + s + ' dengar dulu?' +
          '\n\n(Tak perlu sekarang. Bila-bila masa ' + s + ' lapang)\n(Kalau perlu beritahu orang lain, tolong beritahu saya dulu)';
      }
    },

    tingkatan4: {
      jr: true,
      label: t('Tanya cikgu tentang Tingkatan 4, Kolej Vokasional dan kosnya', 'Ask a teacher about Form 4, vocational college and costs'),
      short: t('Tingkatan 4 dan KV', 'Form 4 and KV'),
      icon: 'school',
      modes: false,
      fields: [
        { k: 'pilihan', label: t('Pilihan yang kamu fikirkan', 'What you are thinking of'), def: 'Kolej Vokasional bidang automotif' },
        { k: 'risau', label: t('Apa yang kamu risaukan', 'What worries you'), def: 'kos asrama dan barang sekolah' }
      ],
      tpl: function (f) {
        return 'Cikgu, boleh saya tanya sesuatu?\nSaya sedang fikir tentang ' + c(f.pilihan) + '.\nSaya risau tentang ' + c(f.risau) + '.' +
          '\n\nApa syarat kemasukan, dan bila tarikh mohon?\nAdakah saya perlu ambil ujian PKSK?\nAda bantuan untuk murid yang tinggal di rumah kanak-kanak?\nApa yang saya perlu buat, dan sebelum bila?' +
          '\n\n(Boleh cikgu tuliskan tarikh akhir di kertas?)\n(Boleh cikgu terangkan bersama penjaga saya?)';
      }
    },

    sewabilik: {
      label: t('Tanya tuan rumah atau ejen tentang bilik sewa', 'Ask a landlord or agent about a room'),
      short: t('Cari bilik sewa', 'Find a room'),
      icon: 'home-heart',
      modes: true,
      fields: [
        { k: 'bilik', label: t('Bilik yang kamu cari', 'What you are looking for'), def: 'bilik single dekat stesen LRT, sekitar RM500 sebulan' },
        { k: 'diri', label: t('Tentang kamu', 'About you'), def: 'baru mula bekerja dan tinggal seorang' }
      ],
      tpl: function (f, o) {
        return open(o.mode, 'Selamat petang Encik/Puan, saya nampak iklan bilik sewa dan nak bertanya.', 'Selamat petang Encik/Puan, saya datang nak bertanya tentang bilik sewa.') +
          '\nSaya cari ' + c(f.bilik) + '.\nSaya ' + c(f.diri) + '.' +
          '\n\nBerapa deposit sewa dan deposit utiliti, dan bila deposit dipulangkan?\nSewa sudah termasuk elektrik, air dan internet?\nAda perjanjian sewa bertulis?\nBoleh saya dapat resit untuk setiap bayaran?' +
          '\n\n(Saya nak tengok bilik dulu sebelum bayar apa-apa)\n(Hari ini saya belum buat keputusan. Saya bincang dengan penjaga dulu dan hubungi semula)';
      }
    },

    tawarankerja: {
      label: t('Tanya majikan tentang tawaran kerja', 'Ask an employer about a job offer'),
      short: t('Tawaran kerja', 'A job offer'),
      icon: 'briefcase',
      modes: true,
      fields: [
        { k: 'kerja', label: t('Kerja yang ditawarkan', 'The job'), def: 'pembantu kedai, sepenuh masa' },
        { k: 'umur', label: t('Umur kamu', 'Your age'), def: '18 tahun' }
      ],
      tpl: function (f, o) {
        return open(o.mode, 'Selamat pagi Encik/Puan, saya telefon tentang tawaran kerja ' + c(f.kerja) + '.', 'Selamat pagi Encik/Puan, saya datang tentang tawaran kerja ' + c(f.kerja) + '.') +
          '\nSaya berumur ' + c(f.umur) + '.' +
          '\n\nBerapa gaji sebulan, dan bila gaji dibayar?\nBerapa jam kerja sehari, dan berapa hari seminggu?\nAdakah saya dapat kontrak bertulis?\nAdakah syarikat caruman KWSP dan PERKESO untuk saya?' +
          '\n\n(Saya nak baca kontrak dulu sebelum tandatangan)\n(MyKad asal saya simpan sendiri. Saya boleh beri salinan)';
      }
    },

    yuran: {
      label: t('Tanya kaunselor tentang biasiswa, bantuan dan PTPTN', 'Ask a counsellor about scholarships, grants and PTPTN'),
      short: t('Yuran dan pinjaman', 'Fees and loans'),
      icon: 'school',
      modes: false,
      fields: [
        { k: 'rancang', label: t('Rancangan kamu', 'Your plan'), def: 'diploma kejuruteraan di politeknik' },
        { k: 'risau', label: t('Apa yang kamu risaukan', 'What worries you'), def: 'yuran dan kos sara hidup bila tinggal sendiri' }
      ],
      tpl: function (f) {
        return 'Cikgu, boleh saya tanya sesuatu?\nSaya merancang ' + c(f.rancang) + '.\nSaya risau tentang ' + c(f.risau) + '.' +
          '\n\nSaya membesar di rumah kanak-kanak. Ada biasiswa atau bantuan yang saya layak?\nBagaimana cara mohon PTPTN, dan bila saya perlu buka akaun SSPN?\nAda bantuan yang saya patut mohon awal?' +
          '\n\n(Boleh cikgu tuliskan tarikh akhir di kertas?)';
      }
    },

    jpn: {
      label: t('Tukar MyKad pada umur 18 atau tukar alamat di JPN', 'Replace your MyKad at 18 or change your address at JPN'),
      short: t('MyKad di JPN', 'MyKad at JPN'),
      icon: 'document',
      modes: false,
      fields: [
        { k: 'urusan', label: t('Urusan kamu', 'What you need'), def: 'tukar MyKad sebab sudah 18 tahun' },
        { k: 'alamat', label: t('Alamat baharu (jika ada)', 'New address (if any)'), def: 'bilik sewa di Jalan Melati, Kajang' }
      ],
      tpl: function (f) {
        return 'Selamat pagi Encik/Puan, saya nak ' + c(f.urusan) + '.\nAlamat terkini saya: ' + c(f.alamat) + '.' +
          '\n\nDokumen apa yang saya perlu?\nBerapa bayarannya?\nBila kad baharu siap?' +
          '\n\n(Kalau hari ini tak boleh siap, boleh beritahu apa yang saya perlu bawa lain kali?)';
      }
    }
  };

  SM.data.scriptTips = [
    t('Sebelum telefon, sediakan skrin ini, kertas dan pen', 'Have this screen, paper and a pen ready'),
    t('Banyak tempat benarkan kamu bertanya tanpa beri nama', 'You can often ask without giving your name'),
    t('Tak apa cakap: "Boleh cakap perlahan sedikit? Saya nak tulis"', 'It is OK to ask them to speak slowly'),
    t('Tak dengar jelas? Cakap "Boleh ulang sekali lagi?" Berapa kali pun boleh', '"Could you say that again?" — as many times as you need'),
    t('Akhir sekali, tanya nama orang itu dan apa langkah seterusnya', 'At the end, ask their name and what to do next'),
    t('Kalau gementar, minta cikgu atau penjaga duduk di sebelah kamu', 'If you are nervous, ask an adult to sit with you')
  ];

  /* ===================================================================== contract & offer check
   * w = weight. crime = could make YOU part of a crime (mule accounts, "just pass it on" jobs).
   * minor = only shown to under-18s. Scenes: jrRank orders them for Tingkatan 1–3 (lower = first). */
  SM.data.checkScenes = [
    { key: 'room', label: t('Sewa bilik, kontrak yang perlu dibayar', 'Rooms and paid contracts'), icon: 'home-heart', jrRank: 4 },
    { key: 'work', label: t('Kerja, kerja sambilan', 'Jobs'), icon: 'briefcase', jrRank: 3 },
    { key: 'net', label: t('Internet, game, membeli-belah', 'Online, games and shopping'), icon: 'globe', jrRank: 1 },
    { key: 'sns', label: t('Tawaran buat duit, media sosial', 'Money offers and social media'), icon: 'alert', jrRank: 2 }
  ];

  SM.data.checks = [
    { k: 'desak', scene: 'room', w: 2, t: t('Mereka desak kamu "buat keputusan hari ini", "hari ini saja"', 'They push you to decide today') },
    { k: 'tiadaKontrak', scene: 'room', w: 3, t: t('Tiada perjanjian sewa bertulis, atau tiada resit untuk deposit', 'No written tenancy agreement, or no receipt for the deposit') },
    { k: 'depositDulu', scene: 'room', w: 3, t: t('Mereka minta deposit dipindah dalam talian sebelum kamu lihat bilik', 'They want a deposit sent online before you have seen the room') },
    { k: 'hilangDeposit', scene: 'room', w: 1, t: t('Perjanjian kata "keluar awal, deposit hangus" dan tiada siapa terangkan', 'The agreement says you lose the deposit if you leave early, and nobody explained it') },
    { k: 'pinjamBayar', scene: 'room', w: 2, t: t('Mereka suruh kamu pinjam (BNPL, kad kredit, pemberi pinjam) untuk bayar', 'They told you to borrow (BNPL, a credit card, a lender) to pay') },
    { k: 'lainJanji', scene: 'work', w: 1, t: t('Kerja atau gaji lain daripada yang dijanjikan mula-mula', 'The job or pay is different from what you were told') },
    { k: 'simpanMykad', scene: 'work', w: 3, t: t('Majikan simpan MyKad asal atau sijil kamu, atau minta bayaran untuk dapat kerja', 'The employer keeps your original MyKad or certificates, or wants money for the job') },
    { k: 'tiadaKontrakKerja', scene: 'work', w: 2, t: t('Kerja lebih sebulan tanpa kontrak bertulis', 'Working more than a month without a written contract') },
    { k: 'potong', scene: 'work', w: 2, t: t('Gaji dipotong atau ditahan bila lewat, rosakkan barang atau nak berhenti', 'Pay is cut or held back when you are late, break something or want to quit') },
    { k: 'tiadaKwsp', scene: 'work', w: 2, t: t('Slip gaji tiada potongan KWSP atau PERKESO', 'Your payslip shows no EPF or SOCSO deduction') },
    { k: 'luarNegara', scene: 'work', w: 4, t: t('Kerja di luar negara "mudah, gaji lumayan", tiket dibayar, tiada kemahiran diperlukan', 'An "easy job, big pay" abroad, tickets paid, no skills needed') },
    { k: 'terimaWang', scene: 'work', w: 4, crime: true, t: t('Dibayar banyak "hanya untuk terima" atau "pindahkan" wang atau bungkusan', 'Paid a lot "just to receive or pass on" money or parcels') },
    { k: 'percuma', scene: 'net', w: 3, t: t('Mula-mula kata "percuma", kemudian minta bayaran atau nombor kad', 'It said "free", then asked you to pay or for your card number') },
    { k: 'tac', scene: 'net', w: 4, t: t('Ada orang minta kod TAC/OTP, kata laluan, atau suruh pasang aplikasi atau tekan pautan', 'Someone asks for a TAC/OTP code or password, or to install an app or tap a link') },
    { k: 'game', scene: 'net', w: 2, t: t('Jual beli item atau akaun game dengan orang tak dikenali', 'Buying or selling game items or accounts with a stranger') },
    { k: 'sorok', scene: 'net', w: 1, minor: true, t: t('Top-up game atau beli dalam talian tanpa beritahu penjaga', 'Paying in games or shopping online without telling your carers') },
    { k: 'untung', scene: 'sns', w: 3, t: t('"Untung pasti", "modal kecil untung besar" atau "ajak kawan dapat komisen"', '"Guaranteed profit", "small stake, big return" or "invite friends to earn"') },
    { k: 'akaun', scene: 'sns', w: 4, crime: true, t: t('Diminta atau dibayar untuk buka, pinjam atau jual akaun bank, SIM atau e-dompet atas nama kamu', 'Asked or paid to open, lend or sell a bank account, SIM or e-wallet in your name') },
    { k: 'polis', scene: 'sns', w: 4, t: t('Pemanggil mengaku polis, bank atau LHDN, suruh rahsiakan dan pindah wang', 'A caller says they are police, a bank or LHDN, tells you to keep it secret and move money') },
    { k: 'asing', scene: 'sns', w: 1, t: t('Tawaran datang dari media sosial, aplikasi temu janji atau orang tak dikenali', 'It came from social media, a dating app or a stranger') }
  ];

  /* junior: true = shown first for Tingkatan 1–3; adult: true = hidden for them.
     ids = program ids (data/programs-my-*.js); src = the page the fact comes from. */
  SM.data.checkInfo = [
    { junior: true,
      title: t('Bawah 18: kamu belum layak berkontrak', 'Under 18: you cannot yet make a binding contract'),
      body: t('Umur dewasa di Malaysia ialah 18 tahun (Akta Umur Dewasa 1971), dan Akta Kontrak 1950 (seksyen 11) kata hanya orang dewasa layak membuat kontrak. Jika sesiapa mendesak kamu tandatangan atau pindah wang, beritahu orang dewasa segera.',
        'The age of majority in Malaysia is 18 (Age of Majority Act 1971), and the Contracts Act 1950 (section 11) says only adults are competent to contract. If anyone pushes you to sign or send money, tell an adult now.'),
      ids: ['my-jbg-bantuan-guaman'], src: SRC.contracts },
    { title: t('Kontrak kerja dan potongan gaji', 'Job contracts and pay deductions'),
      body: t('Akta Kerja 1955: kontrak lebih sebulan mesti bertulis (seksyen 10), gaji dibayar tidak lewat daripada hari ke-7 selepas tempoh gaji (seksyen 19), dan potongan hanya yang dibenarkan Akta (seksyen 24). Aduan boleh dibuat di Jabatan Tenaga Kerja.',
        'Employment Act 1955: a contract of more than a month must be written (section 10), wages are paid no later than the 7th day after the wage period (section 19), and only deductions the Act allows may be made (section 24). Complaints go to the Labour Department.'),
      ids: ['my-gaji-minimum', 'my-kwsp'], src: SRC.ea },
    { adult: true,
      title: t('Nak berhenti kerja: beri notis', 'Quitting a job: give notice'),
      body: t('Jika kontrak tidak menyebut tempoh notis, Akta Kerja (seksyen 12) menetapkan sekurang-kurangnya 4 minggu jika bekerja kurang 2 tahun, 6 minggu untuk 2 hingga 5 tahun, dan 8 minggu selepas 5 tahun. Notis mesti bertulis, dan tempohnya sama untuk majikan dan pekerja.',
        'If the contract does not say how much notice to give, the Employment Act (section 12) sets at least 4 weeks under 2 years of service, 6 weeks for 2 to 5 years, and 8 weeks after 5 years. Notice must be in writing, and the length is the same for employer and worker.'),
      ids: [], src: SRC.ea },
    { junior: true,
      title: t('Kerja bawah 18 tahun ada had', 'Work under 18 has limits'),
      body: t('Di Semenanjung, orang muda tidak boleh bekerja antara 8 malam dan 6 pagi, paling lama 7 jam sehari (8 jam termasuk waktu sekolah), dan tidak lebih 6 hari dalam 7 hari. Kanak-kanak hanya boleh buat kerja ringan yang dibenarkan, dan tidak antara 8 malam dan 7 pagi.',
        'In the Peninsula, young persons may not work between 8 pm and 6 am, at most 7 hours a day (8 including school time), and no more than 6 days in 7. Children may only do permitted light work, and not between 8 pm and 7 am.'),
      ids: [], src: SRC.act350 },
    { title: t('Jangan pinjam atau jual akaun, SIM atau e-dompet', 'Never lend or sell an account, SIM or e-wallet'),
      body: t('Memberi orang lain kawalan akaun kamu adalah kesalahan di bawah Seksyen 424B Kanun Keseksaan: denda RM10,000 hingga RM100,000 atau penjara 1 hingga 7 tahun. Akaun kamu juga boleh ditutup. Sudah terlanjur? Hubungi bank dan buat laporan polis secepat mungkin.',
        'Giving someone control of your account is an offence under Section 424B of the Penal Code: a fine of RM10,000 to RM100,000 or 1 to 7 years in prison. Your account can be closed too. Already done it? Call your bank and make a police report as soon as you can.'),
      ids: [], src: SRC.s424b },
    { title: t('Polis dan bank tak suruh kamu pindah wang', 'Police and banks never tell you to move money'),
      body: t('Bank Negara memberi amaran: BNM, LHDN, MCMC dan PDRM tidak akan minta kamu pindah wang segera, dan bank tidak minta PIN atau kata laluan melalui telefon. Letak telefon, beritahu orang dewasa, dan hubungi NSRC di 997 jika wang sudah dipindah.',
        'Bank Negara warns: BNM, LHDN, MCMC and the police never ask you to move money urgently, and banks never ask for a PIN or password by phone. Hang up, tell an adult, and call NSRC on 997 if money has already gone.'),
      ids: [], src: SRC.macau },
    { adult: true,
      title: t('Deposit sewa', 'Rental deposits'),
      body: t('Amalan biasa ialah deposit keselamatan 2 bulan sewa dan deposit utiliti setengah hingga sebulan. Akta Penyewaan Kediaman belum berkuat kuasa, jadi syarat pemulangan deposit bergantung pada perjanjian kamu. Baca, dan simpan resit.',
        'The usual practice is a security deposit of 2 months’ rent and a utility deposit of half to one month. The Residential Tenancy Act is not in force yet, so when the deposit comes back depends on your agreement. Read it, and keep the receipts.'),
      ids: ['my-ppr', 'my-jbg-bantuan-guaman'], src: SRC.rent },
    { adult: true,
      title: t('Pinjaman: semak lesen', 'Loans: check the licence'),
      body: t('Pemberi pinjam wang berlesen boleh caj paling tinggi 12% setahun dengan cagaran dan 18% tanpa cagaran. Semak lesen di portal i-Kredit KPKT. Jangan sekali-kali serahkan kad ATM sebagai cagaran.',
        'Licensed moneylenders may charge at most 12% a year with collateral and 18% without. Check the licence on KPKT’s i-Kredit portal. Never hand over your ATM card as collateral.'),
      ids: ['my-jbg-bantuan-guaman'], src: SRC.lender },
    { adult: true,
      title: t('"Kerja mudah, gaji lumayan" di luar negara', '"Easy job, big pay" abroad'),
      body: t('Wisma Putra mengesahkan rakyat Malaysia diselamatkan daripada sindiket penipuan di Kemboja dan Myanmar selepas tertipu tawaran kerja, dan menggesa semua mengesahkan tawaran melalui saluran rasmi. Orang yang bayar semua tiket dan desak kamu pergi cepat ialah tanda bahaya.',
        'Wisma Putra confirmed Malaysians were rescued from scam gangs in Cambodia and Myanmar after fake job offers, and urges everyone to verify offers through official channels. Someone who pays all your tickets and rushes you is a danger sign.'),
      ids: ['my-myfuturejobs'], src: SRC.wisma }
  ];

  /* ===================================================================== money calculator: living alone
   * Malaysia has ONE national minimum wage (Perintah Gaji Minimum 2024, P.U.(A) 376/2024): RM1,700 a month,
   * RM8.72 an hour, from 1 Feb 2025 (all employers from 1 Aug 2025). Budget 2027 announced RM2,000 from June 2027
   * (not yet gazetted on 2026-12-10).
   * income (example, preset 'ft') = RM1,700 minus the worker's EPF 11% (RM187), SOCSO ~0.5% (RM8.50) and EIS ~0.2%
   *   (RM3.40) = RM1,501.10 (same rule as learnCalc.takehome; the official tables use wage bands).
   * No official statistic gives one person's rent or food costs. DOSM's Household Expenditure Survey 2024 gives
   *   HOUSEHOLD means only (RM5,566 a month; food & beverages RM876; housing & utilities RM1,307), so every cost line
   *   starts at 0 and the person types their own; the DOSM figures are shown in the note for context.
   *   https://www.dosm.gov.my/uploads/release-content/file_20260312093657.pdf
   * data/learn.js learnCalc.budget reads presets + expenses: keep the keys. */
  SM.data.sim = {
    sources: {
      wage: { org: t('Kementerian Sumber Manusia', 'Ministry of Human Resources'), name: t('Perintah Gaji Minimum 2024 (P.U.(A) 376/2024)', 'Minimum Wages Order 2024 (P.U.(A) 376/2024)'), year: 2025,
        url: 'https://amcham.com.my/wp-content/uploads/PUA-376.pdf', checked: CHECKED,
        basis: t('gaji minimum RM1,700 sebulan tolak anggaran caruman pekerja KWSP 11%, PERKESO 0.5% dan SIP 0.2%', 'the RM1,700 monthly minimum wage minus an estimate of the worker’s EPF 11%, SOCSO 0.5% and EIS 0.2%') },
      living: { org: t('Jabatan Perangkaan Malaysia (DOSM)', 'Department of Statistics Malaysia (DOSM)'), name: t('Laporan Survei Perbelanjaan Isi Rumah', 'Household Expenditure Survey Report'), year: 2024,
        url: 'https://www.dosm.gov.my/uploads/release-content/file_20260312093657.pdf', checked: CHECKED,
        basis: t('purata seisi rumah sebulan, bukan seorang: makanan dan minuman RM876, perumahan dan utiliti RM1,307, jumlah RM5,566; jadi masukkan kos kamu sendiri', 'mean per household per month, not per person: food and beverages RM876, housing and utilities RM1,307, total RM5,566; so type in your own costs') }
    },
    /* Perintah Gaji Minimum 2024 (RM). One national rate. */
    minWage: {
      national: { month: 1700, hour: 8.72, day6: 65.38, from: '2025-02-01' }
    },
    presets: {
      ft: { region: 'national', label: t('Sepenuh masa, gaji minimum', 'Full-time, minimum wage'), income: 1501.10, rent: 0, food: 0, util: 0, phone: 0, trans: 0, ptptn: 0, other: 0, fun: 0, stat: { minWage: 1700 } },
      own: { region: 'national', label: t('Mula dari kosong', 'Start from zero'), income: 0, rent: 0, food: 0, util: 0, phone: 0, trans: 0, ptptn: 0, other: 0, fun: 0 }
    },
    defaultPreset: 'ft',
    defaults: { scholarship: 0 },
    expenses: [
      { k: 'rent', label: t('Sewa bilik', 'Rent'), hint: t('Tanya sama ada elektrik, air dan internet termasuk', 'Ask whether electricity, water and internet are included'), max: 3000, step: 10, tone: 'housing' },
      { k: 'food', label: t('Makan dan minum', 'Food'), short: t('Makanan', 'Food'), hint: t('Termasuk makan di luar', 'Include eating out'), max: 2000, step: 10, tone: 'money', src: 'living' },
      { k: 'util', label: t('Elektrik, air, internet', 'Electricity, water, internet'), short: t('Bil', 'Bills'), max: 500, step: 5, tone: 'work' },
      { k: 'phone', label: t('Telefon dan data', 'Phone & data'), short: t('Telefon', 'Phone'), max: 300, step: 5, tone: 'education' },
      { k: 'trans', label: t('Pengangkutan', 'Transport'), hint: t('Pas bulanan, minyak motosikal, e-hailing', 'Monthly pass, motorcycle fuel, e-hailing'), max: 1000, step: 10, tone: 'procedures' },
      { k: 'ptptn', label: t('Bayaran balik hutang', 'Debt repayments'), short: t('Hutang', 'Debts'), hint: t('PTPTN, BNPL, ansuran telefon', 'PTPTN, BNPL, phone instalments'), max: 1000, step: 10, tone: 'consult' },
      { k: 'other', label: t('Lain-lain', 'Other'), hint: t('Barang keperluan, pakaian, ubat', 'Essentials, clothes, medicine'), max: 1000, step: 10, tone: 'neutral' },
      { k: 'fun', label: t('Hiburan dan kawan-kawan', 'Fun & friends'), short: t('Hiburan', 'Fun'), hint: t('Kopi, keluar, game. Paling senang dikurangkan', 'Coffee, going out, games — the easiest to trim'), max: 1000, step: 10, tone: 'neutral' }
    ],
    incomes: [
      { k: 'income', label: t('Gaji bersih', 'Take-home pay'), hint: t('Selepas potongan KWSP, PERKESO dan SIP. Contoh: gaji minimum RM1,700 tolak caruman', 'After EPF, SOCSO and EIS. Example: the RM1,700 minimum wage minus contributions'), max: 10000, step: 10, lesson: 'slip-gaji-kwsp-perkeso' },
      { k: 'scholarship', label: t('Biasiswa, elaun, bantuan', 'Scholarship, allowance, support'), max: 3000, step: 10 }
    ],
    lessons: ['bajet-gaji-bulanan', 'slip-gaji-kwsp-perkeso', 'sewa-bilik'],
    note: t('Pendapatan contoh dikira daripada gaji minimum RM1,700. Tiada angka rasmi untuk kos hidup seorang. DOSM hanya memberi purata seisi rumah (2024: RM5,566 sebulan, termasuk makanan dan minuman RM876 serta perumahan dan utiliti RM1,307), jadi masukkan nombor kamu sendiri. Gaji minimum diumumkan naik kepada RM2,000 mulai Jun 2027 (bukan untuk semua majikan).',
      'The example income comes from the RM1,700 minimum wage. There is no official cost-of-living figure for one person. DOSM only gives household averages (2024: RM5,566 a month, including RM876 on food and beverages and RM1,307 on housing and utilities), so type in your own numbers. The minimum wage has been announced to rise to RM2,000 from June 2027 (not for every employer).')
  };

  /* ===================================================================== money calculator: pocket money & part-time pay
   * Tingkatan 1–5. Example numbers only (not statistics) — the reader changes them.
   * Facts used: Akta Kanak-Kanak dan Orang Muda (Pekerjaan) 1966 (Peninsular Malaysia): young persons (15 to under 18)
   * not 8 pm–6 am, max 7 h/day (8 h with school), 30 min break after 4 h, max 6 days in 7; children (under 15) only
   * light/permitted work, not 8 pm–7 am, max 6 h/day. Hourly minimum wage: SM.data.sim.minWage.national.hour (RM8.72). */
  SM.data.simJr = {
    presets: {
      f13: { label: t('Tingkatan 1–3', 'Form 1–3'), allowance: 60, gift: 20, baito: 0, snack: 50, phone: 0, trans: 0, fun: 10, school: 10, game: 0 },
      f45: { label: t('Tingkatan 4–5, ada kerja sambilan', 'Form 4–5, part-time job'), allowance: 100, gift: 30, baito: 280, snack: 120, phone: 30, trans: 40, fun: 60, school: 30, game: 20 }
    },
    defaultPreset: 'f13',
    defaults: {},
    incomes: [
      { k: 'allowance', label: t('Wang saku', 'Pocket money'), max: 500, step: 5 },
      { k: 'gift', label: t('Duit raya, hadiah (bahagi ikut bulan)', 'Festive money & gifts (per month)'), hint: t('Jumlah setahun bahagi 12', 'A year’s total ÷ 12'), max: 500, step: 5 },
      { k: 'baito', label: t('Gaji kerja sambilan', 'Part-time pay'), hint: t('15–17 tahun: paling lama 7 jam sehari, tiada kerja selepas 8 malam', 'Age 15–17: 7 hours a day at most, no work after 8 pm'), max: 1500, step: 5, wageCalc: true }
    ],
    expenses: [
      { k: 'snack', label: t('Makanan ringan, sarapan', 'Snacks & breakfast'), short: t('Makan', 'Food'), max: 500, step: 5 },
      { k: 'phone', label: t('Telefon (bahagian kamu)', 'Phone (your share)'), short: t('Telefon', 'Phone'), max: 150, step: 5 },
      { k: 'trans', label: t('Pengangkutan', 'Getting around'), max: 300, step: 5 },
      { k: 'fun', label: t('Pakaian, keluar berjalan', 'Clothes & fun'), max: 500, step: 5 },
      { k: 'school', label: t('Buku dan alat tulis', 'Books & school things'), short: t('Sekolah', 'School'), max: 300, step: 5 },
      { k: 'game', label: t('Top-up game, beli dalam aplikasi', 'Games & in-app'), short: t('Game', 'Games'), max: 300, step: 5 }
    ],
    // example hours for the wage box; the hourly amount comes from SM.data.sim.minWage.national.hour
    wage: { region: 'national', hours: 4, days: 8 },
    goal: 300,
    lessons: ['kerja-bawah-18', 'belanja-game', 'simpanan-faedah'],
    programs: ['my-bantuan-awal-persekolahan'],
    note: t('Ini nombor contoh. Tukar kepada nombor kamu sendiri. Di Semenanjung, orang muda (15–17 tahun) paling lama bekerja 7 jam sehari, tiada kerja antara 8 malam dan 6 pagi, dan tidak lebih 6 hari dalam 7 hari. Bawah 15 tahun hanya kerja ringan yang dibenarkan (Akta Kanak-Kanak dan Orang Muda (Pekerjaan) 1966). Gaji minimum RM8.72 sejam.',
      'These are example numbers. Change them to your own. In the Peninsula, young persons (15–17) may work at most 7 hours a day, not between 8 pm and 6 am, and no more than 6 days in 7. Under 15: permitted light work only (Children and Young Persons (Employment) Act 1966). The minimum wage is RM8.72 an hour.')
  };
})();
