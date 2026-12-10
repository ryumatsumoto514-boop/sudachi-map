/* 巣立ちマップ v4 — js/views/about.js (HOME; v7 area section: SYSTEM)
   About (#/about): who makes this, 中学生のみなさんへ, まなぶ, listing standards, how info is checked,
   privacy, disclaimer, contact, map data and credits. VISUAL-SPEC §7.11.
   v5 (SPEC-v5 Part B: fewer words on screen, full detail kept): h1 (rises) + a one-line lead, the `about-team`
   illustration, a 2×2 numbers grid (num-xl, rolling like a station board), the 最終確認 date, then the contents
   as numbered ruled rows. Every section = its head + ONE short lead line + the structured part (lists, steps,
   facts as tags) + the long explanation folded behind 「くわしく」 (<details>, so it opens with no JS and is found
   by in-page search). Safety lines (erase, shared device, すぐ閉じる, 110/119) are never folded.
   The page ends with the full lockup, whose green line draws once — the same signature as home's colophon.
   First screen first (MOTION-SPEC §6 rule 4): the sections render after the transition, into the same place.
   Fully bilingual. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.views = SM.views || {};

  function t(k, v) { return SM.t ? SM.t(k, v) : k; }
  function esc(s) { return SM.esc ? SM.esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L(o) { return SM.L ? SM.L(o) : (o && (o.ms || o.en)) || o || ''; }
  function ic(n, c) { return SM.icon ? SM.icon(n, c) : ''; }
  function en() { try { return SM.lang() === 'en'; } catch (e) { return false; } }
  function arrow(dir) {
    if (SM.ui && SM.ui.arrow) return SM.ui.arrow(dir);
    return '<span class="arrow" aria-hidden="true">' + ({ d: '↓', l: '←' }[dir] || '→') + '</span>';
  }
  function reduced() { try { return !!(SM.motion && SM.motion.reduced && SM.motion.reduced()); } catch (e) { return false; } }
  function illus(name, o) {
    try { return SM.illus && SM.illus.has && SM.illus.has(name) ? SM.illus(name, o) : ''; } catch (e) { return ''; }
  }

  var SITE = 'https://www.economixjp.org/';
  var MAPLIBRE_URL = 'https://github.com/maplibre/maplibre-gl-js';

  SM.strings && SM.strings({
    'about.title': { en: 'About', ms: 'Tentang' },
    'about.h1': { en: 'About Leaving the Nest Map', ms: 'Tentang Peta Keluar Sarang' },
    'about.lead': { en: 'Who makes this guide, and how we choose what goes in it.', ms: 'Siapa yang membuat panduan ini, dan bagaimana kami memilih isinya.' },
    'about.indep': { en: 'This is an independent guide. It is not a government service, and it is not run by any children’s home, care centre or organisation.', ms: 'Ini panduan bebas. Ia bukan perkhidmatan kerajaan, dan tidak dikendalikan oleh mana-mana rumah kanak-kanak, pusat jagaan atau pertubuhan.' },
    'about.toc': { en: 'On this page', ms: 'Dalam halaman ini' },
    'about.more': { en: 'More', ms: 'Lagi' },
    'about.nav.who': { en: 'Who we are', ms: 'Siapa kami' },
    'about.nav.junior': { en: 'For younger readers', ms: 'Untuk pembaca lebih muda' },
    'about.nav.learn': { en: 'Learn — money basics', ms: 'Belajar — asas wang' },
    'about.nav.rules': { en: 'What we list', ms: 'Apa yang kami senaraikan' },
    'about.nav.area': { en: 'Where it covers', ms: 'Liputan' },
    'about.nav.check': { en: 'Sources and checking', ms: 'Sumber dan semakan' },
    'about.nav.privacy': { en: 'Privacy', ms: 'Privasi' },
    'about.nav.disclaimer': { en: 'Disclaimer', ms: 'Penafian' },
    'about.nav.contact': { en: 'Contact', ms: 'Hubungi' },
    'about.nav.credits': { en: 'Credits', ms: 'Penghargaan' },

    'about.statsLabel': { en: 'This guide in numbers', ms: 'Panduan ini dalam angka' },
    'about.stat.total': { en: 'Programs listed', ms: 'Bantuan disenaraikan' },
    'about.stat.free': { en: 'Never paid back', ms: 'Tidak perlu bayar balik' },
    'about.stat.pref': { en: 'Run by a state', ms: 'Oleh kerajaan negeri' },
    'about.stat.lessons': { en: 'Money lessons', ms: 'Pelajaran wang' },
    'about.stat.date': { en: 'Last checked', ms: 'Terakhir disemak' },
    'about.unit': { en: '', ms: '' },
    'about.unitLesson': { en: '', ms: '' },

    'about.who.h': { en: 'Who makes this', ms: 'Siapa yang membuat ini' },
    'about.who.lead': { en: 'Economix JP, a group of high-school students in Tokyo, Japan.', ms: 'Economix JP, kumpulan pelajar sekolah menengah atas di Tokyo, Jepun.' },
    'about.who.tags': { en: 'Run by students · Free, no ads · Mistakes fixed fast', ms: 'Dibuat oleh pelajar · Percuma, tiada iklan · Kesilapan dibaiki segera' },
    'about.who.p1': { en: 'Leaving the Nest Map is made by Economix JP, an organisation run by high-school students in Tokyo. Economix JP works to bring money knowledge (financial literacy) to young people.', ms: 'Peta Keluar Sarang dibuat oleh Economix JP, pertubuhan yang dijalankan oleh pelajar sekolah menengah atas di Tokyo. Economix JP berusaha membawa pengetahuan tentang wang (literasi kewangan) kepada orang muda.' },
    'about.who.p2': { en: 'We first made this map for young people leaving care in Japan. This Malaysia edition uses the same app, with every program, hotline and amount replaced by information we found on Malaysian official pages and on the sites of the organisations themselves.', ms: 'Kami mula-mula membuat peta ini untuk orang muda yang keluar dari jagaan di Jepun. Edisi Malaysia ini menggunakan aplikasi yang sama, tetapi setiap bantuan, talian dan jumlah wang diganti dengan maklumat yang kami jumpa di laman rasmi Malaysia dan di laman pertubuhan itu sendiri.' },
    'about.who.p3': { en: 'We are not social workers or lawyers. If we find a mistake, we fix it. Every program page shows its source and the date we checked it.', ms: 'Kami bukan pegawai kebajikan atau peguam. Jika kami jumpa kesilapan, kami baiki. Setiap halaman bantuan menunjukkan sumbernya dan tarikh kami menyemaknya.' },
    'about.who.link': { en: 'Economix JP website', ms: 'Laman web Economix JP' },

    'about.junior.h': { en: 'For younger readers', ms: 'Untuk pembaca lebih muda' },
    'about.junior.lead': { en: 'You can use this from Form 1. You will find:', ms: 'Kamu boleh guna ini dari Tingkatan 1. Di sini ada:' },
    'about.junior.note': { en: 'Pick your form in question 1: you then see only what fits your age.', ms: 'Pilih tingkatan kamu di soalan 1: kamu hanya akan nampak apa yang sesuai dengan umur kamu.' },
    'about.junior.p1': { en: 'If you live in a children’s home, a care centre or with a foster family and you are in Form 1–3, answer the questions to see the support you can use now, and what you will need for Form 4 and after.', ms: 'Jika kamu tinggal di rumah kanak-kanak, pusat jagaan atau dengan keluarga angkat dan berada di Tingkatan 1–3, jawab soalan-soalan untuk melihat bantuan yang boleh kamu guna sekarang, dan apa yang kamu perlukan untuk Tingkatan 4 dan seterusnya.' },
    'about.junior.l1': { en: 'Help with school costs and the move to Form 4', ms: 'Bantuan kos sekolah dan tahun peralihan ke Tingkatan 4' },
    'about.junior.l2': { en: 'Places to talk about bullying, school or home — Talian Kasih 15999 is free, day and night', ms: 'Tempat untuk bercerita tentang buli, sekolah atau rumah — Talian Kasih 15999 percuma, siang dan malam' },
    'about.junior.l3': { en: 'A to-do list for the year you start Form 4', ms: 'Senarai Tugas untuk tahun kamu masuk Tingkatan 4' },
    'about.junior.p2': { en: 'Things only for adults (for example loans) are hidden while you say you are 12–14.', ms: 'Perkara untuk orang dewasa sahaja (contohnya pinjaman) disembunyikan bila kamu pilih umur 12–14.' },
    'about.junior.btn': { en: 'Answer the questions', ms: 'Jawab soalan' },

    'about.learn.h': { en: 'Learn — money basics', ms: 'Belajar — asas wang' },
    'about.learn.lead': { en: 'Short money lessons, 2–3 minutes each, with quizzes and calculators.', ms: 'Pelajaran wang yang pendek, 2–3 minit setiap satu, dengan kuiz dan kalkulator.' },
    'about.learn.tags': { en: 'Grants vs loans · Interest · Take-home pay · Contracts · Rent', ms: 'Geran atau pinjaman · Faedah · Gaji bersih · Kontrak · Sewa' },
    'about.learn.p1': { en: 'Economix JP exists to bring money knowledge to young people. “Learn” explains, in short lessons, what is good to know before you leave: grants and loans, interest, take-home pay, contracts and rent.', ms: 'Economix JP wujud untuk membawa pengetahuan tentang wang kepada orang muda. “Belajar” menerangkan, dalam pelajaran pendek, apa yang baik untuk diketahui sebelum kamu keluar: geran dan pinjaman, faedah, gaji bersih, kontrak dan sewa.' },
    'about.learn.p2': { en: 'Numbers and rules in the lessons are checked on official pages, and each lesson lists its sources. Your progress is saved only on this device.', ms: 'Angka dan peraturan dalam pelajaran disemak di laman rasmi, dan setiap pelajaran menyenaraikan sumbernya. Kemajuan kamu disimpan dalam peranti ini sahaja.' },
    'about.learn.srcH': { en: 'Main sources for lessons', ms: 'Sumber utama pelajaran' },
    'about.learn.btn': { en: 'Open Learn', ms: 'Buka Belajar' },

    'about.rules.h': { en: 'What we list', ms: 'Apa yang kami senaraikan' },
    'about.rules.yesH': { en: 'We list', ms: 'Kami senaraikan' },
    'about.rules.y1': { en: '<b>Public programs and offices</b> of the federal government and the states', ms: '<b>Program dan pejabat kerajaan</b> peringkat Persekutuan dan negeri' },
    'about.rules.y2': { en: '<b>Free support from organisations that are active now</b> (NGOs, welfare homes, care centres, helplines)', ms: '<b>Bantuan percuma daripada pertubuhan yang masih aktif</b> (NGO, rumah kebajikan, pusat jagaan, talian bantuan)' },
    'about.rules.y3': { en: 'Only what we could confirm on an official page', ms: 'Hanya apa yang dapat kami sahkan di laman rasmi' },
    'about.rules.noH': { en: 'We never list', ms: 'Kami tidak pernah senaraikan' },
    'about.rules.n1': { en: '<b>Paid or for-profit services</b>: paid counselling, company or app loans, brokers', ms: '<b>Perkhidmatan berbayar atau untuk untung</b>: kaunseling berbayar, pinjaman syarikat atau aplikasi, ejen' },
    'about.rules.n2': { en: 'Ads. Nobody can pay to be shown higher', ms: 'Iklan. Tiada sesiapa boleh bayar untuk dipaparkan lebih tinggi' },
    'about.rules.n3': { en: 'Phone numbers, amounts or addresses we couldn’t confirm (we leave them blank)', ms: 'Nombor telefon, jumlah wang atau alamat yang tidak dapat kami sahkan (kami biarkan kosong)' },
    'about.rules.rightH': { en: 'The “Your right” mark', ms: 'Tanda “Hak kamu”' },
    'about.rules.right': { en: 'It is set by law: if you meet the conditions, you can ask for it. You don’t need to hold back.', ms: 'Ia ditetapkan oleh undang-undang: jika kamu memenuhi syarat, kamu boleh memintanya. Jangan segan.' },

    'about.area.h': { en: 'Where it covers', ms: 'Liputan' },
    'about.area.lead': { en: 'All of Malaysia: 13 states and 3 federal territories.', ms: 'Seluruh Malaysia: 13 negeri dan 3 Wilayah Persekutuan.' },
    'about.area.note': { en: 'Federal programs work everywhere. State programs are listed where we could confirm them; many states still have few.', ms: 'Program Persekutuan boleh digunakan di mana-mana. Program negeri disenaraikan bila dapat kami sahkan; banyak negeri masih sedikit.' },
    'about.area.all': { en: 'Federal & nationwide', ms: 'Persekutuan & seluruh negara' },
    'about.area.allSub': { en: 'Wherever you live', ms: 'Di mana sahaja kamu tinggal' },
    'about.area.label': { en: 'Programs per state', ms: 'Bantuan ikut negeri' },
    'about.area.p1': { en: 'Answer where you live in the questions and you see only what you can use there. Other spellings (for example Penang, KL, Malacca) find the state too.', ms: 'Jawab di mana kamu tinggal dalam soalan, dan kamu hanya nampak apa yang boleh digunakan di sana. Nama lain (contohnya Penang, KL, Malacca) juga boleh dicari.' },
    'about.area.p2': { en: 'Sabah and Sarawak have some of their own laws and welfare departments. We only list what we could confirm for that state.', ms: 'Sabah dan Sarawak ada sebahagian undang-undang dan jabatan kebajikan sendiri. Kami hanya senaraikan apa yang dapat kami sahkan untuk negeri itu.' },

    'about.check.h': { en: 'Sources and checking', ms: 'Sumber dan semakan' },
    'about.check.s1h': { en: 'We read the official page', ms: 'Kami baca laman rasmi' },
    'about.check.s2h': { en: 'We show the source and the date', ms: 'Kami tunjuk sumber dan tarikh' },
    'about.check.s3h': { en: 'We never fill a gap by guessing', ms: 'Kami tidak pernah meneka' },
    'about.check.s4h': { en: 'We fix mistakes', ms: 'Kami baiki kesilapan' },
    'about.check.s1': { en: '<b>We read the official page</b>: the law (acts on Malaysia’s official law website), the ministry, department or state portal, or the organisation’s own site — the exact page, not just a homepage.', ms: '<b>Kami baca laman rasmi</b>: undang-undang (akta di laman rasmi undang-undang Malaysia), portal kementerian, jabatan atau negeri, atau laman pertubuhan itu sendiri — halaman yang tepat, bukan sekadar laman utama.' },
    'about.check.s2': { en: '<b>We show the source and the date.</b> Every program and every hotline links to the page we read and says when we checked it.', ms: '<b>Kami tunjuk sumber dan tarikh.</b> Setiap bantuan dan setiap talian dipautkan ke halaman yang kami baca dan menyatakan bila kami menyemaknya.' },
    'about.check.s3': { en: '<b>We never fill a gap by guessing.</b> An amount, age limit or phone number we could not confirm is left out. An organisation we could not confirm as active in 2025–2026 is not listed.', ms: '<b>Kami tidak pernah meneka untuk mengisi tempat kosong.</b> Jumlah wang, had umur atau nombor telefon yang tidak dapat kami sahkan tidak dimasukkan. Pertubuhan yang tidak dapat kami sahkan masih aktif pada 2025–2026 tidak disenaraikan.' },
    'about.check.s4': { en: '<b>We fix mistakes.</b> Tell us through the Economix JP website.', ms: '<b>Kami baiki kesilapan.</b> Beritahu kami melalui laman web Economix JP.' },
    'about.check.srcH': { en: 'Main sources for programs', ms: 'Sumber utama bantuan' },
    'about.check.more': { en: '+{n} more', ms: '+{n} lagi' },

    'about.privacy.h': { en: 'Privacy', ms: 'Privasi' },
    'about.privacy.p1': { en: '<b>We never ask for your name, address or phone number.</b> There is no login.', ms: '<b>Kami tidak pernah meminta nama, alamat atau nombor telefon kamu.</b> Tiada log masuk.' },
    'about.privacy.p2': { en: '<b>Nothing you type is sent anywhere.</b> Your answers, saved items and lesson progress stay only on this device.', ms: '<b>Apa yang kamu taip tidak dihantar ke mana-mana.</b> Jawapan, simpanan dan kemajuan pelajaran kamu kekal dalam peranti ini sahaja.' },
    'about.privacy.p3': { en: 'There are no analytics or ad trackers. The fonts and the map are part of this site.', ms: 'Tiada alat analitik atau penjejak iklan. Fon dan peta adalah sebahagian daripada laman ini.' },
    'about.privacy.p4': { en: 'A link to an official page, WhatsApp or Google Maps opens only when you tap it. From then on, that site’s own rules apply.', ms: 'Pautan ke laman rasmi, WhatsApp atau Google Maps hanya dibuka bila kamu menekannya. Selepas itu, peraturan laman tersebut terpakai.' },
    'about.privacy.eraseH': { en: 'To erase your data', ms: 'Untuk memadam data kamu' },
    'about.privacy.erase': { en: 'Settings (top right) → “Erase everything on this device” deletes your answers, saved items, checks and lesson progress.', ms: 'Tetapan (atas kanan) → “Padam semua dalam peranti ini” memadam jawapan, simpanan, tanda selesai dan kemajuan pelajaran kamu.' },
    'about.privacy.shared': { en: 'If you used a shared phone or computer at a care centre or school, erase when you finish.', ms: 'Jika kamu guna telefon atau komputer bersama di pusat jagaan atau sekolah, padam selepas selesai.' },
    'about.privacy.exit': { en: 'If you don’t want someone to see this page, tap “Quick exit” at the top (or press Esc twice): it switches to a weather search at once.', ms: 'Jika kamu tidak mahu orang lain nampak halaman ini, tekan “Keluar cepat” di atas (atau tekan Esc dua kali): ia terus bertukar ke carian cuaca.' },
    'about.privacy.eraseBtn': { en: 'Erase data on this device', ms: 'Padam data dalam peranti ini' },

    'about.disc.h': { en: 'Disclaimer', ms: 'Penafian' },
    'about.disc.lead': { en: 'Before you apply, always check the official page or the office for the latest.', ms: 'Sebelum memohon, sentiasa semak laman rasmi atau pejabat berkenaan untuk maklumat terkini.' },
    'about.disc.p1': { en: 'Amounts, conditions and hours can change. Before you apply, always check the official page or the office.', ms: 'Jumlah wang, syarat dan waktu boleh berubah. Sebelum memohon, sentiasa semak laman rasmi atau tanya pejabat berkenaan.' },
    'about.disc.p2': { en: 'Each office decides who can use its program. This guide is a starting point; it is not legal advice.', ms: 'Setiap pejabat memutuskan siapa boleh menerima bantuannya. Panduan ini titik permulaan; ia bukan nasihat undang-undang.' },
    'about.disc.p3': { en: 'Economix JP cannot be responsible for a loss that comes only from the information on this site.', ms: 'Economix JP tidak bertanggungjawab atas kerugian yang berpunca hanya daripada maklumat di laman ini.' },
    'about.disc.sos': { en: 'If you are in danger, call 999 now (from a mobile, 112 works too). Children, young people and families can call Talian Kasih 15999.', ms: 'Jika kamu dalam bahaya, telefon 999 sekarang (dari telefon bimbit, 112 juga boleh). Kanak-kanak, orang muda dan keluarga boleh menghubungi Talian Kasih 15999.' },
    'about.disc.sosBtn': { en: 'Emergency numbers', ms: 'Nombor kecemasan' },

    'about.contact.h': { en: 'Contact', ms: 'Hubungi' },
    'about.contact.lead': { en: 'Tell us about mistakes, programs to add, or anything hard to use.', ms: 'Beritahu kami tentang kesilapan, bantuan yang patut ditambah, atau apa-apa yang susah digunakan.' },
    'about.contact.p1': { en: 'You can reach us through the Economix JP website. We read English and Japanese best; messages in Malay are welcome too.', ms: 'Kamu boleh hubungi kami melalui laman web Economix JP. Kami paling mahir membaca bahasa Inggeris dan Jepun; mesej dalam Bahasa Melayu juga dialu-alukan.' },
    'about.contact.p2': { en: 'This is not a helpline. To talk about a problem, please use the places in “Talk”.', ms: 'Ini bukan talian bantuan. Untuk bercerita tentang masalah, sila guna tempat dalam “Berbual”.' },
    'about.contact.btn': { en: 'Contact Economix JP', ms: 'Hubungi Economix JP' },
    'about.contact.consult': { en: 'Places to talk', ms: 'Tempat untuk berbual' },

    'about.credits.h': { en: 'Credits', ms: 'Penghargaan' },
    'about.credits.map': { en: 'Map data', ms: 'Data peta' },
    'about.credits.mapVal': { en: 'Shown on the map screen.', ms: 'Ditunjukkan pada skrin peta.' },
    'about.credits.engine': { en: 'Map rendering', ms: 'Paparan peta' },
    'about.credits.engineVal': { en: 'MapLibre GL JS (BSD-3-Clause), bundled with this site.', ms: 'MapLibre GL JS (BSD-3-Clause), disertakan dalam laman ini.' },
    'about.credits.fonts': { en: 'Fonts', ms: 'Fon' },
    'about.credits.fontsVal': { en: 'Be Vietnam Pro and Noto Sans (SIL Open Font License 1.1), stored on this site.', ms: 'Be Vietnam Pro dan Noto Sans (SIL Open Font License 1.1), disimpan dalam laman ini.' },
    'about.credits.logo': { en: 'Logo', ms: 'Logo' },
    'about.credits.logoVal': { en: 'The nest mark is drawn for this site; the lettering is Be Vietnam Pro Bold.', ms: 'Tanda sarang dilukis khas untuk laman ini; hurufnya Be Vietnam Pro Bold.' },
    'about.credits.illus': { en: 'Illustrations', ms: 'Ilustrasi' },
    'about.credits.illusVal': { en: 'Original to this site.', ms: 'Asli untuk laman ini.' },
    'about.credits.data': { en: 'Program info', ms: 'Maklumat bantuan' },
    'about.credits.dataVal': { en: 'Each program page and each hotline shows its source and check date.', ms: 'Setiap halaman bantuan dan setiap talian menunjukkan sumber dan tarikh semakan.' },

    /* colophon (the foot of the page) */
    'about.colo.h': { en: 'Colophon', ms: 'Kolofon' },
    'about.colo.name': { en: 'Title', ms: 'Tajuk' },
    'about.colo.nameVal': { en: 'Leaving the Nest Map — Malaysia edition', ms: 'Peta Keluar Sarang — Edisi Malaysia' },
    'about.colo.by': { en: 'Operated by', ms: 'Dikendalikan oleh' },
    'about.colo.byVal': { en: 'Economix JP (a high-school student organisation in Tokyo, Japan)', ms: 'Economix JP (pertubuhan pelajar sekolah menengah atas di Tokyo, Jepun)' },
    'about.colo.checked': { en: 'Information last checked', ms: 'Maklumat terakhir disemak' },
    'about.colo.listed': { en: 'Programs listed', ms: 'Bantuan disenaraikan' },
    'about.colo.lines': { en: 'Hotlines listed', ms: 'Talian disenaraikan' },
    'about.colo.ads': { en: 'Advertising', ms: 'Iklan' },
    'about.colo.adsVal': { en: 'None', ms: 'Tiada' },
    'about.colo.data': { en: 'What you type', ms: 'Apa yang kamu taip' },
    'about.colo.dataVal': { en: 'Nothing you type is sent anywhere', ms: 'Apa yang kamu taip tidak dihantar ke mana-mana' },
    'about.colo.status': { en: 'Status', ms: 'Status' },
    'about.colo.statusVal': { en: 'An independent guide, not a government service', ms: 'Panduan bebas, bukan perkhidmatan kerajaan' },
    'about.colo.version': { en: 'Version', ms: 'Versi' },

    'about.foot': { en: '© 2026 Economix JP · Leaving the Nest Map v{v} · Last checked {d}', ms: '© 2026 Economix JP · Peta Keluar Sarang v{v} · Terakhir disemak {d}' }
  });

  function programs() { return (SM.data && SM.data.programs) || []; }
  function lessons() { return (SM.data && SM.data.lessons) || []; }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function fmtDate(d) { try { return SM.fmtDate ? SM.fmtDate(d) : d; } catch (e) { return d; } }
  function section(title, o) {
    if (SM.ui && SM.ui.sectionHeader) return SM.ui.sectionHeader(title, o);
    return '<div class="section-head"><h2 class="section-title" id="' + esc(o.id) + '">' + esc(title) + '</h2></div>';
  }
  function btn(label, o) {
    if (SM.ui && SM.ui.button) return SM.ui.button(label, o);
    return o.href ? '<a class="btn" href="' + esc(o.href) + '">' + esc(label) + '</a>' : '<button type="button" class="btn" data-act="' + esc(o.act || '') + '">' + esc(label) + '</button>';
  }
  function kv(rows) {
    if (SM.ui && SM.ui.kv) return SM.ui.kv(rows);
    return '<dl class="kv">' + rows.map(function (r) { return '<div class="kv-row"><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>';
  }
  function ext(href, label) {
    return '<a class="ab-ext" href="' + esc(href) + '" target="_blank" rel="noopener"><span>' + esc(label) + '</span>' + ic('external', 'ab-ext-ic') + '<span class="sr-only">' + esc(t('core.newtab')) + '</span>' + '</a>';
  }

  /* entrance delays for the first screen (forward / first open); none when instant or reduced */
  var D = null;
  function rv(kind, ms) {
    var a = ' data-reveal="' + (kind || '') + '"';
    return D && ms ? a + ' data-reveal-delay="' + ms + '"' : a;
  }


  /* ------------------------------------------------------------ numbers: a 2×2 ruled grid (4 across on desktop) */
  function stats() {
    var ps = programs();
    var free = 0, local = 0;
    ps.forEach(function (p) {
      if (!p) return;
      // same rule as the green "no need to pay back" line on every program row (SM.ui.repayLabel)
      if (p.repay === 'none' || (!p.repay && p.kind === 'grant')) free++;
      if (p.basis === 'pref') local++;   // a state's own program
    });
    var u = t('about.unit');
    var nl = lessons().length;
    var total = SM.ui && SM.ui.listedCount ? SM.ui.listedCount() : ps.length;
    // FIX-B (F29): one source for the counts when the app has it (SM.counts), so about, home and さがす agree
    try {
      var C = typeof SM.counts === 'function' ? SM.counts() : null;
      if (C && typeof C === 'object') {
        if (typeof C.total === 'number') total = C.total;
        if (typeof C.free === 'number') free = C.free;
        if (typeof C.pref === 'number') local = C.pref;
        if (typeof C.lessons === 'number') nl = C.lessons;
      }
    } catch (e) { /* keep the local counts */ }
    var cells = [
      ['total', total, u],
      ['free', free, u],
      ['pref', local, u]
    ];
    if (nl) cells.push(['lessons', nl, t('about.unitLesson')]);
    // dt first (screen readers: "のせている支援 222件"); the grid shows the number on top
    var grid = cells.map(function (c, i) {
      return '<div class="ab-stat"' + rv('up', 200 + i * 60) + '><dt class="ab-stat-k">' + esc(t('about.stat.' + c[0])) + '</dt>' +
        // FIX-B (motion): the board rolls on every forward arrival (it only rolled when a number had changed)
        '<dd class="ab-stat-v"><b class="num' + (D ? ' x-rolls' : '') + '" data-count="' + c[1] + '"' + (D ? '' : ' data-count-seen="about.' + c[0] + '"') + ' data-count-dur="900">' + c[1] + '</b>' +
        (c[2] ? '<span class="ab-stat-u">' + esc(c[2]) + '</span>' : '') + '</dd></div>';
    }).join('');
    return '<section class="ab-numbers' + (cells.length === 3 ? ' is-3' : '') + '" aria-labelledby="ab-num-h">' +
      '<h2 class="sr-only" id="ab-num-h">' + esc(t('about.statsLabel')) + '</h2>' +
      '<dl class="ab-stats">' + grid + '</dl>' +
      '<p class="ab-checked"' + rv('fade', 360) + '><span class="ab-checked-k">' + esc(t('about.stat.date')) + '</span>' +
        '<span class="ab-checked-v num">' + esc(fmtDate(SM.updated || '2026-12-10')) + '</span></p>' +
      '<p class="ab-indep"' + rv('fade', 400) + '>' + esc(t('about.indep')) + '</p>' +
    '</section>';
  }

  /* v7: how many programs each 都県 has (東京都 first, then code order), and how many are for everyone — counted from
     the data (SM.matchUtil.recPref: a record's prefecture), never written by hand */
  function coverage() {
    var U = SM.matchUtil || {}, ps = programs(), tv = SM.tokyoVersion || {}, n = {}, all = 0;
    var prefs = (SM.data && SM.data.prefs && SM.data.prefs.length ? SM.data.prefs : (U.prefs ? U.prefs() : [])).slice();
    if (!prefs.length) return '';
    ps.forEach(function (x) {
      if (!x || !x.id || tv[x.id]) return;   // a national record with a Tokyo version counts once (SM.ui.listedCount)
      var r = U.recPref ? U.recPref(x) : (x.pref || (x.basis === 'tokyo' || x.basis === 'local' ? '13' : null));
      if (r) n[r] = (n[r] || 0) + 1; else all++;
    });
    prefs.sort(function (a, b) { return a.code < b.code ? -1 : a.code > b.code ? 1 : 0; });
    var u = t('about.unit');
    function row(k, v, cls, sub) {
      return '<li class="cov-row' + (cls ? ' ' + cls : '') + '"><span class="cov-k">' + esc(k) + (sub ? '<small class="cov-sub">' + esc(sub) + '</small>' : '') + '</span>' +
        '<span class="cov-v"><b class="num" data-count="' + v + '">' + v + '</b>' + (u ? '<span class="cov-u">' + esc(u) + '</span>' : '') + '</span></li>';
    }
    return '<ol class="cov" role="list" aria-label="' + esc(t('about.area.label')) + '">' +
      prefs.map(function (pr) { return row(en() ? (pr.en || pr.name) : (pr.short || pr.name), n[pr.code] || 0, ''); }).join('') +
      row(t('about.area.all'), all, 'is-all', t('about.area.allSub')) + '</ol>';
  }

  function orgList(items, max, moreKey) {
    var counts = {};
    items.forEach(function (o) {
      if (!o) return;
      o = String(o).split(/[(（]/)[0].replace(/\s+$/, '').trim();
      if (!o) return;
      counts[o] = (counts[o] || 0) + 1;
    });
    var orgs = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b, 'ms'); });
    if (!orgs.length) return '';
    var top = orgs.slice(0, max);
    var rest = orgs.length - top.length;
    return '<ul class="ab-sources" role="list">' + top.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
      (rest > 0 ? '<li class="is-more">' + esc(t(moreKey, { n: rest })) + '</li>' : '') + '</ul>';
  }
  function programSources() {
    return orgList(programs().map(function (p) { return p && p.source && p.source.org; }), 12, 'about.check.more');
  }
  function lessonSources() {
    var orgs = [];
    lessons().forEach(function (l) { (l && l.sources || []).forEach(function (s) { if (s && s.org) orgs.push(s.org); }); });
    return orgList(orgs, 8, 'about.check.more');
  }

  function bullets(items) { return '<ul class="bullets ab-bullets">' + items.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>'; }

  var NAV = ['who', 'junior', 'learn', 'rules', 'area', 'check', 'privacy', 'disclaimer', 'contact', 'credits'];
  function navList() { return NAV.filter(function (id) { return id !== 'learn' || lessons().length > 0; }); }

  // facts as a row of small neutral tags ("a · b · c"), the way home shows them
  function tags(str) {
    return '<ul class="ab-tags" role="list">' + String(str || '').split(/\s*·\s*/).map(function (x) {
      return '<li class="tag tag-neutral">' + esc(x) + '</li>';
    }).join('') + '</ul>';
  }
  // the long explanation, folded: a native <details> (opens with no JS, found by in-page search, screen readers
  // announce it as collapsed / expanded). label: the summary's words (default 「くわしく」).
  function more(html, label) {
    if (!html) return '';
    return '<details class="ab-more"><summary class="ab-more-s" data-press="ink"><span>' + esc(label || t('about.more')) + '</span>' +
      '<span class="ab-more-go" aria-hidden="true">' + arrow('d') + '</span></summary>' +
      '<div class="ab-more-b">' + html + '</div></details>';
  }
  function p(k, cls) { return '<p' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(t(k)) + '</p>'; }

  /* one section: head, one short lead line, the structured part, the folded detail, the actions */
  function sec(id, title, o) {
    var n = navList().indexOf(id) + 1;
    return '<section class="ab-sec" id="ab-' + id + '" aria-labelledby="ab-' + id + '-h" tabindex="-1">' +
      section(title, { id: 'ab-' + id + '-h', num: pad2(n) }) +
      '<div class="ab-body"' + rv('up') + '>' +
        (o.lead ? '<p class="ab-lede">' + o.lead + '</p>' : '') +
        (o.body || '') + more(o.more, o.moreLabel) +
        (o.actions ? '<div class="ab-actions">' + o.actions + '</div>' : '') + (o.tail || '') +
      '</div></section>';
  }

  function sections() {
    var hasLearn = lessons().length > 0;
    var meta = SM.data && SM.data.mapMeta && SM.data.mapMeta.attribution;
    var mapVal = meta ? (typeof meta === 'string' ? meta : L(meta)) : '';
    if (!mapVal) mapVal = t('about.credits.mapVal');

    var who = sec('who', t('about.who.h'), {
      lead: esc(t('about.who.lead')),
      body: tags(t('about.who.tags')),
      more: p('about.who.p1') + p('about.who.p2') + p('about.who.p3'),
      actions: btn(t('about.who.link'), { href: SITE, variant: 'secondary', size: 'sm' })
    });

    var junior = sec('junior', t('about.junior.h'), {
      lead: esc(t('about.junior.lead')),
      body: bullets([esc(t('about.junior.l1')), esc(t('about.junior.l2')), esc(t('about.junior.l3'))]) +
        p('about.junior.note', 'ab-note'),
      more: p('about.junior.p1') + p('about.junior.p2'),
      actions: btn(t('about.junior.btn'), { href: '#/find/q/1', variant: 'primary', attrs: 'data-press' })
    });

    var ls = hasLearn ? lessonSources() : '';
    var learn = hasLearn ? sec('learn', t('about.learn.h'), {
      lead: esc(t('about.learn.lead')),
      body: tags(t('about.learn.tags')),
      more: p('about.learn.p1') + p('about.learn.p2') +
        (ls ? '<p class="ab-sub-h">' + esc(t('about.learn.srcH')) + '</p>' + ls : ''),
      actions: btn(t('about.learn.btn'), { href: '#/learn', variant: 'secondary', size: 'sm', arrow: true, attrs: 'data-press' })
    }) : '';

    var rules = sec('rules', t('about.rules.h'), {
      body: '<div class="cols ab-cols">' +
          '<div><p class="ab-sub-h is-first">' + esc(t('about.rules.yesH')) + '</p>' + bullets([t('about.rules.y1'), t('about.rules.y2'), t('about.rules.y3')]) + '</div>' +
          '<div><p class="ab-sub-h is-first is-no">' + esc(t('about.rules.noH')) + '</p>' + bullets([t('about.rules.n1'), esc(t('about.rules.n2')), esc(t('about.rules.n3'))]) + '</div>' +
        '</div>' +
        '<div class="ab-right"><span class="tag tag-right">' + esc(t('about.rules.rightH')) + '</span><p>' + esc(t('about.rules.right')) + '</p></div>'
    });

    var area = sec('area', t('about.area.h'), {
      lead: esc(t('about.area.lead')),
      body: coverage() + p('about.area.note', 'ab-note'),
      more: p('about.area.p1') + p('about.area.p2')
    });

    // how we check: four short steps on screen; what each means, and the source list, folded
    var ps = programSources();
    var check = sec('check', t('about.check.h'), {
      body: '<ol class="ab-steps" role="list"' + (D ? '' : ' data-reveal-stagger="60"') + '>' + ['s1', 's2', 's3', 's4'].map(function (k, i) {
        return '<li><span class="ab-step-n num" aria-hidden="true">' + (i + 1) + '</span><span class="ab-step-t">' + esc(t('about.check.' + k + 'h')) + '</span></li>';
      }).join('') + '</ol>',
      more: '<ul class="bullets ab-bullets">' + ['s1', 's2', 's3', 's4'].map(function (k) { return '<li>' + t('about.check.' + k) + '</li>'; }).join('') + '</ul>' +
        (ps ? '<p class="ab-sub-h">' + esc(t('about.check.srcH')) + '</p>' + ps : '')
    });

    // privacy: the three promises on screen; the font / Google Maps note folded; erase + safety never folded
    var privacy = sec('privacy', t('about.privacy.h'), {
      body: bullets([t('about.privacy.p1'), t('about.privacy.p2'), esc(t('about.privacy.p3'))]),
      more: p('about.privacy.p4'),
      tail: '<p class="ab-sub-h">' + esc(t('about.privacy.eraseH')) + '</p>' +
      p('about.privacy.erase') +
      (SM.ui && SM.ui.callout ? SM.ui.callout(esc(t('about.privacy.shared')), 'warn') : '<p class="ab-note">' + esc(t('about.privacy.shared')) + '</p>') +
      p('about.privacy.exit', 'ab-note') +
      '<div class="ab-actions">' + btn(t('about.privacy.eraseBtn'), { act: 'erase', variant: 'danger', size: 'sm' }) + '</div>'
    });

    var disc = sec('disclaimer', t('about.disc.h'), {
      lead: esc(t('about.disc.lead')),
      more: p('about.disc.p1') + p('about.disc.p2') + p('about.disc.p3'),
      tail: '<div class="ab-sos">' +
        '<p>' + esc(t('about.disc.sos')) + '</p>' +
        '<button type="button" class="btn btn-sos btn-sm" data-act="sos">' + ic('phone') + '<span>' + esc(t('about.disc.sosBtn')) + '</span></button>' +
      '</div>'
    });

    var contact = sec('contact', t('about.contact.h'), {
      lead: esc(t('about.contact.lead')),
      body: p('about.contact.p2', 'ab-note'),
      more: p('about.contact.p1'),
      actions: btn(t('about.contact.btn'), { href: SITE, variant: 'secondary', size: 'sm' }) +
        btn(t('about.contact.consult'), { href: '#/find/cat/consult', variant: 'text', arrow: true })
    });

    var credits = sec('credits', t('about.credits.h'), {
      body: kv([
        [t('about.credits.map'), '<span class="ab-cr">' + esc(mapVal) + '</span>'],
        [t('about.credits.engine'), '<span class="ab-cr">' + esc(t('about.credits.engineVal')) + '</span><span class="ab-cr-links">' + ext(MAPLIBRE_URL, 'MapLibre GL JS') + '</span>']
      ]),
      more: kv([
        [t('about.credits.data'), esc(t('about.credits.dataVal'))],
        [t('about.credits.fonts'), esc(t('about.credits.fontsVal'))],
        [t('about.credits.logo'), esc(t('about.credits.logoVal'))],
        [t('about.credits.illus'), esc(t('about.credits.illusVal'))]
      ])
    });

    // the signature: the full lockup, its green line drawn once, then the formal colophon (every number counted)
    var mark = '';
    if (SM.brand && SM.brand.lockup) {
      mark = SM.brand.lockup({ line: true, cls: 'ab-logo' });
      mark = mark.replace('<g class="lg-line"', '<g class="lg-line" data-reveal="rule"');
    }
    var total = SM.ui && SM.ui.listedCount ? SM.ui.listedCount() : programs().length;
    var sos = SM.data && SM.data.sos && Array.isArray(SM.data.sos.lines) ? SM.data.sos.lines.length : 0;
    var colo = kv([
      [t('about.colo.name'), esc(t('about.colo.nameVal'))],
      [t('about.colo.by'), esc(t('about.colo.byVal'))],
      [t('about.colo.status'), esc(t('about.colo.statusVal'))],
      [t('about.colo.checked'), esc(fmtDate(SM.updated || '2026-12-10'))],
      [t('about.colo.listed'), '<span class="num">' + total + '</span>']
    ].concat(sos ? [[t('about.colo.lines'), '<span class="num">' + sos + '</span>']] : []).concat([
      [t('about.colo.ads'), esc(t('about.colo.adsVal'))],
      [t('about.colo.data'), esc(t('about.colo.dataVal'))],
      [t('about.colo.version'), '<span class="num">' + esc(SM.version || '') + '</span>']
    ]));
    var foot = '<footer class="ab-foot" aria-labelledby="ab-colo-h">' + (mark ? '<div class="ab-foot-mark">' + mark + '</div>' : '') +
      '<h2 class="sr-only" id="ab-colo-h">' + esc(t('about.colo.h')) + '</h2>' + '<div class="ab-colo">' + colo + '</div>' +
      '<p>' + esc(t('about.foot', { v: SM.version || '', d: fmtDate(SM.updated || '2026-12-08') })) + '</p></footer>';

    return who + junior + learn + rules + area + check + privacy + disc + contact + credits + foot;
  }

  function render() {
    var r = SM.route || {};
    D = !reduced() && !r.instant && !!(SM.motion && SM.motion.mount);
    var art = illus('about-team', { size: 'hero', cls: 'ab-art-il' });

    var head =
      '<header class="ab-hero">' +
        '<h1 class="ab-title" tabindex="-1"><span class="ab-title-l"' + rv('line', 0) + '>' + esc(t('about.h1')) + '</span></h1>' +
        '<p class="ab-lead"' + rv('up', 120) + '>' + esc(t('about.lead')) + '</p>' +
      '</header>' +
      (art ? '<div class="ab-art" data-parallax="0.04">' + art + '</div>' : '');

    var list = navList();
    var toc = '<nav class="ab-toc" aria-labelledby="ab-toc-h">' +
      '<p class="ab-toc-h" id="ab-toc-h">' + esc(t('about.toc')) + '</p>' +
      '<ol class="ab-toc-list" role="list"' + rv('', 420) + '>' + list.map(function (id, i) {
        return '<li><button type="button" class="ab-toc-item" data-noruby data-act="about-jump" data-target="ab-' + id + '" data-press="ink">' +
          '<span class="ab-toc-n num" aria-hidden="true">' + pad2(i + 1) + '</span>' +
          '<span class="ab-toc-t">' + esc(t('about.nav.' + id)) + '</span>' +
          '<span class="ab-toc-go">' + arrow('d') + '</span></button></li>';
      }).join('') + '</ol></nav>';

    var out = head + stats() + toc;
    var deep = r.kind === 'back' && (r.restoreY || 0) > (window.innerHeight || 700) * 0.5;
    if (SM.motion && SM.motion.afterTransition && !deep) {
      pending = { instant: !!r.instant };
      out += '<div id="ab-later" class="ab-later" aria-hidden="true"></div>';
    } else {
      pending = null;
      var keep = D; D = false;
      out += sections();
      D = keep;
    }
    return out;
  }

  var pending = null;
  function fillLater() {
    var p = pending; pending = null;
    if (!p) return;
    var slot = document.getElementById('ab-later');
    if (!slot || !slot.parentNode) return;
    D = false;
    var tpl = document.createElement('template');
    tpl.innerHTML = sections();
    var nodes = Array.prototype.slice.call(tpl.content.children);
    slot.parentNode.replaceChild(tpl.content, slot);
    nodes.forEach(function (n) {
      try { if (SM.applyRuby) SM.applyRuby(n); } catch (e) { /* ignore */ }
      try { if (SM.motion && SM.motion.mount) SM.motion.mount(n, { instant: p.instant }); } catch (e) { /* ignore */ }
    });
  }

  if (SM.on) {
    SM.on('about-jump', function (el) {
      var id = el && el.getAttribute('data-target');
      try { if (SM.motion && SM.motion.finishAll) SM.motion.finishAll(); } catch (e) { /* ignore */ }   // lands the entrance + the deferred sections
      var target = id && document.getElementById(id);
      if (!target) return;
      try { if (SM.motion && SM.motion.revealAll) SM.motion.revealAll(target); } catch (e) { /* ignore */ }
      target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      // FIX-B (motion): the tapped 目次 numeral stamps; the section's rule draws again once the page has arrived
      var M = SM.motion;
      if (M && !reduced()) {
        var nEl = el.querySelector('.ab-toc-n');
        try { if (nEl && M.stamp) M.stamp(nEl, { ring: false }); } catch (e) { /* ignore */ }
        var rule = target.querySelector('.section-rule');
        var head = target.querySelector('.section-head-text');
        setTimeout(function () {
          if (!target.isConnected || !M.animate) return;
          try {
            if (rule) M.animate(rule, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', key: 'ab-rule' });
            if (head) M.animate(head, [{ transform: 'translateX(-10px)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(0.2, 0, 0, 1)', key: 'ab-head' });
          } catch (e) { /* ignore */ }
        }, 420);
      }
    });
  }

  SM.views.about = {
    // no tab owns about: a sentinel value that matches no tab, so none is highlighted
    tab: 'about',
    title: { en: 'About', ms: 'Tentang' },
    back: '#/',
    render: render,
    mount: function (main) {
      if (pending && SM.motion && SM.motion.afterTransition) SM.motion.afterTransition(fillLater);
      // the delays shape the first screen only
      if (D && main) {
        setTimeout(function () {
          var list = main.querySelectorAll('[data-reveal-delay]');
          for (var i = 0; i < list.length; i++) list[i].removeAttribute('data-reveal-delay');
        }, 1000);
      }
      D = false;
    }
  };
})();
