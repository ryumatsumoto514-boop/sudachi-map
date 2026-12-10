/* Peta Keluar Sarang — dasar & bantuan kebangsaan, boleh digunakan di seluruh Malaysia (owner: GOV)
 * Every record was checked on 2026-12-10 against the page in `source.url`. Most come from the official government
 * portal (malaysia.gov.my, pages "Tarikh dikemaskini" 2026) because jkm.gov.my, ptptn.gov.my, kwsp.gov.my and
 * perkeso.gov.my could not be opened from the build machine (503 / 403 / connection reset) — see notes-my/GOV.md.
 * Unconfirmed phone numbers, hours, amounts etc. are null on purpose — do not fill them in by guessing.
 * State offices (JKM Negeri, Legal Aid branches) live in programs-my-states.js; NGOs in programs-my-ngo.js.
 * Key 2026 figures: national minimum wage RM1,700/month (RM2,000 from June 2027, Budget 2027);
 * BKK RM200/child aged 7–18 (RM250 ≤6), max RM1,000/family; BAP (foster) RM250/child, max RM500/family.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  SM.data.programs = SM.data.programs || [];

  var CHECKED = '2026-12-10';
  var BY = 'GOV agent (Malaysia round)';
  function T(en, ms) { return { en: en, ms: ms }; }
  function src(org, url) { return { org: org, url: url, checked: CHECKED }; }
  function contact(o) {
    o = o || {};
    return { phone: o.phone || null, phoneLabel: o.phoneLabel || null, line: null, chat: o.chat || null, web: o.web || null, hours: o.hours || null, whatsapp: o.whatsapp || null };
  }
  function R(o) {
    return {
      id: o.id, name: o.name, hook: o.hook, summary: o.summary, cat: o.cat, kind: o.kind, basis: 'national', right: !!o.right,
      amount: o.amount || null, repay: o.repay === undefined ? null : o.repay,
      who: o.who, how: o.how, where: o.where, docs: o.docs || [], ask: o.ask || [], caution: o.caution || null,
      supporter: o.supporter, effort: o.effort || 'mid',
      for: o.for, deadline: o.deadline || null, contact: contact(o.contact), locations: o.locations || [],
      source: o.source, sources2: o.sources2 || [], verifiedBy: BY
    };
  }

  var MG = 'https://www.malaysia.gov.my/my/categories/';
  var MYGOV = 'Portal Rasmi Kerajaan Malaysia (malaysia.gov.my)';
  var U_BANTUAN = MG + 'bantuan-kebajikan--kemudahan/bantuan-kewangan';
  var U_BKK = 'https://www.malaysia.gov.my/my/topics/bantuan-kanak-kanak-bkk';
  var U_INSTITUSI = MG + 'bantuan-kebajikan--kemudahan/institusi-kebajikan';
  var U_PEKERJAAN = MG + 'bantuan-kebajikan--kemudahan/bantuan-pekerjaan';
  var U_PENDIDIKAN = MG + 'bantuan-kebajikan--kemudahan/bantuan-pendidikan';
  var U_PENAJAAN = MG + 'sekolah--pendidikan/penajaan-dan-bantuan-kewangan';
  var U_TVET = MG + 'sekolah--pendidikan/program-tvet';
  var U_HAK = MG + 'kerjaya/hak-dan-manfaat-pekerja';
  var U_GUAMAN = MG + 'integriti-tadbir-urus-dan-undang-undang/bantuan-guaman';
  var U_BUDGET27 = 'https://www.utusan.com.my/nasional/2026/10/intipati-belanjawan-2027/';
  var JKM_DAERAH = 'https://www.jkm.gov.my/main/location/pejabat-kebajikan-masyarakat-daerah';
  var EBANTUAN = 'https://ebantuanjkm.jkm.gov.my/spbk/login.jsp';

  var CARE_ALL = ['facility', 'jhome', 'foster', 'other'];
  var ALL_STAGES = ['jhs12', 'jhs3', 'hs12', 'hs3', 'left0', 'left1', 'nohs'];
  var ANYTIME = { en: 'You can apply any time.', ms: 'Boleh mohon pada bila-bila masa.', always: true };
  var JKM_OFFICE = T('Your district welfare office (Pejabat Kebajikan Masyarakat Daerah, JKM), or online at eBantuan JKM',
    'Pejabat Kebajikan Masyarakat Daerah (JKM) tempat kamu tinggal, atau dalam talian di eBantuan JKM');

  SM.data.programs.push(

  /* ================= Jagaan & perlindungan (Akta Kanak-Kanak 2001) ================= */

  R({
    id: 'my-jkm-jagaan-perlindungan',
    name: T('Protection and care by the welfare department (Child Act 2001)', 'Perlindungan dan jagaan oleh JKM (Akta Kanak-Kanak 2001)'),
    hook: T('It is not safe for me at home, or nobody can look after me', 'Rumah saya tidak selamat, atau tiada siapa boleh jaga saya'),
    summary: T(
      'If you are under 18 and abused, neglected or have no one to care for you, the welfare department (JKM) must protect you. A Court for Children can place you in a JKM children\'s home, a registered care centre or a family.',
      'Jika kamu di bawah 18 tahun dan didera, diabaikan atau tiada penjaga, Jabatan Kebajikan Masyarakat (JKM) wajib melindungi kamu. Mahkamah Bagi Kanak-Kanak boleh menempatkan kamu di rumah kanak-kanak JKM, pusat jagaan berdaftar atau dengan keluarga.'
    ),
    cat: ['housing', 'consult'], kind: 'right', right: true,
    who: T('Children under 18 who are abused, neglected, abandoned, without a guardian, or victims of sexual crime or trafficking.',
      'Kanak-kanak bawah 18 tahun yang didera, diabaikan, ditinggalkan, tiada penjaga, atau mangsa jenayah seksual atau pemerdagangan orang.'),
    how: T('Call Talian Kasih 15999 (24 hours) or go to any JKM district office or police station. A protector (Pelindung) from JKM looks into your case; a Court for Children decides where you live.',
      'Telefon Talian Kasih 15999 (24 jam) atau pergi ke mana-mana pejabat JKM daerah atau balai polis. Pelindung daripada JKM akan menyiasat kes kamu; Mahkamah Bagi Kanak-Kanak memutuskan di mana kamu tinggal.'),
    where: T('Any JKM district office, police station, or Talian Kasih 15999', 'Mana-mana pejabat JKM daerah, balai polis, atau Talian Kasih 15999'),
    ask: [T('I need protection. Can I speak to a Protector (Pelindung) under the Child Act 2001?', 'Saya perlukan perlindungan. Boleh saya bercakap dengan Pelindung di bawah Akta Kanak-Kanak 2001?'),
      T('Who is my case officer, and how do I contact them?', 'Siapa pegawai kes saya, dan bagaimana saya boleh hubungi dia?'),
      T('What is the plan for me when I turn 18?', 'Apa rancangan untuk saya apabila saya berumur 18 tahun?')],
    caution: T('We could not find a public JKM page that explains support after you turn 18. Ask your case officer early (from about 16) what happens after 18: school, training, a place to live, your documents.',
      'Kami tidak menjumpai halaman awam JKM yang menerangkan sokongan selepas umur 18 tahun. Tanya pegawai kes kamu awal-awal (sejak umur 16) apa yang berlaku selepas 18: sekolah, latihan, tempat tinggal, dokumen kamu.'),
    supporter: T(
      'Child Act 2001 [Act 611] (amended by Act A1511, 2016): Part V children in need of care and protection; Court For Children orders (s.30) incl. placement in a place of safety / children\'s home / with a fit and proper person or foster parent. JKM institutions under Act 611 (Rumah Kanak-Kanak, Rumah Tunas Harapan, Taman Sinar Harapan for children with learning disabilities, Asrama Akhlak etc.); trafficked children under ATIPSOM 2007 [Act 670] via IPO/PO orders. Registered NGO homes: Care Centres Act 1993 [Act 506]. Sexual offences against children: Act 792 (2017). Legal Aid Department "pendamping guaman" for child victims of sexual crime (see my-jbg-bantuan-guaman).',
      'Akta Kanak-Kanak 2001 [Akta 611] (dipinda Akta A1511, 2016): Bahagian V kanak-kanak memerlukan pemeliharaan dan perlindungan; perintah Mahkamah Bagi Kanak-Kanak (s.30) termasuk penempatan di tempat selamat / rumah kanak-kanak / dengan orang yang layak dan sesuai atau ibu bapa pelihara. Institusi JKM di bawah Akta 611 (Rumah Kanak-Kanak, Rumah Tunas Harapan, Taman Sinar Harapan untuk OKU pembelajaran, Asrama Akhlak dll.); kanak-kanak mangsa pemerdagangan di bawah ATIPSOM 2007 [Akta 670] melalui IPO/PO. Rumah NGO berdaftar: Akta Pusat Jagaan 1993 [Akta 506]. Kesalahan seksual terhadap kanak-kanak: Akta 792 (2017). Pendamping guaman JBG untuk mangsa kanak-kanak (lihat my-jbg-bantuan-guaman).'
    ),
    effort: 'mid',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'nohs'], paths: [], care: CARE_ALL.concat(['skip']), careOnly: false, age: { min: 12, max: 17 }, areas: [] },
    deadline: { en: 'Any time — call 15999 day or night.', ms: 'Bila-bila masa — telefon 15999 siang atau malam.', always: true },
    contact: { phone: '15999', phoneLabel: T('Talian Kasih (24 hours, toll-free)', 'Talian Kasih (24 jam, bebas tol)'), web: 'https://www.malaysia.gov.my/my/personas/wanita/undang-undang-dan-perlindungan-wanita/institusi-kebajikan-dan-perlindungan-wanita-dan-kanak-kanak', whatsapp: 'https://wa.me/60192615999', hours: T('24 hours', '24 jam') },
    source: src(MYGOV + ' — Institusi Kebajikan (updated 2026)', U_INSTITUSI),
    sources2: [{ org: MYGOV + ' — Peruntukan Undang-undang berkaitan Kanak-kanak', url: 'https://www.malaysia.gov.my/my/personas/wanita/undang-undang-dan-perlindungan-wanita/peruntukan-undang-undang--berkaitan-kanak-kanak' },
      { org: 'Free Malaysia Today (10 Mar 2025): JKM care "until 18"', url: 'https://www.freemalaysiatoday.com/category/bahasa/tempatan/2025/03/10/jkm-jaga-9-kanak-kanak-dikait-gisbh-hingga-18-tahun-kata-nancy' }]
  }),

  /* ================= Wang bulanan JKM ================= */

  R({
    id: 'my-bantuan-kanak-kanak',
    name: T('Child Assistance (Bantuan Kanak-Kanak, BKK)', 'Bantuan Kanak-Kanak (BKK)'),
    hook: T('My relatives look after me but there is not enough money', 'Saudara yang jaga saya tidak cukup duit'),
    summary: T('Monthly money from JKM for a family or guardian caring for a child who lost a parent or carer, so the child can stay with family. RM200 a month for each child aged 7–18 (RM250 for age 6 and under), up to RM1,000 per family.',
      'Wang bulanan daripada JKM untuk keluarga atau penjaga yang menjaga kanak-kanak yang kehilangan ibu bapa atau penjaga, supaya kanak-kanak boleh terus tinggal dengan keluarga. RM200 sebulan untuk setiap anak 7–18 tahun (RM250 untuk 6 tahun ke bawah), maksimum RM1,000 sekeluarga.'),
    cat: ['money'], kind: 'grant', right: false,
    amount: T('RM200/month per child aged 7–18; RM250 aged 6 and under; max RM1,000/month per family', 'RM200 sebulan seorang (7–18 tahun); RM250 (6 tahun ke bawah); maksimum RM1,000 sebulan sekeluarga'),
    repay: 'none',
    who: T('Families or guardians on a low income caring for a child whose parent or carer died, left, or is in prison or detention. The money is paid to the carer.',
      'Keluarga atau penjaga berpendapatan rendah yang menjaga anak yang ibu bapa atau penjaganya meninggal dunia, meninggalkan mereka, atau dalam penjara/tahanan. Wang dibayar kepada penjaga.'),
    how: T('Your carer applies at the JKM district office (form JKM18) or online at eBantuan JKM. A welfare officer visits the home and checks the income.',
      'Penjaga kamu memohon di Pejabat Kebajikan Masyarakat Daerah (borang JKM18) atau dalam talian di eBantuan JKM. Pegawai kebajikan akan melawat rumah dan menyemak pendapatan.'),
    where: JKM_OFFICE,
    docs: [T('MyKad of the carer and MyKid/MyKad or birth certificate of each child', 'MyKad penjaga dan MyKid/MyKad atau sijil kelahiran setiap anak'),
      T('Proof of income, and death certificate / court or prison papers of the parent if you have them', 'Bukti pendapatan, dan sijil kematian / dokumen mahkamah atau penjara ibu bapa jika ada')],
    ask: [T('We want to apply for Bantuan Kanak-Kanak (BKK) for a child we are caring for.', 'Kami mahu memohon Bantuan Kanak-Kanak (BKK) untuk anak yang kami jaga.'),
      T('How long until a decision, and how is the money paid?', 'Berapa lama untuk keputusan, dan bagaimana wang dibayar?')],
    caution: T('The money stops when the child turns 18. Tell JKM if you move or the family income changes.', 'Bantuan berhenti apabila anak berumur 18 tahun. Beritahu JKM jika berpindah atau pendapatan keluarga berubah.'),
    supporter: T('Federal JKM scheme. Rates per malaysia.gov.my (updated 13/3/2026): min RM200/child/month, max RM1,000/family; RM250 ≤6 yrs, RM200 7–18 yrs (raised under Budget 2025). Purpose includes children whose carer is in detention or banished (buang daerah). Form JKM18; eBantuan JKM.',
      'Skim persekutuan JKM. Kadar menurut malaysia.gov.my (dikemaskini 13/3/2026): minimum RM200 seorang sebulan, maksimum RM1,000 sekeluarga; RM250 (≤6 tahun), RM200 (7–18 tahun) (naik di bawah Belanjawan 2025). Termasuk anak yang penjaganya dalam tahanan/buang daerah. Borang JKM18; eBantuan JKM.'),
    effort: 'mid',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3'], paths: [], care: ['foster', 'other'], careOnly: false, age: { min: 12, max: 17 }, areas: [] },
    deadline: ANYTIME,
    contact: { web: EBANTUAN },
    source: src(MYGOV + ' — Bantuan Kanak-kanak (BKK), updated 13/3/2026', U_BKK),
    sources2: [{ org: MYGOV + ' — Bantuan Kewangan', url: U_BANTUAN }]
  }),

  R({
    id: 'my-bantuan-anak-pelihara',
    name: T('Foster Child Assistance (Bantuan Anak Pelihara, BAP)', 'Bantuan Anak Pelihara (BAP)'),
    hook: T('I live with a foster family or relatives who are not my parents', 'Saya tinggal dengan keluarga angkat atau saudara, bukan ibu bapa saya'),
    summary: T('JKM pays foster and kinship families RM250 a month for each child they care for (up to RM500 per family), so children without parents can grow up in a family.',
      'JKM membayar keluarga pelihara dan saudara RM250 sebulan untuk setiap anak yang dijaga (maksimum RM500 sekeluarga), supaya anak tanpa ibu bapa boleh membesar dalam keluarga.'),
    cat: ['money'], kind: 'grant', right: false,
    amount: T('RM250/month per child; max RM500/month per family (2 or more children)', 'RM250 sebulan seorang; maksimum RM500 sebulan sekeluarga (2 orang atau lebih)'),
    repay: 'none',
    who: T('A Malaysian family caring for a child under 18 who has no parents and is not adopted: a child from the JKM foster programme, a child placed by a Court for Children order, or a Malaysian child cared for by relatives. Not for children living free of charge in a welfare NGO home.',
      'Keluarga warganegara yang menjaga kanak-kanak bawah 18 tahun yang tiada ibu bapa dan bukan anak angkat sah: anak daripada Program Anak Pelihara JKM, anak di bawah Perintah Mahkamah Bagi Kanak-Kanak, atau anak warganegara yang dijaga oleh saudara-mara. Tidak layak jika anak tinggal percuma di rumah NGO kebajikan.'),
    how: T('The foster or kinship carer applies at the JKM district office or on eBantuan JKM.', 'Penjaga pelihara atau saudara memohon di Pejabat Kebajikan Masyarakat Daerah atau eBantuan JKM.'),
    where: JKM_OFFICE,
    docs: [T('MyKad of the carer; birth certificate or MyKid/MyKad of the child', 'MyKad penjaga; sijil kelahiran atau MyKid/MyKad anak'), T('Court order or JKM placement letter, if there is one', 'Perintah mahkamah atau surat penempatan JKM, jika ada')],
    ask: [T('We are caring for a child without parents. Can we get Bantuan Anak Pelihara (BAP)?', 'Kami menjaga anak yang tiada ibu bapa. Boleh kami dapat Bantuan Anak Pelihara (BAP)?')],
    caution: T('Only one JKM child scheme is usually paid for the same child — ask whether BAP or BKK fits you better.', 'Biasanya hanya satu skim JKM dibayar untuk anak yang sama — tanya sama ada BAP atau BKK lebih sesuai.'),
    supporter: T('JKM BAP: RM250/child/month, max RM500/family. Eligible placements: JKM Program Anak Pelihara; Perintah Mahkamah Bagi Kanak-Kanak (MBKK) under Child Act 2001; citizen child cared for by relatives/substitute family. Excluded: children in PSK (voluntary welfare organisations) providing free care.',
      'BAP JKM: RM250 seorang sebulan, maksimum RM500 sekeluarga. Penempatan layak: Program Anak Pelihara JKM; Perintah MBKK di bawah Akta Kanak-Kanak 2001; anak warganegara dijaga waris/keluarga ganti. Dikecualikan: anak di PSK yang memberi jagaan percuma.'),
    effort: 'mid',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3'], paths: [], care: ['foster'], careOnly: true, age: { min: 12, max: 17 }, areas: [] },
    deadline: ANYTIME,
    contact: { web: EBANTUAN },
    source: src(MYGOV + ' — Bantuan Kewangan (BAP)', U_BANTUAN)
  }),

  R({
    id: 'my-bantuan-am',
    name: T('General Assistance (Bantuan Am)', 'Bantuan Am'),
    hook: T('I am over 18, on my own and have almost no income', 'Saya sudah lebih 18 tahun, hidup sendiri dan hampir tiada pendapatan'),
    summary: T('Monthly JKM money for people and families in need who do not fit another JKM scheme: RM150 to RM500 a month per household.',
      'Wang bulanan JKM untuk individu dan keluarga yang memerlukan dan tidak layak skim JKM lain: RM150 hingga RM500 sebulan sekeluarga.'),
    cat: ['money'], kind: 'grant', right: false,
    amount: T('RM150–RM500/month per household', 'RM150–RM500 sebulan sekeluarga'), repay: 'none',
    who: T('Malaysians whose household income is below the hardcore poverty line and who get no other monthly JKM aid. JKM also looks at health and dependants.',
      'Warganegara yang pendapatan isi rumahnya di bawah Pendapatan Garis Kemiskinan (miskin tegar) dan tidak menerima bantuan bulanan JKM lain. JKM juga melihat kesihatan dan tanggungan.'),
    how: T('Apply at the JKM district office or on eBantuan JKM. An officer will interview you.', 'Mohon di Pejabat Kebajikan Masyarakat Daerah atau eBantuan JKM. Pegawai akan menemu duga kamu.'),
    where: JKM_OFFICE,
    docs: [T('MyKad', 'MyKad'), T('Proof of income or a letter saying you have none; rent or utility bills', 'Bukti pendapatan atau surat tiada pendapatan; bil sewa atau utiliti')],
    ask: [T('I left care and have very little income. Can I apply for Bantuan Am?', 'Saya sudah keluar dari jagaan dan pendapatan saya sangat sedikit. Boleh saya mohon Bantuan Am?')],
    caution: T('The portal page describes the federal scheme for residents of the Federal Territories; in other states the state government runs its own general aid through JKM — ask your district office.',
      'Halaman portal menerangkan skim persekutuan untuk penduduk Wilayah Persekutuan; di negeri lain, kerajaan negeri ada bantuan am sendiri melalui JKM — tanya pejabat daerah kamu.'),
    supporter: T('Bantuan Am Persekutuan (BA): RM150–RM500/household/month; criteria: citizen resident in a Federal Territory, household income ≤ current hardcore-poor PGK (household or per capita), not covered by another JKM monthly scheme.',
      'Bantuan Am Persekutuan (BA): RM150–RM500 sebulan sekeluarga; syarat: warganegara bermastautin di Wilayah Persekutuan, pendapatan ≤ PGK miskin tegar semasa, tidak menerima skim bulanan JKM lain.'),
    effort: 'mid',
    for: { stages: ['left0', 'left1', 'nohs'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 18, max: 30 }, areas: [] },
    deadline: ANYTIME,
    contact: { web: EBANTUAN },
    source: src(MYGOV + ' — Bantuan Kewangan (Bantuan Am)', U_BANTUAN)
  }),

  R({
    id: 'my-epoku',
    name: T('Allowance for workers with disabilities (EPOKU)', 'Elaun Pekerja OKU (EPOKU)'),
    hook: T('I have a disability and I work, but my pay is low', 'Saya OKU dan bekerja, tetapi gaji saya rendah'),
    summary: T('JKM pays RM450 a month to registered persons with disabilities aged 16+ who work and earn up to RM1,500 a month.',
      'JKM membayar RM450 sebulan kepada OKU berdaftar berumur 16 tahun ke atas yang bekerja dengan pendapatan tidak lebih RM1,500 sebulan.'),
    cat: ['money', 'work'], kind: 'grant', right: false,
    amount: T('RM450/month', 'RM450 sebulan'), repay: 'none',
    who: T('Malaysians aged 16+ registered as OKU with JKM, in a job or self-employed, earning up to RM1,500/month, not living in a JKM institution.',
      'Warganegara 16 tahun ke atas, berdaftar OKU dengan JKM, bekerja tetap atau sendiri, pendapatan tidak lebih RM1,500 sebulan, tidak tinggal di institusi JKM.'),
    how: T('Register as OKU first (Kad OKU), then apply at the JKM district office.', 'Daftar sebagai OKU dahulu (Kad OKU), kemudian mohon di Pejabat Kebajikan Masyarakat Daerah.'),
    where: JKM_OFFICE,
    docs: [T('MyKad and Kad OKU', 'MyKad dan Kad OKU'), T('Pay slip or letter from your employer', 'Slip gaji atau surat majikan')],
    ask: [T('I am registered OKU and working. Can I apply for Elaun Pekerja OKU (EPOKU)?', 'Saya OKU berdaftar dan bekerja. Boleh saya mohon Elaun Pekerja OKU (EPOKU)?')],
    supporter: T('EPOKU (JKM): RM450/month; citizen, 16+, registered OKU, employed or self-employed with income ≤ RM1,500/month, not residing in a JKM institution. JKM also runs Job Coach placement for all OKU categories.',
      'EPOKU (JKM): RM450 sebulan; warganegara, 16+, OKU berdaftar, bekerja/bekerja sendiri dengan pendapatan ≤ RM1,500, tidak tinggal di institusi JKM. JKM juga ada perkhidmatan Job Coach untuk semua kategori OKU.'),
    effort: 'mid',
    for: { stages: ['left0', 'left1', 'nohs'], paths: ['work'], care: CARE_ALL, careOnly: false, age: { min: 16, max: 30 }, areas: [] },
    deadline: ANYTIME,
    contact: { web: EBANTUAN },
    source: src(MYGOV + ' — Bantuan Pekerjaan (EPOKU)', U_PEKERJAAN)
  }),

  /* ================= Dokumen (JPN) ================= */

  R({
    id: 'my-mykad-12',
    name: T('Get your first MyKad at 12', 'Daftar MyKad pertama pada umur 12'),
    hook: T('I am 12 or older and still have no identity card', 'Saya sudah 12 tahun atau lebih tetapi belum ada kad pengenalan'),
    summary: T('Every Malaysian child must register for MyKad at 12. It is free if you apply within 30 days of your 12th birthday; after that RM10 until 16, and after 16 it is a late registration with a fine.',
      'Setiap kanak-kanak warganegara wajib mendaftar MyKad pada umur 12. Percuma jika mohon dalam 30 hari selepas hari jadi ke-12; selepas itu RM10 sehingga umur 16, dan selepas 16 dikira pendaftaran lewat dengan denda.'),
    cat: ['procedures'], kind: 'procedure', right: true,
    amount: T('Free within 30 days of turning 12; RM10 after that until 16; late-registration fine after 16', 'Percuma dalam 30 hari selepas umur 12; RM10 selepas itu hingga umur 16; denda daftar lewat selepas 16'),
    repay: null,
    who: T('Malaysian citizens aged 12.', 'Warganegara Malaysia berumur 12 tahun.'),
    how: T('Go in person to any JPN branch with your carer. Your fingerprints and photo are taken there.', 'Hadir sendiri ke mana-mana cawangan JPN bersama penjaga. Cap jari dan gambar diambil di sana.'),
    where: T('Any National Registration Department (JPN) branch', 'Mana-mana cawangan Jabatan Pendaftaran Negara (JPN)'),
    docs: [T('Original birth certificate', 'Sijil kelahiran asal'), T('MyKad of parent or guardian (in care: your JKM / home staff can come with the guardianship letter)', 'Kad pengenalan ibu bapa/penjaga (dalam jagaan: pegawai JKM / kakitangan rumah boleh hadir dengan surat penjagaan)')],
    ask: [T('I want to register my MyKad (umur 12).', 'Saya mahu daftar MyKad (umur 12).'), T('My birth certificate is lost — what do I do first?', 'Sijil kelahiran saya hilang — apa perlu saya buat dahulu?')],
    caution: T('Without MyKad it is hard to sit SPM, open a bank account, work or get aid. If you have no birth certificate, ask JKM to help early.', 'Tanpa MyKad sukar untuk menduduki SPM, buka akaun bank, bekerja atau dapat bantuan. Jika tiada sijil kelahiran, minta JKM bantu awal-awal.'),
    supporter: T('National Registration Regulations 1990. Fees per malaysia.gov.my (updated 13/3/2026): free within 30 days after age 12; RM10 thereafter until 16; after 16 = late registration with penalty. Returning from abroad: apply within 30 days of return, free. New-generation MyKad issued from 17 Sep 2026; existing cards stay valid unless damaged.',
      'Peraturan-Peraturan Pendaftaran Negara 1990. Fi menurut malaysia.gov.my (dikemaskini 13/3/2026): percuma dalam 30 hari selepas 12 tahun; RM10 selepas itu hingga 16; selepas 16 = daftar lewat dengan denda. Pulang dari luar negara: mohon dalam 30 hari, percuma. MyKad Generasi Baharu mula 17 Sep 2026; kad sedia ada sah selagi tidak rosak.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'nohs'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 17 }, areas: [] },
    deadline: T('Within 30 days after your 12th birthday (free).', 'Dalam 30 hari selepas hari jadi ke-12 (percuma).'),
    contact: { web: 'https://www.jpn.gov.my/my/hubungi-kami/direktori-cawangan' },
    source: src(MYGOV + ' — Memohon MyKad 12 Tahun (updated 13/3/2026)', MG + 'pengenalan-diri/daftar-kad-pengenalan/memohon-mykad-12-tahun'),
    sources2: [{ org: MYGOV + ' — Daftar Kad Pengenalan', url: MG + 'pengenalan-diri/daftar-kad-pengenalan' }]
  }),

  R({
    id: 'my-mykad-18',
    name: T('Replace your MyKad at 18', 'Tukar MyKad pada umur 18'),
    hook: T('I am turning 18 — do I need a new IC?', 'Saya akan berumur 18 — perlukah saya tukar IC?'),
    summary: T('At 18 you must replace your MyKad at JPN. Also change the address on your MyKad within the rules if you move for 90 days or more.',
      'Pada umur 18 kamu wajib menukar MyKad di JPN. Kamu juga perlu menukar alamat pada MyKad jika berpindah dan tinggal di tempat baharu 90 hari atau lebih.'),
    cat: ['procedures'], kind: 'procedure', right: false,
    who: T('Every MyKad holder who reaches 18.', 'Setiap pemegang MyKad yang mencapai umur 18 tahun.'),
    how: T('Go to any JPN branch with your current MyKad.', 'Pergi ke mana-mana cawangan JPN dengan MyKad sedia ada.'),
    where: T('Any JPN branch', 'Mana-mana cawangan JPN'),
    docs: [T('Your original MyKad', 'MyKad asal kamu')],
    ask: [T('I have turned 18 and need to replace my MyKad (penggantian MyKad 18 tahun).', 'Saya sudah 18 tahun dan perlu menukar MyKad (penggantian MyKad 18 tahun).'),
      T('I have moved out of the home — can I change my address at the same time?', 'Saya sudah berpindah dari rumah jagaan — boleh saya tukar alamat sekali?')],
    caution: T('A lost or damaged MyKad costs money to replace; the fee depends on the reason. Report a lost MyKad quickly.', 'MyKad hilang atau rosak dikenakan bayaran untuk diganti; caj bergantung pada sebab. Laporkan MyKad hilang dengan segera.'),
    supporter: T('Reg. 18, National Registration Regulations 1990 (amended 2007): mandatory replacement at 18. Reg. 15: change of address when residing 90+ days at a new address. Replacement charges depend on the reason (loss, damage, change of particulars).',
      'Peraturan 18, Peraturan-Peraturan Pendaftaran Negara 1990 (Pindaan 2007): wajib ganti pada umur 18. Peraturan 15: tukar alamat jika tinggal 90 hari atau lebih di alamat baharu. Caj penggantian bergantung pada sebab.'),
    effort: 'low',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 17, max: 19 }, areas: [] },
    deadline: T('When you turn 18.', 'Apabila kamu berumur 18 tahun.'),
    contact: { web: 'https://www.jpn.gov.my/my/hubungi-kami/direktori-cawangan' },
    source: src(MYGOV + ' — Penggantian MyKad 18 Tahun (updated 13/3/2026)', MG + 'pengenalan-diri/daftar-kad-pengenalan/penggantian-mykad-18-tahun'),
    sources2: [{ org: MYGOV + ' — Daftar Kad Pengenalan', url: MG + 'pengenalan-diri/daftar-kad-pengenalan' }]
  }),

  R({
    id: 'my-cabutan-sijil-lahir',
    name: T('Get a copy of your birth record (cabutan sijil kelahiran)', 'Dapatkan cabutan daftar kelahiran'),
    hook: T('My birth certificate is lost or damaged', 'Sijil kelahiran saya hilang atau rosak'),
    summary: T('If your birth certificate is lost, JPN can search the birth register and give you an extract. A search costs RM10 and an extract RM5. A legal guardian can apply with a JKM guardianship letter (Borang 13) or a court order.',
      'Jika sijil kelahiran hilang, JPN boleh membuat carian dalam daftar kelahiran dan memberi cabutan. Carian RM10, cabutan RM5. Penjaga sah boleh memohon dengan surat kebenaran penjagaan JKM (Borang 13) atau perintah mahkamah.'),
    cat: ['procedures'], kind: 'procedure', right: false,
    amount: T('Search RM10; extract RM5', 'Carian RM10; cabutan RM5'),
    who: T('The owner of the birth certificate (with MyKad or passport), a parent, sibling, grandparent, or a legal guardian with JKM Form 13 or a court order.',
      'Pemilik sijil kelahiran (dengan MyKad atau pasport), ibu bapa, adik-beradik, datuk/nenek, atau penjaga sah dengan Borang 13 JKM atau perintah mahkamah.'),
    how: T('Fill in form JPN.LM12 (born in Peninsular Malaysia), N1 (Sabah) or X (Sarawak) and hand it in at a JPN office.', 'Isi borang JPN.LM12 (lahir di Semenanjung), N1 (Sabah) atau X (Sarawak) dan serahkan di pejabat JPN.'),
    where: T('Any JPN office', 'Mana-mana pejabat JPN'),
    docs: [T('Form JPN.LM12 / N1 / X (original)', 'Borang JPN.LM12 / N1 / X (asal)'), T('Your MyKad (original and copy), or the guardian\'s papers', 'MyKad kamu (asal dan salinan), atau dokumen penjaga')],
    ask: [T('I need a search and extract of my birth registration (carian dan cabutan daftar kelahiran).', 'Saya perlukan carian dan cabutan daftar kelahiran saya.')],
    caution: T('If your birth was never registered, that is a different, longer process (late registration). Ask JKM or Legal Aid for help.', 'Jika kelahiran kamu tidak pernah didaftarkan, prosesnya lain dan lebih lama (daftar lewat). Minta bantuan JKM atau Jabatan Bantuan Guaman.'),
    supporter: T('JPN service "Carian / Cabutan Daftar Kelahiran (Semenanjung)": eligible applicant categories 1–11 incl. legal guardian with JKM Form 13 / court order; fees RM10 (search result) and RM5 (extract), paid by money order. Re-registration of lost/destroyed records: s.4A Births and Deaths Registration Act.',
      'Perkhidmatan JPN "Carian / Cabutan Daftar Kelahiran (Semenanjung)": kategori pemohon 1–11 termasuk penjaga sah dengan Borang 13 JKM / perintah mahkamah; fi RM10 (keputusan carian) dan RM5 (cabutan), bayaran kiriman wang. Daftar semula rekod hilang/musnah: seksyen 4A.'),
    effort: 'mid',
    for: { stages: ALL_STAGES, paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 30 }, areas: [] },
    deadline: ANYTIME,
    contact: { web: 'https://www.jpn.gov.my/perkhidmatan/kelahiran/carian-cabutan-daftar-kelahiran-semenanjung/' },
    source: src('Jabatan Pendaftaran Negara — Carian / Cabutan Daftar Kelahiran', 'https://www.jpn.gov.my/perkhidmatan/kelahiran/carian-cabutan-daftar-kelahiran-semenanjung/')
  }),

  /* ================= Bantuan tunai negara ================= */

  R({
    id: 'my-str-bujang',
    name: T('Cash aid for single adults (STR Bujang)', 'Sumbangan Tunai Rahmah (STR) Bujang'),
    hook: T('I am 21+, single, and my income is low', 'Saya 21 tahun ke atas, bujang, dan pendapatan saya rendah'),
    summary: T('The government (LHDN) pays STR cash to low-income Malaysians. Single people aged 21–59 earning RM2,500 a month or less get about RM600 a year, paid into a bank account or at BSN.',
      'Kerajaan (LHDN) membayar STR tunai kepada rakyat berpendapatan rendah. Bujang berumur 21–59 tahun dengan pendapatan RM2,500 sebulan ke bawah mendapat sekitar RM600 setahun, dibayar ke akaun bank atau di BSN.'),
    cat: ['money'], kind: 'grant', right: false,
    amount: T('Single: RM600 a year (general rate on the portal)', 'Bujang: RM600 setahun (kadar umum di portal)'), repay: 'none',
    who: T('Malaysian, living in Malaysia, single, aged 21–59 (19+ if OKU), gross income RM2,500/month or less, and not a full-time student at a public or private college/university.',
      'Warganegara, menetap di Malaysia, bujang, berumur 21–59 tahun (19 ke atas bagi OKU), pendapatan kasar RM2,500 sebulan ke bawah, dan bukan pelajar sepenuh masa IPTA/IPTS.'),
    how: T('Apply or update your details on the STR portal (bantuantunai.hasil.gov.my) during the application period. Have a bank account in your own name.', 'Mohon atau kemas kini maklumat di portal STR (bantuantunai.hasil.gov.my) dalam tempoh permohonan. Sediakan akaun bank atas nama sendiri.'),
    where: T('Online at the STR portal, or at an LHDN (HASiL) counter', 'Dalam talian di portal STR, atau kaunter LHDN (HASiL)'),
    docs: [T('MyKad', 'MyKad'), T('Your own bank account number', 'Nombor akaun bank sendiri')],
    ask: [T('I want to apply for STR as a single person (kategori bujang).', 'Saya mahu mohon STR kategori bujang.')],
    caution: T('Not for full-time college/university students. STR recipients also get SARA credit on their MyKad for basic goods.', 'Tidak untuk pelajar sepenuh masa IPT. Penerima STR juga mendapat kredit SARA dalam MyKad untuk barangan asas.'),
    supporter: T('STR categories per malaysia.gov.my: household (≤RM5,000), elderly without spouse, single (21–59, or 19+ OKU; not full-time IPTA/IPTS student; ≤RM2,500). General rates: single RM600/yr; household RM500–RM2,500/yr by income and children. Budget 2027: STR allocation raised to RM16 bil.',
      'Kategori STR menurut malaysia.gov.my: isi rumah (≤RM5,000), warga emas tiada pasangan, bujang (21–59, atau 19+ OKU; bukan pelajar sepenuh masa IPTA/IPTS; ≤RM2,500). Kadar umum: bujang RM600 setahun; isi rumah RM500–RM2,500 setahun. Belanjawan 2027: peruntukan STR RM16 bilion.'),
    effort: 'low',
    for: { stages: ['left1', 'nohs'], paths: ['work', 'unsure'], care: CARE_ALL, careOnly: false, age: { min: 21, max: 30 }, areas: [] },
    deadline: T('Applications open in set periods each year — check the STR portal.', 'Permohonan dibuka dalam tempoh tertentu setiap tahun — semak portal STR.'),
    contact: { web: 'https://bantuantunai.hasil.gov.my/' },
    source: src(MYGOV + ' — Bantuan Kewangan (STR)', U_BANTUAN),
    sources2: [{ org: 'Utusan Malaysia — Intipati Belanjawan 2027', url: U_BUDGET27 }]
  }),

  R({
    id: 'my-sara',
    name: T('SARA credit on your MyKad for basic goods', 'Sumbangan Asas Rahmah (SARA) dalam MyKad'),
    hook: T('I need help buying food and basic things', 'Saya perlukan bantuan membeli makanan dan barang asas'),
    summary: T('SARA puts money on your MyKad to buy basic goods (food, toiletries, medicine, school items) at registered shops. Budget 2027: STR recipients get up to RM150 a month, and every Malaysian aged 18+ gets RM100 SARA.',
      'SARA memasukkan kredit ke dalam MyKad untuk membeli barangan asas (makanan, barang kebersihan, ubat, barang sekolah) di kedai berdaftar. Belanjawan 2027: penerima STR dapat sehingga RM150 sebulan, dan setiap rakyat 18 tahun ke atas dapat SARA RM100.'),
    cat: ['money'], kind: 'grant', right: false,
    amount: T('2027: RM100 for every citizen 18+; up to RM150/month if you get STR (Budget 2027)', '2027: RM100 untuk setiap warganegara 18 tahun ke atas; sehingga RM150 sebulan jika kamu terima STR (Belanjawan 2027)'), repay: 'none',
    who: T('SARA Untuk Semua: all Malaysians aged 18 and over. Monthly SARA: STR recipients (more for the poorest in eKasih).', 'SARA Untuk Semua: semua rakyat Malaysia 18 tahun ke atas. SARA Bulanan: penerima STR (lebih tinggi bagi miskin tegar/miskin dalam eKasih).'),
    how: T('Nothing to fill in: the credit goes to your MyKad. Scan your MyKad at a participating shop or supermarket.', 'Tiada borang: kredit masuk ke MyKad. Imbas MyKad di kedai runcit atau pasar raya yang terlibat.'),
    where: T('Participating shops (list at sara.gov.my)', 'Kedai yang menyertai (senarai di sara.gov.my)'),
    docs: [T('Your MyKad (it must be working and replaced at 18)', 'MyKad kamu (mesti berfungsi dan sudah ditukar pada umur 18)')],
    ask: [T('Does this shop accept SARA on MyKad?', 'Kedai ini terima SARA dalam MyKad?')],
    supporter: T('SARA (with Yayasan MyKasih, cashless via MyKad): SARA Bulanan (STR recipients; hardcore poor/poor in eKasih) and SARA Untuk Semua (all citizens 18+). Budget 2027 (Oct 2026): up to RM150/month (max RM1,800/yr) for 9 million STR recipients; RM100 SARA to 13 million citizens 18+ before Hari Raya and Hari Kebangsaan.',
      'SARA (bersama Yayasan MyKasih, tanpa tunai melalui MyKad): SARA Bulanan (penerima STR; miskin tegar/miskin eKasih) dan SARA Untuk Semua (semua warganegara 18+). Belanjawan 2027 (Okt 2026): sehingga RM150 sebulan (maks RM1,800 setahun) untuk 9 juta penerima STR; SARA RM100 kepada 13 juta rakyat 18+ sebelum Hari Raya dan Hari Kebangsaan.'),
    effort: 'low',
    for: { stages: ['left0', 'left1', 'nohs'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 18, max: 30 }, areas: [] },
    contact: { web: 'https://sara.gov.my/index.html' },
    source: src('Utusan Malaysia — Intipati Belanjawan 2027 (Oct 2026)', U_BUDGET27),
    sources2: [{ org: MYGOV + ' — Bantuan Kewangan (SARA)', url: U_BANTUAN }]
  }),

  /* ================= Pendidikan ================= */

  R({
    id: 'my-bantuan-awal-persekolahan',
    name: T('Start-of-school money (Bantuan Awal Persekolahan)', 'Bantuan Awal Persekolahan (BAP)'),
    hook: T('I need money for uniforms and school things at the start of the year', 'Saya perlukan duit untuk baju sekolah dan barang sekolah awal tahun'),
    summary: T('RM150 once a year for every Malaysian student from Year 1 to Form 5, paid through the school.', 'RM150 sekali setahun untuk setiap murid warganegara dari Tahun 1 hingga Tingkatan 5, dibayar melalui sekolah.'),
    cat: ['education', 'money'], kind: 'grant', right: true,
    amount: T('RM150 one-off per student per school year', 'RM150 sekali bayar seorang setiap sesi persekolahan'), repay: 'none',
    who: T('Malaysian students in Year 1 to Form 5 (or equivalent).', 'Murid warganegara Tahun 1 hingga Tingkatan 5 (atau setaraf).'),
    how: T('No application: the school arranges it. If you changed school or did not get it, ask the school office.', 'Tiada permohonan: sekolah yang uruskan. Jika kamu bertukar sekolah atau tidak menerimanya, tanya pejabat sekolah.'),
    where: T('Your school office', 'Pejabat sekolah kamu'),
    ask: [T('Have I received Bantuan Awal Persekolahan this year?', 'Adakah saya sudah terima Bantuan Awal Persekolahan tahun ini?'),
      T('Can I also apply for KWAPM or other help for poor students?', 'Boleh saya juga mohon KWAPM atau bantuan lain untuk murid miskin?')],
    caution: T('News reports say the amount rises to RM200 for 2027 — not yet confirmed on an official page we could open.', 'Berita melaporkan jumlahnya naik kepada RM200 untuk 2027 — belum disahkan di halaman rasmi yang kami boleh buka.'),
    supporter: T('KPM Bantuan Awal Persekolahan: RM150 one-off, citizen pupils Year 1–Form 5 (per malaysia.gov.my, 2026). Also for poor pupils: KWAPM (Kumpulan Wang Amanah Pelajar Miskin: Bantuan Am Persekolahan, Bantuan Kecemasan); Yayasan Pelajaran MARA/YPM school aid; state BKSM.',
      'Bantuan Awal Persekolahan KPM: RM150 sekali, murid warganegara Tahun 1–Tingkatan 5 (malaysia.gov.my, 2026). Untuk murid miskin juga: KWAPM (Bantuan Am Persekolahan, Bantuan Kecemasan); bantuan YPM; BKSM negeri.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 17 }, areas: [] },
    contact: { web: 'https://www.moe.gov.my/bantuan-awal-persekolahan' },
    source: src(MYGOV + ' — Bantuan Pendidikan', U_PENDIDIKAN)
  }),

  R({
    id: 'my-tvet-perdana',
    name: T('Full-time skills training after SPM (TVET Perdana)', 'Latihan kemahiran sepenuh masa selepas SPM (TVET Perdana)'),
    hook: T('I want to learn a trade and get a job sooner', 'Saya mahu belajar kemahiran dan cepat bekerja'),
    summary: T('One application route for full-time TVET courses at public institutes (including MARA\'s IKM, KKTM and MJII) leading to the Malaysian Skills Certificate (SKM). Intakes in January and July.',
      'Satu saluran permohonan untuk kursus TVET sepenuh masa di institusi awam (termasuk IKM, KKTM dan MJII MARA) yang membawa kepada Sijil Kemahiran Malaysia (SKM). Ambilan Januari dan Julai.'),
    cat: ['education', 'work'], kind: 'service', right: false,
    who: T('SPM leavers (or equivalent) who want full-time skills training: automotive, cooking & hospitality, IT, electrical, mechatronics, fashion and more.',
      'Lepasan SPM (atau setaraf) yang mahu latihan kemahiran sepenuh masa: automotif, kulinari & hospitaliti, IT, elektrik, mekatronik, fesyen dan lain-lain.'),
    how: T('Apply online in the TVET Perdana window (January intake, and July intake after SPM results). There are 685 public TVET institutes under 12 ministries — search courses and places on the national TVET portal.',
      'Mohon dalam talian dalam tempoh TVET Perdana (ambilan Januari, dan ambilan Julai selepas keputusan SPM). Ada 685 institusi TVET awam di bawah 12 kementerian — cari kursus dan lokasi di portal TVET negara.'),
    where: T('Online (national TVET portal)', 'Dalam talian (portal TVET negara)'),
    docs: [T('MyKad', 'MyKad'), T('SPM results slip', 'Slip keputusan SPM')],
    ask: [T('Which courses near me give SKM and include a hostel and allowance?', 'Kursus mana berdekatan saya yang memberi SKM dan ada asrama serta elaun?')],
    caution: T('Allowances, hostel and fees differ by institute — ask before you accept a place. Skills-training loans are available from PTPK.', 'Elaun, asrama dan yuran berbeza ikut institusi — tanya sebelum terima tawaran. Pinjaman latihan kemahiran boleh dipohon daripada PTPK.'),
    supporter: T('Dasar TVET Negara 2030. TVET Perdana: full-time SKM programmes for SPM leavers; applications twice a year (January; July after SPM results); also channel for MARA TVET (IKM, KKTM, MJII). TVET Flexi for part-time/micro-credentials. Certification: NOSS/SKM (JPK), MQA COPTPA, CIDB, Suruhanjaya Tenaga.',
      'Dasar TVET Negara 2030. TVET Perdana: program SKM sepenuh masa untuk lepasan SPM; permohonan dua kali setahun (Januari; Julai selepas keputusan SPM); juga saluran TVET MARA (IKM, KKTM, MJII). TVET Flexi untuk separuh masa/mikro. Pensijilan: NOSS/SKM (JPK), MQA COPTPA, CIDB, Suruhanjaya Tenaga.'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['study', 'work', 'unsure'], care: CARE_ALL, careOnly: false, age: { min: 17, max: 30 }, areas: [] },
    deadline: T('Two intakes a year: January, and July (after SPM results).', 'Dua ambilan setahun: Januari, dan Julai (selepas keputusan SPM).'),
    contact: { web: 'https://www.tvet.gov.my/' },
    source: src(MYGOV + ' — Program TVET', U_TVET)
  }),

  R({
    id: 'my-giatmara',
    name: T('GIATMARA skills courses (Bumiputera, from age 15)', 'Kursus kemahiran GIATMARA (Bumiputera, dari umur 15)'),
    hook: T('I left school early and want a skill', 'Saya berhenti sekolah awal dan mahu belajar kemahiran'),
    summary: T('GIATMARA runs practical skills courses across Malaysia. You can join from age 15 if you can read, write and count — no SPM needed for most courses.',
      'GIATMARA menjalankan kursus kemahiran praktikal di seluruh Malaysia. Kamu boleh menyertai dari umur 15 jika boleh membaca, menulis dan mengira — kebanyakan kursus tidak perlukan SPM.'),
    cat: ['education', 'work'], kind: 'service', right: false,
    who: T('Bumiputera, healthy, able to read, write and count, aged 15 and over. Wiring/electrical competency courses also need Form 5 and age 18+.',
      'Bumiputera, sihat, boleh membaca, menulis dan mengira (3M), berumur 15 tahun ke atas. Kursus Pendawai Elektrik / Penjaga Jentera Elektrik perlu tamat Tingkatan 5 dan berumur 18 tahun ke atas.'),
    how: T('Apply online or with a paper form; ask the GIATMARA centre near you about the next session.', 'Mohon dalam talian atau dengan borang manual; tanya pusat GIATMARA berdekatan tentang sesi seterusnya.'),
    where: T('GIATMARA centres in every state (directory on giatmara.edu.my)', 'Pusat GIATMARA di setiap negeri (direktori di giatmara.edu.my)'),
    docs: [T('MyKad', 'MyKad')],
    ask: [T('When is the next intake, and is there any financial help or hostel?', 'Bila ambilan seterusnya, dan adakah bantuan kewangan atau asrama?')],
    caution: T('Only for Bumiputera. If that is not you, look at TVET Perdana, Montfort or community colleges.', 'Hanya untuk Bumiputera. Jika bukan, lihat TVET Perdana, Montfort atau kolej komuniti.'),
    supporter: T('GIATMARA Sdn Bhd (155237-V), HQ Wisma GIATMARA, 39 & 41 Jalan Medan Tuanku, 50300 KL, tel 03-2691 2690. Entry requirements per giatmara.edu.my/syarat-kelayakan (2026).',
      'GIATMARA Sdn Bhd (155237-V), Ibu Pejabat Wisma GIATMARA, 39 & 41 Jalan Medan Tuanku, 50300 KL, tel 03-2691 2690. Syarat kemasukan menurut giatmara.edu.my/syarat-kelayakan (2026).'),
    effort: 'mid',
    for: { stages: ['jhs3', 'hs12', 'hs3', 'left0', 'left1', 'nohs'], paths: ['hs', 'study', 'work', 'unsure'], care: CARE_ALL, careOnly: false, age: { min: 15, max: 30 }, areas: [] },
    deadline: null,
    contact: { phone: '03-2691 2690', phoneLabel: T('GIATMARA head office', 'Ibu pejabat GIATMARA'), web: 'https://giatmara.edu.my/' },
    locations: [{ name: 'Wisma GIATMARA (Ibu Pejabat)', pref: '14', addr: 'No 39 & 41 Jalan Medan Tuanku, 50300 Kuala Lumpur', lat: 3.157833, lng: 101.697703, phone: '03-2691 2690', hours: null, note: null }],
    source: src('GIATMARA — Syarat Kelayakan', 'https://giatmara.edu.my/syarat-kelayakan/')
  }),

  R({
    id: 'my-ptpk',
    name: T('Skills-training loan with living allowance (PTPK)', 'Pinjaman latihan kemahiran PTPK'),
    hook: T('I got a place in a skills course but cannot pay', 'Saya dapat tempat kursus kemahiran tetapi tidak mampu bayar'),
    summary: T('PTPK lends money for fees at public and private skills institutes, with RM600 a month for living costs. For school leavers the admin charge is 3% a year.',
      'PTPK memberi pinjaman untuk yuran di institut kemahiran awam dan swasta, dengan kos sara hidup RM600 sebulan. Bagi lepasan sekolah, caj pentadbiran 3% setahun.'),
    cat: ['education', 'money'], kind: 'loan', right: false,
    amount: T('Course fees + RM600/month living costs (plus transport, laptop and other items)', 'Yuran kursus + RM600 sebulan sara hidup (serta elaun pengangkutan, komputer riba dll.)'),
    repay: 'yes',
    who: T('School leavers (lepasan menengah) on an accredited skills course; also workers re-skilling.', 'Lepasan menengah yang mengikuti kursus kemahiran bertauliah; juga pekerja yang mahu latihan semula.'),
    how: T('Apply through PTPK; check your loan on the MyPerkasa TVET app.', 'Mohon melalui PTPK; semak pinjaman di aplikasi MyPerkasa TVET.'),
    where: T('Online (PTPK / MyPerkasa TVET)', 'Dalam talian (PTPK / MyPerkasa TVET)'),
    docs: [T('MyKad', 'MyKad'), T('Offer letter from the training institute', 'Surat tawaran institut latihan')],
    ask: [T('I am a school leaver. When do repayments start, and how much is the charge?', 'Saya lepasan sekolah. Bila bayaran balik bermula, dan berapa caj?')],
    caution: T('It is a loan: for school leavers, repayment starts 6 months after you start studying (per the portal), up to 120 months. Read the offer carefully.', 'Ini pinjaman: bagi lepasan menengah, bayaran balik bermula selepas 6 bulan pengajian (menurut portal), sehingga 120 bulan. Baca tawaran dengan teliti.'),
    supporter: T('Perbadanan Tabung Pembangunan Kemahiran (KESUMA). School-leaver category: repayment from 6 months after start of study, 3% p.a. admin charge on reducing balance, max 120 months. Worker reskilling: 1%, max 60 months. Shariah-compliant PLK-i: fees + RM600/month living, takaful, MBOT registration, transport and laptop allowance.',
      'Perbadanan Tabung Pembangunan Kemahiran (KESUMA). Lepasan menengah: bayaran balik selepas 6 bulan pengajian, caj 3% setahun atas baki berkurangan, maks 120 bulan. Pekerja: 1%, maks 60 bulan. PLK-i patuh syariah: yuran + RM600 sebulan sara hidup, takaful, pendaftaran MBOT, elaun pengangkutan dan komputer riba.'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['study'], care: CARE_ALL, careOnly: false, age: { min: 17, max: 30 }, areas: [] },
    contact: { web: 'https://www.malaysia.gov.my/my/categories/sekolah--pendidikan/penajaan-dan-bantuan-kewangan/perbadanan-tabung-pembangunan-kemahiran-ptpk' },
    source: src(MYGOV + ' — Penajaan dan Bantuan Kewangan (PTPK, PLK-i)', U_PENAJAAN)
  }),

  R({
    id: 'my-ptptn',
    name: T('PTPTN study loan for college and university', 'Pinjaman pendidikan PTPTN'),
    hook: T('I got into a diploma or degree but cannot pay', 'Saya dapat tawaran diploma atau ijazah tetapi tidak mampu bayar'),
    summary: T('PTPTN lends money for study at public and private colleges and universities. There is no interest, only a 1% yearly charge. You start repaying 12 months after you finish; if you earn RM2,500 a month or less you can ask to defer.',
      'PTPTN memberi pinjaman untuk belajar di IPT awam dan swasta. Tiada faedah, hanya caj pentadbiran 1% setahun. Bayaran balik bermula 12 bulan selepas tamat belajar; jika pendapatan kamu RM2,500 sebulan ke bawah, kamu boleh minta tangguh.'),
    cat: ['education', 'money'], kind: 'loan', right: false,
    amount: T('Depends on course and family income (see PTPTN)', 'Bergantung pada kursus dan pendapatan keluarga (rujuk PTPTN)'),
    repay: 'yes',
    who: T('Malaysian students with an offer from a recognised public or private higher-education institution.', 'Pelajar warganegara dengan tawaran daripada IPT awam atau swasta yang diiktiraf.'),
    how: T('Apply online through the myPTPTN app after you accept your offer. Open an SSPN account in the app.', 'Mohon dalam talian melalui aplikasi myPTPTN selepas menerima tawaran. Buka akaun SSPN dalam aplikasi.'),
    where: T('myPTPTN app / ptptn.gov.my', 'Aplikasi myPTPTN / ptptn.gov.my'),
    docs: [T('MyKad', 'MyKad'), T('Offer letter', 'Surat tawaran'), T('Bank account in your name', 'Akaun bank atas nama sendiri')],
    ask: [T('I grew up in care / my parents have no income. Which loan rate do I get?', 'Saya membesar dalam jagaan / ibu bapa tiada pendapatan. Kadar pinjaman mana yang saya dapat?'),
      T('How do I apply to defer repayment if my pay is low?', 'Bagaimana memohon penangguhan bayaran balik jika gaji saya rendah?')],
    caution: T('Repayment starts 12 months after your course ends — no reminder needed. From month 13 the charge applies. The first-class-degree exemption is under review (Nov 2026) — do not count on it.',
      'Bayaran balik bermula 12 bulan selepas tamat pengajian — tanpa menunggu notis. Caj dikenakan dari bulan ke-13. Pengecualian ijazah kelas pertama sedang dikaji semula (Nov 2026) — jangan bergantung padanya.'),
    supporter: T('PTPTN (est. 1 Nov 1997, under KPT): interest-free, 1% admin charge (ujrah). Repayment from 12 months after completion; no charge if paid early before month 12. Deferment for borrowers earning ≤ RM2,500/month; RM2,501–3,000: minimum RM50/month; 10% discount for regular repayment (2027–2028) — Minister of Finance II, Dewan Rakyat, 3 Nov 2026 (RTM). First-class exemption policy "being reviewed".',
      'PTPTN (ditubuhkan 1 Nov 1997, bawah KPT): tanpa faedah, caj pentadbiran 1%. Bayaran balik 12 bulan selepas tamat; tiada caj jika bayar awal sebelum bulan ke-12. Penangguhan untuk peminjam berpendapatan ≤ RM2,500; RM2,501–3,000: minimum RM50 sebulan; diskaun 10% untuk bayaran teratur (2027–2028) — Menteri Kewangan II, Dewan Rakyat, 3 Nov 2026 (RTM). Dasar pengecualian kelas pertama "sedang diteliti".'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1'], paths: ['study'], care: CARE_ALL, careOnly: false, age: { min: 17, max: 30 }, areas: [] },
    deadline: T('Apply after you accept your offer, before or at registration.', 'Mohon selepas menerima tawaran, sebelum atau semasa pendaftaran.'),
    contact: { web: 'https://www.ptptn.gov.my/' },
    source: src(MYGOV + ' — Bayaran Balik Pinjaman PTPTN (updated 13/3/2026)', 'https://www.malaysia.gov.my/my/categories/kewangan-percukaian/mengurus-pinjaman-kewangan/bayaran-balik-pinjaman-ptptn'),
    sources2: [{ org: MYGOV + ' — Pinjaman Pendidikan PTPTN', url: MG + 'sekolah--pendidikan/penajaan-dan-bantuan-kewangan/pinjaman-pendidikan-ptptn' },
      { org: 'Berita RTM (3 Nov 2026)', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/ptptn-kerajaan-teliti-pelaksanaan-pengecualian-bayaran-balik-pinjaman/' }]
  }),

  R({
    id: 'my-dermasiswa-b40',
    name: T('Study aid for low-income students (Dermasiswa B40, community college aid)', 'Dermasiswa B40 dan bantuan pelajar kolej komuniti'),
    hook: T('I want a diploma but my family has no money', 'Saya mahu sambung diploma tetapi keluarga tiada duit'),
    summary: T('JPA\'s Dermasiswa B40 helps SPM leavers from low-income families study diploma and TVET diploma courses. Community colleges have their own aid (BKPKK) when parents earn RM3,000 or less.',
      'Dermasiswa B40 JPA membantu lepasan SPM daripada keluarga berpendapatan rendah melanjutkan pengajian diploma dan diploma TVET. Kolej komuniti ada bantuan sendiri (BKPKK) jika pendapatan ibu bapa RM3,000 ke bawah.'),
    cat: ['education', 'money'], kind: 'grant', right: false, repay: 'none',
    who: T('SPM leavers from B40 families (Dermasiswa); community-college students on courses of at least 4 semesters with parents earning RM3,000 or less and no other sponsor (BKPKK).',
      'Lepasan SPM daripada keluarga B40 (Dermasiswa); pelajar kolej komuniti kursus sekurang-kurangnya 4 semester, pendapatan ibu bapa RM3,000 ke bawah dan tiada penaja lain (BKPKK).'),
    how: T('Watch for the JPA application window after SPM results. For BKPKK, ask your community college.', 'Pantau tempoh permohonan JPA selepas keputusan SPM. Untuk BKPKK, tanya kolej komuniti kamu.'),
    where: T('JPA (online) / your community college', 'JPA (dalam talian) / kolej komuniti kamu'),
    docs: [T('MyKad, SPM results, proof of family income (or a JKM letter if you were in care)', 'MyKad, keputusan SPM, bukti pendapatan keluarga (atau surat JKM jika kamu dalam jagaan)')],
    ask: [T('I have no parents\' income to show — I grew up in a JKM home. What document do you accept instead?', 'Saya tiada pendapatan ibu bapa untuk ditunjukkan — saya membesar di rumah JKM. Dokumen apa yang diterima sebagai ganti?')],
    caution: T('Amounts were not shown on the page we opened. Check the current JPA notice.', 'Jumlah tidak dinyatakan di halaman yang kami buka. Semak notis JPA semasa.'),
    supporter: T('Per malaysia.gov.my "Penajaan dan Bantuan Kewangan": Dermasiswa B40 (JPA; diploma and TVET diploma); BKPKK (citizen; ≥4 semesters certificate level; parents\' income ≤ RM3,000 regardless of dependants; no other sponsor); BKA (asasi at public universities, B40/M40); BKOKU for OKU students.',
      'Menurut malaysia.gov.my "Penajaan dan Bantuan Kewangan": Dermasiswa B40 (JPA; diploma dan diploma TVET); BKPKK (warganegara; ≥4 semester peringkat sijil; pendapatan ibu bapa ≤ RM3,000; tiada penaja lain); BKA (asasi di UA, B40/M40); BKOKU untuk pelajar OKU.'),
    effort: 'mid',
    for: { stages: ['hs3', 'left0', 'left1'], paths: ['study'], care: CARE_ALL, careOnly: false, age: { min: 17, max: 25 }, areas: [] },
    deadline: T('After SPM results — check JPA dates.', 'Selepas keputusan SPM — semak tarikh JPA.'),
    contact: { web: 'https://www.jpa.gov.my/' },
    source: src(MYGOV + ' — Penajaan dan Bantuan Kewangan', U_PENAJAAN)
  }),

  /* ================= Kerja ================= */

  R({
    id: 'my-gaji-minimum',
    name: T('National minimum wage: RM1,700 (RM2,000 from June 2027)', 'Gaji minimum kebangsaan: RM1,700 (RM2,000 mulai Jun 2027)'),
    hook: T('Is my pay too low?', 'Adakah gaji saya terlalu rendah?'),
    summary: T('In 2026 the minimum wage is RM1,700 a month for a full-time job. Budget 2027 raises it to RM2,000 a month from June 2027. Normal working hours are at most 45 a week.',
      'Pada 2026, gaji minimum ialah RM1,700 sebulan untuk kerja sepenuh masa. Belanjawan 2027 menaikkannya kepada RM2,000 sebulan mulai Jun 2027. Waktu kerja biasa paling lama 45 jam seminggu.'),
    cat: ['work', 'money'], kind: 'right', right: true,
    amount: T('RM1,700/month (2026); RM2,000/month from June 2027 (announced)', 'RM1,700 sebulan (2026); RM2,000 sebulan mulai Jun 2027 (diumumkan)'),
    who: T('Employees in Malaysia.', 'Pekerja di Malaysia.'),
    how: T('Check your pay slip. If you are paid less, or not paid on time, complain to the Labour Department (JTK) — online through the JTKSM e-complaint app.', 'Semak slip gaji kamu. Jika dibayar kurang, atau lewat, adukan kepada Jabatan Tenaga Kerja (JTK) — dalam talian melalui aplikasi eAduan JTKSM.'),
    where: T('Labour Department (Jabatan Tenaga Kerja) — Peninsula, Sabah or Sarawak', 'Jabatan Tenaga Kerja — Semenanjung, Sabah atau Sarawak'),
    docs: [T('Pay slips, offer letter, messages with your boss', 'Slip gaji, surat tawaran, mesej dengan majikan')],
    ask: [T('My employer pays me less than the minimum wage. How do I make a complaint?', 'Majikan saya bayar kurang daripada gaji minimum. Bagaimana saya buat aduan?')],
    caution: T('Budget 2027 says small businesses with yearly sales under RM50 million may be exempt from the June 2027 rise (news reports) — check the final Minimum Wages Order.', 'Laporan berita menyebut PMKS dengan jualan tahunan bawah RM50 juta mungkin dikecualikan daripada kenaikan Jun 2027 — semak Perintah Gaji Minimum yang muktamad.'),
    supporter: T('Employment Act 1955 (amended 2022): normal hours ≤45/week; annual leave 8/12/16 days; sick leave 14/18/22 days; hospitalisation 60 days. Sabah/Sarawak: Labour Ordinances. Minimum wage RM1,700 (cited as MySTEP floor, malaysia.gov.my 2026); Budget 2027 (Oct 2026): RM2,000 from June 2027.',
      'Akta Kerja 1955 (pindaan 2022): waktu kerja ≤45 jam seminggu; cuti tahunan 8/12/16 hari; cuti sakit 14/18/22 hari; hospital 60 hari. Sabah/Sarawak: Ordinan Buruh. Gaji minimum RM1,700 (malaysia.gov.my 2026); Belanjawan 2027 (Okt 2026): RM2,000 mulai Jun 2027.'),
    effort: 'low',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['work'], care: CARE_ALL, careOnly: false, age: { min: 16, max: 30 }, areas: [] },
    contact: { web: 'https://www.malaysia.gov.my/my/categories/kerjaya/hak-dan-manfaat-pekerja/aplikasi-eaduan-jtksm' },
    source: src('Utusan Malaysia — Intipati Belanjawan 2027 (Oct 2026)', U_BUDGET27),
    sources2: [{ org: MYGOV + ' — Hak dan Manfaat Pekerja', url: U_HAK }, { org: MYGOV + ' — Program MySTEP (min. RM1,700)', url: MG + 'kerjaya/meningkatkan-kebolehpasaran/program-mystep' }]
  }),

  R({
    id: 'my-kwsp',
    name: T('EPF (KWSP) savings: your right when you work', 'Caruman KWSP: hak kamu apabila bekerja'),
    hook: T('My boss says EPF is not needed', 'Majikan kata tak perlu KWSP'),
    summary: T('When you work for a private employer, 11% of your pay goes into your EPF account and your employer adds 13% (12% if you earn over RM5,000). Part of it can be taken out for housing, education or health.',
      'Apabila bekerja dengan majikan swasta, 11% gaji kamu masuk ke akaun KWSP dan majikan menambah 13% (12% jika gaji lebih RM5,000). Sebahagian boleh dikeluarkan untuk rumah, pendidikan atau kesihatan.'),
    cat: ['work', 'money'], kind: 'right', right: true,
    amount: T('Employee 11%; employer 13% (wage ≤ RM5,000) or 12%', 'Pekerja 11%; majikan 13% (gaji ≤ RM5,000) atau 12%'),
    who: T('Employees in the private sector (and some public bodies).', 'Pekerja sektor swasta (dan sebahagian sektor awam).'),
    how: T('Your employer registers you and deducts it every month. Check your statement in the KWSP i-Akaun app. If nothing goes in, tell KWSP.', 'Majikan mendaftarkan kamu dan memotong caruman setiap bulan. Semak penyata di aplikasi KWSP i-Akaun. Jika tiada caruman masuk, laporkan kepada KWSP.'),
    where: T('KWSP branches or the KWSP i-Akaun app', 'Cawangan KWSP atau aplikasi KWSP i-Akaun'),
    docs: [T('MyKad', 'MyKad')],
    ask: [T('My employer has not paid my EPF contributions. How do I report it?', 'Majikan saya tidak membayar caruman KWSP. Bagaimana saya melaporkannya?')],
    caution: T('Budget 2027 proposes that every citizen is registered with KWSP automatically at 18.', 'Belanjawan 2027 mencadangkan setiap warganegara didaftarkan secara automatik sebagai ahli KWSP pada umur 18.'),
    supporter: T('EPF Act 1991. Rates per malaysia.gov.my (2026): employer 13% (≤RM5,000) / 12% (>RM5,000), employee 11%. Accounts: Persaraan 75% (withdraw at 55), Sejahtera 15% (housing, critical illness, education etc.), Fleksibel 10%. Budget 2027: automatic membership at 18; gig-worker matching up to RM600/yr.',
      'Akta KWSP 1991. Kadar menurut malaysia.gov.my (2026): majikan 13% (≤RM5,000) / 12% (>RM5,000), pekerja 11%. Akaun: Persaraan 75% (keluar pada 55), Sejahtera 15% (rumah, sakit kritikal, pendidikan dll.), Fleksibel 10%. Belanjawan 2027: keahlian automatik pada umur 18; padanan pekerja gig sehingga RM600 setahun.'),
    effort: 'low',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['work'], care: CARE_ALL, careOnly: false, age: { min: 16, max: 30 }, areas: [] },
    contact: { web: 'https://www.kwsp.gov.my/' },
    source: src(MYGOV + ' — Hak dan Manfaat Pekerja (KWSP)', U_HAK),
    sources2: [{ org: 'Utusan Malaysia — Intipati Belanjawan 2027', url: U_BUDGET27 }]
  }),

  R({
    id: 'my-perkeso',
    name: T('SOCSO (PERKESO) protection at work', 'Perlindungan PERKESO di tempat kerja'),
    hook: T('What if I get hurt at work or on the way?', 'Bagaimana jika saya cedera semasa kerja atau dalam perjalanan?'),
    summary: T('Your employer must register you with PERKESO within 30 days. It pays if you are injured at work or travelling to or from work, become unable to work, or lose your job.',
      'Majikan wajib mendaftarkan kamu dengan PERKESO dalam 30 hari. PERKESO membayar jika kamu cedera semasa kerja atau dalam perjalanan ke/dari tempat kerja, hilang upaya, atau hilang pekerjaan.'),
    cat: ['work'], kind: 'right', right: true,
    who: T('Employees (Lindung Pekerja); self-employed people and gig riders can join Lindung Kendiri.', 'Pekerja (Lindung Pekerja); pekerja sendiri dan penghantar gig boleh menyertai Lindung Kendiri.'),
    how: T('Ask your employer for your PERKESO registration. After an accident, report it to your employer and PERKESO quickly.', 'Tanya majikan tentang pendaftaran PERKESO kamu. Selepas kemalangan, laporkan kepada majikan dan PERKESO segera.'),
    where: T('PERKESO offices', 'Pejabat PERKESO'),
    docs: [T('MyKad', 'MyKad')],
    ask: [T('Am I registered with PERKESO? Can I see my contribution record?', 'Adakah saya didaftarkan dengan PERKESO? Boleh saya lihat rekod caruman?')],
    supporter: T('Employees\' Social Security Act 1969 (Lindung Pekerja), Self-Employment Social Security Act 2017 (Lindung Kendiri), Employment Insurance System Act 2017 (Lindung Kerjaya), Housewives\' Social Security Act 2022 (Lindung Kasih). Registration within 30 days of employment. Budget 2027: 35% matching for e-hailing/p-hailing, 70% for 200,000 self-employed.',
      'Akta Keselamatan Sosial Pekerja 1969 (Lindung Pekerja), Akta Keselamatan Sosial Pekerjaan Sendiri 2017 (Lindung Kendiri), Akta Sistem Insurans Pekerjaan 2017 (Lindung Kerjaya), Akta Keselamatan Sosial Suri Rumah 2022 (Lindung Kasih). Daftar dalam 30 hari. Belanjawan 2027: padanan 35% e-hailing/p-hailing, 70% untuk 200,000 pekerja sendiri.'),
    effort: 'low',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['work'], care: CARE_ALL, careOnly: false, age: { min: 16, max: 30 }, areas: [] },
    contact: { web: 'https://www.perkeso.gov.my/' },
    source: src(MYGOV + ' — Hak dan Manfaat Pekerja (PERKESO)', U_HAK)
  }),

  R({
    id: 'my-sip-hilang-kerja',
    name: T('Lost your job? Employment Insurance (SIP / Lindung Kerjaya)', 'Hilang kerja? Sistem Insurans Pekerjaan (SIP / Lindung Kerjaya)'),
    hook: T('I was let go from my job', 'Saya diberhentikan kerja'),
    summary: T('If you lose your job (not because you resigned or were fired for misconduct), PERKESO\'s SIP pays a job-search allowance for 3–6 months and helps you find work and training.',
      'Jika kamu hilang kerja (bukan kerana berhenti sendiri atau dipecat kerana salah laku), SIP PERKESO membayar Elaun Mencari Pekerjaan selama 3–6 bulan dan membantu mencari kerja dan latihan.'),
    cat: ['work', 'money'], kind: 'grant', right: true,
    amount: T('Job-search allowance for 3–6 months; training allowance RM10–20 a day; training fees up to RM4,000', 'Elaun Mencari Pekerjaan 3–6 bulan; Elaun Latihan RM10–20 sehari; Fi Latihan sehingga RM4,000'),
    repay: 'none',
    who: T('Workers who paid SIP contributions and lost their job through retrenchment, closure, VSS/MSS or constructive dismissal.', 'Pekerja yang mencarum SIP dan hilang kerja kerana pemberhentian, penutupan, VSS/MSS atau pembuangan kerja secara konstruktif.'),
    how: T('Apply to PERKESO soon after you lose your job, and register on MYFutureJobs.', 'Mohon kepada PERKESO sebaik hilang kerja, dan daftar di MYFutureJobs.'),
    where: T('PERKESO office / MYFutureJobs', 'Pejabat PERKESO / MYFutureJobs'),
    docs: [T('MyKad, termination letter, pay slips', 'MyKad, surat penamatan, slip gaji')],
    ask: [T('I was retrenched. Can I claim the job-search allowance (Elaun Mencari Pekerjaan)?', 'Saya diberhentikan. Boleh saya tuntut Elaun Mencari Pekerjaan?')],
    caution: T('Not for people who resign or are dismissed for misconduct.', 'Tidak untuk mereka yang meletak jawatan sendiri atau dipecat kerana salah laku.'),
    supporter: T('Employment Insurance System Act 2017. Benefits: EMP (3–6 months), EPB, EBSA (25% early re-employment incentive), EL (RM10–20/day), FL (up to RM4,000 paid to provider). Excluded: misconduct, voluntary resignation, compulsory retirement.',
      'Akta Sistem Insurans Pekerjaan 2017. Faedah: EMP (3–6 bulan), EPB, EBSA (insentif 25%), EL (RM10–20 sehari), FL (sehingga RM4,000 kepada penyedia latihan). Tidak layak: salah laku, letak jawatan sukarela, persaraan wajib.'),
    effort: 'mid',
    for: { stages: ['left0', 'left1', 'nohs'], paths: ['work'], care: CARE_ALL, careOnly: false, age: { min: 18, max: 30 }, areas: [] },
    contact: { web: 'https://myfuturejobs.gov.my/' },
    source: src(MYGOV + ' — Bantuan Pekerjaan (SIP)', U_PEKERJAAN)
  }),

  R({
    id: 'my-myfuturejobs',
    name: T('MYFutureJobs: free national job portal and job centres', 'MYFutureJobs: portal kerja kebangsaan percuma'),
    hook: T('I need a job and do not know where to start', 'Saya perlukan kerja dan tak tahu mula di mana'),
    summary: T('PERKESO\'s free job portal: job search, career fairs, career advice and short training courses. There are sections for young people, women, OKU and people needing a second chance.',
      'Portal kerja percuma PERKESO: cari kerja, karnival kerjaya, khidmat kerjaya dan kursus latihan pendek. Ada bahagian untuk orang muda, wanita, OKU dan mereka yang perlukan peluang kedua.'),
    cat: ['work'], kind: 'service', right: false,
    who: T('Anyone looking for work in Malaysia.', 'Sesiapa yang mencari kerja di Malaysia.'),
    how: T('Create a profile on myfuturejobs.gov.my with your MyKad and upload a simple CV. Look for career fairs (Karnival Kerjaya) near you.', 'Buat profil di myfuturejobs.gov.my dengan MyKad dan muat naik CV ringkas. Cari Karnival Kerjaya berdekatan.'),
    where: T('Online, and PERKESO / MYFutureJobs career centres', 'Dalam talian, dan pusat kerjaya PERKESO / MYFutureJobs'),
    docs: [T('MyKad', 'MyKad'), T('CV (they can help you write one)', 'CV (mereka boleh bantu menulisnya)')],
    ask: [T('I am looking for my first job. Can a career officer help me with my CV?', 'Saya mencari kerja pertama. Boleh pegawai kerjaya bantu CV saya?')],
    supporter: T('MYFutureJobs (PERKESO): job matching, career fairs, MYCEC, "Peluang Kedua", training programmes; SIP recipients get up to RM20/day training allowance. MySTEP short-term contracts (1–12 months, 18+, min. RM1,700) are also listed via malaysia.gov.my.',
      'MYFutureJobs (PERKESO): padanan kerja, karnival kerjaya, MYCEC, "Peluang Kedua", program latihan; penerima SIP dapat elaun latihan sehingga RM20 sehari. Kontrak jangka pendek MySTEP (1–12 bulan, 18+, minimum RM1,700).'),
    effort: 'low',
    for: { stages: ['hs3', 'left0', 'left1', 'nohs'], paths: ['work', 'unsure'], care: CARE_ALL, careOnly: false, age: { min: 16, max: 30 }, areas: [] },
    deadline: ANYTIME,
    contact: { web: 'https://myfuturejobs.gov.my/' },
    source: src('MYFutureJobs (PERKESO)', 'https://myfuturejobs.gov.my/bm/laman-utama-pencari-kerja/'),
    sources2: [{ org: MYGOV + ' — Program Latihan MyFutureJobs', url: MG + 'kerjaya/meningkatkan-kebolehpasaran/program-latihan-myfuturejobs-' }]
  }),

  R({
    id: 'my-mystep',
    name: T('MySTEP short-term jobs in government and GLCs', 'MySTEP: kerja kontrak jangka pendek'),
    hook: T('I need work experience on my CV', 'Saya perlukan pengalaman kerja dalam CV'),
    summary: T('Contract jobs of 1 to 12 months in ministries, agencies and government-linked companies, for Malaysians aged 18+ with SPM, STPM, diploma or degree. Pay is at least RM1,700.',
      'Kerja kontrak 1 hingga 12 bulan di kementerian, agensi dan GLC, untuk warganegara 18 tahun ke atas dengan SPM, STPM, diploma atau ijazah. Gaji sekurang-kurangnya RM1,700.'),
    cat: ['work'], kind: 'service', right: false,
    amount: T('Minimum RM1,700/month', 'Minimum RM1,700 sebulan'),
    who: T('Malaysians aged 18+ with SPM or higher.', 'Warganegara 18 tahun ke atas dengan SPM atau lebih tinggi.'),
    how: T('Look for MySTEP vacancies (listed on MYFutureJobs) and apply online.', 'Cari kekosongan MySTEP (disenaraikan di MYFutureJobs) dan mohon dalam talian.'),
    where: T('Online', 'Dalam talian'),
    docs: [T('MyKad, SPM certificate, CV', 'MyKad, sijil SPM, CV')],
    ask: [T('How long is the contract, and is there a chance to stay on?', 'Berapa lama kontrak, dan ada peluang diserap?')],
    supporter: T('MySTEP per malaysia.gov.my (updated 13/3/2026): 1–12 months; citizens 18+; SPM/Diploma/STPM/degree; salary per offer, minimum RM1,700.',
      'MySTEP menurut malaysia.gov.my (dikemaskini 13/3/2026): 1–12 bulan; warganegara 18+; SPM/Diploma/STPM/Ijazah; gaji ikut tawaran, minimum RM1,700.'),
    effort: 'mid',
    for: { stages: ['left0', 'left1', 'nohs'], paths: ['work', 'unsure'], care: CARE_ALL, careOnly: false, age: { min: 18, max: 30 }, areas: [] },
    contact: { web: 'https://myfuturejobs.gov.my/' },
    source: src(MYGOV + ' — Program MySTEP (updated 13/3/2026)', MG + 'kerjaya/meningkatkan-kebolehpasaran/program-mystep')
  }),

  /* ================= Undang-undang ================= */

  R({
    id: 'my-jbg-bantuan-guaman',
    name: T('Free or low-cost lawyer (Legal Aid Department, JBG)', 'Peguam percuma atau kos rendah (Jabatan Bantuan Guaman)'),
    hook: T('I have a legal problem and cannot pay a lawyer', 'Saya ada masalah undang-undang dan tidak mampu bayar peguam'),
    summary: T('JBG gives legal advice, lawyers for civil, syariah and criminal cases, and mediation. Registration costs RM10; if your yearly means are RM50,000 or less the help is in full. Child victims of sexual crime get a legal companion (pendamping guaman).',
      'JBG memberi nasihat guaman, peguam untuk kes sivil, syariah dan jenayah, serta pengantaraan. Fi pendaftaran RM10; jika sumber kewangan tahunan RM50,000 ke bawah, bantuan diberi penuh. Kanak-kanak mangsa jenayah seksual dapat pendamping guaman.'),
    cat: ['consult'], kind: 'consult', right: true,
    amount: T('RM10 registration fee (full aid if yearly means ≤ RM50,000)', 'Fi pendaftaran RM10 (bantuan penuh jika sumber kewangan tahunan ≤ RM50,000)'), repay: null,
    who: T('People on low and middle incomes (means test). Legal companion: Malaysian children under 18 who are victims of sexual crime.', 'Orang berpendapatan rendah dan sederhana (ujian kemampuan). Pendamping guaman: kanak-kanak warganegara bawah 18 tahun mangsa jenayah seksual.'),
    how: T('Do the online means test, then go to the nearest JBG office. They interview you and decide within about 3 days.', 'Buat ujian kemampuan dalam talian, kemudian pergi ke pejabat JBG terdekat. Mereka akan menemu duga dan memutuskan dalam kira-kira 3 hari.'),
    where: T('JBG office in your state (see the state listings)', 'Pejabat JBG di negeri kamu (lihat senarai negeri)'),
    docs: [T('MyKad', 'MyKad'), T('Any papers about your case (letters, summons, police report)', 'Dokumen berkaitan kes (surat, saman, laporan polis)'), T('Statutory declaration form (given at JBG)', 'Borang akuan berkanun (diberi di JBG)')],
    ask: [T('I need legal advice (khidmat nasihat guaman). Am I eligible for bantuan guaman?', 'Saya perlukan khidmat nasihat guaman. Adakah saya layak bantuan guaman?')],
    supporter: T('Legal Aid Act 1971 [Act 26] (amended 2017). Legal Aid (Fees and Contributions) (Amendment) Regulations 2023 [P.U.(A) 129/2023]: full aid ≤ RM50,000 annual means; partial RM50,001–70,000; > RM70,000 partial with Minister\'s approval. Process: form + statutory declaration → means test → interview → decision (≤3 days) → RM10 fee. Pendamping guaman: citizen child, sexual-offence victim, under 18 when proceedings start.',
      'Akta Bantuan Guaman 1971 [Akta 26] (pindaan 2017). Peraturan-Peraturan Bantuan Guaman (Fi dan Sumbangan) (Pindaan) 2023 [P.U.(A) 129/2023]: bantuan penuh ≤ RM50,000 setahun; separa RM50,001–70,000; > RM70,000 separa dengan kelulusan YBM. Proses: borang + akuan berkanun → ujian kemampuan → temu duga → keputusan (≤3 hari) → fi RM10. Pendamping guaman: kanak-kanak warganegara, mangsa kesalahan seksual, bawah 18 tahun semasa prosiding bermula.'),
    effort: 'mid',
    for: { stages: ALL_STAGES, paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 30 }, areas: [] },
    deadline: ANYTIME,
    contact: { phone: '03-8885 1827', phoneLabel: T('JBG head office (civil); 03-8885 1826 syariah', 'Ibu pejabat JBG (sivil); 03-8885 1826 syariah'), web: 'https://aplikasi.jbg.gov.my/means_test/' },
    source: src(MYGOV + ' — Bantuan Guaman (updated 8/9/2026)', U_GUAMAN),
    sources2: [{ org: 'Jabatan Bantuan Guaman — Tatacara Mendapatkan Bantuan Guaman', url: 'https://www.jbg.gov.my/index.php/ms-my/info-jbg/bantuan-guaman/tatacara-mendapatkan-bantuan-guaman' }]
  }),

  /* ================= Kesihatan ================= */

  R({
    id: 'my-klinik-kesihatan',
    name: T('Government clinics and hospitals: RM1 a visit', 'Klinik dan hospital kerajaan: RM1 satu lawatan'),
    hook: T('I am sick but have no money for a doctor', 'Saya sakit tetapi tiada duit untuk jumpa doktor'),
    summary: T('At government clinics (Klinik Kesihatan) and hospital outpatient departments, a visit costs RM1 for Malaysians, including tests and medicine. Students with a school letter (21 and under), OKU and welfare clients are free at many hospitals.',
      'Di Klinik Kesihatan dan jabatan pesakit luar hospital kerajaan, satu lawatan hanya RM1 untuk warganegara, termasuk ujian dan ubat. Pelajar dengan surat sekolah (21 tahun ke bawah), OKU dan penerima kebajikan percuma di banyak hospital.'),
    cat: ['consult'], kind: 'service', right: true,
    amount: T('RM1 per outpatient visit; specialist follow-up RM5; first specialist visit on referral free', 'RM1 setiap lawatan pesakit luar; susulan pakar RM5; lawatan pertama pakar atas rujukan percuma'),
    who: T('Malaysian citizens.', 'Warganegara Malaysia.'),
    how: T('Walk in to a Klinik Kesihatan with your MyKad/MyKid. If you are still at school, bring a letter from your school; if you are a JKM client, say so.', 'Datang ke Klinik Kesihatan dengan MyKad/MyKid. Jika masih bersekolah, bawa surat sekolah; jika kamu penerima JKM, beritahu.'),
    where: T('Any Klinik Kesihatan or government hospital (list on moh.gov.my)', 'Mana-mana Klinik Kesihatan atau hospital kerajaan (senarai di moh.gov.my)'),
    docs: [T('MyKad or MyKid / birth certificate', 'MyKad atau MyKid / sijil kelahiran'), T('School letter (surat akuan sekolah), Kad OKU, or JKM letter if you have one', 'Surat akuan sekolah, Kad OKU, atau surat JKM jika ada')],
    ask: [T('I am a student / under JKM care. Is the registration fee waived?', 'Saya pelajar / di bawah jagaan JKM. Adakah caj pendaftaran dikecualikan?')],
    caution: T('The free categories are from one hospital\'s published list (Hospital Permai, Johor Bahru); ask at your clinic.', 'Kategori percuma diambil daripada senarai satu hospital (Hospital Permai, Johor Bahru); tanya di klinik kamu.'),
    supporter: T('Fees (Medical) Order 1982 (as amended): citizen outpatient RM1 per visit at general/district hospitals and polyclinics (incl. investigations); specialist: first visit on government referral free, RM5 follow-up; third-class ward free/low. Exemptions listed by Hospital Permai JB (2024): citizens 60+, children with school letter (≤21), government staff, OKU and "kebajikan", blood donors.',
      'Perintah Fi (Perubatan) 1982 (dipinda): pesakit luar warganegara RM1 setiap lawatan di hospital dan poliklinik (termasuk siasatan); pakar: lawatan pertama atas rujukan kerajaan percuma, susulan RM5. Pengecualian menurut Hospital Permai JB (2024): warga 60+, kanak-kanak dengan surat sekolah (≤21), kakitangan kerajaan, OKU dan kebajikan, penderma darah.'),
    effort: 'low',
    for: { stages: ALL_STAGES, paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 30 }, areas: [] },
    contact: { web: 'https://www.moh.gov.my/fasiliti-kesihatan/klinik-kesihatan/johor' },
    source: src('Jabatan Kesihatan Negeri Pahang — Caj Rawatan', 'https://jknpahang.moh.gov.my/index.php/informasi2/caj-rawatan?showall=1'),
    sources2: [{ org: 'Hospital Permai Johor Bahru (KKM) — Caj Bayaran 2024', url: 'https://jknjohor.moh.gov.my/hpermai/wp-content/uploads/2024/02/Caj-Bayaran-2024-1.pdf' },
      { org: MYGOV + ' — Fasiliti Kesihatan Kerajaan', url: MG + 'kesihatan/fasiliti-dan-kemudahan-kesihatan/fasiliti-kesihatan-kerajaan' }]
  }),

  R({
    id: 'my-kesihatan-remaja-kafeteen',
    name: T('Youth health services and KafeTEEN centres', 'Perkhidmatan kesihatan remaja dan pusat KafeTEEN'),
    hook: T('I have questions about my body, sex or my feelings and no one to ask', 'Saya ada soalan tentang badan, seks atau perasaan dan tiada siapa untuk ditanya'),
    summary: T('Government clinics give youth health services: check-ups, counselling and help with mental health and sexual and reproductive health. LPPKN\'s KafeTEEN centres teach young people about reproductive health in a friendly way.',
      'Klinik kerajaan memberi perkhidmatan kesihatan remaja: saringan, kaunseling dan bantuan kesihatan mental serta kesihatan seksual dan reproduktif. Pusat KafeTEEN LPPKN mendidik remaja tentang kesihatan reproduktif dengan cara mesra.'),
    cat: ['consult'], kind: 'service', right: false,
    who: T('Young people aged about 10–19 (youth services); KafeTEEN for teenagers.', 'Remaja berumur sekitar 10–19 tahun (perkhidmatan remaja); KafeTEEN untuk remaja.'),
    how: T('Ask at the counter of a Klinik Kesihatan for the youth health service (perkhidmatan kesihatan remaja), or visit a KafeTEEN centre.', 'Tanya di kaunter Klinik Kesihatan untuk perkhidmatan kesihatan remaja, atau kunjungi pusat KafeTEEN.'),
    where: T('Klinik Kesihatan; KafeTEEN (LPPKN)', 'Klinik Kesihatan; KafeTEEN (LPPKN)'),
    ask: [T('Can I talk to someone privately about my health?', 'Boleh saya bercakap secara peribadi tentang kesihatan saya?')],
    supporter: T('KKM adolescent health: 5 scopes (nutrition, mental, sexual & reproductive, risk behaviour, physical); services incl. screening, treatment, counselling, referral, PROSTAR, school health. KafeTEEN (KPWKM/LPPKN). For crisis: Talian HEAL 15555.',
      'Kesihatan remaja KKM: 5 skop (pemakanan, mental, seksual & reproduktif, tingkah laku berisiko, fizikal); saringan, rawatan, kaunseling, rujukan, PROSTAR, kesihatan sekolah. KafeTEEN (KPWKM/LPPKN). Krisis: Talian HEAL 15555.'),
    effort: 'low',
    for: { stages: ['jhs12', 'jhs3', 'hs12', 'hs3', 'left0', 'nohs'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 19 }, areas: [] },
    contact: { web: MG + 'kesihatan/kesihatan-remaja' },
    source: src(MYGOV + ' — Kesihatan Remaja', MG + 'kesihatan/kesihatan-remaja')
  }),

  R({
    id: 'my-skim-perubatan-madani',
    name: T('Skim Perubatan MADANI: free minor treatment at private clinics', 'Skim Perubatan MADANI: rawatan sakit ringan di klinik swasta'),
    hook: T('The government clinic is far and I have a fever', 'Klinik kerajaan jauh dan saya demam'),
    summary: T('STR recipients in 10 districts can get treatment for minor illness at registered private clinics, paid by the government: RM75 a year for a single person.',
      'Penerima STR di 10 daerah boleh mendapat rawatan sakit ringan di klinik panel swasta, dibayar kerajaan: RM75 setahun untuk bujang.'),
    cat: ['consult', 'money'], kind: 'grant', right: false,
    amount: T('Single RM75; household RM250 (per year)', 'Bujang RM75; isi rumah RM250 (setahun)'), repay: 'none',
    who: T('STR recipients (automatic) in KL, Gombak, Hulu Langat, Petaling, Klang, Johor Bahru, Kinta, Timur Laut (Penang), Kota Kinabalu and Kuching.', 'Penerima STR (automatik) di KL, Gombak, Hulu Langat, Petaling, Klang, Johor Bahru, Kinta, Timur Laut (P. Pinang), Kota Kinabalu dan Kuching.'),
    how: T('Check eligibility in the MySejahtera app, then go to a panel clinic with your MyKad.', 'Semak kelayakan di aplikasi MySejahtera, kemudian pergi ke klinik panel dengan MyKad.'),
    where: T('Registered panel clinics in the 10 districts', 'Klinik panel berdaftar di 10 daerah'),
    docs: [T('MyKad', 'MyKad')],
    ask: [T('Is this clinic on the Skim Perubatan MADANI panel?', 'Adakah klinik ini panel Skim Perubatan MADANI?')],
    supporter: T('KKM Skim Perubatan MADANI: minor illnesses (fever, diarrhoea, sprains, headache, minor trauma); automatic for STR recipients; must declare no duplicate benefit. Amounts: household RM250, elderly single RM125, single RM75.',
      'Skim Perubatan MADANI KKM: sakit ringan (demam, cirit-birit, terseliuh, sakit kepala, trauma ringan); automatik untuk penerima STR; wajib isytihar tiada manfaat bertindih. Jumlah: isi rumah RM250, warga emas bujang RM125, bujang RM75.'),
    effort: 'low',
    for: { stages: ['left1', 'nohs'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 21, max: 30 }, areas: ['14', '10', '01', '08', '07', '12', '13'] },
    contact: { web: MG + 'bantuan-kebajikan--kemudahan/bantuan-kesihatan/skim-perubatan-madani' },
    source: src(MYGOV + ' — Bantuan Kesihatan', MG + 'bantuan-kebajikan--kemudahan/bantuan-kesihatan')
  }),

  /* ================= Rumah ================= */

  R({
    id: 'my-ppr',
    name: T('Low-cost public rental flats (PPR)', 'Program Perumahan Rakyat (PPR) disewa'),
    hook: T('I need a cheap place to live', 'Saya perlukan tempat tinggal yang murah'),
    summary: T('PPR flats from the housing ministry (KPKT) rent for RM124 a month: 3 bedrooms, 700 sq ft. For Malaysians aged 18+ with household income up to RM3,000 who own no house.',
      'Rumah PPR daripada KPKT disewa RM124 sebulan: 3 bilik, 700 kaki persegi. Untuk warganegara 18 tahun ke atas dengan pendapatan isi rumah tidak melebihi RM3,000 dan belum memiliki rumah.'),
    cat: ['housing'], kind: 'housing', right: false,
    amount: T('Rent RM124/month', 'Sewa RM124 sebulan'),
    who: T('Malaysians aged 18+, household income ≤ RM3,000/month, no house of their own, living in the area applied for.', 'Warganegara 18 tahun ke atas, pendapatan isi rumah ≤ RM3,000 sebulan, belum memiliki rumah, menetap di kawasan permohonan.'),
    how: T('Search projects on the TEDUH portal and apply through KPKT or your local authority. Waiting lists can be long.', 'Cari projek di portal TEDUH dan mohon melalui KPKT atau pihak berkuasa tempatan. Senarai menunggu boleh panjang.'),
    where: T('KPKT / local council; TEDUH portal', 'KPKT / PBT; portal TEDUH'),
    docs: [T('MyKad, proof of income', 'MyKad, bukti pendapatan')],
    ask: [T('I am a young adult leaving care with a low income. Can I apply for PPR on my own?', 'Saya orang muda yang baru keluar dari jagaan dan berpendapatan rendah. Boleh saya mohon PPR sendiri?')],
    caution: T('Many PPR projects give priority to families. Apply early and keep your details updated.', 'Banyak projek PPR mengutamakan keluarga. Mohon awal dan kemas kini maklumat.'),
    supporter: T('KPKT PPR: PPR Disewa RM124/month; PPR Dimiliki RM35,000–42,000/unit. 700 sq ft, 3 bedrooms. Criteria: citizen, 18+, household ≤ RM3,000/month, no house, resident in area. TEDUH portal lists PPR, RMR, RMM, PPAM.',
      'PPR KPKT: PPR Disewa RM124 sebulan; PPR Dimiliki RM35,000–42,000 seunit. 700 kp, 3 bilik. Syarat: warganegara, 18+, isi rumah ≤ RM3,000, tiada rumah, menetap di kawasan. Portal TEDUH: PPR, RMR, RMM, PPAM.'),
    effort: 'high',
    for: { stages: ['left0', 'left1', 'nohs'], paths: [], care: CARE_ALL, careOnly: false, age: { min: 18, max: 30 }, areas: [] },
    contact: { web: MG + 'bantuan-kebajikan--kemudahan/bantuan-perumahan/portal-teduh' },
    source: src(MYGOV + ' — Bantuan Perumahan (PPR)', MG + 'bantuan-kebajikan--kemudahan/bantuan-perumahan')
  }),

  R({
    id: 'my-zakat-asnaf',
    name: T('Zakat aid for Muslims in need (asnaf)', 'Bantuan zakat untuk orang Islam yang memerlukan (asnaf)'),
    hook: T('I am Muslim and need help with school fees, rent or daily costs', 'Saya beragama Islam dan perlukan bantuan yuran, sewa atau belanja harian'),
    summary: T('Each state\'s Islamic council or zakat centre helps poor Muslims (fakir and miskin) with monthly money, school and university costs, rent, medical and emergency help.',
      'Majlis Agama Islam atau pusat zakat setiap negeri membantu orang Islam yang fakir dan miskin dengan wang bulanan, bantuan sekolah dan IPT, sewa rumah, perubatan dan kecemasan.'),
    cat: ['money', 'education', 'housing'], kind: 'grant', right: false, repay: 'none',
    who: T('Muslims who fit an asnaf group, mainly fakir and miskin. Rules differ by state.', 'Orang Islam dalam golongan asnaf, terutamanya fakir dan miskin. Syarat berbeza ikut negeri.'),
    how: T('Go to your state zakat office or a mobile counter, or apply online on your state zakat portal.', 'Pergi ke pejabat zakat negeri atau kaunter bergerak, atau mohon dalam talian di portal zakat negeri.'),
    where: T('Zakat agency of your state (MAIWP, LZS Selangor, MAIJ, Zakat Pulau Pinang, Lembaga Zakat Kedah, MUIS Sabah, Tabung Baitulmal Sarawak etc.)', 'Agensi zakat negeri kamu (MAIWP, LZS, MAIJ, Zakat Pulau Pinang, Lembaga Zakat Kedah, MUIS Sabah, Tabung Baitulmal Sarawak dll.)'),
    docs: [T('Copy of MyKad, proof of income, utility bills (as asked by your state)', 'Salinan MyKad, bukti pendapatan, bil utiliti (ikut keperluan negeri)')],
    ask: [T('I am an orphan / I left a care home. Which zakat aid can I apply for (education, rent, monthly)?', 'Saya anak yatim / baru keluar dari rumah jagaan. Bantuan zakat mana yang boleh saya mohon (pendidikan, sewa, bulanan)?')],
    supporter: T('Zakat is administered by State Islamic Religious Councils (MAIN). 8 asnaf: fakir, miskin, amil, muallaf, riqab, gharimin, fisabilillah, ibnu sabil. Aid may cover monthly allowance, school & IPT aid, rent, medical, emergency, business capital.',
      'Zakat ditadbir oleh Majlis Agama Islam Negeri (MAIN). 8 asnaf: fakir, miskin, amil, muallaf, riqab, gharimin, fisabilillah, ibnu sabil. Bantuan termasuk elaun bulanan, persekolahan & IPT, sewa, perubatan, kecemasan, modal perniagaan.'),
    effort: 'mid',
    for: { stages: ALL_STAGES, paths: [], care: CARE_ALL, careOnly: false, age: { min: 12, max: 30 }, areas: [] },
    deadline: ANYTIME,
    contact: { web: MG + 'bantuan-kebajikan--kemudahan/bantuan-zakat' },
    source: src(MYGOV + ' — Bantuan Zakat', MG + 'bantuan-kebajikan--kemudahan/bantuan-zakat')
  })

  );
})();
