/* Peta Keluar Sarang — SOS / talian kecemasan (owner: GOV). Contract: SPEC-vn.md §8, SPEC-my.md §7.
 * Every line was checked on 2026-12-10 against the page in `source.url`.
 * Groups in order of urgency; lines ordered by urgency inside each group.
 * Unconfirmed hours / cost are null on purpose — do not fill them in by guessing.
 * `free` = the call itself costs nothing (toll-free / emergency number). Many NGO services are free but are
 * reached on an ordinary landline or mobile number, so the call may cost airtime: those are `free:null`.
 */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var CHECKED = '2026-12-10';
  function src(org, url) { return { org: org, url: url, checked: CHECKED }; }
  function T(en, ms) { return { en: en, ms: ms }; }

  var H24 = T('24 hours, every day', '24 jam, setiap hari');
  var MYGOV_999 = 'https://www.malaysia.gov.my/my/categories/keselamatan--komuniti/keselamatan-awam/talian-kecemasan-mers-999';
  var MALAYMAIL_999 = 'https://www.malaymail.com/news/malaysia/2026/04/18/in-an-emergency-dont-google-dial-999-for-faster-help/213599';
  var BEF = 'https://befrienders.org.my/centre-in-malaysia/';

  SM.data.sos = {
    groups: [
      { id: 'danger', title: T('You are in danger right now', 'Kamu dalam bahaya sekarang') },
      { id: 'abuse', title: T('Someone is hurting you, or you are being tricked or sold', 'Ada orang menyakiti kamu, atau kamu ditipu atau diperdagangkan') },
      { id: 'talk', title: T('You need someone to talk to', 'Kamu perlukan seseorang untuk berbual') },
      { id: 'money', title: T('Scams, money and the law', 'Penipuan, wang dan undang-undang') }
    ],
    lines: [
      {
        id: 'my-999', group: 'danger',
        name: T('Emergency: police, ambulance, fire (MERS 999)', 'Kecemasan: polis, ambulans, bomba (MERS 999)'),
        num: '999', tel: '999',
        desc: T(
          'Someone is attacking or threatening you, someone is badly hurt, has taken something to hurt themselves, or there is a fire. One number for police, ambulance, fire and rescue, civil defence and the maritime agency. Say where you are first. The call is free, even with no credit.',
          'Ada orang menyerang atau mengugut kamu, ada orang cedera teruk, telah mengambil sesuatu untuk mencederakan diri, atau ada kebakaran. Satu nombor untuk polis, ambulans, bomba, Angkatan Pertahanan Awam dan Maritim. Mula-mula, beritahu di mana kamu berada. Panggilan ini percuma, walaupun tiada kredit.'
        ),
        hours: H24, free: true, also: null,
        source: src('Portal Rasmi Kerajaan Malaysia — Talian Kecemasan MERS 999', MYGOV_999),
        sources2: [{ org: 'Malay Mail (18 Apr 2026): 999 is free, no credit needed', url: MALAYMAIL_999 }]
      },
      {
        id: 'my-112', group: 'danger',
        name: T('112 from a mobile phone', '112 dari telefon bimbit'),
        num: '112', tel: '112',
        desc: T(
          'Another way to reach the same 999 emergency centre, from a mobile phone only. If 999 does not go through, try 112.',
          'Cara lain untuk sampai ke pusat kecemasan 999 yang sama, hanya dari telefon bimbit. Jika 999 tidak bersambung, cuba 112.'
        ),
        hours: H24, free: null, also: null,
        source: src('The Star (MERS 999 project director, 2015): 112 calls are redirected to 999 response centres', 'https://www.thestar.com.my/news/nation/2015/03/15/myths-of-112-answered-public-has-wrong-perception-of-emergency-number')
      },
      {
        id: 'my-talian-kasih', group: 'abuse',
        name: T('Talian Kasih 15999 (abuse, neglect, children at risk)', 'Talian Kasih 15999 (penderaan, pengabaian, kanak-kanak berisiko)'),
        num: '15999', tel: '15999',
        desc: T(
          'If an adult hits you, neglects you, touches you in a way you do not want, or you are scared at home or in your care home. Run by the Ministry of Women, Family and Community Development (KPWKM). They can send the welfare office (JKM) and give counselling. You can also WhatsApp 019-261 5999 (good if you cannot talk out loud).',
          'Jika orang dewasa memukul kamu, mengabaikan kamu, menyentuh kamu dengan cara yang kamu tidak mahu, atau kamu takut di rumah atau di rumah jagaan. Dikendalikan oleh Kementerian Pembangunan Wanita, Keluarga dan Masyarakat (KPWKM). Mereka boleh menghubungi pejabat kebajikan (JKM) dan memberi kaunseling. Kamu juga boleh WhatsApp 019-261 5999 (sesuai jika kamu tidak boleh bercakap kuat).'
        ),
        hours: H24, free: true,
        also: { whatsapp: 'https://wa.me/60192615999', web: 'https://www.kpwkm.gov.my/portal-main/article?id=talian-kasih' },
        source: src('Portal Rasmi Kerajaan Malaysia — Talian Kasih 15999 (updated 11/3/2026)', 'https://www.malaysia.gov.my/my/personas/wanita/undang-undang-dan-perlindungan-wanita/talian-kasih-15999'),
        sources2: [{ org: 'KPWKM (WhatsApp link on the home page)', url: 'https://www.kpwkm.gov.my/' }]
      },
      {
        id: 'my-pstc', group: 'abuse',
        name: T('P.S. The Children crisis line (child sexual abuse)', 'Talian krisis P.S. The Children (penderaan seksual kanak-kanak)'),
        num: '018-236 3252', tel: '0182363252',
        desc: T(
          'Someone touched you sexually, sent you sexual pictures, or is grooming you online. A Petaling Jaya NGO that only works on child sexual abuse: support for you and your carer, and help with reporting.',
          'Ada orang menyentuh kamu secara seksual, menghantar gambar lucah, atau memujuk kamu dalam talian (grooming). NGO di Petaling Jaya yang hanya menangani penderaan seksual kanak-kanak: sokongan untuk kamu dan penjaga, dan bantuan untuk membuat laporan.'
        ),
        hours: null, free: null,
        also: { web: 'https://www.psthechildren.org.my/get-help-and-support' },
        source: src('Protect and Save the Children (P.S. The Children)', 'https://www.psthechildren.org.my/get-help-and-support')
      },
      {
        id: 'my-wao', group: 'abuse',
        name: T("Women's Aid Organisation (WAO) hotline", "Talian WAO (Women's Aid Organisation)"),
        num: '03-3000 8858', tel: '0330008858',
        desc: T(
          'Violence at home or from a partner, stalking, or you need a safe place. WAO gives free crisis support and shelter to women and their children. You can also SMS or WhatsApp their worker TINA on 018-988 8058, 24 hours.',
          'Keganasan di rumah atau daripada pasangan, diekori (stalking), atau kamu perlukan tempat selamat. WAO memberi sokongan krisis dan perlindungan percuma kepada wanita dan anak-anak mereka. Kamu juga boleh SMS atau WhatsApp TINA di 018-988 8058, 24 jam.'
        ),
        hours: T('Phone: Mon–Fri 9am–5pm, Sat–Sun 8am–4pm · WhatsApp TINA: 24 hours', 'Telefon: Isnin–Jumaat 9 pagi–5 petang, Sabtu–Ahad 8 pagi–4 petang · WhatsApp TINA: 24 jam'),
        free: null,
        also: { whatsapp: 'https://wa.me/60189888058', web: 'https://wao.org.my/' },
        source: src("Women's Aid Organisation", 'https://wao.org.my/'),
        sources2: [{ org: "Women's Aid Organisation — Contact us", url: 'https://wao.org.my/contact-us/' }]
      },
      {
        id: 'my-miasa', group: 'talk',
        name: T('MIASA crisis helpline (mental health)', 'Talian krisis MIASA (kesihatan mental)'),
        num: '1800 180 066', tel: '1800180066',
        desc: T(
          'You feel overwhelmed, scared or have thoughts of ending your life. Trained crisis volunteers listen 24 hours, free. Crisis WhatsApp: 03-9765 6088.',
          'Kamu rasa terlalu tertekan, takut, atau terfikir untuk menamatkan nyawa. Sukarelawan krisis terlatih sedia mendengar 24 jam, percuma. WhatsApp krisis: 03-9765 6088.'
        ),
        hours: H24, free: true,
        also: { whatsapp: 'https://wa.me/60397656088', web: 'https://miasa.org.my/get-help/crisis-help/' },
        source: src('Mental Illness Awareness & Support Association (MIASA) — Crisis Help', 'https://miasa.org.my/get-help/crisis-help/')
      },
      {
        id: 'my-befrienders-kl', group: 'talk',
        name: T('Befrienders Kuala Lumpur', 'Befrienders Kuala Lumpur'),
        num: '03-7627 2929', tel: '0376272929',
        desc: T(
          'For anyone who feels lonely, in despair or has thoughts of suicide. Trained volunteers listen without judging; the service is free and confidential. Open 24 hours, and you can call from anywhere in Malaysia.',
          'Untuk sesiapa yang rasa sunyi, putus asa atau terfikir untuk membunuh diri. Sukarelawan terlatih mendengar tanpa menghakimi; perkhidmatan percuma dan sulit. Dibuka 24 jam, dan kamu boleh telefon dari mana-mana di Malaysia.'
        ),
        hours: H24, free: null,
        also: { web: 'https://befrienders.org.my/' },
        source: src('Befrienders KL — Befrienders in Malaysia (updated 6 July 2025)', BEF)
      },
      {
        id: 'my-heal-15555', group: 'talk',
        name: T('Talian HEAL 15555 (Ministry of Health)', 'Talian HEAL 15555 (Kementerian Kesihatan)'),
        num: '15555', tel: '15555',
        desc: T(
          "The Health Ministry's mental health support line. Counselling officers give emotional support and can arrange urgent help. Most callers are 18–35.",
          'Talian sokongan kesihatan mental Kementerian Kesihatan. Pegawai psikologi kaunseling memberi sokongan emosi dan boleh mengatur bantuan segera. Kebanyakan pemanggil berumur 18–35 tahun.'
        ),
        hours: T('Every day 8am–midnight, also public holidays', 'Setiap hari 8 pagi–12 tengah malam, termasuk cuti umum'),
        free: null, also: null,
        source: src('The Star (Health Ministry, 7 Jan 2026)', 'https://www.thestar.com.my/news/nation/2026/01/07/record-surge-in-mental-health-calls'),
        sources2: [{ org: 'The Star (6 Jan 2026)', url: 'https://www.thestar.com.my/news/nation/2026/01/06/calls-to-talian-heal-doubled-between-2024-and-2025-says-dr-dzul' }]
      },
      {
        id: 'my-befrienders-penang', group: 'talk',
        name: T('Befrienders Penang', 'Befrienders Pulau Pinang'),
        num: '04-291 0100', tel: '042910100',
        desc: T('Emotional support, free and confidential. WhatsApp (text only): 011-5670 6261.', 'Sokongan emosi, percuma dan sulit. WhatsApp (teks sahaja): 011-5670 6261.'),
        hours: T('Every day 3pm–midnight', 'Setiap hari 3 petang–12 tengah malam'),
        free: null, also: { whatsapp: 'https://wa.me/601156706261', web: 'https://befpen.org/' },
        source: src('Befrienders KL — Befrienders in Malaysia (updated 6 July 2025)', BEF)
      },
      {
        id: 'my-befrienders-kk', group: 'talk',
        name: T('Befrienders Kota Kinabalu', 'Befrienders Kota Kinabalu'),
        num: '088-25 5788', tel: '088255788',
        desc: T('Emotional support in Sabah, free and confidential. WhatsApp (text only): 016-803 6945.', 'Sokongan emosi di Sabah, percuma dan sulit. WhatsApp (teks sahaja): 016-803 6945.'),
        hours: T('Every day 7pm–10pm', 'Setiap hari 7 malam–10 malam'),
        free: null, also: { whatsapp: 'https://wa.me/60168036945' },
        source: src('Befrienders KL — Befrienders in Malaysia (updated 6 July 2025)', BEF)
      },
      {
        id: 'my-befrienders-kuching', group: 'talk',
        name: T('Befrienders Kuching', 'Befrienders Kuching'),
        num: '082-24 2800', tel: '082242800',
        desc: T('Emotional support in Sarawak, free and confidential. The same number takes WhatsApp text messages.', 'Sokongan emosi di Sarawak, percuma dan sulit. Nombor yang sama menerima mesej WhatsApp.'),
        hours: T('Every day 6.30pm–9.30pm', 'Setiap hari 6.30 petang–9.30 malam'),
        free: null, also: { web: 'https://befrienderskch.org.my/' },
        source: src('Befrienders KL — Befrienders in Malaysia (updated 6 July 2025)', BEF)
      },
      {
        id: 'my-nsrc-997', group: 'money',
        name: T('National Scam Response Centre (NSRC) 997', 'Pusat Respons Penipuan Kebangsaan (NSRC) 997'),
        num: '997', tel: '997',
        desc: T(
          'You sent money or bank details to a scammer (fake job, love scam, fake parcel, someone pretending to be police or a bank). Call within 24 hours so the bank can try to block the money. Then call your bank and make a police report.',
          'Kamu telah menghantar wang atau butiran bank kepada penipu (kerja palsu, love scam, bungkusan palsu, orang menyamar sebagai polis atau bank). Telefon dalam masa 24 jam supaya bank boleh cuba sekat wang itu. Kemudian hubungi bank kamu dan buat laporan polis.'
        ),
        hours: H24, free: null, also: null,
        source: src('Portal Rasmi Kerajaan Malaysia — Keselamatan Siber / Hotline NSRC 997', 'https://www.malaysia.gov.my/my/categories/keselamatan--komuniti/keselamatan-siber')
      },
      {
        id: 'my-jbg', group: 'money',
        name: T('Legal Aid Department (JBG) — head office', 'Jabatan Bantuan Guaman (JBG) — ibu pejabat'),
        num: '03-8885 1827', tel: '0388851827',
        desc: T(
          'Free or low-cost lawyer from the government for people on low income: advice, court cases (civil, syariah, criminal) and mediation. Registration fee RM10. Ask which state office is nearest (03-8885 1826 for syariah matters).',
          'Peguam kerajaan percuma atau kos rendah untuk orang berpendapatan rendah: nasihat, kes mahkamah (sivil, syariah, jenayah) dan pengantaraan. Fi pendaftaran RM10. Tanya pejabat negeri yang paling dekat (03-8885 1826 untuk hal syariah).'
        ),
        hours: null, free: null,
        also: { web: 'https://www.jbg.gov.my/index.php/ms-my/hubungi-kami/ibupejabatdancawangan' },
        source: src('Jabatan Bantuan Guaman — Ibu Pejabat & Cawangan', 'https://www.jbg.gov.my/index.php/ms-my/hubungi-kami/ibupejabatdancawangan')
      }
    ]
  };
})();
