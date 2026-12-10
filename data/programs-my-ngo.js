/* Peta Keluar Sarang — badan bukan kerajaan (NGO) dan yayasan (owner: GOV, Malaysia round)
 * Every record was checked on 2026-12-10 against the page in `source.url` (the organisation's own site);
 * `sources2` lists extra pages used. Only organisations with visible 2025–2026 activity on their own site
 * (posts, dated pages, 2026 uploads or © 2026) are here. Anything we could not confirm is null on purpose.
 * Coordinates: OpenStreetMap Nominatim, building or exact-street match only; otherwise null (address kept).
 * Left out (see notes-my/GOV.md): SOS Children's Villages Malaysia, Childline Foundation, Voice of the Children,
 * WCC Penang, AWAM, Hope Place, Tenaganita and KRYSS (2025–26 activity / youth service not confirmed),
 * Good Shepherd (page not opened), Teach For Malaysia (graduates only), Bar Council Legal Aid Centre.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  SM.data.programs = SM.data.programs || [];

  var C = '2026-12-10';
  var BY = 'GOV agent (Malaysia round)';
  function T(en, ms) { return { en: en, ms: ms }; }
  function src(org, url) { return { org: org, url: url, checked: C }; }
  function loc(name, pref, addr, lat, lng, phone, hours, note) {
    return { name: name, pref: pref, addr: addr, lat: lat, lng: lng, phone: phone || null, hours: hours || null, note: note || null };
  }
  function contact(o) {
    return { phone: o.phone || null, phoneLabel: o.phoneLabel || null, line: null, chat: o.chat || null, web: o.web || null, hours: o.hours || null, whatsapp: o.whatsapp || null };
  }
  function N(o) {
    return {
      id: o.id, name: o.name, hook: o.hook, summary: o.summary, cat: o.cat, kind: o.kind, basis: 'npo', right: false,
      amount: o.amount || null, repay: o.repay === undefined ? null : o.repay,
      who: o.who, how: o.how, where: o.where, docs: o.docs || [], ask: o.ask || [], caution: o.caution || null,
      supporter: o.supporter, effort: o.effort || 'low',
      for: o.for, deadline: o.deadline || null, contact: contact(o.contact || {}), locations: o.locations || [],
      source: o.source, sources2: o.sources2 || [], verifiedBy: BY
    };
  }
  var CARE_ALL = ['facility', 'jhome', 'foster', 'other'];
  var ALL_STAGES = ['jhs12', 'jhs3', 'hs12', 'hs3', 'left0', 'left1', 'nohs'];
  var LATE = ['hs3', 'left0', 'left1', 'nohs'];
  var ANYTIME = { en: 'You can ask any time.', ms: 'Boleh hubungi pada bila-bila masa.', always: true };

  SM.data.programs.push(

  /* ================= Keganasan & penderaan ================= */

  N({
    id: 'my-ngo-wao',
    name: T('Women\'s Aid Organisation (WAO) hotline', 'Talian WAO (Women\'s Aid Organisation)'),
    hook: T('Someone at home is hurting me', 'Ada orang di rumah yang menyakiti saya'),
    summary: T('WAO helps people facing domestic violence, rape and other abuse: a hotline, a chat line called TINA (SMS/WhatsApp, 24 hours), a shelter and case workers who help with police reports, protection orders and next steps.',
      'WAO membantu mangsa keganasan rumah tangga, rogol dan penderaan lain: talian bantuan, talian chat TINA (SMS/WhatsApp, 24 jam), rumah perlindungan dan pekerja kes yang membantu buat laporan polis, perintah perlindungan dan langkah seterusnya.'),
    cat: ['consult', 'housing'], kind: 'hotline',
    who: T('Anyone facing domestic violence or abuse, mainly women and their children.', 'Sesiapa yang menghadapi keganasan rumah tangga atau penderaan, terutamanya wanita dan anak-anak mereka.'),
    how: T('Call the hotline, or SMS/WhatsApp TINA any time. If you are in danger now, call 999 first.', 'Telefon talian bantuan, atau SMS/WhatsApp TINA bila-bila masa. Jika kamu dalam bahaya sekarang, telefon 999 dahulu.'),
    where: T('Phone / WhatsApp (shelter address is kept secret)', 'Telefon / WhatsApp (alamat rumah perlindungan dirahsiakan)'),
    ask: [T('I am not safe at home. Can you help me find a safe place?', 'Saya tidak selamat di rumah. Boleh bantu saya cari tempat selamat?')],
    supporter: T('WAO hotline 03-3000 8858 (Mon–Fri 9am–5pm, Sat–Sun 8am–4pm); TINA SMS/WhatsApp 018-988 8058 (24h); office 03-7957 5636. Domestic Violence Act 1994 [Act 521]: interim protection order / protection order via court. Site active: post dated 24 Nov 2026.',
      'Talian WAO 03-3000 8858 (Isnin–Jumaat 9 pg–5 ptg, Sabtu–Ahad 8 pg–4 ptg); TINA SMS/WhatsApp 018-988 8058 (24 jam); pejabat 03-7957 5636. Akta Keganasan Rumah Tangga 1994 [Akta 521]: perintah perlindungan interim / perintah perlindungan melalui mahkamah. Laman aktif: hantaran 24 Nov 2026.'),
    for: { stages: ALL_STAGES, paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: ANYTIME,
    contact: { phone: '03-3000 8858', phoneLabel: T('Hotline (Mon–Fri 9–5, Sat–Sun 8–4)', 'Talian (Isnin–Jumaat 9–5, Sabtu–Ahad 8–4)'), whatsapp: 'https://wa.me/60189888058', web: 'https://wao.org.my/', hours: T('Hotline Mon–Fri 9am–5pm, Sat–Sun 8am–4pm; TINA 24 hours', 'Talian Isnin–Jumaat 9 pg–5 ptg, Sabtu–Ahad 8 pg–4 ptg; TINA 24 jam') },
    source: src('Women\'s Aid Organisation', 'https://wao.org.my/'),
    sources2: [{ org: 'WAO — Contact us', url: 'https://wao.org.my/contact-us/' }]
  }),

  N({
    id: 'my-ngo-ps-the-children',
    name: T('P.S. The Children — help after sexual abuse', 'P.S. The Children — bantuan selepas penderaan seksual'),
    hook: T('Someone touched me in a way that was wrong', 'Ada orang sentuh saya dengan cara yang salah'),
    summary: T('P.S. The Children supports children and teens who were sexually abused, and their families: a crisis line, counselling, and help through the police and court process.',
      'P.S. The Children menyokong kanak-kanak dan remaja yang didera secara seksual, serta keluarga mereka: talian krisis, kaunseling, dan bantuan semasa proses polis dan mahkamah.'),
    cat: ['consult'], kind: 'consult',
    who: T('Children and young people who were sexually abused, and the adults helping them.', 'Kanak-kanak dan orang muda yang didera secara seksual, serta orang dewasa yang membantu mereka.'),
    how: T('Call or WhatsApp the crisis number. You can ask questions first without giving your name.', 'Telefon atau WhatsApp nombor krisis. Kamu boleh bertanya dahulu tanpa memberi nama.'),
    where: T('Petaling Jaya, Selangor (by phone from anywhere)', 'Petaling Jaya, Selangor (melalui telefon dari mana-mana)'),
    ask: [T('Something happened to me and I do not know who to tell. Can I talk to someone?', 'Sesuatu berlaku pada saya dan saya tidak tahu nak beritahu siapa. Boleh saya bercakap dengan seseorang?')],
    supporter: T('Crisis line +6018 236 3252; office Mon–Fri 8:30am–5:30pm, Menara Melawangi, Amcorp Mall, 46050 PJ. Registered society PPM-001-10-01092002. Sexual Offences against Children Act 2017 [Act 792]. Blog posts dated May 2026.',
      'Talian krisis +6018 236 3252; pejabat Isnin–Jumaat 8.30 pg–5.30 ptg, Menara Melawangi, Amcorp Mall, 46050 PJ. Pertubuhan berdaftar PPM-001-10-01092002. Akta Kesalahan-Kesalahan Seksual terhadap Kanak-Kanak 2017 [Akta 792]. Hantaran blog Mei 2026.'),
    for: { stages: ALL_STAGES, paths: [], care: [], careOnly: false, age: { min: 12, max: 24 }, areas: [] },
    deadline: ANYTIME,
    contact: { phone: '018-236 3252', phoneLabel: T('Crisis line', 'Talian krisis'), web: 'https://www.psthechildren.org.my/get-help-and-support', hours: T('Office Mon–Fri 8:30am–5:30pm', 'Pejabat Isnin–Jumaat 8.30 pg–5.30 ptg') },
    locations: [loc('P.S. The Children (Menara Melawangi, Amcorp Mall)', '10', 'Menara Melawangi, Amcorp Mall, Amcorp Trade Centre, No. 18 Jalan Persiaran Barat, 46050 Petaling Jaya, Selangor', 3.105047, 101.647109, '0182363252', T('Mon–Fri 8:30–17:30', 'Isnin–Jumaat 8.30–17.30'))],
    source: src('P.S. The Children — Get help and support', 'https://www.psthechildren.org.my/get-help-and-support')
  }),

  N({
    id: 'my-ngo-suka-society',
    name: T('SUKA Society', 'SUKA Society'),
    hook: T('I was trafficked or I have no family to stay with', 'Saya mangsa pemerdagangan atau tiada keluarga untuk tinggal bersama'),
    summary: T('SUKA Society works with the most vulnerable children and youth: survivors of trafficking, children placed in community (family-based) care with case management, and children who cannot get into school.',
      'SUKA Society membantu kanak-kanak dan belia paling rentan: mangsa pemerdagangan orang, kanak-kanak yang ditempatkan dalam jagaan komuniti (berasaskan keluarga) dengan pengurusan kes, dan kanak-kanak yang sukar masuk sekolah.'),
    cat: ['consult', 'education'], kind: 'consult',
    who: T('Vulnerable children and young people, including trafficking survivors and children without documents.', 'Kanak-kanak dan orang muda yang rentan, termasuk mangsa pemerdagangan dan kanak-kanak tanpa dokumen.'),
    how: T('Email or call the office and explain your situation.', 'E-mel atau telefon pejabat dan terangkan keadaan kamu.'),
    where: T('Petaling Jaya, Selangor (postal address only)', 'Petaling Jaya, Selangor (alamat pos sahaja)'),
    ask: [T('I need help with my documents and school. Can a case worker help me?', 'Saya perlukan bantuan dokumen dan sekolah. Boleh pekerja kes bantu saya?')],
    caution: T('SUKA does not list a walk-in office. Contact them first.', 'SUKA tiada pejabat untuk datang terus. Hubungi mereka dahulu.'),
    supporter: T('Contact: enquiry@sukasociety.org, 03-7877 4227, P.O. Box 013 Jalan Sultan, 46700 PJ. Programmes on site: anti-trafficking (ATIP round 2026 uploads), community placement/case management, education access, foster care manuals.',
      'Hubungi: enquiry@sukasociety.org, 03-7877 4227, P.O. Box 013 Jalan Sultan, 46700 PJ. Program: antipemerdagangan (muat naik ATIP 2026), penempatan komuniti/pengurusan kes, akses pendidikan, manual jagaan pelihara.'),
    for: { stages: ALL_STAGES, paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 24 }, areas: [] },
    contact: { phone: '03-7877 4227', web: 'https://www.sukasociety.org/contact-us/' },
    source: src('SUKA Society — Contact us', 'https://www.sukasociety.org/contact-us/'),
    sources2: [{ org: 'SUKA Society — home', url: 'https://www.sukasociety.org/' }]
  }),

  /* ================= Jagaan & keluar jagaan ================= */

  N({
    id: 'my-ngo-orphancare',
    name: T('OrphanCare Foundation — counselling and family reintegration', 'Yayasan OrphanCare — kaunseling dan penyatuan semula keluarga'),
    hook: T('I am pregnant and scared / I want to go back to my family', 'Saya hamil dan takut / Saya mahu kembali kepada keluarga'),
    summary: T('OrphanCare gives free counselling to children going back to their families, to pregnant girls and to foster carers, runs a 24-hour line for its pregnancy shelter, and has social workers who help families with needs like jobs and housing when a child returns home.',
      'OrphanCare memberi kaunseling percuma kepada kanak-kanak yang kembali kepada keluarga, remaja perempuan yang hamil dan penjaga pelihara, ada talian 24 jam untuk rumah perlindungan ibu hamil, dan pekerja sosial yang membantu keluarga dengan keperluan seperti kerja dan rumah apabila anak pulang.'),
    cat: ['consult', 'housing'], kind: 'consult',
    who: T('Children in care going home, pregnant girls and young women, foster families.', 'Kanak-kanak dalam jagaan yang pulang ke keluarga, remaja dan wanita muda yang hamil, keluarga pelihara.'),
    how: T('Use the contact page to reach the nearest branch (Petaling Jaya, Johor Bahru, Sungai Petani).', 'Guna halaman hubungi untuk menghubungi cawangan terdekat (Petaling Jaya, Johor Bahru, Sungai Petani).'),
    where: T('Branches in Petaling Jaya, Johor Bahru and Sungai Petani', 'Cawangan di Petaling Jaya, Johor Bahru dan Sungai Petani'),
    ask: [T('I am pregnant and cannot tell my family. Can I talk to a counsellor?', 'Saya hamil dan tidak boleh beritahu keluarga. Boleh saya bercakap dengan kaunselor?')],
    caution: T('We could not match each phone number on the site to a branch, so no number is shown here. Check the contact page.', 'Kami tidak dapat padankan setiap nombor telefon di laman web dengan cawangan, jadi tiada nombor di sini. Semak halaman hubungi.'),
    supporter: T('Counselling: children being reintegrated, pregnant girls, foster carers; 24h hotline for pregnancy shelter. Reintegration programme with social worker assessing family needs incl. job placement and housing. Also runs Baby Hatch. Site modified 1 Dec 2026.',
      'Kaunseling: kanak-kanak yang disatukan semula, remaja hamil, penjaga pelihara; talian 24 jam rumah perlindungan ibu hamil. Program penyatuan semula dengan pekerja sosial menilai keperluan keluarga termasuk kerja dan rumah. Juga mengendalikan Baby Hatch. Laman dikemas kini 1 Dis 2026.'),
    for: { stages: ALL_STAGES, paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 24 }, areas: [] },
    contact: { web: 'https://orphancare.org.my/contact-us/' },
    source: src('OrphanCare Foundation — Counselling', 'https://orphancare.org.my/our-work/counselling/'),
    sources2: [{ org: 'OrphanCare Foundation — Reintegration', url: 'https://orphancare.org.my/our-work/reintegration/' }, { org: 'OrphanCare — Contact us', url: 'https://orphancare.org.my/contact-us/' }]
  }),

  N({
    id: 'my-ngo-yayasan-chow-kit',
    name: T('Yayasan Chow Kit (YCK) — drop-in centres and safe home', 'Yayasan Chow Kit (YCK) — pusat singgah dan rumah selamat'),
    hook: T('I am on the street in KL / I need a safe place today', 'Saya di jalanan di KL / Saya perlukan tempat selamat hari ini'),
    summary: T('In Chow Kit, Kuala Lumpur, YCK runs two drop-in centres and a safe home for at-risk children and youth, plus a One-Stop Children\'s Centre for protection and case management, counselling, education and health referrals.',
      'Di Chow Kit, Kuala Lumpur, YCK mengendalikan dua pusat singgah dan sebuah rumah selamat untuk kanak-kanak dan belia berisiko, serta Pusat Sehenti Kanak-Kanak untuk perlindungan dan pengurusan kes, sokongan psikososial, pendidikan dan rujukan kesihatan.'),
    cat: ['housing', 'consult', 'education'], kind: 'place',
    who: T('At-risk children and young people in and around Chow Kit, Kuala Lumpur.', 'Kanak-kanak dan orang muda berisiko di sekitar Chow Kit, Kuala Lumpur.'),
    how: T('Call or walk in to the office in Jalan Belia.', 'Telefon atau datang terus ke pejabat di Jalan Belia.'),
    where: T('No. 19, 2nd floor, Jalan Belia, off Jalan Tuanku Abdul Rahman, 50350 Kuala Lumpur', 'No. 19, Tingkat 2, Jalan Belia, off Jalan Tuanku Abdul Rahman, 50350 Kuala Lumpur'),
    ask: [T('I have nowhere safe to sleep tonight. Can you help?', 'Saya tiada tempat selamat untuk tidur malam ini. Boleh bantu?')],
    supporter: T('+603 2602 0492, admin@yck.org.my. Two drop-in centres + safe home; One-Stop Children\'s Centre (protection/case management, psychosocial, education, health referrals). Posts dated 20 May 2026 and 8 Oct 2026.',
      '+603 2602 0492, admin@yck.org.my. Dua pusat singgah + rumah selamat; Pusat Sehenti Kanak-Kanak (perlindungan/pengurusan kes, psikososial, pendidikan, rujukan kesihatan). Hantaran 20 Mei 2026 dan 8 Okt 2026.'),
    for: { stages: ALL_STAGES, paths: [], care: [], careOnly: false, age: { min: 12, max: 24 }, areas: ['14'] },
    deadline: ANYTIME,
    contact: { phone: '03-2602 0492', web: 'https://yck.org.my/' },
    locations: [loc('Yayasan Chow Kit', '14', 'No. 19, 2nd floor, Jalan Belia, off Jalan Tuanku Abdul Rahman, 50350 Kuala Lumpur', 3.16212, 101.696921, '0326020492', null,
      T('Location is the street (Jalan Belia).', 'Lokasi ialah jalan (Jalan Belia).'))],
    source: src('Yayasan Chow Kit', 'https://yck.org.my/')
  }),

  /* ================= Pendidikan & latihan ================= */

  N({
    id: 'my-ngo-montfort',
    name: T('Montfort Boys Town and youth centres — vocational training', 'Montfort Boys Town dan pusat belia — latihan vokasional'),
    hook: T('I want to learn a trade and get a job', 'Saya mahu belajar kemahiran dan dapat kerja'),
    summary: T('Montfort trains young people aged 16–19 in practical skills: computers, graphics, mechanical, hospitality, bakery, electrical, automotive and building services. Orphans, youth from single-parent and poor families get priority.',
      'Montfort melatih orang muda 16–19 tahun dalam kemahiran praktikal: komputer, grafik, mekanikal, hospitaliti, bakeri, elektrik, automotif dan perkhidmatan bangunan. Anak yatim, belia dari keluarga ibu/bapa tunggal dan keluarga miskin diberi keutamaan.'),
    cat: ['education', 'work'], kind: 'place',
    who: T('Young people aged 16–19; priority for orphans and youth from single-parent or poor families.', 'Orang muda 16–19 tahun; keutamaan untuk anak yatim dan belia dari keluarga ibu/bapa tunggal atau miskin.'),
    how: T('See the "Join us" page and call the centre nearest you to ask about the next intake.', 'Lihat halaman "Join us" dan telefon pusat terdekat untuk bertanya tentang pengambilan seterusnya.'),
    where: T('Shah Alam (Selangor), Ayer Salak (Melaka), Penampang (Sabah)', 'Shah Alam (Selangor), Ayer Salak (Melaka), Penampang (Sabah)'),
    docs: [T('MyKad or birth certificate; school results', 'MyKad atau sijil kelahiran; keputusan sekolah')],
    ask: [T('I am in / leaving a children\'s home. How much would I pay, and can the fee be waived?', 'Saya dalam / baru keluar dari rumah kanak-kanak. Berapa saya perlu bayar, dan boleh yuran dikecualikan?')],
    caution: T('Families pay a contribution based on income. Ask what you would pay before you apply.', 'Keluarga membayar sumbangan ikut pendapatan. Tanya berapa kamu perlu bayar sebelum memohon.'),
    supporter: T('Admission age 16–19; priority orphans/single-parent/poor; parental contribution by income (joinus page, © 2026). Shah Alam +603 5519 1735/6; Melaka +606 351 0114/5; Penampang +6088 755811/755815.',
      'Umur kemasukan 16–19; keutamaan anak yatim/ibu bapa tunggal/miskin; sumbangan ibu bapa ikut pendapatan (halaman joinus, © 2026). Shah Alam +603 5519 1735/6; Melaka +606 351 0114/5; Penampang +6088 755811/755815.'),
    effort: 'mid',
    for: { stages: ['jhs3', 'hs12', 'hs3', 'left0', 'nohs'], paths: ['work', 'unsure'], care: [], careOnly: false, age: { min: 16, max: 19 }, areas: ['10', '04', '12'] },
    contact: { phone: '03-5519 1735', phoneLabel: T('Montfort Boys Town, Shah Alam', 'Montfort Boys Town, Shah Alam'), web: 'https://www.montfort.org.my/joinus.aspx' },
    locations: [
      loc('Montfort Boys Town', '10', 'Jalan Montfort, 40150 Shah Alam, Selangor', 3.091518, 101.556295, '0355191735'),
      loc('Montfort Youth Centre', '04', 'Kg Baru Ayer Salak, 75250 Melaka', null, null, '063510114'),
      loc('Montfort Youth Training Centre', '12', 'Jalan Lama Penampang-Papar, PO Box 612, 89507 Penampang, Sabah', null, null, '088755811')
    ],
    source: src('Montfort Boys Town — Join us', 'https://www.montfort.org.my/joinus.aspx'),
    sources2: [{ org: 'Montfort Boys Town — Contact', url: 'https://www.montfort.org.my/contact.aspx' }]
  }),

  N({
    id: 'my-ngo-dignity-for-children',
    name: T('Dignity for Children Foundation', 'Yayasan Dignity for Children'),
    hook: T('I dropped out of school / I cannot afford school', 'Saya tercicir sekolah / Saya tidak mampu ke sekolah'),
    summary: T('Since 1998, Dignity for Children has run a school in Sentul, Kuala Lumpur, for children and youth from urban poor families, including those who cannot get into or stay in government school.',
      'Sejak 1998, Dignity for Children mengendalikan sekolah di Sentul, Kuala Lumpur, untuk kanak-kanak dan belia dari keluarga miskin bandar, termasuk mereka yang tidak dapat masuk atau terus belajar di sekolah kerajaan.'),
    cat: ['education'], kind: 'place',
    who: T('Children and young people from urban poor families in the Klang Valley.', 'Kanak-kanak dan orang muda dari keluarga miskin bandar di Lembah Klang.'),
    how: T('Call the front office (Mon–Fri 8am–4pm) and ask about enrolment.', 'Telefon pejabat hadapan (Isnin–Jumaat 8 pg–4 ptg) dan tanya tentang pendaftaran.'),
    where: T('5-G Jalan 15/48a, Sentul Raya Boulevard, 51000 Kuala Lumpur', '5-G Jalan 15/48a, Sentul Raya Boulevard, 51000 Kuala Lumpur'),
    ask: [T('I am [age] and left school. Can I still study with you?', 'Saya berumur [umur] dan sudah berhenti sekolah. Boleh saya belajar di sini?')],
    caution: T('Ages and places available were not listed on the page. Ask by phone.', 'Umur dan tempat yang ada tidak disenaraikan di laman. Tanya melalui telefon.'),
    supporter: T('Front office 03-4044 1398 / 03-2303 1355, Mon–Fri 8am–4pm. Education for urban poor children since 1998. Site posts dated Oct and Nov 2025; Christmas meal 2026 appeal.',
      'Pejabat hadapan 03-4044 1398 / 03-2303 1355, Isnin–Jumaat 8 pg–4 ptg. Pendidikan untuk kanak-kanak miskin bandar sejak 1998. Hantaran Okt dan Nov 2025; rayuan Christmas meal 2026.'),
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'nohs'], paths: ['hs', 'study', 'unsure'], care: [], careOnly: false, age: null, areas: ['14', '10'] },
    contact: { phone: '03-4044 1398', web: 'https://dignityforchildren.org/contact-us/', hours: T('Mon–Fri 8am–4pm', 'Isnin–Jumaat 8 pg–4 ptg') },
    locations: [loc('Dignity for Children Foundation', '14', '5-G Jalan 15/48a, Sentul Raya Boulevard, 51000 Kuala Lumpur', null, null, '0340441398', T('Mon–Fri 8:00–16:00', 'Isnin–Jumaat 8.00–16.00'))],
    source: src('Dignity for Children Foundation — Contact us', 'https://dignityforchildren.org/contact-us/'),
    sources2: [{ org: 'Dignity for Children Foundation — home', url: 'https://dignityforchildren.org/' }]
  }),

  N({
    id: 'my-ngo-khazanah-watan',
    name: T('Khazanah Watan Scholarship — Equity Pathway', 'Biasiswa Khazanah Watan — Equity Pathway'),
    hook: T('I finished SPM and want to go to university, but my family is poor', 'Saya sudah SPM dan mahu ke universiti, tetapi keluarga saya miskin'),
    summary: T('Yayasan Khazanah pays in full for a foundation programme at approved Malaysian universities for B40 students after SPM (household income up to RM5,249 a month). Applications open around March–April each year.',
      'Yayasan Khazanah membiayai penuh program asasi di universiti Malaysia yang diluluskan untuk pelajar B40 selepas SPM (pendapatan isi rumah sehingga RM5,249 sebulan). Permohonan dibuka sekitar Mac–April setiap tahun.'),
    cat: ['education', 'money'], kind: 'grant', repay: 'none',
    amount: T('Full sponsorship of the foundation programme', 'Tajaan penuh program asasi'),
    who: T('Malaysian SPM leavers from B40 households (≤ RM5,249/month).', 'Lepasan SPM warganegara dari isi rumah B40 (≤ RM5,249 sebulan).'),
    how: T('Apply online on the Yayasan Khazanah site when applications open.', 'Mohon dalam talian di laman Yayasan Khazanah apabila permohonan dibuka.'),
    where: T('Online', 'Dalam talian'),
    docs: [T('SPM results, MyKad, proof of household income', 'Keputusan SPM, MyKad, bukti pendapatan isi rumah')],
    ask: [T('I live in a children\'s home and have no parents\' income slip. What can I send instead?', 'Saya tinggal di rumah kanak-kanak dan tiada slip gaji ibu bapa. Apa yang boleh saya hantar sebagai ganti?')],
    caution: T('Check exact dates and grades on the page each year; they can change.', 'Semak tarikh dan gred tepat di laman setiap tahun; ia boleh berubah.'),
    supporter: T('Equity Pathway: post-SPM, B40 (household ≤ RM5,249), foundation at approved Malaysian universities, applications March/April yearly, full coverage (per programme page, opened 2026-12-10).',
      'Equity Pathway: lepasan SPM, B40 (isi rumah ≤ RM5,249), asasi di universiti Malaysia yang diluluskan, permohonan Mac/April setiap tahun, tajaan penuh (halaman program, dibuka 2026-12-10).'),
    effort: 'high',
    for: { stages: ['hs3', 'left0'], paths: ['study'], care: [], careOnly: false, age: { min: 17, max: 19 }, areas: [] },
    deadline: T('Applications usually March–April each year', 'Permohonan biasanya Mac–April setiap tahun'),
    contact: { web: 'https://www.yayasankhazanah.com.my/scholarship-programmes/khazanah-watan-scholarship-–-equity-pathway-programme' },
    source: src('Yayasan Khazanah — Khazanah Watan Scholarship (Equity Pathway)', 'https://www.yayasankhazanah.com.my/scholarship-programmes/khazanah-watan-scholarship-–-equity-pathway-programme')
  }),

  /* ================= Kesihatan mental ================= */

  N({
    id: 'my-ngo-befrienders',
    name: T('Befrienders — emotional support centres', 'Befrienders — pusat sokongan emosi'),
    hook: T('I feel like I cannot go on', 'Saya rasa saya tidak boleh teruskan lagi'),
    summary: T('Befrienders volunteers listen, without judging, to anyone who is lonely, in distress or thinking about suicide. Kuala Lumpur answers 24 hours; other centres answer in the evening.',
      'Sukarelawan Befrienders mendengar tanpa menghakimi sesiapa yang sunyi, tertekan atau terfikir untuk membunuh diri. Kuala Lumpur 24 jam; pusat lain menjawab pada waktu petang/malam.'),
    cat: ['consult'], kind: 'hotline', repay: null,
    who: T('Anyone who needs to talk.', 'Sesiapa yang perlu bercakap.'),
    how: T('Call the KL line any time, or the centre in your state during its hours. Some centres take WhatsApp.', 'Telefon talian KL bila-bila masa, atau pusat di negeri kamu pada waktu operasinya. Sesetengah pusat terima WhatsApp.'),
    where: T('By phone; centres in KL, Penang, Ipoh, Seremban, Melaka, Muar, Johor Bahru, Kota Kinabalu, Kuching', 'Melalui telefon; pusat di KL, Pulau Pinang, Ipoh, Seremban, Melaka, Muar, Johor Bahru, Kota Kinabalu, Kuching'),
    ask: [T('I just need someone to listen right now.', 'Saya cuma perlukan seseorang untuk mendengar sekarang.')],
    supporter: T('Centre list updated 6 Jul 2025: KL 03-7627 2929 (24h); Penang 04-291 0100 (3pm–12am, WA 011-5670 6261); Ipoh 05-547 7933/7955 (1–10pm); Seremban 06-632 1772/1773 (7–10pm, WA 018-969 1772); Melaka 06-225 0791 (7pm–12am); Muar 06-225 0792 (8–11pm); JB 07-267 0707 (1–10pm, WA 07-331 2300); KK 088-25 5788 (7–10pm, WA 016-803 6945); Kuching 082-24 2800 (6.30–9.30pm).',
      'Senarai pusat dikemas kini 6 Jul 2025: KL 03-7627 2929 (24 jam); Pulau Pinang 04-291 0100 (3 ptg–12 mlm, WA 011-5670 6261); Ipoh 05-547 7933/7955 (1–10 mlm); Seremban 06-632 1772/1773 (7–10 mlm, WA 018-969 1772); Melaka 06-225 0791 (7 mlm–12 mlm); Muar 06-225 0792 (8–11 mlm); JB 07-267 0707 (1–10 mlm, WA 07-331 2300); KK 088-25 5788 (7–10 mlm, WA 016-803 6945); Kuching 082-24 2800 (6.30–9.30 mlm).'),
    for: { stages: ALL_STAGES, paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: ANYTIME,
    contact: { phone: '03-7627 2929', phoneLabel: T('Befrienders KL (24 hours)', 'Befrienders KL (24 jam)'), web: 'https://befrienders.org.my/centre-in-malaysia/', hours: T('KL 24 hours; other centres evenings', 'KL 24 jam; pusat lain petang/malam') },
    source: src('Befrienders Malaysia — Centres in Malaysia', 'https://befrienders.org.my/centre-in-malaysia/')
  }),

  N({
    id: 'my-ngo-miasa',
    name: T('MIASA — free mental health support', 'MIASA — sokongan kesihatan mental percuma'),
    hook: T('My mind is not okay and I cannot pay for counselling', 'Fikiran saya tidak okey dan saya tidak mampu bayar kaunseling'),
    summary: T('MIASA, a mental health peer-support group, has a 24-hour toll-free crisis line and free counselling for people from B40 households at its clubhouses in Petaling Jaya, Kuala Nerus (Terengganu) and Johor Bahru.',
      'MIASA, kumpulan sokongan rakan sebaya kesihatan mental, ada talian krisis bebas tol 24 jam dan kaunseling percuma untuk isi rumah B40 di clubhouse di Petaling Jaya, Kuala Nerus (Terengganu) dan Johor Bahru.'),
    cat: ['consult'], kind: 'consult', repay: null,
    amount: T('Counselling free for B40', 'Kaunseling percuma untuk B40'),
    who: T('Anyone with mental health worries; free counselling for B40 households.', 'Sesiapa yang ada masalah kesihatan mental; kaunseling percuma untuk isi rumah B40.'),
    how: T('Call the crisis line any time (1800 180 066), or call a clubhouse to book counselling.', 'Telefon talian krisis bila-bila masa (1800 180 066), atau telefon clubhouse untuk tempah kaunseling.'),
    where: T('Petaling Jaya; Kuala Nerus, Terengganu; Johor Bahru', 'Petaling Jaya; Kuala Nerus, Terengganu; Johor Bahru'),
    ask: [T('I would like free counselling. How do I book?', 'Saya mahu kaunseling percuma. Bagaimana nak tempah?')],
    supporter: T('Crisis line 1800 180 066 (24h, toll-free), WhatsApp 03-9765 6088. HQ Orchid Clubhouse 03-7932 1409 (Mon–Fri 9.30–6.30, Sat 9.30–1.30). Free counselling for B40 per contact page. Site uploads 2025.',
      'Talian krisis 1800 180 066 (24 jam, bebas tol), WhatsApp 03-9765 6088. Ibu pejabat Orchid Clubhouse 03-7932 1409 (Isnin–Jumaat 9.30–6.30, Sabtu 9.30–1.30). Kaunseling percuma B40 menurut halaman hubungi. Muat naik laman 2025.'),
    for: { stages: ALL_STAGES, paths: [], care: [], careOnly: false, age: null, areas: [] },
    deadline: ANYTIME,
    contact: { phone: '1800 180 066', phoneLabel: T('Crisis line (24h, toll-free)', 'Talian krisis (24 jam, bebas tol)'), whatsapp: 'https://wa.me/60397656088', web: 'https://miasa.org.my/contact-us/', hours: T('Crisis line 24 hours', 'Talian krisis 24 jam') },
    locations: [
      loc('MIASA Orchid Clubhouse (HQ)', '10', '6 Lorong 16/9A, Seksyen 16, 46350 Petaling Jaya, Selangor', 3.12665, 101.647398, '0379321409', T('Mon–Fri 9:30–18:30, Sat 9:30–13:30', 'Isnin–Jumaat 9.30–18.30, Sabtu 9.30–13.30')),
      loc('MIASA Terengganu Clubhouse', '11', 'PT 39208 Jalan Tengku Mohamad, Kg Tok Mel, 21300 Kuala Nerus, Terengganu', null, null, '096674409'),
      loc('MIASA Johor Clubhouse', '01', 'B-04-01 1Tebrau, Jalan Kampung Setanggi, 80250 Johor Bahru, Johor', 1.501417, 103.765771, '078385106')
    ],
    source: src('MIASA — Contact us', 'https://miasa.org.my/contact-us/'),
    sources2: [{ org: 'MIASA — Crisis help', url: 'https://miasa.org.my/get-help/crisis-help/' }]
  }),

  N({
    id: 'my-ngo-mmha',
    name: T('Malaysian Mental Health Association (MMHA) — The Mind Hub', 'Persatuan Kesihatan Mental Malaysia (MMHA) — The Mind Hub'),
    hook: T('I want to see a counsellor in person', 'Saya mahu berjumpa kaunselor secara bersemuka'),
    summary: T('MMHA offers counselling and mental health support at The Mind Hub centres in TTDI (Kuala Lumpur), Petaling Jaya and Ipoh.',
      'MMHA menawarkan kaunseling dan sokongan kesihatan mental di pusat The Mind Hub di TTDI (Kuala Lumpur), Petaling Jaya dan Ipoh.'),
    cat: ['consult'], kind: 'consult',
    who: T('Anyone who wants counselling or mental health support.', 'Sesiapa yang mahukan kaunseling atau sokongan kesihatan mental.'),
    how: T('Call or WhatsApp to book (Mon–Fri 9am–5pm).', 'Telefon atau WhatsApp untuk tempahan (Isnin–Jumaat 9 pg–5 ptg).'),
    where: T('TTDI Kuala Lumpur; Petaling Jaya; Ipoh', 'TTDI Kuala Lumpur; Petaling Jaya; Ipoh'),
    ask: [T('I have a low income. Do you have reduced fees for young people?', 'Pendapatan saya rendah. Ada yuran rendah untuk orang muda?')],
    caution: T('Fees were not shown on the page. Ask before booking.', 'Yuran tidak dinyatakan di laman. Tanya sebelum tempah.'),
    supporter: T('+603-2780 6803 / +6017-613 3039, Mon–Fri 9–5. © 2026 on site.', '+603-2780 6803 / +6017-613 3039, Isnin–Jumaat 9–5. © 2026 di laman.'),
    for: { stages: ALL_STAGES, paths: [], care: [], careOnly: false, age: null, areas: ['14', '10', '08'] },
    contact: { phone: '03-2780 6803', whatsapp: 'https://wa.me/60176133039', web: 'https://www.mmha.org.my/', hours: T('Mon–Fri 9am–5pm', 'Isnin–Jumaat 9 pg–5 ptg') },
    locations: [
      loc('MMHA The Mind Hub TTDI', '14', 'TTDI Plaza Block A Unit 2-8, Jalan Wan Kadir 3, Taman Tun Dr Ismail, 60000 Kuala Lumpur', 3.137275, 101.631038, '0327806803'),
      loc('MMHA Petaling Jaya', '10', 'No. 8 Jalan 4/33, off Jalan Othman, 46050 Petaling Jaya, Selangor', 3.088334, 101.64161, null),
      loc('MMHA Perak', '08', '18 Jalan Bercham Bistari 2, 31400 Ipoh, Perak', null, null, null)
    ],
    source: src('Malaysian Mental Health Association', 'https://www.mmha.org.my/')
  }),

  N({
    id: 'my-ngo-agape-counselling',
    name: T('Agape Counselling Centre Malaysia', 'Pusat Kaunseling Agape Malaysia'),
    hook: T('I need someone to talk to about my family and my feelings', 'Saya perlukan seseorang untuk bercakap tentang keluarga dan perasaan saya'),
    summary: T('A counselling centre in Petaling Jaya offering face-to-face counselling.', 'Pusat kaunseling di Petaling Jaya yang menawarkan kaunseling bersemuka.'),
    cat: ['consult'], kind: 'consult',
    who: T('Anyone who wants counselling.', 'Sesiapa yang mahukan kaunseling.'),
    how: T('Call to make an appointment (Tue–Sat).', 'Telefon untuk buat temu janji (Selasa–Sabtu).'),
    where: T('56 Jalan PJS 1/46, Taman Petaling Utama, 46150 Petaling Jaya, Selangor', '56 Jalan PJS 1/46, Taman Petaling Utama, 46150 Petaling Jaya, Selangor'),
    ask: [T('How much is a session, and is there a lower fee for students?', 'Berapa bayaran satu sesi, dan ada yuran lebih rendah untuk pelajar?')],
    caution: T('Fees were not shown on the page. Ask before booking.', 'Yuran tidak dinyatakan di laman. Tanya sebelum tempah.'),
    supporter: T('03-7785 5955 / 03-7785 4833; Tue–Sat 9am–1pm, 2–6pm. © 2026 on site.', '03-7785 5955 / 03-7785 4833; Selasa–Sabtu 9 pg–1 ptg, 2–6 ptg. © 2026 di laman.'),
    for: { stages: ALL_STAGES, paths: [], care: [], careOnly: false, age: null, areas: ['10'] },
    contact: { phone: '03-7785 5955', web: 'https://agape.org.my/en/home/', hours: T('Tue–Sat 9am–1pm, 2pm–6pm', 'Selasa–Sabtu 9 pg–1 ptg, 2 ptg–6 ptg') },
    locations: [loc('Agape Counselling Centre Malaysia', '10', '56 Jalan PJS 1/46, Taman Petaling Utama, 46150 Petaling Jaya, Selangor', 3.079967, 101.650875, '0377855955', T('Tue–Sat 9:00–13:00, 14:00–18:00', 'Selasa–Sabtu 9.00–13.00, 14.00–18.00'))],
    source: src('Agape Counselling Centre Malaysia', 'https://agape.org.my/en/home/')
  })

  );
})();
