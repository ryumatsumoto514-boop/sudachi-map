/* Peta Keluar Sarang (Malaysia edition) — program page  #/p/ID  (UI-B). Text {en, ms}; docs / ask are arrays of {en, ms}.
 * Older notes (v5, Japan) below still describe the layout and motion.
 * SPEC-v5 Part B 制度ページ: read at a glance, details one tap away.
 *   masthead: 56px kanji mark (shared-morph destination) + who runs it / category + h1 (title morph destination)
 *             + 2px rule that draws + ONE short sub-line (the hook, only when it is short)
 *   → 3 key facts as label / value (amount, 返済, 締切 or 受付) — the money number rolls in like a station board
 *   → ONE primary action (電話する, or 公式ページ when there is no phone) + 保存 (hanko + a dot that flies to やること)
 *   → sections collapsed by default, each one ruled row: 対象 · もらえるもの · 手続き · 窓口でこう聞く · 気をつけること · 出典
 *     (出典 shows its 確認日 on the row itself). Opening one expands in place (SM.motion.expand) and its rows cascade in;
 *     the step squares of 手続き stamp one after another.
 *   → まなぶ · 同じ分野の支援 (after the page transition)
 *   The sticky action bar appears only after the inline actions have scrolled out of view.
 *   Desktop ≥1100: sections in the reading column (7/12), facts + actions in the right column.
 * Motion is optional: everything is visible and usable without SM.motion (sections then open without animation). */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.views = SM.views || {};

  function esc(s) { return SM.esc(s); }
  function L(o) { return SM.L(o); }
  function t(k, v) { return SM.t(k, v); }
  function ic(n, c) { try { return SM.icon ? SM.icon(n, c) : ''; } catch (e) { return ''; } }
  function en() { return SM.lang() === 'en'; }
  function enc(s) { return encodeURIComponent(s); }
  function motion() { return SM.motion || null; }
  function reduced() { var M = motion(); try { return M && M.reduced ? !!M.reduced() : false; } catch (e) { return false; } }
  function arrow(d, c) { return SM.ui && SM.ui.arrow ? SM.ui.arrow(d, c) : '<span class="arrow" aria-hidden="true">→</span>'; }
  function illus(name, o) { try { return SM.illus && SM.illus.has && SM.illus.has(name) ? SM.illus(name, o || {}) || '' : ''; } catch (e) { return ''; } }
  function rv(kind, delay) { return ' data-reveal="' + (kind || '') + '"' + (delay ? ' data-reveal-delay="' + delay + '"' : ''); }

  SM.strings({
    'pg.title': { en: 'Program details', ms: 'Butiran bantuan' },
    'pg.nf.title': { en: 'We could not find this page', ms: 'Halaman ini tidak dijumpai' },
    'pg.nf.body': { en: 'The link may be old.', ms: 'Mungkin pautan ini sudah lama.' },
    'pg.nf.btn': { en: 'Find support', ms: 'Cari bantuan' },
    /* key facts (short labels) */
    'pg.facts': { en: 'Key facts', ms: 'Perkara utama' },
    'pg.k.grant': { en: 'You get', ms: 'Kamu dapat' },
    'pg.k.loan': { en: 'You can borrow', ms: 'Kamu boleh pinjam' },
    'pg.k.amount': { en: 'Amount', ms: 'Jumlah' },
    'pg.k.what': { en: 'What', ms: 'Apa' },
    'pg.k.cost': { en: 'Cost', ms: 'Kos' },
    'pg.k.hours': { en: 'Hours', ms: 'Waktu' },
    'pg.f.repay': { en: 'Pay back?', ms: 'Perlu bayar balik?' },
    'pg.f.kind': { en: 'Type', ms: 'Jenis' },
    'pg.f.deadline': { en: 'Deadline', ms: 'Tarikh tutup' },
    'pg.f.effort': { en: 'Effort', ms: 'Usaha' },
    'pg.f.basis': { en: 'Run by', ms: 'Dikendalikan oleh' },
    'pg.effort.s1': { en: 'Easy', ms: 'Mudah' },
    'pg.effort.s2': { en: 'Some', ms: 'Sederhana' },
    'pg.effort.s3': { en: 'A lot', ms: 'Banyak' },
    'pg.right': { en: 'Your right', ms: 'Hak kamu' },
    'pg.careOnly': { en: 'For young people who grew up in care', ms: 'Untuk anak muda yang membesar dalam jagaan' },
    /* sections (collapsed rows) */
    'pg.a.who': { en: 'Who it is for', ms: 'Untuk siapa' },
    'pg.a.get': { en: 'What you get', ms: 'Apa kamu dapat' },
    'pg.a.what': { en: 'What it is', ms: 'Apa ini' },
    'pg.a.how': { en: 'How to apply', ms: 'Cara memohon' },
    'pg.a.docs': { en: '{n} items', ms: '{n} dokumen' },
    'pg.a.asks': { en: '{n} questions', ms: '{n} soalan' },
    'pg.a.docs1': { en: '1 item', ms: '1 dokumen' },
    'pg.a.asks1': { en: '1 question', ms: '1 soalan' },
    'pg.a.open': { en: 'Open', ms: 'Buka' },
    'pg.s.how': { en: 'Apply', ms: 'Mohon' },
    'pg.s.where': { en: 'Where', ms: 'Di mana' },
    'pg.s.docs': { en: 'What to bring', ms: 'Dokumen untuk dibawa' },
    'pg.s.docsCount': { en: 'Ready', ms: 'Sudah ada' },
    'pg.s.docsAll': { en: 'All set', ms: 'Semua lengkap' },
    'pg.s.docsNote': { en: 'Can differ by office. Call ahead.', ms: 'Mungkin berbeza ikut pejabat. Telefon dulu.' },
    'pg.s.when': { en: 'When', ms: 'Bila' },
    'pg.ask': { en: 'What to ask', ms: 'Apa nak ditanya' },
    'pg.ask.n': { en: 'Q{n}', ms: 'S{n}' },
    'pg.ask.copy': { en: 'Copy', ms: 'Salin' },
    'pg.ask.copied': { en: 'Questions copied', ms: 'Soalan disalin' },
    'pg.ask.script': { en: 'Make a script', ms: 'Sediakan ayat' },
    'pg.ask.copyHead': { en: '{name}: questions', ms: '{name}: soalan' },
    'pg.show': { en: 'Show staff', ms: 'Tunjuk kepada kakitangan' },
    'pg.show.k': { en: 'For the staff', ms: 'Untuk kakitangan' },
    'pg.show.close': { en: 'Close', ms: 'Tutup' },
    'pg.show.hint': { en: 'Turn the screen to the staff. The text is in Malay for them.', ms: 'Pusingkan skrin ke arah kakitangan.' },
    'pg.contact': { en: 'Contact', ms: 'Hubungi' },
    'pg.loc.addr': { en: 'Address', ms: 'Alamat' },
    'pg.loc.hours': { en: 'Hours', ms: 'Waktu' },
    'pg.loc.tel': { en: 'Phone', ms: 'Telefon' },
    'pg.loc.note': { en: 'Note', ms: 'Nota' },
    'pg.loc.map': { en: 'See on map', ms: 'Lihat di peta' },
    'pg.loc.gmap': { en: 'Google Maps', ms: 'Lihat di Google Maps' },
    'pg.local.call': { en: 'Call your local office', ms: 'Telefon pejabat berhampiran' },
    'pg.local.callLong': { en: 'Call {name}: {num}', ms: 'Telefon {name}: {num}' },
    'pg.loc.more': { en: '{n} more places', ms: '{n} tempat lagi' },
    'pg.places': { en: 'Places', ms: 'Tempat' },
    'pg.caution': { en: 'Good to know', ms: 'Perlu tahu' },
    'pg.learn.k': { en: 'Learn', ms: 'Belajar' },
    'pg.learn.h': { en: 'Read first', ms: 'Baca dulu' },
    'pg.learn.min': { en: '{n} min', ms: '{n} minit' },
    'pg.learn.done': { en: 'Read', ms: 'Baca' },
    'pg.sup': { en: 'Notes for staff and carers', ms: 'Nota untuk kakitangan dan penjaga' },
    'pg.sup.hint': { en: 'There are notes for staff and carers', ms: 'Ada nota untuk kakitangan dan penjaga' },
    'pg.sup.show': { en: 'Show', ms: 'Tunjuk' },
    'pg.src': { en: 'Source', ms: 'Sumber' },
    'pg.src.checked': { en: 'Checked {d}', ms: 'Disemak {d}' },
    'pg.src.by': { en: 'Checked by {by}', ms: 'Disemak oleh {by}' },
    'pg.src.warn': { en: 'Amounts and rules can change. Check the official page.', ms: 'Jumlah dan peraturan boleh berubah. Semak laman rasmi.' },
    'pg.report': { en: 'Report a mistake', ms: 'Laporkan kesilapan' },
    'pg.report.msg': { en: 'Report text copied. Please send it to the team (see About).', ms: 'Teks laporan disalin. Sila hantar kepada pasukan kami (lihat Tentang).' },
    'pg.report.note': { en: 'Copies a report template. How to send:', ms: 'Menyalin templat laporan. Cara menghantar:' },
    'pg.report.about': { en: 'About this site', ms: 'Tentang laman ini' },
    'pg.report.head': { en: '[Leaving the Nest Map — correction report]', ms: '[Peta Keluar Sarang — laporan pembetulan]' },
    'pg.report.prog': { en: 'Program: ', ms: 'Bantuan: ' },
    'pg.report.date': { en: 'Checked date: ', ms: 'Tarikh disemak: ' },
    'pg.report.wrong': { en: 'What is wrong:', ms: 'Apa yang salah:' },
    'pg.report.right': { en: 'Correct information / source (if you know):', ms: 'Maklumat betul / sumber (jika tahu):' },
    'pg.area.k': { en: 'Where you live', ms: 'Tempat kamu tinggal' },
    'pg.area.where': { en: 'Province', ms: 'Negeri' },
    'pg.area.origin': { en: 'Where you left care', ms: 'Tempat kamu keluar dari jagaan' },
    'pg.area.originNote': { en: 'Goes by where you left care, not where you live now', ms: 'Ikut tempat kamu keluar dari jagaan, bukan tempat tinggal sekarang' },
    'pg.area.more': { en: '{list} and more ({n} states)', ms: '{list} dan lain-lain ({n} negeri)' },
    'pg.related': { en: 'More for {cat}', ms: 'Lagi untuk {cat}' },
    'pg.related.all': { en: 'See all', ms: 'Lihat semua' },
    'pg.bar': { en: 'Actions', ms: 'Tindakan' },
    'pg.bar.webFull': { en: 'Official page', ms: 'Laman rasmi' },
    'pg.bar.webLong': { en: 'Open the official page (new tab)', ms: 'Buka laman rasmi (tab baru)' },
    'pg.bar.save': { en: 'Save', ms: 'Simpan' },
    'pg.bar.saved': { en: 'Saved', ms: 'Disimpan' },
    'pg.hanko': { en: 'Saved', ms: 'Disimpan' },
    'pg.newtab': { en: '(opens in a new tab)', ms: '(dibuka dalam tab baru)' },
    'pg.call': { en: 'Call', ms: 'Telefon' },
    'pg.callLong': { en: 'Call {name} {num}', ms: 'Telefon {name} {num}' },
    'pg.web.go': { en: 'Official page', ms: 'Laman rasmi' },
    'pg.free': { en: 'Free', ms: 'Percuma' },
    'pg.hoursK': { en: 'Hours', ms: 'Waktu' },
    'pg.today': { en: 'Today {h}', ms: 'Hari ini {h}' },
    'pg.closedToday': { en: 'Closed today', ms: 'Tutup hari ini' },
    'pg.closedNow': { en: 'Closed now', ms: 'Tutup sekarang' },
    'pg.openNow': { en: 'Open now', ms: 'Buka sekarang' },
    'pg.h24': { en: '24 hours', ms: '24 jam' },
    'pg.zalo': { en: 'Message on WhatsApp', ms: 'Mesej di WhatsApp' },
    'pg.fb': { en: 'Facebook page', ms: 'Halaman Facebook' },
    'pg.chat': { en: 'Online chat', ms: 'Chat dalam talian' },
    'pg.web': { en: 'Official page', ms: 'Laman rasmi' },
    'pg.msOnly': { en: 'In Malay only — you can show this part to the staff.', ms: '' }
  });

  /* ---------------------------------------------------------------- opening hours (best effort)
   * Reads the English text of contact.hours, e.g. "24/7", "Mon–Fri 7:30–11:30, 13:30–17:00", "Monday to Saturday,
   * 8am–5pm (closed on public holidays)"; Malay forms like "Isnin–Jumaat 8.00 pagi–5.00 petang" are read too. Returns null when it can't
   * tell. Holidays are not known, so the full text is always shown as well. Exported as SM.hoursToday. */
  var DOW = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
  var DAY_RE = /\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*\.?/g;
  function parseDays(spec) {
    spec = spec.toLowerCase();
    if (/every ?day|daily|7 days|all week|seven days/.test(spec)) return [0, 1, 2, 3, 4, 5, 6];
    var out = {};
    if (/weekday/.test(spec)) [1, 2, 3, 4, 5].forEach(function (d) { out[d] = 1; });
    var rng = /\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*\.?\s*(?:–|—|-|to|through|till|until)\s*(sun|mon|tue|wed|thu|fri|sat)[a-z]*\.?/g, m;
    while ((m = rng.exec(spec))) { for (var d = DOW[m[1]]; ; d = (d + 1) % 7) { out[d] = 1; if (d === DOW[m[2]]) break; } }
    spec.replace(rng, ' ').replace(DAY_RE, function (x, k) { out[DOW[k]] = 1; return x; });
    return Object.keys(out).map(Number);
  }
  var TIME_RE = /(\d{1,2})(?:[:h.](\d{2}))?\s*(am|pm)?\s*(?:–|—|-|to)\s*(\d{1,2})(?:[:h.](\d{2}))?\s*(am|pm)?/gi;
  function mins(h, m, ap) {
    h = +h; m = +(m || 0);
    if (ap) { ap = ap.toLowerCase(); if (ap === 'pm' && h < 12) h += 12; if (ap === 'am' && h === 12) h = 0; }
    return h * 60 + m;
  }
  function hoursToday(h, now) {
    var txt = h && typeof h === 'object' ? (h.en || h.ms || '') : String(h || '');
    if (!txt) return null;
    now = now || new Date();
    var dow = now.getDay(), cur = now.getHours() * 60 + now.getMinutes();
    var low = txt.toLowerCase();
    var main = low.replace(/\([^)]*\)/g, ' ');
    if (/24\s*\/\s*7|24 ?h(ours)?\b|24 jam|round the clock/.test(main) && !/\d{1,2}[:h.]\d{2}\s*(–|-|to)/.test(main)) return { open: true, label: t('pg.h24'), h24: true };
    var closed = {};
    (low.match(/closed[^.;)]*/g) || []).forEach(function (c) { c.replace(DAY_RE, function (x, k) { closed[DOW[k]] = 1; return x; }); });
    if (closed[dow]) return { open: false, closedDay: true, label: t('pg.closedToday') };
    var segs = main.split(/[;\n]|\.\s/).filter(function (x) { return /\d/.test(x) && !/^\s*(whatsapp|chat|email|facebook)/.test(x); });
    var hit = null, anyDays = false;
    segs.forEach(function (sg) {
      if (hit) return;
      TIME_RE.lastIndex = 0;
      var first = TIME_RE.exec(sg);
      if (!first) return;
      var days = parseDays(sg.slice(0, first.index) + ' ' + sg.slice(first.index).replace(TIME_RE, ' '));
      if (days.length) anyDays = true; else days = [0, 1, 2, 3, 4, 5, 6];
      if (days.indexOf(dow) === -1) return;
      TIME_RE.lastIndex = 0;
      var m, ranges = [], open = false;
      while ((m = TIME_RE.exec(sg))) {
        var a = mins(m[1], m[2], m[3] || (m[6] && +m[1] < +m[4] ? m[6] : null)), b = mins(m[4], m[5], m[6]);
        if (b <= a) b += 24 * 60;
        if ((cur >= a && cur < b) || (cur + 1440 < b)) open = true;
        ranges.push(m[0].replace(/\s+/g, ''));
      }
      var lab = ranges.join(', ');
      hit = { open: open, label: t('pg.today', { h: lab }), range: lab };
    });
    if (hit) return hit;
    if (anyDays) return { open: false, closedDay: true, label: t('pg.closedToday') };
    return null;
  }
  SM.hoursToday = hoursToday;
  function hoursLine(c) {
    var h = hoursToday(c && c.hours);
    if (!h) return '';
    return h.label + (h.closedDay || h.open ? '' : ' · ' + t('pg.closedNow'));
  }
  // A phone labelled as the night / holiday or 24-hour line is not bound by the office hours.
  var ALWAYS_LINE = /24\s*\/\s*7|24 ?h|24 jam|night|holiday|malam|cuti/i;
  function statusOf(c) {
    var lab = c && c.phoneLabel ? (typeof c.phoneLabel === 'object' ? (c.phoneLabel.en || '') + ' ' + (c.phoneLabel.ms || '') : c.phoneLabel) : '';
    var hs = c && c.phone && !ALWAYS_LINE.test(lab || '') ? hoursToday(c.hours) : null;
    if (!hs) return null;
    return { open: !!hs.open, h24: !!hs.h24, range: hs.range || '', text: hs.h24 ? t('pg.h24') : hs.closedDay ? t('pg.closedToday') : hs.open ? t('pg.openNow') : t('pg.closedNow') };
  }

  /* ---------------------------------------------------------------- helpers */
  function shortName(p) {
    var n = L(p.name);
    var s = n.replace(/\s*\([^)]*\)/g, '').trim();
    return s || n;
  }
  SM.programShortName = SM.programShortName || shortName;

  function telHref(n) {
    return 'tel:' + String(n).replace(/[^\d+#*]/g, '').replace(/#/g, '%23');
  }
  SM.telHref = SM.telHref || telHref;
  // free to call: 1-800 numbers (toll-free in Malaysia) and the emergency / Talian Kasih / HEAL lines
  function freeNum(n) { var d = String(n || '').replace(/\D/g, ''); return /^1800/.test(d) || /^(999|112|15999|15555)$/.test(d); }

  // English on screen and a field with Malay only: say so (and mark it for screen readers)
  function viOnly(o) { return en() && !!o && typeof o === 'object' && !Array.isArray(o) && !o.en && !!o.ms; }
  function viNote() { return '<p class="pg-ja-note">' + esc(t('pg.msOnly')) + '</p>'; }
  function langAttr(o) { return viOnly(o) ? ' lang="ms"' : ''; }
  function list(a) { return Array.isArray(a) ? a.filter(function (x) { return x != null && String(L(x)).trim() !== ''; }) : []; }
  function newTab() { return '<span class="sr-only">' + esc(t('pg.newtab')) + '</span>'; }
  function webOf(p) { var c = p.contact || {}; return c.web || (p.source && p.source.url) || ''; }
  function MU() { return SM.matchUtil || {}; }
  // answers.area when it is one of the 16 states / FTs (a 2-digit code), else null
  function myArea() {
    var a = SM.state && SM.state.answers ? SM.state.answers.area : null;
    return typeof a === 'string' && /^\d{2}$/.test(a) ? a : null;
  }
  // (v6–v8: the person's own 区市町村 office for national schemes; Malaysia has no such per-city record: inert)
  function localInfo() { return null; }
  function localHtml() { return ''; }
  SM.localOffice = SM.localOffice || function () { return null; };
  function placeName(code) { return MU().prefName ? MU().prefName(code, en()) : ''; }

  function repayInfo(p) {
    if (p.repay === 'none' || (!p.repay && p.kind === 'grant')) return { v: t('ui.repay.none'), tone: 'free' };
    if (p.repay === 'conditional' || p.kind === 'loan_forgivable') return { v: t('ui.repay.conditional'), tone: 'loan' };
    if (p.repay === 'yes' || p.kind === 'loan') return { v: t('ui.repay.yes'), tone: 'loan' };
    return null;
  }

  function areaName(code) { return code ? placeName(String(code)) : ''; }

  /* amount text set like a price in print: only MONEY numbers (after RM, or followed by juta / ribu / million / %, or a
     multiplier like "2 kali") are big; other numbers (Form 5, 2026) stay body size. Text in ( ) is a small note. The
     first plain money number (RM300) gets data-count, so it rolls in like a station board. */
  var UNIT = '(?:juta|ribu|ringgit|million|billion|thousand|%|kali|times)(?![a-z])';
  var MONEY_AFTER = new RegExp('^\\s*' + UNIT, 'i');
  var MONEY_BEFORE = /rm\s*$/i;
  var HAS_AMT = new RegExp('\\d[\\d.,]*\\s*' + UNIT + '|rm\\s*\\d', 'i');
  function numHtml(s, o) {
    var out = '', last = 0, re = /\d[\d.,]*/g, m;
    while ((m = re.exec(s))) {
      var num = m[0].replace(/[.,]+$/, '');
      re.lastIndex = m.index + num.length;
      out += esc(s.slice(last, m.index));
      var money = MONEY_AFTER.test(s.slice(m.index + num.length)) || MONEY_BEFORE.test(s.slice(0, m.index)), attr = '';
      if (money && o.count && !o.counted && /^\d+$/.test(num)) {
        var v = parseInt(num, 10);
        if (isFinite(v) && v >= 3 && v < 10000) { o.counted = true; attr = ' data-count="' + v + '"'; }
      }
      // long amounts (RM12,000.50): a size step down so the number never breaks inside
      var len = num.length >= 10 ? ' is-xlong' : num.length >= 7 ? ' is-long' : '';
      out += money ? '<b class="amt-n' + len + '"' + attr + '>' + esc(num) + '</b>' : '<span class="amt-o">' + esc(num) + '</span>';
      last = m.index + num.length;
    }
    return out + esc(s.slice(last));
  }
  function amtHtml(s, o) {
    o = o || {};
    s = String(s);
    var out = '', buf = '', depth = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === '(') {
        if (depth === 0) { out += numHtml(buf, o); buf = ''; }
        depth++; buf += ch;
      } else if (ch === ')' && depth > 0) {
        buf += ch; depth--;
        if (depth === 0) { out += '<span class="pg-amt-note">' + numHtml(buf, {}) + '</span>'; buf = ''; }
      } else buf += ch;
    }
    if (buf) out += depth > 0 ? '<span class="pg-amt-note">' + numHtml(buf, {}) + '</span>' : numHtml(buf, o);
    return out;
  }
  /* "A: RM200; B: RM100" → one line each (parts split at ' / ' and '; ', outside brackets) */
  function amountParts(str) {
    var out = [], buf = '', depth = 0;
    str = String(str);
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      if (ch === '(') depth++;
      else if (ch === ')' && depth > 0) depth--;
      if (depth === 0 && (str.substr(i, 2) === '; ' || str.substr(i, 3) === ' / ')) { out.push(buf.trim()); buf = ''; i += ch === ';' ? 1 : 2; }
      else buf += ch;
    }
    if (buf.trim()) out.push(buf.trim());
    return out.filter(Boolean);
  }

  /* ---------------------------------------------------------------- masthead */
  function head(p, o) {
    var cat = (p.cat && p.cat[0]) || 'procedures';
    var bits = [];
    if (p.basis) bits.push('<span class="pg-basis">' + esc(SM.ui.basisLabel(p)) + '</span>');
    var cats = (p.cat || [cat]).slice(0, 2).map(function (k) { return SM.ui.catLabel(k); }).filter(Boolean);
    if (cats.length) bits.push('<span>' + esc(cats.join(', ')) + '</span>');
    var tags = [];
    if (p.for && p.for.careOnly) tags.push(SM.ui.tag(t('pg.careOnly'), 'local'));
    if (p.right) tags.push(SM.ui.tag(t('pg.right'), 'right'));
    // one short sub-line at most (SPEC-v5: ≤ 25 chars); a long hook stays in もらえるもの
    var hook = L(p.hook);
    if (hook && hook.length > 70) hook = '';
    var still = o.still;
    return '<header class="pg-head">' +
      '<div class="pg-mast"' + (still ? '' : rv('mark', 0)) + '>' + SM.ui.catIcon(cat, 'lg', { hero: true }) + '</div>' +
      '<div class="pg-meta">' +
        '<p class="pg-eyebrow">' + bits.join('<span class="pg-sep" aria-hidden="true">·</span>') + '</p>' +
        (tags.length ? '<p class="pg-tags"' + (still ? '' : rv('fade', 260)) + '>' + tags.join('') + '</p>' : '') +
      '</div>' +
      '<h1 class="pg-title" data-vt-hero="title"' + (still ? '' : rv('line', 60)) + '>' + esc(L(p.name)) + '</h1>' +
      '<span class="pg-title-rule"' + (still ? '' : rv('rule', 180)) + ' aria-hidden="true"></span>' +
      (hook ? '<p class="pg-hook"' + langAttr(p.hook) + (still ? '' : rv('up', 260)) + '>' + SM.ui.marker(hook) + '</p>' : '') +
    '</header>';
  }

  function tokyoNote() { return ''; }   // (v7: a prefecture's own version of a national scheme; none in Malaysia)

  /* ---------------------------------------------------------------- key facts: 3 label / value cells */
  function deadlineHead(p) {
    var d = p.deadline;
    if (!d) return '';
    // months → 「4月〜6月」; otherwise the first clause of the written text (leaveMonths is a planning hint for
    // やること, not a deadline: 「出る4か月前」 would misread as the last day to apply)
    var src = d.months && d.months.length && SM.ui.deadlineShort ? SM.ui.deadlineShort(d) : L(d);
    if (!src && SM.ui.deadlineShort) src = SM.ui.deadlineShort(d);
    var h = SM.ui.factSplit ? SM.ui.factSplit(src).head : src;
    var max = 40;
    if (h.length > max) { var c = h.search(/[,;]\s/); if (c > 3 && c <= max + 4) h = h.slice(0, c); }
    return h;
  }
  function factCells(p, o) {
    var cells = [];
    var amount = L(p.amount);
    if (amount) {
      var parts = amountParts(amount);
      var txt = parts[0] || amount, more = parts.length > 1;
      // ONE amount: stop at the first ', ' / ' + ' that closes an amount ("RM200 a month, plus …" → "RM200 a month" + more)
      var top = txt.replace(/\([^)]*\)/g, function (m) { return new Array(m.length + 1).join('\u0000'); });
      var reCut = /\s\+\s|,\s|;\s/g, mm;
      while ((mm = reCut.exec(top))) { var lft = txt.slice(0, mm.index); if (HAS_AMT.test(lft)) { txt = txt.slice(0, mm.index).trim(); more = true; break; } }
      var free = /^(free|percuma)/i.test(txt) && !HAS_AMT.test(txt);
      var loan = /^loan/.test(p.kind || '') || p.repay === 'yes' || p.repay === 'conditional';
      var grant = p.kind === 'grant' || p.repay === 'none';
      var label = free ? t('pg.k.cost') : loan ? t('pg.k.loan') : grant ? t('pg.k.grant') : HAS_AMT.test(txt) ? t('pg.k.amount') : t('pg.k.what');
      cells.push({
        k: label, cls: 'is-amount' + (free ? ' tone-free' : ''), wide: true, attrs: langAttr(p.amount),
        html: free ? esc(t('pg.free')) : '<span class="pg-amt-line">' + amtHtml(txt, { count: !o.still }) + '</span>' +
          (more ? '<span class="pg-k-more">' + esc(t('ui.amountMore')) + '</span>' : '')
      });
    }
    var r = repayInfo(p);
    if (r) cells.push({ k: t('pg.f.repay'), html: esc(r.v), cls: 'tone-' + r.tone });
    var c = p.contact || {};
    var st = c.phone ? statusOf(c) : null;
    var hrsCell = null;
    if (st) {
      hrsCell = { k: t('pg.k.hours'), cls: 'is-hours' + (st.open ? ' is-open' : ''),
        html: '<span class="pg-dot" aria-hidden="true"></span>' + esc(st.text) + (st.range && !st.h24 ? '<small data-noruby>' + esc(st.range) + '</small>' : '') };
    } else if (/24\s*\/\s*7|24 ?h|24 jam/i.test(L(c.hours) || '')) {
      hrsCell = { k: t('pg.k.hours'), cls: 'is-hours is-open', html: '<span class="pg-dot" aria-hidden="true"></span>' + esc(t('pg.h24')) };
    }
    var dl = deadlineHead(p);
    var timed = p.deadline && ((p.deadline.months && p.deadline.months.length) || !p.deadline.always);
    var dlCell = dl ? { k: t(timed ? 'pg.f.deadline' : 'pg.s.when'), html: esc(dl), cls: timed ? 'tone-deadline' : '', attrs: langAttr(p.deadline), wide: dl.length > 22 } : null;
    // a hotline: 受付 first; everything else: 締切 first
    var order = p.kind === 'hotline' || !p.deadline ? [hrsCell, dlCell] : [dlCell, hrsCell];
    order.forEach(function (x) { if (x) cells.push(x); });
    if (cells.length < 3 && p.effort) {
      var lvl = { low: 1, mid: 2, high: 3 }[p.effort] || 0;
      cells.push({
        k: t('pg.f.effort'), cls: 'is-effort',
        html: '<span class="pg-meter-row"><span class="pg-meter" data-lvl="' + lvl + '" aria-hidden="true">' +
          [1, 2, 3].map(function (i) { return '<i class="' + (i <= lvl ? 'is-on' : '') + '"></i>'; }).join('') + '</span>' +
          '<span class="pg-meter-t">' + esc(t('pg.effort.s' + lvl)) + '</span></span>'
      });
    }
    if (cells.length < 3 && p.basis) cells.push({ k: t('pg.f.basis'), html: esc(SM.ui.basisLabel(p)) });
    return cells.slice(0, 3);
  }
  function facts(p, o) {
    var cells = factCells(p, o);
    if (!cells.length) return '';
    // in reading order: halves pair up; a half left alone before a wide cell (or at the end) becomes wide
    var col = 0, prev = null;
    cells.forEach(function (c) {
      if (c.wide) { if (col === 1 && prev) prev.wide = true; col = 0; }
      else if (col === 0) col = 1;
      else { c.right = true; col = 0; }
      prev = c;
    });
    if (col === 1 && prev) prev.wide = true;
    return '<section class="pg-glance" aria-labelledby="pg-h-facts">' +
      '<h2 class="sr-only" id="pg-h-facts">' + esc(t('pg.facts')) + '</h2>' +
      '<dl class="pg-facts"' + (o.still ? '' : ' data-reveal-stagger="70"') + '>' + cells.map(function (c) {
        return '<div class="pg-f' + (c.wide ? ' is-wide' : '') + (c.right ? ' is-r' : '') + (c.cls ? ' ' + c.cls : '') + '">' +
          '<dt>' + esc(c.k) + '</dt><dd' + (c.attrs || '') + '>' + c.html + '</dd></div>';
      }).join('') + '</dl></section>';
  }

  /* ---------------------------------------------------------------- actions (inline + sticky bar) */
  function saveBtn(p, cls, lOn, lOff, aria) {
    var saved = SM.isSaved(p.id);
    return '<button type="button" class="' + cls + (saved ? ' is-saved' : '') + '" data-act="save" data-id="' + esc(p.id) + '" aria-pressed="' + saved + '"' +
      ' data-label-on="' + esc(lOn) + '" data-label-off="' + esc(lOff) + '"' + (aria ? ' aria-label="' + esc(aria) + '"' : '') + ' data-press>' +
      ic(saved ? 'star-fill' : 'star') + '<span class="save-label">' + esc(saved ? lOn : lOff) + '</span>' +
      '<span class="pg-hanko" aria-hidden="true" data-noruby>' + esc(t('pg.hanko')) + '</span></button>';
  }
  function actions(p, o) {
    var c = p.contact || {};
    var web = webOf(p);
    var st = c.phone ? statusOf(c) : null;
    var main = '';
    if (c.phone) {
      main = '<a class="btn btn-primary btn-block btn-lg pg-call-btn pg-main-act" href="' + esc(telHref(c.phone)) + '" data-press' +
        ' aria-label="' + esc(t('pg.callLong', { name: L(c.phoneLabel) || shortName(p), num: c.phone }) + (st ? ' (' + st.text + ')' : '')) + '">' +
        '<span class="pg-call-l">' + ic('phone') + '<span>' + esc(t('pg.call')) + '</span></span>' +
        '<b class="pg-call-num" data-noruby>' + esc(c.phone) + '</b></a>';
    } else if (web) {
      main = '<a class="btn btn-primary btn-block btn-lg pg-web-btn pg-main-act" href="' + esc(web) + '" target="_blank" rel="noopener noreferrer" data-press>' +
        '<span>' + esc(t('pg.web.go')) + '</span>' + ic('external') + newTab() + '</a>';
    }
    var save = saveBtn(p, 'btn pg-save' + (main ? '' : ' is-main'), t('pg.bar.saved'), t('pg.bar.save'), t('ui.save') + ': ' + shortName(p));
    var second = c.phone && web ? '<a class="btn pg-web2" href="' + esc(web) + '" target="_blank" rel="noopener noreferrer" data-press>' +
      '<span>' + esc(t('pg.bar.webFull')) + '</span>' + ic('external') + newTab() + '</a>' : '';
    return '<div class="pg-actions no-print" id="pg-actions" role="group" aria-label="' + esc(t('pg.bar')) + '"' + (o.still ? '' : rv('up', 220)) + '>' +
      main + '<div class="pg-act-row' + (second ? '' : ' is-one') + '">' + save + second + '</div></div>';
  }
  function actionBar(p) {
    var c = p.contact || {};
    var web = webOf(p);
    var st = c.phone ? statusOf(c) : null;
    var main = '';
    // FIX-B (F04): a program applied for at the person's own office: that office's phone rides in the bar too
    var li = !c.phone ? localInfo(p) : null, off = li && li.office && li.office.phone ? li.office : null;
    var local = off ? '<a class="pg-act pg-act-local" href="' + esc(telHref(off.phone)) + '" data-press aria-label="' + esc(t('pg.local.callLong', { name: off.name, num: off.phone })) + '">' + ic('phone') +
      '<span class="pg-act-call-t"><b>' + esc(t('pg.local.call')) + '</b><small data-noruby>' + esc(off.phone) + '</small></span></a>' : '';
    if (c.phone) {
      main = '<a class="pg-act pg-act-call" href="' + esc(telHref(c.phone)) + '" data-press aria-label="' + esc(t('pg.callLong', { name: shortName(p), num: c.phone }) + (st ? ' (' + st.text + ')' : '')) + '">' + ic('phone') +
        '<span class="pg-act-call-t"><b>' + esc(t('pg.call')) + '</b><small data-noruby>' + esc(c.phone) + '</small></span></a>';
    } else if (web) {
      main = '<a class="pg-act pg-act-web' + (local ? ' is-short' : '') + '" href="' + esc(web) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(t('pg.bar.webLong')) + '"><span>' + esc(t('pg.bar.webFull')) + '</span>' + ic('external') + '</a>';
    }
    return '<div class="pg-bar no-print' + (main || local ? '' : ' is-solo') + (local ? ' has-local' : '') + '" id="pg-bar" role="group" aria-label="' + esc(t('pg.bar')) + '">' +
      saveBtn(p, 'pg-act pg-act-save', t('pg.bar.saved'), t('pg.bar.save'), t('ui.save') + ': ' + shortName(p)) + main + local + '</div>';
  }

  /* ---------------------------------------------------------------- collapsed sections */
  /* acc(key, title, meta, body): <section> + <h2><button aria-expanded> + a region (hidden; "until-found" where the
     browser supports it, so find-in-page still reaches the text). Opening: SM.motion.expand (the space opens, the
     rows below slide down), then the rows inside cascade in. */
  var UNTIL_FOUND = typeof document !== 'undefined' && document.body && ('onbeforematch' in document.body);
  var OPEN = { id: null, keys: {} };
  function acc(p, key, title, meta, body) {
    if (!body) return '';
    var open = OPEN.id === p.id && !!OPEN.keys[key];
    var bid = 'pg-acc-' + key, hid = 'pg-acc-b-' + key;
    return '<section class="pg-acc' + (open ? ' is-open' : '') + '" data-acc="' + key + '">' +
      '<h2 class="pg-acc-h"><button type="button" class="pg-acc-btn" id="' + hid + '" data-act="pg-acc" data-press="ink" aria-expanded="' + open + '" aria-controls="' + bid + '">' +
        '<span class="pg-acc-t">' + esc(title) + '</span>' +
        (meta ? '<span class="pg-acc-meta" data-noruby>' + esc(meta) + '</span>' : '') +
        '<span class="more-ic pg-acc-ic" aria-hidden="true"></span></button></h2>' +
      '<div class="pg-acc-body" id="' + bid + '" role="region" aria-labelledby="' + hid + '"' + (open ? '' : (UNTIL_FOUND ? ' hidden="until-found"' : ' hidden')) + '>' + body + '</div>' +
    '</section>';
  }

  /* 対象 */
  /* v7 (Kanto): where it applies, as one label / value line: 住んでいる所 神奈川県 (eligibleBy 'residence'), 巣立った所
     (eligibleBy 'origin': where you left care, not where you live), else 地域; a list of 町村 is cut after 4 names */
  function areaLine(p) {
    var as = ((p.for && p.for.areas) || []).map(String);   // only areas the record names (not 東京都's implicit one)
    if (!as.length) return '';
    var names = as.map(placeName).filter(Boolean);
    if (!names.length) return '';
    var sep = ', ';
    var v = names.length > 6 ? t('pg.area.more', { list: names.slice(0, 4).join(sep), n: names.length }) : names.join(sep);
    var origin = p.eligibleBy === 'origin';
    var k = origin ? 'pg.area.origin' : p.eligibleBy === 'residence' ? 'pg.area.k' : 'pg.area.where';
    return '<p class="pg-area"><span class="pg-area-k">' + esc(t(k)) + '</span>' +
      '<span class="pg-area-v">' + esc(v) + '</span>' +
      (origin ? '<span class="pg-area-n">' + esc(t('pg.area.originNote')) + '</span>' : '') + '</p>';
  }
  function whoBody(p) {
    var who = L(p.who), area = areaLine(p);
    if (!who) return area;
    return area + (viOnly(p.who) ? viNote() : '') + '<p class="pg-text"' + langAttr(p.who) + '>' + esc(who) + '</p>';
  }
  /* もらえるもの / 内容: the summary, then every amount line with its notes */
  function getBody(p) {
    var amount = L(p.amount), summary = L(p.summary), hook = L(p.hook);
    var html = '';
    if (hook && hook.length > 70) html += '<p class="pg-text pg-text-hook"' + langAttr(p.hook) + '>' + esc(hook) + '</p>';
    if (summary) html += '<p class="pg-text"' + langAttr(p.summary) + '>' + esc(summary) + '</p>';
    if (amount) {
      var parts = amountParts(amount);
      html += '<ul class="pg-amts"' + langAttr(p.amount) + '>' + parts.map(function (s) { return '<li>' + amtHtml(s, {}) + '</li>'; }).join('') + '</ul>';
    }
    return html;
  }
  /* 手続き: 時期 → steps (申し込み · 窓口 · 持ちもの checklist) → 連絡先 → 場所 → 支援者メモ */
  function docsDone(id) {
    var all = SM.store.get('pgDocs', {}) || {};
    return Array.isArray(all[id]) ? all[id] : [];
  }
  function docsCounter(done, total) {
    var all = done >= total;
    return '<span class="pg-docs-count' + (all ? ' is-all' : '') + '" id="pg-docs-count"><span class="sr-only">' + esc(t('pg.s.docsCount')) + ' </span>' +
      '<b class="pg-docs-n" id="pg-docs-n">' + done + '</b><span class="pg-docs-of"> / ' + total + '</span>' +
      '<span class="pg-docs-all" aria-hidden="' + (all ? 'false' : 'true') + '"' + (all ? '' : ' hidden') + '>' + esc(t('pg.s.docsAll')) + '</span></span>';
  }
  function stepsHtml(p) {
    var items = [];
    var how = L(p.how), where = L(p.where), docs = list(p.docs);
    if (how) items.push({ title: t('pg.s.how'), body: '<p' + langAttr(p.how) + '>' + esc(how) + '</p>' });
    if (where) items.push({ title: t('pg.s.where'), body: '<p' + langAttr(p.where) + '>' + esc(where) + '</p>' });
    if (docs.length) {
      var done = docsDone(p.id).filter(function (i) { return i < docs.length; });
      items.push({
        title: t('pg.s.docs'), docs: true, count: docsCounter(done.length, docs.length),
        body: '<ul class="pg-docs">' + docs.map(function (d, i) {
            var on = done.indexOf(i) !== -1;
            return '<li><label class="pg-doc"><input type="checkbox" class="pg-doc-in" data-act="pg-doc" data-i="' + i + '"' + (on ? ' checked' : '') + '>' +
              '<span class="pg-doc-box" aria-hidden="true">' + ic('check') + '</span><span class="pg-doc-t">' + esc(L(d)) + '</span></label></li>';
          }).join('') + '</ul><p class="pg-note">' + esc(t('pg.s.docsNote')) + '</p>'
      });
    }
    if (!items.length) return '';
    var jo = viOnly(p.how) || viOnly(p.where);
    return (jo ? viNote() : '') + '<div class="pg-steps-wrap"><span class="pg-rail" aria-hidden="true"><i class="pg-rail-fill"></i></span>' +
      '<ol class="pg-steps">' + items.map(function (s, i) {
        return '<li class="pg-step' + (s.docs ? ' is-docs' : '') + '"><span class="pg-step-n" aria-hidden="true">' + (i + 1) + '</span>' +
          '<div class="pg-step-body"><h3 class="pg-step-t"><span>' + esc(s.title) + '</span>' + (s.count || '') + '</h3>' + s.body + '</div></li>';
      }).join('') + '</ol></div>';
  }
  function whenHtml(p) {
    var d = L(p.deadline);
    if (!d) return '';
    return '<dl class="pg-kv"><div><dt>' + esc(t('pg.s.when')) + '</dt><dd' + langAttr(p.deadline) + '>' + esc(d) + '</dd></div></dl>';
  }
  function contactHtml(p) {
    var c = p.contact;
    if (!c || !(c.phone || c.line || c.whatsapp || c.facebook || c.chat || c.web || L(c.hours))) return '';
    var html = '<div class="pg-contact"><h3 class="pg-sub-h">' + esc(t('pg.contact')) + '</h3>';
    if (c.phone) {
      var free = freeNum(c.phone) && !/free|percuma/i.test(L(c.phoneLabel) || '');
      var line = hoursLine(c);
      var st = statusOf(c);
      html += '<div class="pg-tel">' +
        '<p class="pg-tel-label"' + langAttr(c.phoneLabel) + '>' + esc(L(c.phoneLabel) || t('ui.phone')) + (free ? ' ' + SM.ui.tag(t('pg.free'), 'free') : '') + '</p>' +
        '<div class="pg-tel-row"><a class="pg-tel-num" href="' + esc(telHref(c.phone)) + '" tabindex="-1" aria-hidden="true" data-noruby>' + esc(c.phone) + '</a>' +
          '<a class="btn btn-secondary btn-sm pg-tel-call" href="' + esc(telHref(c.phone)) + '" data-press aria-label="' + esc(t('pg.callLong', { name: L(c.phoneLabel) || shortName(p), num: c.phone })) + '">' + ic('phone') + '<span>' + esc(t('pg.call')) + '</span></a></div>' +
        (line ? '<p class="pg-today' + (st && st.open ? ' is-open' : '') + '"><i aria-hidden="true"></i>' + esc(line) + '</p>' : '') +
      '</div>';
    }
    var hrs = L(c.hours);
    if (hrs) html += '<dl class="pg-hours"><dt>' + esc(t('pg.hoursK')) + '</dt><dd' + langAttr(c.hours) + '>' + esc(hrs) + '</dd></dl>';
    var links = [];
    if (c.whatsapp || c.line) links.push([c.whatsapp || c.line, t('pg.zalo')]);
    if (c.facebook) links.push([c.facebook, t('pg.fb')]);
    if (c.chat) links.push([c.chat, t('pg.chat')]);
    if (c.web) links.push([c.web, t('pg.web')]);
    links.forEach(function (x) {
      var host = ''; try { host = x[0].replace(/^https?:\/\//, '').split('/')[0]; } catch (e) { }
      html += '<a class="pg-link-row" href="' + esc(x[0]) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="pg-link-t">' + esc(x[1]) + '</span><span class="pg-link-host">' + esc(host) + '</span>' + ic('external', 'pg-link-go') + newTab() + '</a>';
    });
    return html + '</div>';
  }
  function locRow(p, l, i) {
    var name = l.name || shortName(p);
    var lp = l.pref || l.area, area = areaName(lp);
    var rows = [];
    if (l.addr) rows.push([t('pg.loc.addr'), esc(l.addr)]);
    if (l.hours) rows.push([t('pg.loc.hours'), esc(L(l.hours))]);
    if (l.phone) rows.push([t('pg.loc.tel'), '<a class="pg-loc-tel" href="' + esc(telHref(l.phone)) + '" data-noruby>' + esc(l.phone) + '</a>']);
    if (l.note) rows.push([t('pg.loc.note'), esc(L(l.note))]);
    var acts = [];
    if (lp) acts.push(SM.ui.button(t('pg.loc.map'), { href: '#/map/' + enc(lp) + '/' + enc(p.id + '~' + i), variant: 'secondary', size: 'sm', icon: 'pin', arrow: true }));
    if (typeof l.lat === 'number' && typeof l.lng === 'number') {
      acts.push('<a class="pg-tlink" href="https://www.google.com/maps/search/?api=1&amp;query=' + l.lat + ',' + l.lng + '" target="_blank" rel="noopener noreferrer"><span>' + esc(t('pg.loc.gmap')) + '</span>' + ic('external', 'pg-tlink-ext') + newTab() + '</a>');
    }
    return '<li class="pg-loc">' +
      '<h4 class="pg-loc-name">' + esc(name) + (area ? '<span class="pg-loc-area">' + esc(area) + '</span>' : '') + '</h4>' +
      (rows.length ? '<dl class="pg-loc-kv">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' : '') +
      (acts.length ? '<div class="pg-loc-actions">' + acts.join('') + '</div>' : '') +
    '</li>';
  }
  function placesHtml(p) {
    var locs = Array.isArray(p.locations) ? p.locations.filter(Boolean) : [];
    if (!locs.length) return '';
    var mine = SM.state && SM.state.answers ? SM.state.answers.area : null;
    var idx = locs.map(function (l, i) { return { l: l, i: i }; });
    if (mine) idx.sort(function (a, b) { return ((b.l.pref || b.l.area) === mine) - ((a.l.pref || a.l.area) === mine) || a.i - b.i; });
    var first = idx.slice(0, 3), rest = idx.slice(3);
    var lj = '';
    var html = '<div class="pg-places"><h3 class="pg-sub-h">' + esc(t('pg.places')) + '</h3>' +
      '<ul class="pg-locs"' + lj + '>' + first.map(function (x) { return locRow(p, x.l, x.i); }).join('') + '</ul>';
    if (rest.length) {
      html += '<details class="disclose pg-more"><summary><span>' + esc(t('pg.loc.more', { n: rest.length })) + '</span></summary>' +
        '<ul class="pg-locs"' + lj + '>' + rest.map(function (x) { return locRow(p, x.l, x.i); }).join('') + '</ul></details>';
    }
    return html + '</div>';
  }
  function howBody(p) {
    var parts = whenHtml(p) + stepsHtml(p) + contactHtml(p) + placesHtml(p);
    return parts ? parts + supporter(p) : '';
  }
  /* 窓口でこう聞く */
  function askCopyText(p) {
    var a = list(p.ask);
    return t('pg.ask.copyHead', { name: shortName(p) }) + '\n' + a.map(function (q, i) { return (i + 1) + '. ' + L(q); }).join('\n');
  }
  function asksBody(p) {
    var a = list(p.ask);
    if (!a.length) return '';
    return (viOnly(a[0]) ? viNote() : '') +
      '<ol class="pg-asks"' + langAttr(a[0]) + '>' + a.map(function (q, i) {
        return '<li class="pg-ask"><span class="pg-ask-n">' + esc(t('pg.ask.n', { n: i + 1 })) + '</span><p class="pg-ask-q">' + esc(L(q)) + '</p></li>';
      }).join('') + '</ol>' +
      '<div class="pg-ask-actions">' +
        SM.ui.button(t('pg.show'), { act: 'pg-show', variant: 'secondary', size: 'sm', icon: 'text-size', attrs: 'aria-haspopup="dialog" data-press' }) +
        SM.ui.button(t('pg.ask.copy'), { act: 'copy', variant: 'secondary', size: 'sm', icon: 'copy', attrs: 'data-press data-text="' + esc(askCopyText(p)) + '" data-msg="' + esc(t('pg.ask.copied')) + '"' }) +
        '<a class="pg-tlink" href="#/tools/script/' + enc(p.id) + '"><span>' + esc(t('pg.ask.script')) + '</span>' + arrow('r') + '</a>' +
      '</div>';
  }
  /* 気をつけること (safety text: never cut) */
  function cautionBody(p) {
    var c = L(p.caution);
    if (!c) return '';
    return '<p class="pg-text pg-caution-t"' + langAttr(p.caution) + '>' + esc(c) + '</p>';
  }
  function supporterMemo(p) {
    return '<section class="pg-sup" aria-label="' + esc(t('pg.sup')) + '">' + SM.ui.callout('<span' + langAttr(p.supporter) + '>' + esc(L(p.supporter)) + '</span>', 'info', { title: t('pg.sup') }) + '</section>';
  }
  function supporter(p) {
    if (!L(p.supporter)) return '';
    if (SM.state.settings.supporter) return supporterMemo(p);
    return '<p class="pg-sup-hint"><span>' + esc(t('pg.sup.hint')) + '</span>' +
      '<button type="button" class="pg-linkbtn" data-act="pg-supporter">' + esc(t('pg.sup.show')) + '</button></p>';
  }
  /* 出典 (small print) */
  function checkedOf(p) { return (p.source && p.source.checked) || SM.updated; }
  function sourceBody(p) {
    var s = p.source || {};
    var links = [];
    if (s.url) links.push({ org: s.org || s.url, url: s.url });
    (Array.isArray(p.sources2) ? p.sources2 : []).forEach(function (x) { if (x && x.url) links.push({ org: x.org || x.url, url: x.url }); });
    var checked = checkedOf(p);
    var report = t('pg.report.head') + '\n' +
      t('pg.report.prog') + L(p.name) + ' (' + p.id + ')\n' +
      t('pg.report.date') + checked + '\n' +
      t('pg.report.wrong') + '\n\n' +
      t('pg.report.right') + '\n';
    return '<div class="pg-src">' +
      (links.length ? '<ul class="pg-src-links">' + links.map(function (x) {
        return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer"><span>' + esc(x.org) + '</span>' + ic('external', 'pg-src-ext') + newTab() + '</a></li>';
      }).join('') + '</ul>' : '') +
      '<p class="pg-src-meta"><span>' + esc(t('pg.src.checked', { d: SM.fmtDate(checked) })) + '</span>' +
        (p.verifiedBy ? '<span>' + esc(t('pg.src.by', { by: p.verifiedBy })) + '</span>' : '') + '</p>' +
      '<p class="pg-src-warn">' + esc(t('pg.src.warn')) + '</p>' +
      '<div class="pg-report">' +
        SM.ui.button(t('pg.report'), { act: 'copy', variant: 'text', size: 'sm', icon: 'copy', attrs: 'data-text="' + esc(report) + '" data-msg="' + esc(t('pg.report.msg')) + '"' }) +
        '<p>' + esc(t('pg.report.note')) + '</p><a class="pg-tlink pg-report-about" href="#/about"><span>' + esc(t('pg.report.about')) + '</span>' + arrow('r') + '</a>' +
      '</div>' +
    '</div>';
  }
  function sections(p, o) {
    var amount = L(p.amount);
    var docsN = list(p.docs).length, asksN = list(p.ask).length;
    var rows = [
      acc(p, 'who', t('pg.a.who'), '', whoBody(p)),
      acc(p, 'get', t(amount ? 'pg.a.get' : 'pg.a.what'), '', getBody(p)),
      acc(p, 'how', t('pg.a.how'), docsN ? (docsN === 1 ? t('pg.a.docs1') : t('pg.a.docs', { n: docsN })) : '', howBody(p)),
      acc(p, 'ask', t('pg.ask'), asksN ? (asksN === 1 ? t('pg.a.asks1') : t('pg.a.asks', { n: asksN })) : '', asksBody(p)),
      acc(p, 'caution', t('pg.caution'), '', cautionBody(p)),
      acc(p, 'src', t('pg.src'), SM.fmtDate(checkedOf(p)), sourceBody(p))
    ].filter(Boolean);
    // supporter memo without a 手続き section (rare): its own row under the list
    var sup = !howBody(p) ? supporter(p) : '';
    return '<div class="pg-accs"' + (o.still ? '' : ' data-reveal-stagger="50" data-reveal-delay="260"') + '>' + rows.join('') + '</div>' + sup;
  }

  /* opening / closing a section */
  var CASCADE = '.pg-kv > div, .pg-step, .pg-docs > li, .pg-ask, .pg-ask-actions, .pg-tel, .pg-hours, .pg-link-row, .pg-loc, .pg-src-links > li, .pg-amts > li, .pg-text, .pg-sup-hint';
  function cascadeIn(body) {
    var M = motion();
    if (!M || !M.animate || reduced()) return;
    var items = Array.prototype.slice.call(body.querySelectorAll(CASCADE)).filter(function (el) {
      return !el.closest('details:not([open])');
    }).slice(0, 10);
    items.forEach(function (el, i) {
      try { M.animate(el, [{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { spring: 'rise', delay: 70 + Math.min(i, 8) * 50, fill: 'backwards', key: 'pg-casc' }); } catch (e) { }
    });
    // 手続き: the rail draws down and each square stamps in turn
    var fill = body.querySelector('.pg-rail-fill');
    if (fill) { try { M.animate(fill, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 520 + 140 * body.querySelectorAll('.pg-step').length, delay: 120, easing: 'cubic-bezier(0.5, 0, 0.15, 1)', fill: 'backwards', key: 'pg-rail' }); } catch (e) { } }
    Array.prototype.forEach.call(body.querySelectorAll('.pg-step-n'), function (n, i) {
      n.classList.add('is-wait');
      setTimeout(function () { n.classList.remove('is-wait'); if (M.stamp) { try { M.stamp(n); } catch (e) { } } }, 200 + i * 160);
    });
    // 持ちもの: the count rolls up from 0 to what is already ticked
    var cn = body.querySelector('#pg-docs-n');
    if (cn && M.odometer && +cn.textContent > 0) { try { M.odometer(cn, cn.textContent, { from: '0', delay: 300 }); } catch (e) { } }
  }
  function setAcc(sec, open, o) {
    o = o || {};
    var btn = sec.querySelector('.pg-acc-btn'), body = sec.querySelector('.pg-acc-body');
    if (!btn || !body) return;
    var art = sec.closest('.pg[data-id]');
    var id = art ? art.getAttribute('data-id') : null;
    if (OPEN.id !== id) OPEN = { id: id, keys: {} };
    OPEN.keys[sec.getAttribute('data-acc')] = open;
    var apply = function (v) {
      if (v) body.removeAttribute('hidden'); else body.setAttribute('hidden', UNTIL_FOUND ? 'until-found' : '');
      sec.classList.toggle('is-open', v);
      btn.setAttribute('aria-expanded', v ? 'true' : 'false');
    };
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    sec.classList.toggle('is-open', open);
    var M = motion();
    if (!o.instant && M && typeof M.expand === 'function') {
      M.expand(sec, open, { setOpen: apply, body: body });
      if (open) cascadeIn(body);
    } else apply(open);
    if (open) {
      try { if (SM.applyRuby) SM.applyRuby(body); } catch (e) { }
      if (window.requestAnimationFrame) requestAnimationFrame(function () { fitRuby(body); });
    }
  }
  SM.on('pg-acc', function (btn) {
    var sec = btn.closest ? btn.closest('.pg-acc') : null;
    if (!sec) return;
    setAcc(sec, btn.getAttribute('aria-expanded') !== 'true');
  });
  // find-in-page reached hidden text: open that section at once
  if (UNTIL_FOUND) document.addEventListener('beforematch', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('.pg-acc-body') : null;
    var sec = b && b.closest('.pg-acc');
    if (sec) setAcc(sec, true, { instant: true });
  }, true);

  /* ---------------------------------------------------------------- まなぶ, related */
  function lessonsFor(id) {
    var junior = SM.useJr ? SM.useJr() : false;
    var ls = (SM.data.lessons || []).filter(function (l) { return l && l.id && Array.isArray(l.related) && l.related.indexOf(id) !== -1; });
    ls.sort(function (a, b) {
      var ra = junior ? (a.level === 'jr' ? 0 : a.level === 'all' ? 1 : 2) : (a.level === 'jr' ? 2 : 0);
      var rb = junior ? (b.level === 'jr' ? 0 : b.level === 'all' ? 1 : 2) : (b.level === 'jr' ? 2 : 0);
      return ra - rb || (a.related.indexOf(id) - b.related.indexOf(id)) || ((a.order || 99) - (b.order || 99));
    });
    return ls.slice(0, 2);
  }
  SM.lessonsFor = SM.lessonsFor || lessonsFor;
  function lessonRow(l) {
    var done = SM.isLearned ? SM.isLearned(l.id) : false;
    var thumb = illus('learn-cover-' + l.id, { size: 'thumb', animate: false, cls: 'pg-lesson-il' }) || SM.ui.catIcon(l.cat || 'money', 'sm');
    return '<li><a class="pg-lesson" href="#/learn/' + esc(enc(l.id)) + '" data-press="ink">' +
      '<span class="pg-lesson-thumb">' + thumb + '</span>' +
      '<span class="pg-lesson-text"><span class="pg-lesson-t">' + esc(L(l.title)) + '</span>' +
        '<span class="pg-lesson-k"><span>' + esc(t('pg.learn.min', { n: l.minutes || 2 })) + '</span>' + (done ? SM.ui.tag(t('pg.learn.done'), 'free') : '') + '</span></span>' +
      arrow('r', 'pg-lesson-go') + '</a></li>';
  }
  function lessons(p) {
    var ls = lessonsFor(p.id);
    if (!ls.length) return '';
    return '<section class="pg-learn cv" aria-labelledby="pg-h-learn">' +
      SM.ui.sectionHeader(t('pg.learn.h'), { id: 'pg-h-learn' }) +
      '<ul class="pg-lessons" data-reveal-stagger="60">' + ls.map(lessonRow).join('') + '</ul></section>';
  }
  function related(p) {
    var cat = p.cat && p.cat[0];
    if (!cat) return '';
    var area = SM.state && SM.state.answers ? SM.state.answers.area : null;
    // 中学生: nothing made only for older people (same rule as their search results — SPEC-v3 §3)
    var jrOk = SM.isJunior && SM.isJunior() && SM.matchUtil && SM.matchUtil.jrOk;
    var out = (SM.data.programs || []).filter(function (x) {
      if (!x || x.id === p.id || !x.cat || x.cat[0] !== cat) return false;
      if (jrOk && !jrOk(x)) return false;
      // v7: the area rule of the results (SM.matchUtil.usableIn): nothing the person cannot use where they live
      var U = SM.matchUtil;
      if (U && U.usableIn) return U.usableIn(x, area || null) !== false;
      var as = (x.for && x.for.areas) || [];
      if (as.length && as[0] !== '13' && area && area.length === 5 && as.indexOf(area) === -1) return false;
      if (as.length && area === 'other') return false;
      return true;
    });
    // with no area answered, another prefecture's own records go below those for everyone (and this one's prefecture)
    var U2 = SM.matchUtil, myP = U2 && U2.recPref ? U2.recPref(p) : null;
    function far(x) { if (area || !U2 || !U2.recPref) return 0; var rp = U2.recPref(x); return rp && rp !== myP ? 2 : 0; }
    out.sort(function (a, b) {
      var sa = (a.basis === p.basis ? 1 : 0) + ((a.cat || []).filter(function (c) { return (p.cat || []).indexOf(c) !== -1; }).length) - far(a);
      var sb = (b.basis === p.basis ? 1 : 0) + ((b.cat || []).filter(function (c) { return (p.cat || []).indexOf(c) !== -1; }).length) - far(b);
      return sb - sa;
    });
    out = out.slice(0, 3);
    if (!out.length) return '';
    var headHtml = SM.ui.sectionHeader(t('pg.related', { cat: SM.ui.catLabel(cat) }), { action: { label: t('pg.related.all'), href: '#/find/cat/' + cat }, id: 'pg-h-rel' });
    return '<section class="pg-related cv" aria-labelledby="pg-h-rel">' + headHtml +
      '<div class="pcards" data-reveal-stagger="50">' + out.map(function (x) { return SM.ui.programCard(x, { compact: true }); }).join('') + '</div></section>';
  }

  /* ---------------------------------------------------------------- deferred rendering (MOTION-SPEC §6 rule 4) */
  var DEFER = null;   // { id, parts: { name: html } } — filled into [data-defer=name] after the transition
  function canDefer(id) {
    var M = motion();
    if (!M || typeof M.afterTransition !== 'function' || typeof M.inTransition !== 'function') return false;
    try { if (!M.inTransition()) return false; } catch (e) { return false; }
    var r = SM.route || {};
    if (r.kind === 'back' && (r.restoreY || 0) > 160) return false;
    var cur = document.querySelector('#view .pg[data-id]');
    if (cur && cur.getAttribute('data-id') === id) return false;
    return true;
  }
  function slot(name, html, defer) {
    if (!html) return '';
    if (!defer) return html;
    DEFER.parts[name] = html;
    return '<div class="pg-defer" data-defer="' + name + '"></div>';
  }
  function fillDeferred(root, id) {
    var d = DEFER;
    if (!d || d.id !== id) return;
    DEFER = null;
    var instant = !!(SM.route && SM.route.instant);
    Array.prototype.forEach.call(root.querySelectorAll('[data-defer]'), function (el) {
      var html = d.parts[el.getAttribute('data-defer')];
      if (!html) return;
      el.innerHTML = html;
      try { if (SM.applyRuby) SM.applyRuby(el); } catch (e) { }
      var M = motion();
      if (M && M.mount) { try { M.mount(el, { instant: instant }); } catch (e) { } }
    });
    if (window.requestAnimationFrame) requestAnimationFrame(function () { fitRuby(root); });
  }

  /* ---------------------------------------------------------------- the sticky bar
   * One rAF-throttled passive scroll check (a jump — an anchor, a restored position, a fling — can carry the actions
   * from below the screen to above it without ever intersecting, and the bar must still follow). */
  var SCROLL = null;
  function stopObservers() {
    if (SCROLL) { window.removeEventListener('scroll', SCROLL); window.removeEventListener('resize', SCROLL); SCROLL = null; }
  }
  function hasIO() { return typeof window.IntersectionObserver === 'function'; }
  // the line the page scrolls under: the bottom of the app bar, or of the sticky sub-bar on phones
  function chromeBottom() {
    var y = 0;
    ['.appbar', '.subbar'].forEach(function (s) {
      var el = document.querySelector(s);
      if (!el) return;
      var cs = getComputedStyle(el);
      if (cs.display === 'none' || (cs.position !== 'sticky' && cs.position !== 'fixed')) return;
      y = Math.max(y, el.getBoundingClientRect().bottom);
    });
    return y || 56;
  }
  function wireBar(root) {
    var bar = root.querySelector('#pg-bar'), acts = root.querySelector('#pg-actions');
    if (!bar || !acts) return;
    var barOn = null;
    var setBar = function (on) {
      if (on === barOn) return;
      barOn = on;
      bar.classList.toggle('is-on', on);
      bar.setAttribute('aria-hidden', on ? 'false' : 'true');
      try { bar.inert = !on; } catch (e) { }
    };
    bar.classList.add('is-auto');
    setBar(false);
    var art = root.querySelector('.pg[data-id]') || root;
    var ticking = false;
    /* FIX-B (F46): the bar takes the tab bar's place only while you read on down. Scrolling back up (heading for
       the tabs) or reaching the end of the page (まなぶ / 同じ分野の支援) gives the tab bar back. */
    var lastY = window.scrollY || 0, upRun = 0, downRun = 0, wantUp = false;
    var paint = function () {
      ticking = false;
      if (!art.isConnected) { stopObservers(); return; }
      var y = window.scrollY || 0, dy = y - lastY;
      lastY = y;
      if (dy < 0) { upRun -= dy; downRun = 0; } else if (dy > 0) { downRun += dy; upRun = 0; }
      if (upRun > 48) wantUp = true;
      if (downRun > 24) wantUp = false;
      var past = acts.getBoundingClientRect().bottom <= chromeBottom() + 1;
      var vh = window.innerHeight || 800;
      var end = (document.documentElement.scrollHeight || 0) - (y + vh) < 120;
      setBar(past && !wantUp && !end);
    };
    SCROLL = function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    window.addEventListener('scroll', SCROLL, { passive: true });
    window.addEventListener('resize', SCROLL, { passive: true });
    SCROLL();
  }

  // desktop: the whole side column (facts + actions) stays in view when it fits the screen
  var asideRO = null;
  function wireAside(root) {
    var aside = root.querySelector('.pg-aside');
    if (!aside || !window.matchMedia) return;
    var mq = window.matchMedia('(min-width: 1100px)');
    var fit = function () {
      if (!aside.isConnected) { window.removeEventListener('resize', fit); return; }
      if (!mq.matches) { aside.classList.remove('is-stick'); return; }
      var top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--appbar-h')) || 56;
      aside.classList.toggle('is-stick', aside.scrollHeight + top + 48 <= (window.innerHeight || 800));
    };
    if (asideRO) window.removeEventListener('resize', asideRO);
    asideRO = fit;
    window.addEventListener('resize', fit, { passive: true });
    fit();
  }

  // large-title hand-off (MOTION-SPEC §3.2): the sub-bar title stays quiet while the h1 is on screen
  var TITLE_IO = null;
  function wireTitle(root) {
    if (TITLE_IO) { try { TITLE_IO.disconnect(); } catch (e) { } TITLE_IO = null; }
    var st = document.querySelector('.subbar .subbar-title');
    var h1 = root.querySelector('h1');
    if (!st || !h1 || !hasIO()) { if (st) st.classList.remove('pg-quiet'); return; }
    st.classList.add('pg-quiet');
    var io = new IntersectionObserver(function (entries) {
      if (!h1.isConnected) { io.disconnect(); return; }
      var e = entries[entries.length - 1];
      st.classList.toggle('pg-quiet', e.isIntersecting || e.boundingClientRect.top > 0);
    }, { rootMargin: '-104px 0px 0px 0px', threshold: 0 });
    io.observe(h1);
    TITLE_IO = io;
  }
  SM.pgTitleHandoff = wireTitle;   // tools.js uses the same hand-off

  /* the primary action answers the tap: the phone icon stamps with an ink ring (the dialer opens on its own) */
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('#view .pg-main-act, #view .pg-act-call, #view .pg-tel-call') : null;
    if (!a) return;
    var M = motion(), svg = a.querySelector('svg');
    if (M && M.stamp && svg) { try { M.stamp(svg); } catch (e) { } }
  });

  /* ---------------------------------------------------------------- 窓口で見せる: a full-screen card for the desk */
  var SHOW = { el: null, opener: null };
  var SHELL = ['.appbar', '.subbar', '#view', '.tabbar', '.skip'];
  function shell(off) {
    SHELL.forEach(function (s) {
      var x = document.querySelector(s);
      if (!x) return;
      if (off) { x.setAttribute('aria-hidden', 'true'); try { x.inert = true; } catch (e) { } }
      else { x.removeAttribute('aria-hidden'); try { x.inert = false; } catch (e) { } }
    });
  }
  function closeShow(silent) {
    var el = SHOW.el;
    if (!el) return;
    SHOW.el = null;
    shell(false);
    document.body.classList.remove('pg-showing');
    try { document.documentElement.style.overflow = ''; } catch (e) { }
    if (!silent && SHOW.opener && document.contains(SHOW.opener)) { try { SHOW.opener.focus({ preventScroll: true }); } catch (e) { } }
    var M = motion();
    var a = !silent && M && M.animate ? M.animate(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'linear', fill: 'forwards' }) : null;
    var rm = function () { if (el.parentNode) el.parentNode.removeChild(el); };
    if (a && a.finished) a.finished.then(rm, rm); else rm();
  }
  // the card is for the staff at the counter: always in Malay, whatever the language on screen
  var SHOW_VI = {
    lead: 'Selamat sejahtera, encik / puan. Saya mahu bertanya tentang bantuan ini.',
    foot: 'Saya akan catat jawapan. Boleh terangkan perlahan-lahan? Terima kasih.'
  };
  function openShow(btn) {
    var art = btn && btn.closest ? btn.closest('.pg[data-id]') : null;
    var p = art ? SM.program(art.getAttribute('data-id')) : null;
    if (!p) return;
    closeShow(true);
    SHOW.opener = btn;
    var a = list(p.ask);
    var nm = p.name && p.name.ms ? p.name.ms : L(p.name);
    var el = document.createElement('div');
    el.className = 'v-program pg-show';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'pg-show-name');
    el.innerHTML =
      '<div class="pg-show-bar"><p class="pg-show-k">' + esc(t('pg.show.k')) + '</p>' +
        // quick exit stays one tap away: this page covers the app bar
        '<span class="pg-show-acts"><button type="button" class="pill pill-exit" data-act="exit" data-noruby title="' + esc(SM.t('core.exitHint')) + '">' + esc(SM.t('core.exit')) + '</button>' +
        '<button type="button" class="pg-show-x" data-act="pg-show-close">' + ic('close') + '<span>' + esc(t('pg.show.close')) + '</span></button></span></div>' +
      '<div class="pg-show-scroll"><div class="pg-show-body" lang="ms">' +
        '<p class="pg-show-lead">' + esc(SHOW_VI.lead) + '</p>' +
        '<h2 class="pg-show-name" id="pg-show-name">' + esc(nm) + '</h2>' +
        (a.length ? '<ol class="pg-show-asks">' + a.map(function (q, i) {
          return '<li><span class="pg-show-n">' + (i + 1) + '</span><p>' + esc(q && q.ms ? q.ms : L(q)) + '</p></li>';
        }).join('') + '</ol>' : '') +
        '<p class="pg-show-foot">' + esc(SHOW_VI.foot) + '</p>' +
      '</div>' + (en() ? '<p class="pg-show-hint">' + esc(t('pg.show.hint')) + '</p>' : '') + '</div>';
    document.body.appendChild(el);
    SHOW.el = el;
    document.body.classList.add('pg-showing');
    try { document.documentElement.style.overflow = 'hidden'; } catch (e) { }
    shell(true);
    try { if (SM.applyRuby) SM.applyRuby(el); } catch (e) { }
    // the card rises into place, then its questions follow one by one
    var M = motion();
    if (M && M.animate) {
      M.animate(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'linear' });
      var body = el.querySelector('.pg-show-body');
      if (body) M.animate(body, [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { spring: 'rise', fill: 'backwards' });
      Array.prototype.forEach.call(el.querySelectorAll('.pg-show-asks > li'), function (li, i) {
        M.animate(li, [{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { spring: 'rise', delay: 120 + Math.min(i, 8) * 60, fill: 'backwards' });
      });
    }
    var x = el.querySelector('.pg-show-x');
    try { x.focus({ preventScroll: true }); } catch (e) { }
  }
  SM.on('pg-show', function (btn) { openShow(btn); });
  SM.on('pg-show-close', function () { closeShow(); });
  window.addEventListener('hashchange', function () { closeShow(true); });
  document.addEventListener('keydown', function (ev) {
    if (!SHOW.el) return;
    if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); closeShow(); return; }
    if (ev.key === 'Tab') {
      // focus cycles between the bar's buttons (すぐ閉じる, 閉じる)
      ev.preventDefault();
      var bs = SHOW.el.querySelectorAll('.pg-show-bar button'), n = bs.length;
      if (!n) return;
      var i = Array.prototype.indexOf.call(bs, document.activeElement);
      var j = i === -1 ? (ev.shiftKey ? n - 1 : 0) : (i + (ev.shiftKey ? n - 1 : 1)) % n;
      try { bs[j].focus(); } catch (e) { }
    }
  }, true);

  /* ---------------------------------------------------------------- acts */
  SM.on('pg-supporter', function (btn) {
    SM.state.settings.supporter = true;
    SM.save();
    if (SM.applySettings) SM.applySettings();
    var hint = btn && btn.closest ? btn.closest('.pg-sup-hint') : null;
    var art = btn && btn.closest ? btn.closest('.pg[data-id]') : null;
    var p = art ? SM.program(art.getAttribute('data-id')) : null;
    if (!hint || !p) { SM.render(); return; }
    var box = document.createElement('div');
    box.innerHTML = supporterMemo(p);
    var memo = box.firstChild;
    hint.parentNode.replaceChild(memo, hint);
    try { if (SM.applyRuby) SM.applyRuby(memo); } catch (e) { }
    var M = motion();
    if (M && M.animate) M.animate(memo, [{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { spring: 'rise' });
    var co = memo.querySelector('.callout');
    if (co) { co.setAttribute('tabindex', '-1'); try { co.focus({ preventScroll: true }); } catch (e) { } }
  });

  SM.on('pg-doc', function (el) {
    var art = el.closest ? el.closest('.pg[data-id]') : null;
    var id = art && art.getAttribute('data-id');
    if (!id) return;
    var i = +el.getAttribute('data-i');
    var all = SM.store.get('pgDocs', {}) || {};
    var arr = Array.isArray(all[id]) ? all[id] : [];
    var at = arr.indexOf(i);
    if (el.checked && at === -1) arr.push(i);
    if (!el.checked && at !== -1) arr.splice(at, 1);
    if (arr.length) all[id] = arr; else delete all[id];
    SM.store.set('pgDocs', all);
    var M = motion();
    var box = el.parentNode && el.parentNode.querySelector('.pg-doc-box');
    if (el.checked && box && M && M.check) { try { M.check(box, { fill: 'var(--ink)' }); } catch (e) { } }
    else if (!el.checked && box && M && M.uncheck) { try { M.uncheck(box, { color: 'var(--ink)' }); } catch (e) { } }
    // the count rolls like a station board; when everything is ready, a そろった hanko stamps once
    var total = art.querySelectorAll('.pg-doc-in').length;
    var done = art.querySelectorAll('.pg-doc-in:checked').length;
    var n = art.querySelector('#pg-docs-n');
    if (n) { if (M && M.odometer) M.odometer(n, String(done)); else n.textContent = String(done); }
    var cnt = art.querySelector('#pg-docs-count');
    var tag = art.querySelector('.pg-docs-all');
    var full = done >= total;
    if (cnt) cnt.classList.toggle('is-all', full);
    if (tag) {
      var was = !tag.hidden || !!tag._pgT;
      clearTimeout(tag._pgT); tag._pgT = 0;
      tag.setAttribute('aria-hidden', full ? 'false' : 'true');
      if (!full) tag.hidden = true;
      else if (!was) {
        if (M && M.stamp && !reduced()) {
          tag._pgT = setTimeout(function () { tag._pgT = 0; if (art.querySelectorAll('.pg-doc-in:checked').length < total) return; tag.hidden = false; try { M.stamp(tag); } catch (e) { } }, 480);
        } else tag.hidden = false;
        if (SM.announce) SM.announce(t('pg.s.docsAll'));
      }
    }
  });

  /* ---------------------------------------------------------------- view */
  /* ふりがな: a long compound with one reading (社会的養護自立支援拠点事業) is a single <ruby> and cannot wrap.
   * When one is wider than its line, show it as base + （reading） in small type so the text can wrap.
   * Runs after core's applyRuby (next frame). */
  function fitRuby(root) {
    if (!root || !document.body.classList.contains('is-ruby')) return;
    Array.prototype.forEach.call(root.querySelectorAll('ruby:not(.is-long)'), function (r) {
      var box = r.parentElement;
      while (box && box !== root && /^(inline|contents)/.test(getComputedStyle(box).display)) box = box.parentElement;
      if (box && box.clientWidth && r.getBoundingClientRect().width > box.clientWidth + 1) r.classList.add('is-long');
    });
  }
  SM.fitRuby = SM.fitRuby || fitRuby;

  SM.views.program = {
    tab: 'find',
    title: function (args) {
      var p = args && args[0] ? SM.program(args[0]) : null;
      return p ? shortName(p) : t('pg.title');
    },
    back: '#/find',
    mount: function (root, args) {
      stopObservers();
      var id = args && args[0];
      var M = motion();
      var after = function (fn) { if (M && M.afterTransition) M.afterTransition(fn); else setTimeout(fn, 0); };
      if (DEFER && DEFER.id === id) after(function () { fillDeferred(root, id); });
      else DEFER = null;
      if (!root.querySelector('.pg[data-id]')) return;
      wireBar(root);
      wireTitle(root);
      wireAside(root);
      after(function () { fitRuby(root); });
      // FIX-B (v6 motion): your office lifts in after the key facts and its map pin drops beside it, once
      var pin = root.querySelector('.pg-local-pin');
      if (pin && M && M.animate && !reduced() && !(SM.route && SM.route.instant)) {
        try { M.animate(pin, [{ translate: '0 -22px', scale: '0.6', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1 }], { spring: 'stamp', delay: 620, fill: 'backwards', key: 'pg-pin' }); } catch (e) { }
      }
    },
    render: function (args) {
      var id = args && args[0];
      var p = id ? SM.program(id) : null;
      DEFER = null;
      if (!p) {
        return '<div class="pg pg-nf"><h1 class="sr-only">' + esc(t('pg.nf.title')) + '</h1>' +
          SM.ui.empty(t('pg.nf.title'), t('pg.nf.body'), SM.ui.button(t('pg.nf.btn'), { href: '#/find', variant: 'primary' }), { illus: 'not-found' }) + '</div>';
      }
      if (OPEN.id !== p.id) OPEN = { id: p.id, keys: {} };
      var r = SM.route || {};
      var still = !!r.instant || reduced();   // back / revisit: nothing replays (MOTION-SPEC §3.8)
      var defer = canDefer(p.id);
      if (defer) DEFER = { id: p.id, parts: {} };
      var o = { still: still };
      return '<article class="pg wide-layout" data-id="' + esc(p.id) + '">' +
        head(p, o) +
        '<div class="pg-body">' +
          '<aside class="pg-aside">' + facts(p, o) + actions(p, o) + localHtml(p, o) + '</aside>' +
          '<div class="pg-main">' + tokyoNote(p) + sections(p, o) + '</div>' +
        '</div>' +
        slot('rest', lessons(p) + related(p), defer) +
        actionBar(p) +
      '</article>';
    },
    /* boot.js calls this after a save toggle; it has already stamped the star, flown a dot to やること and swapped
       every label. Here: the 済 hanko lands on this page's save buttons. */
    onSave: function (id, on, info) {
      if (!on || (info && info.undo)) return;
      var M = motion();
      if (!M || !M.stamp || reduced()) return;
      Array.prototype.forEach.call(document.querySelectorAll('#view .pg[data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"] [data-act="save"] .pg-hanko'), function (h, i) {
        if (h.offsetParent === null) return;
        setTimeout(function () { try { M.stamp(h); } catch (e) { } }, 140 + i * 40);
      });
    }
  };
})();
