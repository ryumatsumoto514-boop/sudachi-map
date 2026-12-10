/* Peta Keluar Sarang (Malaysia edition) — data/lexicon.js (owner: UI-B) — everyday words for "Tanya / Ask" (js/search.js)
   Maps the words young people actually type (Malay, incl. chat short forms such as tak / takde / nak / duit / x, and
   English) to topics, and topics to categories, record kinds, lessons, tools and plan tasks. It holds NO facts: no
   amounts, numbers, dates or claims — only words and pointers.
   Words are matched after normalisation (lower case, diacritics folded), as WHOLE words. Phrases are separated by '|'.

   concepts: [{ id, q: label {en,ms} (a FAQ-style intent: starter chips, "did you mean"),
                w: 'phrase|phrase|…',
                cat: 'category keys' (every record of that category comes up; the first counts most),
                kind: 'record kinds' (grant | loan | hotline | service | procedure | housing | place),
                p: 'program ids' (curated order; ids that do not exist are skipped), jr: 'program ids for juniors',
                l: 'lesson ids', t: 'tool keys (script|check|money)', k: 'plan task keys (m<months>:<id> | <juniorGroup>:<id>)',
                weight (default 1), young: true = school-age topic }]
   crisis:   [{ kind, w, not }] → the view shows the SOS lines (data/sos.js) FIRST, always. `not` = everyday phrases
             that only sound like it («penat nak mati» = very tired, «pukul berapa» = what time).
   crisisIds: kind (or kind:jr) → program ids also ranked first (the SOS lines of data/sos.js come first in any case).
   starters: chips for an empty box ({en, ms}); tools: the tool documents.
   Ids are wired at the end of the round (data/programs-my-*.js, data/learn.js, data/timeline.js); an id that does not
   exist is skipped silently by js/search.js. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var C = [
    /* ------------------------------------------------------------------ Rumah / Home */
    { id: 'nowhere', p: 'my-jkm-jagaan-perlindungan my-ngo-yayasan-chow-kit my-ngo-wao my-ppr', jr: 'my-jkm-jagaan-perlindungan', q: { en: 'Nowhere to stay', ms: 'Tiada tempat tinggal' }, cat: 'housing consult', kind: 'housing place',
      w: 'takde rumah|tak ada rumah|tiada rumah|tiada tempat tinggal|takde tempat tinggal|tak ada tempat tinggal|takde tempat tidur|tiada tempat tidur|tidur tepi jalan|tidur kat luar|tidur luar|kena halau|kena halau dari rumah|dihalau|lari dari rumah|lari rumah|gelandangan|tak boleh balik rumah|tak berani balik rumah|homeless|nowhere to stay|nowhere to sleep|nowhere to live|kicked out|sleeping rough|sleep on the street' },
    { id: 'rent-cantpay', l: 'sewa-bilik bajet-gaji-bulanan', p: 'my-ppr my-zakat-asnaf', q: { en: 'Can\'t pay rent', ms: 'Tak cukup duit sewa' }, cat: 'housing money',
      w: 'tak cukup duit sewa|x cukup duit sewa|tak mampu bayar sewa|tak boleh bayar sewa|tak dapat bayar sewa|hutang sewa|sewa tertunggak|sewa mahal|can\'t pay rent|cannot pay rent|cant pay rent|behind on rent|afford rent' },
    { id: 'room', l: 'sewa-bilik', p: 'my-ppr', q: { en: 'Renting a room', ms: 'Sewa bilik' }, cat: 'housing', kind: 'housing',
      w: 'sewa bilik|sewa rumah|cari bilik|cari rumah|bilik sewa|rumah sewa|tuan rumah|deposit sewa|duit deposit|rumah|bilik|sewa|rent|room|flat|apartment|landlord|deposit|housing|place to live|room for rent',
      t: 'check' },
    { id: 'contract', l: 'sewa-bilik', q: { en: 'Rental agreement', ms: 'Perjanjian sewa' }, cat: 'housing procedures',
      w: 'perjanjian sewa|kontrak sewa|surat perjanjian|tandatangan perjanjian|kena tipu deposit|deposit hilang|deposit tak dipulangkan|tenancy agreement|contract|lease|tenancy|rental scam',
      t: 'check' },
    { id: 'dorm', q: { en: 'Hostel or dorm', ms: 'Asrama' }, cat: 'housing education',
      w: 'asrama|kolej kediaman|hostel|dorm|dormitory|student housing' },
    { id: 'stay', p: 'my-jkm-jagaan-perlindungan my-ngo-orphancare my-ngo-montfort', q: { en: 'Leaving care: what happens at 18', ms: 'Keluar dari jagaan: apa jadi pada umur 18' }, cat: 'housing consult',
      w: 'keluar dari rumah kanak-kanak|keluar rumah kanak kanak|keluar rumah anak yatim|keluar dari pusat jagaan|keluar jagaan|keluar sarang|umur 18 kena keluar|18 tahun kena keluar|lepas 18|lepas umur 18|sampai umur berapa|boleh tinggal lagi|jagaan susulan|leaving care|leave care|care leaver|stay longer|age out|aging out|ageing out|aftercare|after 18' },

    /* ------------------------------------------------------------------ Wang / Money */
    { id: 'broke', l: 'bajet-gaji-bulanan', p: 'my-str-bujang my-sara my-bantuan-am my-zakat-asnaf my-bantuan-kanak-kanak', q: { en: 'No money', ms: 'Tiada duit' }, cat: 'money', kind: 'grant',
      w: 'takde duit|tak ada duit|tiada duit|tiada wang|duit habis|habis duit|tak cukup duit|x cukup duit|kering|sesak duit|susah|miskin|lapar|takde makanan|tak cukup makan|duit makan|duit belanja|no money|out of money|broke|hungry|food|can\'t afford|cant afford',
      t: 'money' },
    { id: 'allowance', p: 'my-bantuan-kanak-kanak my-bantuan-anak-pelihara my-bantuan-am my-str-bujang my-sara my-zakat-asnaf', q: { en: 'Welfare aid you can get', ms: 'Bantuan kebajikan yang kamu boleh dapat' }, cat: 'money', kind: 'grant',
      w: 'bantuan|bantuan kebajikan|bantuan bulanan|bantuan jkm|bantuan kanak-kanak|bantuan kanak kanak|bkk|elaun|str|sumbangan tunai rahmah|sara|sumbangan asas rahmah|anak yatim|yatim piatu|yatim|kebajikan|jkm|allowance|benefit|benefits|grant|welfare|orphan|cash aid' },
    { id: 'loan', p: 'my-ptptn my-ptpk', l: 'ptptn-biasiswa', q: { en: 'PTPTN and study loans', ms: 'PTPTN dan pinjaman pelajaran' }, cat: 'money education', kind: 'loan',
      w: 'ptptn|pinjaman pelajaran|pinjaman pendidikan|pinjaman|pinjam duit|loan|student loan|study loan|borrow|sspn' },
    { id: 'debt', l: 'ah-long akpk-bantuan-hutang bnpl-kad-kredit', p: 'my-jbg-bantuan-guaman', q: { en: 'Debt, loan sharks and pay-later apps', ms: 'Hutang, along dan aplikasi bayar kemudian' }, cat: 'money consult',
      w: 'hutang|berhutang|along|ah long|pinjaman haram|pinjaman online|apps pinjaman|app pinjaman|aplikasi pinjaman|bnpl|beli sekarang bayar kemudian|paylater|pay later|spaylater|kena kejar hutang|debt|loan shark|lending app|payday loan|buy now pay later|credit card|kad kredit',
      t: 'check' },
    { id: 'bank', l: 'akaun-bank-pertama akaun-keldai', q: { en: 'Bank account', ms: 'Akaun bank' }, cat: 'money procedures',
      w: 'akaun bank|buka akaun|buka akaun bank|bank|kad debit|kad atm|atm|bank account|open an account|debit card|ewallet|e-wallet|e wallet|touch n go|tng|duitnow' },
    { id: 'budget', l: 'bajet-gaji-bulanan simpanan-faedah belanja-game', q: { en: 'Money for one month', ms: 'Duit untuk sebulan' }, cat: 'money',
      w: 'bajet|belanjawan|kira duit|urus duit|simpan duit|menabung|tabung|duit poket|kos sara hidup|budget|budgeting|save money|saving|savings|pocket money|living costs|cost of living',
      t: 'money' },

    /* ------------------------------------------------------------------ Pendidikan / Study */
    { id: 'scholarship', p: 'my-dermasiswa-b40 my-ngo-khazanah-watan my-bantuan-awal-persekolahan my-zakat-asnaf', jr: 'my-bantuan-awal-persekolahan', l: 'ptptn-biasiswa', q: { en: 'Scholarships and education aid', ms: 'Biasiswa dan bantuan pendidikan' }, cat: 'education money', kind: 'grant',
      w: 'biasiswa|zakat pendidikan|zakat|bantuan pendidikan|bantuan persekolahan|bantuan awal persekolahan|yayasan|dermasiswa|scholarship|scholarships|bursary|education aid', young: true },
    { id: 'fees', p: 'my-bantuan-awal-persekolahan my-dermasiswa-b40', jr: 'my-bantuan-awal-persekolahan', l: 'ptptn-biasiswa', q: { en: 'School and study fees', ms: 'Yuran sekolah dan pengajian' }, cat: 'education money',
      w: 'yuran|yuran sekolah|duit sekolah|yuran pengajian|kos belajar|kos sekolah|baju sekolah|buku teks|school fees|tuition fees|fees|school costs', young: true },
    { id: 'university', p: 'my-ptptn my-dermasiswa-b40', l: 'ptptn-biasiswa', q: { en: 'After SPM: university, matriculation, Form 6', ms: 'Lepas SPM: universiti, matrikulasi, Tingkatan 6' }, cat: 'education',
      w: 'universiti|kolej|upu|matrikulasi|matrik|tingkatan 6|form 6|stpm|asasi|diploma|ijazah|ipta|ipts|politeknik|kolej komuniti|lepas spm|university|college|degree|foundation|pre-u|pre u|matriculation|apply university' },
    { id: 'vocational', p: 'my-tvet-perdana my-giatmara my-ngo-montfort my-ptpk', q: { en: 'TVET and skills training', ms: 'TVET dan latihan kemahiran' }, cat: 'education work',
      w: 'tvet|vokasional|kolej vokasional|kv|giatmara|giat mara|ikbn|ilp|adtec|kemahiran|latihan kemahiran|sijil kemahiran|skm|sijil kemahiran malaysia|technical|vocational|skills training|apprenticeship|trade school' },
    { id: 'spm', p: 'my-tvet-perdana my-ptptn', q: { en: 'SPM and choosing a stream', ms: 'SPM dan pilih aliran' }, cat: 'education',
      w: 'spm|keputusan spm|peperiksaan|exam|exams|tingkatan 3|tingkatan 4|tingkatan 5|form 3|form 4|form 5|aliran|pilih aliran|stream|spm results|which stream|berhenti sekolah|tak nak sekolah|drop out|quit school', young: true },
    { id: 'bullying', q: { en: 'Bullying', ms: 'Kena buli' }, cat: 'consult education',
      w: 'kena buli|dibuli|buli|membuli|kena ejek|kena pulau|kena kutuk|buli siber|bully|bullied|bullying|cyberbully|cyberbullying', young: true },

    /* ------------------------------------------------------------------ Kerja / Work */
    { id: 'job', p: 'my-myfuturejobs my-mystep', l: 'kontrak-kerja-pertama kerja-bawah-18', q: { en: 'Finding a job', ms: 'Cari kerja' }, cat: 'work',
      w: 'cari kerja|kerja|kerja sambilan|part time|parttime|jawatan kosong|mohon kerja|minta kerja|temuduga|temu duga|resume|cv|jobstreet|myfuturejobs|perkeso jobs|job|jobs|work|find a job|part-time|interview|job centre' },
    { id: 'workrights', p: 'my-gaji-minimum my-kwsp my-perkeso my-sip-hilang-kerja', l: 'gaji-minimum slip-gaji-kwsp-perkeso kontrak-kerja-pertama cukai-pendapatan', q: { en: 'Pay and rights at work', ms: 'Gaji dan hak di tempat kerja' }, cat: 'work consult',
      w: 'gaji|gaji minimum|gaji tak bayar|gaji lambat|majikan|bos|kena buang kerja|dibuang kerja|dipecat|lebih masa|ot|cuti|slip gaji|jabatan tenaga kerja|jtk|wage|wages|minimum wage|salary|employer|boss|fired|overtime|payslip|unpaid wages|work rights' },
    { id: 'epf', p: 'my-kwsp my-perkeso my-sip-hilang-kerja', l: 'slip-gaji-kwsp-perkeso', q: { en: 'EPF (KWSP) and SOCSO (PERKESO)', ms: 'KWSP (EPF) dan PERKESO (SOCSO)' }, cat: 'work procedures',
      w: 'kwsp|epf|caruman|caruman kwsp|perkeso|socso|i-akaun|i akaun|kemalangan kerja|cedera kerja|eis|sip|retirement savings|contribution|work injury|employment insurance' },
    { id: 'jobscam', l: 'kerja-luar-negara akaun-keldai scam-dalam-talian', q: { en: 'Job scams and money mules', ms: 'Kerja scam dan keldai akaun' }, cat: 'work consult',
      w: 'scam kerja|kerja scam|kerja online|kerja senang gaji besar|gaji besar|kena tipu kerja|kena scam|kerja luar negara|kerja di kemboja|kerja di myanmar|macau scam|keldai akaun|jual akaun bank|sewa akaun bank|pinjam akaun bank|job scam|money mule|easy money|work abroad|scam|scammed|phishing',
      t: 'check' },

    /* ------------------------------------------------------------------ Dokumen / Papers */
    { id: 'idcard', p: 'my-mykad-12 my-mykad-18', l: 'mykad-dokumen', q: { en: 'MyKad (IC)', ms: 'MyKad (IC)' }, cat: 'procedures',
      w: 'mykad|ic|i c|kad pengenalan|buat ic|ic hilang|hilang ic|tukar ic|ic 12 tahun|ic 18 tahun|mykid|jpn|jabatan pendaftaran negara|id card|identity card|lost ic|nric|my ic', young: true },
    { id: 'birthcert', p: 'my-cabutan-sijil-lahir', l: 'mykad-dokumen', q: { en: 'Birth certificate and citizenship', ms: 'Sijil lahir dan kewarganegaraan' }, cat: 'procedures',
      w: 'sijil lahir|sijil kelahiran|surat beranak|tiada sijil lahir|takde sijil lahir|tak ada dokumen|tiada dokumen|takde dokumen|tanpa dokumen|tak ada ic|takde ic|kewarganegaraan|warganegara|bukan warganegara|tanpa kerakyatan|birth certificate|no birth certificate|stateless|undocumented|citizenship|no papers|no ic' },
    { id: 'health', p: 'my-klinik-kesihatan my-skim-perubatan-madani my-kesihatan-remaja-kafeteen', q: { en: 'Clinics and health care', ms: 'Klinik dan rawatan' }, cat: 'procedures money',
      w: 'klinik|klinik kesihatan|hospital|sakit|ubat|doktor|rawatan|kesihatan|peka b40|mysalam|health|clinic|doctor|medicine|sick|ill|hospital bill' },
    { id: 'papers', p: 'my-mykad-18 my-cabutan-sijil-lahir', l: 'mykad-dokumen', q: { en: 'Papers to keep before you leave', ms: 'Dokumen yang perlu disimpan sebelum keluar' }, cat: 'procedures',
      w: 'dokumen|dokumen penting|surat|borang|salinan|fotokopi|sijil|papers|documents|forms|copies|certificates' },
    { id: 'phone', l: 'talian-telefon', q: { en: 'A phone line in your own name', ms: 'Nombor telefon atas nama sendiri' }, cat: 'procedures money',
      w: 'nombor telefon|sim|kad sim|prepaid|postpaid|telefon bimbit|sim card|phone line|phone number|mobile plan' },

    /* ------------------------------------------------------------------ Berbual / Talk */
    { id: 'talk', p: 'my-ngo-befrienders my-ngo-miasa my-ngo-mmha my-ngo-agape-counselling my-kesihatan-remaja-kafeteen', q: { en: 'Someone to talk to', ms: 'Nak luah perasaan' }, cat: 'consult', kind: 'hotline',
      w: 'nak cakap dengan seseorang|nak luah|nak luah perasaan|luah perasaan|nak berbual|berbual|kaunseling|kaunselor|sunyi|keseorangan|sorang sorang|sedih|stress|stres|tertekan|risau|cemas|anxiety|kesihatan mental|someone to talk to|talk|lonely|sad|stressed|worried|counselling|counseling|counsellor|counselor|mental health',
      t: 'script' },
    { id: 'violence', p: 'my-ngo-wao my-jkm-jagaan-perlindungan', q: { en: 'Violence at home', ms: 'Keganasan di rumah' }, cat: 'consult', kind: 'hotline', not: 'pukul berapa|sampai pukul|dari pukul|pada pukul',
      w: 'keganasan rumah tangga|keganasan|kena pukul|dipukul|kena dera|didera|kena ugut|diugut|kena ikut|diekori|domestic violence|violence|beaten|abuse|abused|threatened|stalked' },
    { id: 'pregnant', p: 'my-kesihatan-remaja-kafeteen my-klinik-kesihatan', q: { en: 'Pregnancy', ms: 'Mengandung' }, cat: 'consult procedures',
      w: 'mengandung|hamil|bunting|pregnant|pregnancy|baby|bayi|anak luar nikah|gugur|perancang keluarga|contraception|abortion' },
    { id: 'legal', p: 'my-jbg-bantuan-guaman my-ngo-suka-society', l: 'bantuan-guaman', q: { en: 'Free legal help', ms: 'Bantuan guaman percuma' }, cat: 'consult procedures',
      w: 'bantuan guaman|peguam|jabatan bantuan guaman|jbg|mahkamah|kena tangkap|ditangkap|polis tangkap|hak|hak saya|undang-undang|undang undang|legal aid|lawyer|legal help|police|court|rights|arrested' },
    { id: 'disability', p: 'my-epoku', q: { en: 'Disability support', ms: 'Bantuan OKU' }, cat: 'money consult',
      w: 'oku|kad oku|orang kurang upaya|kurang upaya|pekak|buta|cacat|disability|disabled|deaf|blind|special needs|autism|autisme' },
    { id: 'chatonly', q: { en: 'Places you can message', ms: 'Tempat yang boleh dimesej' }, cat: 'consult',
      w: 'chat|whatsapp|wasap|ws|mesej|facebook|fb|messenger|telegram|message|text|dm|email',
      t: 'script' },
    { id: 'call', q: { en: 'What to say on the phone', ms: 'Nak cakap apa bila telefon' }, cat: 'consult',
      w: 'telefon|nak cakap apa|takut telefon|segan telefon|malu nak telefon|tak tahu nak cakap apa|cara tanya|phone call|what to say|scared to call|call script',
      t: 'script' }
  ];

  var CRISIS = [
    { kind: 'suicide',
      w: 'bunuh diri|nak bunuh diri|nk bunuh diri|mahu bunuh diri|nak mati|nk mati|mahu mati|ingin mati|rasa nak mati|tak nak hidup|tak nak hidup lagi|tak mahu hidup|tak mahu hidup lagi|x nak hidup|penat hidup|baik mati|lebih baik mati|tamatkan hidup|tamatkan nyawa|terjun bangunan|makan ubat banyak|suicide|suicidal|kill myself|want to die|wanna die|end my life|end it all|don\'t want to live|dont want to live|no reason to live',
      not: 'penat nak mati|lapar nak mati|panas nak mati|sejuk nak mati|mengantuk nak mati|ngantuk nak mati|gelak nak mati|nak mati lapar|nak mati kebosanan|bosan nak mati|dying to|bored to death' },
    { kind: 'selfharm', w: 'cederakan diri|mencederakan diri|sakiti diri|sakitkan diri|lukakan diri|kelar tangan|toreh tangan|potong tangan|self harm|self-harm|selfharm|cutting myself|hurt myself|hurting myself' },
    { kind: 'sexual', w: 'kena rogol|dirogol|rogol|kena raba|diraba|kena cabul|dicabul|cabul|gangguan seksual|kena paksa seks|dipaksa seks|grooming|sumbang mahram|sexual abuse|sexually abused|rape|raped|sexual assault|molested|sexually harassed|incest' },
    { kind: 'violence', not: 'pukul berapa|pukul brp|sampai pukul|dari pukul|pada pukul',
      w: 'kena pukul|dipukul|ayah pukul|mak pukul|bapa pukul|ibu pukul|abang pukul|pakcik pukul|bapa tiri pukul|ayah tiri pukul|penjaga pukul|kena belasah|dibelasah|kena tumbuk|ditumbuk|kena tendang|ditendang|kena tampar|ditampar|keganasan rumah tangga|domestic violence|beaten|beat me|hit me|hits me|punched me|kicked me' },
    { kind: 'abuse', w: 'kena dera|didera|penderaan|dera|ada orang sakiti saya|orang sakiti saya|kena paksa kerja|dipaksa kerja|kena paksa kahwin|dipaksa kahwin|kahwin paksa|kahwin bawah umur|kena kurung|dikurung|kena biar lapar|diabaikan|pemerdagangan orang|dijual|abuse|abused|neglect|neglected|forced to work|forced marriage|child marriage|trafficking|trafficked|someone is hurting me' },
    { kind: 'emergency', w: 'kecemasan|ambulans|bahaya|dalam bahaya|kemalangan|kebakaran|lemas|tertelan|overdose|emergency|ambulance|accident|fire|in danger' },
    { kind: 'nowhere', w: 'takde rumah|tak ada rumah|tiada tempat tinggal|takde tempat tinggal|takde tempat tidur|tiada tempat tidur|tidur tepi jalan|kena halau|dihalau|lari dari rumah|tak berani balik rumah|nowhere to sleep|nowhere to stay|kicked out|sleeping rough' },
    { kind: 'distress', w: 'putus asa|tak tahan|tak tahan lagi|dah tak tahan|dah tak larat|tak larat dah|tertekan sangat|hancur|kemurungan|murung|depression|depressed|hopeless|can\'t cope|cant cope|breaking down|falling apart',
      not: 'apa itu kemurungan|what is depression' }
  ];

  SM.data.lexicon = {
    concepts: C,
    crisis: CRISIS,
    // program ids ranked right after the SOS lines (kind:jr = for Form 1–3); unknown ids are skipped
    crisisIds: {
      abuse: ['my-jkm-jagaan-perlindungan', 'my-ngo-wao'], 'abuse:jr': ['my-jkm-jagaan-perlindungan', 'my-ngo-ps-the-children'],
      sexual: ['my-ngo-ps-the-children', 'my-ngo-wao', 'my-jkm-jagaan-perlindungan'], 'sexual:jr': ['my-ngo-ps-the-children', 'my-jkm-jagaan-perlindungan'],
      violence: ['my-ngo-wao', 'my-jkm-jagaan-perlindungan'], 'violence:jr': ['my-jkm-jagaan-perlindungan'],
      nowhere: ['my-ngo-yayasan-chow-kit', 'my-jkm-jagaan-perlindungan', 'my-ngo-wao'], 'nowhere:jr': ['my-jkm-jagaan-perlindungan', 'my-ngo-yayasan-chow-kit'],
      suicide: ['my-ngo-befrienders', 'my-ngo-miasa'], selfharm: ['my-ngo-befrienders', 'my-ngo-miasa'], distress: ['my-ngo-befrienders', 'my-ngo-miasa', 'my-ngo-mmha']
    },
    starters: {
      all: [
        { en: 'Nowhere to stay', ms: 'Tiada tempat tinggal' },
        { en: 'No money', ms: 'Tiada duit' },
        { en: 'Welfare aid', ms: 'Bantuan kebajikan' },
        { en: 'Scholarships', ms: 'Biasiswa' },
        { en: 'PTPTN', ms: 'PTPTN' },
        { en: 'Finding a job', ms: 'Cari kerja' },
        { en: 'MyKad (IC)', ms: 'MyKad (IC)' },
        { en: 'Someone to talk to', ms: 'Nak luah perasaan' }
      ],
      jr: [
        { en: 'School fees', ms: 'Yuran sekolah' },
        { en: 'SPM', ms: 'SPM' },
        { en: 'Skills training (TVET)', ms: 'Latihan kemahiran (TVET)' },
        { en: 'Bullying', ms: 'Kena buli' },
        { en: 'Scholarships', ms: 'Biasiswa' },
        { en: 'MyKad (IC)', ms: 'MyKad (IC)' },
        { en: 'Someone to talk to', ms: 'Nak luah perasaan' },
        { en: 'Someone is hurting me', ms: 'Ada orang sakiti saya' }
      ]
    },
    tools: {
      script: { title: { en: 'What to say: phone and visit script', ms: 'Apa nak cakap: telefon dan pergi pejabat' }, cat: 'consult',
        sub: { en: 'The words to start with when you call or visit an office.', ms: 'Ayat untuk bermula bila kamu telefon atau pergi ke pejabat.' },
        words: 'telefon nak cakap apa ayat contoh skrip phone call script what to say visit' },
      check: { title: { en: 'Check before you sign or pay', ms: 'Semak sebelum tandatangan atau bayar' }, cat: 'procedures',
        sub: { en: 'Things to check before you sign or pay a deposit.', ms: 'Perkara yang perlu disemak sebelum tandatangan atau bayar deposit.' },
        words: 'perjanjian kontrak deposit scam tipu semak contract deposit scam check' },
      money: { title: { en: 'Money for one month', ms: 'Duit untuk sebulan' }, cat: 'money',
        sub: { en: 'Add up what comes in and what goes out.', ms: 'Kira duit masuk dan duit keluar dalam sebulan.' },
        words: 'duit belanja bajet kira gaji budget money calculator living costs' }
    }
  };
})();
