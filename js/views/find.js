/* Peta Keluar Sarang (Malaysia edition) — views/find.js (UI-B). Text is {en, ms}; the area question picks one of the 16
   states / federal territories (SPEC-my §5–6). Older notes below are from the Japanese v5–v10 and still describe the motion and layout.
   v5 (SPEC-v5): fewer words, motion you notice.
   - Browse: title, search, popular words, ONE compact way in (.f-way: a line + 質問に答える / 結果を見る), category rows
     without sub-lines (marks stamp in, counts roll). Arrival cascades title → search → words → way in → rows.
   - Questions: question ≤ 20 chars, options ≤ 10, 「なぜ聞くの」 behind SM.ui.more. Progress is a train line
     (qProgress / playLine): the train runs from the last stop to this one, passed stations fill, it pulls in with a
     settle. Options cascade 50ms apart; a chosen option fills with a colour sweep (CSS ::after) and ~420ms later the
     next question slides in 48px on the rise spring (swap). Reduced motion: fades only.
   - Results: one headline (あなたに合いそうな支援) + one caveat; the first time for an answer set a "searching" beat
     (scanBeat, ≤ 900ms) runs a line through the six category stations, then the count rolls 0 → N; group heads
     rise with their mark stamping, rows cascade; filters re-flow by FLIP; 保存 = stamp + flight (boot.js).
   - Category: no eyebrow / lead paragraph (the topic note is behind くわしく).
   Routes:  #/find               browse (search, categories, all supports)
            #/find/q/N[?ret=results]  one question per screen (N = 1..6)
            #/find/results       personalised results
            #/find/cat/KEY       one category
   Uses SM.match / SM.matchSummary / SM.matchUtil (js/match.js), SM.ui.* (components.js), SM.illus (illus.js) and
   SM.motion (motion.js). Every effect goes through SM.motion: without it, or with reduced motion, the final state is
   in the HTML and nothing moves.

   VISUAL-SPEC §7.3–7.5 · MOTION-SPEC §4 (Questions, Results, Category), §3.4 (shared morphs), §6 (performance).
   - Questions: a journey strip per question; the protagonist walks the green route from question to question
     while the counter rolls and the line grows (named view-transition groups, see the hashchange listener at
     the end). An answer: the marker fills and the check draws, the other options step back, and 260ms later
     the next question slides in. Area cells stamp their ink block.
   - Results: the count stands on the results-arrive strip's ground line and rolls from 0 (first time for an
     answer set), the sentence rises with its 蛍光ペン, the three picks arrive 40ms apart. Filters re-flow by FLIP
     and every number rolls to its new value. The jump bar's indicator follows the scroll.
   - Category: the tapped kanji tile flies into .f-cat-sign; the title rises at +120ms.
   - First screen first: each render returns the first screen; the rest lands in SM.motion.afterTransition.
   中学生 (SPEC-v3 §3): Q1 starts with 中1・中2 / 中3, Q2 becomes 高校に行きたい / 働きたい / まだわからない,
   Q5 adds 12〜14歳; copy has `jr` variants that SM.t / SM.L pick while body.is-junior. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.views = SM.views || {};

  /* ------------------------------------------------------------------ strings */
  SM.strings({
    'find.browse.h1': { en: 'Find support', ms: 'Cari bantuan' },
    'find.search.ph': { en: 'e.g. rent, scholarship, ID card', ms: 'Contoh: sewa rumah, biasiswa, MyKad' },
    'find.search.label': { en: 'Search support', ms: 'Cari bantuan' },
    'find.search.clear': { en: 'Clear', ms: 'Padam' },
    'find.search.count': { en: 'results for “{q}”', ms: 'hasil untuk “{q}”' },
    'find.search.unit': { en: '', ms: '' },
    'find.search.none': { en: 'Nothing found', ms: 'Tiada hasil' },
    'find.search.noneBody': { en: 'Try another word, or a topic below.', ms: 'Cuba perkataan lain, atau pilih topik di bawah.' },
    'find.search.maybe': { en: 'Did you mean', ms: 'Adakah maksud kamu' },
    'find.search.starters': { en: 'Popular searches', ms: 'Selalu dicari' },
    'find.search.ask': { en: 'Search in Ask', ms: 'Cari dalam Tanya' },
    'find.search.askNone': { en: 'Ask in your own words', ms: 'Tanya dengan ayat kamu sendiri' },
    'find.search.tonight': { en: 'Nowhere to stay tonight', ms: 'Tiada tempat tidur malam ini' },
    'find.search.talkNow': { en: 'If you need to talk to someone now', ms: 'Kalau kamu perlu bercakap dengan seseorang sekarang' },
    'find.search.sosAll': { en: 'See every emergency line', ms: 'Lihat semua talian kecemasan' },
    'find.search.loading': { en: 'Searching', ms: 'Sedang mencari' },
    'find.search.g.support': { en: 'Support', ms: 'Bantuan' },
    'find.search.g.learn': { en: 'Learn', ms: 'Belajar' },
    'find.search.g.tools': { en: 'Tools', ms: 'Alat' },
    'find.search.g.tasks': { en: 'To-dos', ms: 'Tugasan' },
    'find.search.g.places': { en: 'Places', ms: 'Tempat' },
    'find.search.local': { en: 'Programs for one state ({n})', ms: 'Bantuan negeri ({n})' },
    'find.search.localPick': { en: 'Choose where you live', ms: 'Pilih tempat kamu tinggal' },
    'find.search.elsewhere': { en: 'Programs in other states ({n})', ms: 'Bantuan di negeri lain ({n})' },
    'find.search.live': { en: '“{q}”: {n} results', ms: '“{q}”: {n} hasil' },
    'find.search.liveNone': { en: '“{q}”: nothing found', ms: '“{q}”: tiada hasil' },
    'find.search.lesson': { en: '{n} min read', ms: 'Bacaan {n} minit' },
    'find.search.places': { en: 'places', ms: 'tempat' },
    // the compact way in — one line + one button (+ a chip beside it)
    'find.cta.line': { en: '6 questions find what fits you', ms: '6 soalan untuk cari bantuan yang sesuai' },
    'find.cta.go': { en: 'Answer', ms: 'Jawab' },
    'find.cta.min': { en: '6 questions · 3 min', ms: '6 soalan · 3 minit' },
    'find.search.tryAria': { en: 'Popular searches', ms: 'Selalu dicari' },
    'find.cta.start': { en: 'Start the questions', ms: 'Mula jawab soalan' },
    'find.cta.doneUnit': { en: 'programs', ms: 'bantuan' },
    'find.cta.doneLine': { en: 'that could help you', ms: 'yang mungkin membantu kamu' },
    'find.cta.results': { en: 'See results', ms: 'Lihat hasil' },
    'find.cta.change': { en: 'Change answers', ms: 'Tukar jawapan' },
    'find.cats.h': { en: 'Browse by need', ms: 'Cari ikut keperluan' },
    'find.cats.unit': { en: '', ms: '' },
    'find.all.h': { en: 'All support', ms: 'Semua bantuan' },
    'find.sort.label': { en: 'Sort', ms: 'Susun' },
    'find.sort.fit': { en: 'Best fit', ms: 'Paling sesuai' },
    'find.sort.free': { en: 'Nothing to pay back first', ms: 'Tiada bayar balik dulu' },
    'find.sort.effort': { en: 'Easiest first', ms: 'Paling mudah dulu' },
    'find.sort.deadline': { en: 'Deadline soonest', ms: 'Tarikh tutup terdekat' },
    'find.more': { en: 'Show more ({n} more)', ms: 'Tunjuk lagi ({n} lagi)' },
    'find.less': { en: 'Show less', ms: 'Tunjuk kurang' },
    'find.none.basis': { en: 'Nothing here yet', ms: 'Belum ada apa-apa di sini' },

    'find.q.k': { en: 'Question', ms: 'Soalan' },
    'find.q.of': { en: 'Question {n} of {total}', ms: 'Soalan {n} daripada {total}' },
    'find.q.skip': { en: 'Not sure / skip', ms: 'Tidak pasti / langkau' },
    'find.q.nextN': { en: 'Next ({n} chosen)', ms: 'Seterusnya ({n} dipilih)' },
    'find.q.skipNext': { en: 'Skip for now', ms: 'Langkau dulu' },
    'find.q.toResults': { en: 'Back to results', ms: 'Kembali ke hasil' },
    'find.q.seeResults': { en: 'See results', ms: 'Lihat hasil' },
    'find.q.quit': { en: 'Answer later', ms: 'Jawab kemudian' },
    'find.q.quitSr': { en: ' (leaves the questions; your answers are kept)', ms: ' (keluar dari soalan; jawapan kamu disimpan)' },
    'find.q.urgentGo': { en: 'See who to call now', ms: 'Lihat siapa boleh dihubungi sekarang' },
    'find.q.urgentLead': { en: 'You can call right now. Tap a number. You don’t have to give your name.', ms: 'Kamu boleh telefon sekarang. Tekan nombor. Kamu tak perlu beri nama.' },
    'find.q.urgentAria': { en: 'Call now', ms: 'Telefon sekarang' },
    'find.q.multi': { en: 'Choose as many as you like', ms: 'Pilih seberapa banyak yang kamu mahu' },
    'find.q.optional': { en: 'Optional', ms: 'Pilihan' },
    'find.q.whyMore': { en: 'Why we ask', ms: 'Kenapa kami tanya' },
    'find.q.private': { en: 'Your answers stay on this phone. Nothing is sent.', ms: 'Jawapan kamu kekal dalam telefon ini. Tiada apa yang dihantar.' },
    'find.q.g.jhs': { en: 'Lower secondary (Form 1–3)', ms: 'Sekolah menengah rendah (Tingkatan 1–3)' },
    'find.q.g.hs': { en: 'Upper secondary (Form 4–5)', ms: 'Sekolah menengah atas (Tingkatan 4–5)' },
    'find.q.g.left': { en: 'After leaving care · other', ms: 'Selepas keluar dari jagaan · lain-lain' },
    'find.area.search': { en: 'State, or another name (e.g. KL, Penang)', ms: 'Negeri, atau nama lain (cth. KL, Penang)' },
    'find.area.none': { en: 'No match. Try another spelling.', ms: 'Tiada padanan. Cuba ejaan lain.' },
    'find.area.unsure': { en: 'Not decided yet', ms: 'Belum pasti' },
    'find.area.unsureHint': { en: 'Support for all of Malaysia', ms: 'Bantuan untuk seluruh Malaysia' },
    'find.area.other': { en: 'Outside Malaysia', ms: 'Luar Malaysia' },
    'find.area.otherHint': { en: 'National programs and hotlines', ms: 'Bantuan seluruh negara dan talian bantuan' },
    'find.area.found': { en: '{n} found', ms: '{n} dijumpai' },
    'find.area.mergedK': { en: 'now includes', ms: 'juga dikenali sebagai' },
    'find.area.oldName': { en: 'formerly {old}', ms: 'juga dikenali sebagai {old}' },

    'find.res.unit': { en: '', ms: '' },
    'find.res.srCount': { en: '{n}', ms: '{n}' },
    // "nowhere to stay now": a calm headline (no marker, no count roll) and tonight's numbers right under it
    'find.res.urgentTitle': { en: 'Where to call tonight comes first', ms: 'Tempat untuk dihubungi malam ini didahulukan' },
    'find.res.urgentSub': { en: '{n} more programs that could help are listed below.', ms: '{n} lagi bantuan yang mungkin membantu ada di bawah.' },
    'find.res.sub': { en: 'Best fit first. Whether you get it is up to the office.', ms: 'Paling sesuai di atas. Sama ada kamu layak, pejabat yang tentukan.' },
    'find.res.h': { en: 'Support that may fit you', ms: 'Bantuan yang mungkin sesuai untuk kamu' },
    'find.res.hAll': { en: 'All support', ms: 'Semua bantuan' },
    'find.res.subAll': { en: 'Answer the questions to narrow these to what fits you.', ms: 'Jawab soalan supaya senarai ini tinggal yang sesuai untuk kamu.' },
    'find.res.srAll': { en: '{n}', ms: '{n}' },
    'find.res.scan': { en: 'Searching', ms: 'Sedang mencari' },
    'find.res.answers': { en: 'Your answers', ms: 'Jawapan kamu' },
    'find.res.unset': { en: 'Not answered', ms: 'Belum dijawab' },
    'find.res.k.stage': { en: 'Now', ms: 'Sekarang' },
    'find.res.k.path': { en: 'Next', ms: 'Seterusnya' },
    'find.res.k.area': { en: 'State', ms: 'Negeri' },
    'find.res.k.concerns': { en: 'Needs', ms: 'Keperluan' },
    'find.res.k.age': { en: 'Age', ms: 'Umur' },
    'find.res.k.care': { en: 'Lived in', ms: 'Pernah tinggal di' },
    'find.res.change': { en: 'Change', ms: 'Tukar' },
    'find.res.more': { en: '+{n} more', ms: '+{n} lagi' },
    'find.res.add': { en: 'Answer', ms: 'Jawab' },
    'find.res.filters': { en: 'Filter', ms: 'Tapis' },
    'find.f.free': { en: 'Nothing to pay back', ms: 'Tiada bayar balik' },
    'find.f.now': { en: 'Can apply now', ms: 'Boleh mohon sekarang' },
    'find.f.near': { en: 'Office in your state', ms: 'Pejabat di negeri kamu' },
    'find.res.jump': { en: 'Jump to', ms: 'Lompat ke' },
    'find.top.h': { en: 'Start here', ms: 'Mula di sini' },
    'find.top.sub': { en: 'The 3 that fit your answers best', ms: '3 yang paling sesuai dengan jawapan kamu' },
    'find.top.subAll': { en: 'Good places to start', ms: 'Tempat yang baik untuk bermula' },
    'find.group.mine': { en: 'You chose this', ms: 'Kamu pilih ini' },
    'find.local.h': { en: 'State programs', ms: 'Bantuan negeri' },
    'find.local.sub': { en: 'Once you know where you live ({n})', ms: 'Bila kamu beritahu tempat tinggal ({n})' },
    'find.local.pick': { en: 'Choose your state', ms: 'Pilih negeri kamu' },
    'find.other.note': { en: 'Outside Malaysia: national programs and hotlines only.', ms: 'Luar Malaysia: hanya bantuan seluruh negara dan talian bantuan.' },
    'find.notHere.title': { en: 'There may be more', ms: 'Mungkin ada lagi' },
    'find.notHere.body': { en: 'A hotline can look with you', ms: 'Talian bantuan boleh tolong cari bersama kamu' },
    'find.notHere.all': { en: 'See all places to talk', ms: 'Lihat semua tempat untuk berbual' },
    'find.reset': { en: 'Clear answers and start over', ms: 'Padam jawapan dan mula semula' },
    'find.reset.done': { en: 'Answers cleared', ms: 'Jawapan dipadam' },
    'find.empty.filter': { en: 'Maybe too many filters', ms: 'Mungkin terlalu banyak tapisan' },
    'find.empty.filterBody': { en: 'Remove one and more will show up.', ms: 'Buang satu dan lebih banyak akan keluar.' },
    'find.empty.clear': { en: 'Remove filters', ms: 'Buang tapisan' },
    'find.empty.none': { en: 'No close match yet', ms: 'Belum ada yang betul-betul sesuai' },
    'find.empty.noneBody': { en: 'Change your answers, or browse by topic.', ms: 'Tukar jawapan kamu, atau cari ikut topik.' },

    'find.cat.unit': { en: 'programs', ms: 'bantuan' },
    'find.cat.sos': { en: 'If you need to talk right now, press “SOS” at the top.', ms: 'Kalau kamu perlu bercakap sekarang, tekan “Kecemasan” di atas.' },

    'find.crisis.title': { en: 'Nowhere to stay tonight?', ms: 'Tiada tempat tidur malam ini?' },
    'find.crisis.lead': { en: 'Tap a number to call now.', ms: 'Tekan nombor untuk telefon sekarang.' },
    'find.crisis.hogo': { en: 'See places that can take you in', ms: 'Lihat tempat yang boleh terima kamu' },
    'find.crisis.111': { en: 'Under 18, or not safe at home: Talian Kasih 15999', ms: 'Bawah 18, atau tak selamat di rumah: Talian Kasih 15999' },
    'find.crisis.jrTitle': { en: 'If you can’t stay at home or go back', ms: 'Kalau kamu tak boleh tinggal di rumah atau balik' },
    'find.crisis.jrLead': { en: 'Tap a number to call. You don’t have to give your name.', ms: 'Tekan nombor untuk telefon. Kamu tak perlu beri nama.' },
    'find.crisis.call': { en: 'Call', ms: 'Telefon' },
    'find.crisis.free': { en: 'Free', ms: 'Percuma' },
    'find.crisis.hours': { en: 'Hours', ms: 'Waktu' },
    'find.search.helpTitle': { en: 'These may be what you need', ms: 'Mungkin ini yang kamu perlukan' },
    'find.urgent.label': { en: 'Nowhere to stay now', ms: 'Tiada tempat tinggal sekarang' },
    'find.urgent.hint': { en: 'Who to call tonight comes first', ms: 'Siapa yang boleh dihubungi malam ini didahulukan' },
    // labelled rows on a program row besides the reason (match.js why lines with kind 'for' / 'note')
    'find.whyFor': { en: 'For', ms: 'Untuk' },
    'find.whyNote': { en: 'Tip', ms: 'Petua' },
    // SOS sheet → "If calling feels scary": only places you can reach by chat (WhatsApp, Facebook, web chat)
    'find.chat.h': { en: 'Talk by chat', ms: 'Berbual melalui chat' },
    'find.chat.intro': { en: 'Type instead of calling. No name needed.', ms: 'Taip, tak perlu telefon. Tak perlu nama.' },
    'find.chat.all': { en: 'See every place to talk, phone too', ms: 'Lihat semua tempat untuk berbual, termasuk telefon' },
    'find.chat.lineTag': { en: 'WhatsApp', ms: 'WhatsApp' },
    'find.chat.fbTag': { en: 'Facebook', ms: 'Facebook' },
    'find.chat.chatTag': { en: 'Chat', ms: 'Sembang' },
    'find.chat.openLine': { en: 'Open WhatsApp', ms: 'Buka WhatsApp' },
    'find.chat.openFb': { en: 'Open Facebook', ms: 'Buka Facebook' },
    'find.chat.openChat': { en: 'Open chat', ms: 'Buka chat' },
    'find.chat.openPage': { en: 'Open the page', ms: 'Buka laman' },
    'find.cat.notFound': { en: 'That topic page was not found', ms: 'Halaman topik itu tidak dijumpai' },
    'find.cat.notFoundBody': { en: 'Choose a topic below.', ms: 'Pilih topik di bawah.' },
    'find.cat.nav': { en: 'Topics', ms: 'Topik' },
    'find.tag.from': { en: '{c}', ms: '{c}' },
    // one filter system over every list (topic + filter), what is filtered always on screen as removable chips
    'find.f.toggle': { en: 'Filter', ms: 'Tapis' },
    'find.f.scope': { en: 'Run by', ms: 'Dikendalikan oleh' },
    'find.f.cond': { en: 'Show only', ms: 'Tunjuk sahaja' },
    'find.f.here': { en: 'Usable in {area}', ms: 'Boleh guna di {area}' },
    'find.f.hereAny': { en: 'Usable where you live', ms: 'Boleh guna di tempat kamu tinggal' },
    'find.f.noArea': { en: 'State programs appear once you say where you live', ms: 'Bantuan negeri keluar bila kamu beritahu tempat tinggal' },
    'find.f.noAreaGo': { en: 'Choose a state', ms: 'Pilih negeri' },
    'find.crisis.row': { en: 'Nowhere to stay tonight', ms: 'Tiada tempat tidur malam ini' },
    'find.crisis.rowJr': { en: 'Can’t stay at home', ms: 'Tak boleh tinggal di rumah' },
    'find.crisis.rowGo': { en: 'Who to call', ms: 'Siapa nak dihubungi' },
    'find.group.alsoTop': { en: '+{n} in “Start here”', ms: '+{n} dalam “Mula di sini”' },
    'find.res.subArea': { en: 'Say where you live to narrow these down.', ms: 'Beritahu tempat tinggal kamu untuk kecilkan senarai ini.' },
    'find.res.areaGo': { en: 'Choose a state', ms: 'Pilih negeri' },
    'find.f.nation': { en: 'Usable anywhere in Malaysia', ms: 'Boleh guna di seluruh Malaysia' },
    'find.f.jr': { en: 'Open to Form 1–3', ms: 'Terbuka untuk Tingkatan 1–3' },
    'find.f.freeChip': { en: 'No pay-back', ms: 'Tiada bayar balik' },
    'find.f.on': { en: 'Filtered', ms: 'Ditapis' },
    'find.f.remove': { en: 'Remove “{x}”', ms: 'Buang “{x}”' },
    'find.f.clear': { en: 'Clear all', ms: 'Padam semua' },
    'find.f.none': { en: 'Nothing matches these filters', ms: 'Tiada yang sepadan dengan tapisan ini' },
    'find.scope.all': { en: 'All', ms: 'Semua' },
    'find.scope.national': { en: 'National', ms: 'Kebangsaan' },
    'find.scope.npo': { en: 'Organisations', ms: 'Pertubuhan' },
    'find.list.fit': { en: 'May fit you', ms: 'Mungkin sesuai' },
    'find.list.rest': { en: 'Other support', ms: 'Bantuan lain' },
    'find.list.aria': { en: '{n} programs', ms: '{n} bantuan' },
    'find.cats.all': { en: 'All', ms: 'Semua' },
    'find.res.status': { en: '{n} results', ms: '{n} hasil' },
    'find.title.q': { en: 'Questions', ms: 'Soalan' },
    'find.title.res': { en: 'Support for you', ms: 'Bantuan untuk kamu' },
    'find.q.nav': { en: 'Questions', ms: 'Soalan' },
    'find.q.progress': { en: 'Progress', ms: 'Kemajuan' }
  });
  function t(k, v) { return SM.t(k, v); }
  function L(o) { return SM.L(o); }
  function esc(s) { return SM.esc(s); }
  function ic(n, c) { return SM.icon ? SM.icon(n, c) : ''; }
  function en() { return SM.lang() === 'en'; }
  function U() { return SM.matchUtil || {}; }
  // the drawn arrow of the system (components.js); a text glyph only if components is missing
  function arrow(d) { return SM.ui && SM.ui.arrow ? SM.ui.arrow(d || 'r') : '<span class="arrow" aria-hidden="true">' + (d === 'l' ? '←' : '→') + '</span>'; }
  var ARROW = arrow('r');
  function ill(name, o) {
    try { return SM.illus && SM.illus.has && SM.illus.has(name) ? SM.illus(name, o || {}) : ''; } catch (e) { return ''; }
  }

  /* ------------------------------------------------------------------ motion helpers
     Everything goes through SM.motion (MOTION-SPEC §7). Without it, or with reduced motion, the final state is
     already in the HTML/CSS and nothing moves. */
  function M() { return SM.motion || null; }
  function reduced() { var m = M(); if (!m || !m.reduced) return false; try { return !!m.reduced(); } catch (e) { return false; } }
  function lite() { var m = M(); try { return !!(m && m.tier && m.tier() === 'lite'); } catch (e) { return false; } }
  function animOn() { return !!(M() && M().animate) && !reduced(); }
  function mcall(name) {
    var m = M();
    if (!m || typeof m[name] !== 'function') return null;
    try { return m[name].apply(m, Array.prototype.slice.call(arguments, 1)); } catch (e) { return null; }
  }
  function anim(el, kf, o) { return el && animOn() ? mcall('animate', el, kf, o) : null; }
  function fmtN(n) { var m = M(); if (m && m.format) { try { return m.format(n); } catch (e) { } } return String(n); }
  // reveal attributes only when the screen is new (navigation), never on an in-place re-render,
  // so toggling a filter or opening a group does not make the whole list flash in again
  function R(attr) { return mem.quiet ? '' : ' ' + attr; }
  function pulse(el) { if (el) mcall('pulse', el); }
  // re-render in place, letting rows glide to their new places (FLIP on the smooth spring)
  function reflow(update) {
    var view = document.getElementById('view');
    var m = M();
    if (view && m && m.flip) { try { m.flip(view, update, { selector: '.pcard, [data-flip-key]' }); return; } catch (e) { } }
    update();
  }

  /* ------------------------------------------------------------------ first screen first (MOTION-SPEC §6 rule 4)
     render() returns the first screen; the rest is a <template data-later> in the same container, filled in
     SM.motion.afterTransition (same DOM order, same headings). A back navigation that restores a scroll
     position renders everything at once, so the restore lands on real content. */
  var later = {}, laterN = 0;
  function lazy(html) {
    if (!html) return '';
    if (!mem.defer) return html;
    var k = 'fl' + (++laterN);
    later[k] = html;
    return '<template data-later="' + k + '"></template>';
  }
  // a deferred run of rows: each fades in as it scrolls into view (the first screen keeps its stagger)
  function lazyRows(html) { return lazy(mem.defer ? html.replace(/<article class="pcard/g, '<article data-reveal="up" class="pcard') : html); }
  function flushLater(root) {
    root = root || document.getElementById('view');
    if (!root) return;
    var ph = root.querySelectorAll('template[data-later]');
    if (ph.length) {
      var inst = !!(SM.route && SM.route.instant);
      var added = [];
      Array.prototype.forEach.call(ph, function (tp) {
        var k = tp.getAttribute('data-later'), html = later[k];
        delete later[k];
        var par = tp.parentNode;
        if (!par) return;
        if (html) {
          var box = document.createElement('template');
          box.innerHTML = html;
          Array.prototype.forEach.call(box.content.childNodes, function (n) { if (n.nodeType === 1) added.push(n); });
          par.insertBefore(box.content, tp);
        }
        par.removeChild(tp);
      });
      added.forEach(function (n) {
        try { SM.applyRuby(n); } catch (e) { }
        mcall('mount', n, { instant: inst });
      });
    }
    var fns = mem.afterFlush; mem.afterFlush = [];
    fns.forEach(function (f) { try { f(root); } catch (e) { console.error('[find] after flush', e); } });
  }
  function scheduleLater(root) {
    if (!root.querySelector('template[data-later]') && !mem.afterFlush.length) return;
    var m = M();
    if (m && m.afterTransition) m.afterTransition(function () { flushLater(); });
    else flushLater(root);
  }
  // work that needs the deferred rows (scrollspy): now if nothing is waiting, else after the flush
  function whenFlushed(root, fn) {
    if (root.querySelector('template[data-later]')) mem.afterFlush.push(fn);
    else fn(root);
  }
  /* ------------------------------------------------------------------ copy */
  var INTRO = {
    housing: { en: 'A safe place to stay, renting a room, help with rent. Some of it can be prepared before you leave.', ms: 'Tempat tinggal yang selamat, menyewa bilik, bantuan sewa. Sebahagiannya boleh disediakan sebelum kamu keluar.' },
    money: { en: 'Monthly allowances, one-off help and low-interest loans. Start with the money you never pay back.', ms: 'Bantuan bulanan, bantuan sekali bayar dan pinjaman. Mula dengan wang yang tak perlu dibayar balik.' },
    education: { en: 'Fee exemptions, scholarships and student loans for upper secondary, vocational school, college and university. Some deadlines come early.', ms: 'Bantuan yuran, biasiswa dan pinjaman pelajaran untuk Tingkatan 6, matrikulasi, TVET, diploma dan ijazah. Ada tarikh tutup yang awal.' },
    work: { en: 'Finding work, vocational training, problems at work.', ms: 'Cari kerja, latihan kemahiran, masalah di tempat kerja.' },
    procedures: { en: 'MyKad, birth certificate, clinic and hospital papers. Papers you need for almost everything else.', ms: 'MyKad, sijil kelahiran, kad rawatan. Dokumen yang kamu perlukan untuk hampir semua perkara lain.' },
    consult: { en: 'When you want to talk to someone: hotlines, chat and places to go.', ms: 'Bila kamu mahu bercakap dengan seseorang: talian bantuan, chat dan tempat untuk pergi.' }
  };
  // simpler hints for juniors (category hints otherwise come from SM.CATS)
  var CAT_HINT_JR = {
    housing: { en: 'Home, a safe place to stay', ms: 'Rumah, tempat tinggal yang selamat' },
    money: { en: 'School costs, living costs', ms: 'Duit sekolah, duit belanja' },
    education: { en: 'School, exams, studying', ms: 'Sekolah, peperiksaan, belajar' },
    work: { en: 'Work, part-time jobs', ms: 'Kerja, kerja sambilan' },
    procedures: { en: 'Papers and offices', ms: 'Dokumen dan pejabat' },
    consult: { en: 'When you want to talk', ms: 'Bila kamu mahu meluahkan perasaan' }
  };
  // extra words per topic (Malay and English) so everyday words find the records of that topic
  var CAT_KW = {
    housing: 'rumah tempat tinggal bilik sewa sewa rumah tempat berlindung asrama home housing room rent shelter',
    money: 'wang duit bantuan elaun pinjaman bantuan bulanan money allowance grant loan cash',
    education: 'sekolah belajar yuran biasiswa universiti kolej matrikulasi tingkatan 6 tvet spm school study scholarship fees college university',
    work: 'kerja cari kerja kerja sambilan gaji latihan kemahiran job work training wage',
    procedures: 'dokumen mykad ic kad pengenalan sijil kelahiran jpn kwsp epf perkeso socso papers id insurance',
    consult: 'berbual luah kaunseling talian bantuan telefon chat whatsapp talk hotline counselling'
  };
  var SUGGEST = [
    { ms: 'sewa rumah', en: 'rent' }, { ms: 'biasiswa', en: 'scholarship' }, { ms: 'MyKad', en: 'ID card' },
    { ms: 'PTPTN', en: 'PTPTN' }, { ms: 'TVET', en: 'TVET' }, { ms: 'cari kerja', en: 'find a job' }
  ];
  var SUGGEST_JR = [
    { ms: 'yuran sekolah', en: 'school fees' }, { ms: 'SPM', en: 'SPM' }, { ms: 'kena buli', en: 'bullying' },
    { ms: 'biasiswa', en: 'scholarship' }, { ms: 'nak luah perasaan', en: 'someone to talk to' }, { ms: 'MyKad', en: 'ID card' }
  ];

  /* ------------------------------------------------------------------ questions */
  function opt(v, en_, ms, hen, hms, g) { return { v: v, g: g || null, label: { en: en_, ms: ms }, hint: hen ? { en: hen, ms: hms || hen } : null }; }
  /* a short question, short options, a hint only where two options would be confused without it. 「Why we ask」 sits
     behind a small disclosure (it opens in place). */
  var Q = [
    { n: 1, key: 'stage',
      title: { en: 'Where are you now?', ms: 'Kamu di peringkat mana sekarang?' },
      why: { en: 'Support and deadlines differ by school year, and by whether you have left care.', ms: 'Bantuan dan tarikh tutup berbeza ikut tahun sekolah, dan sama ada kamu sudah keluar dari jagaan.' },
      opts: [
        opt('jhs12', 'Form 1–2', 'Tingkatan 1–2', null, null, 'jhs'),
        opt('jhs3', 'Form 3', 'Tingkatan 3', 'You choose Form 4 or vocational next year', 'Tahun depan pilih Tingkatan 4 atau vokasional', 'jhs'),
        opt('hs12', 'Form 4', 'Tingkatan 4', null, null, 'hs'),
        opt('hs3', 'Form 5', 'Tingkatan 5', 'SPM year', 'Tahun SPM', 'hs'),
        opt('left0', 'Left care < 1 year ago', 'Keluar dari jagaan kurang 1 tahun', null, null, 'left'),
        opt('left1', 'Left care 1+ years ago', 'Keluar dari jagaan 1 tahun lebih', null, null, 'left'),
        opt('nohs', 'Not in school', 'Tidak bersekolah', 'Left school, or working', 'Sudah berhenti sekolah, atau bekerja', 'left')
      ] },
    { n: 2, key: 'path',
      title: { en: 'What next?', ms: 'Apa seterusnya?' },
      titleJr: { en: 'After Form 3, what do you want?', ms: 'Selepas Tingkatan 3, kamu mahu apa?' },
      why: { en: 'Scholarships and offices differ for study and for work.', ms: 'Biasiswa dan tempat bantuan berbeza untuk belajar dan bekerja.' },
      opts: [
        opt('study', 'Keep studying', 'Sambung belajar', 'Form 6, matriculation, diploma, degree, TVET', 'Tingkatan 6, matrikulasi, diploma, ijazah, TVET'),
        opt('work', 'Work', 'Bekerja', 'Or already working', 'Atau sudah bekerja'),
        opt('unsure', 'Not decided', 'Belum pasti')
      ],
      optsJr: [
        opt('hs', 'Keep studying', 'Sambung belajar', 'Form 4, or a vocational college (KV, TVET)', 'Tingkatan 4, atau kolej vokasional (KV, TVET)'),
        opt('work', 'Work', 'Bekerja'),
        opt('unsure', 'Not sure yet', 'Belum pasti')
      ] },
    { n: 3, key: 'area',
      title: { en: 'Which state do you live in?', ms: 'Kamu tinggal di negeri mana?' },
      why: { en: 'Each state has its own offices and some of its own support. Other names like KL or Penang work in the search too.', ms: 'Setiap negeri ada pejabat sendiri dan sebahagian bantuan sendiri. Nama lain seperti KL atau Penang pun boleh dicari.' } },
    { n: 4, key: 'concerns', multi: true,
      title: { en: 'What is on your mind?', ms: 'Apa yang kamu fikirkan?' },
      why: { en: 'Support for these comes first.', ms: 'Bantuan untuk perkara ini akan keluar dulu.' } },
    { n: 5, key: 'age',
      title: { en: 'How old are you?', ms: 'Berapa umur kamu?' },
      why: { en: 'Some support has age limits.', ms: 'Ada bantuan yang ada had umur.' },
      opts: [
        opt('a12', '12–14', '12–14 tahun'), opt('a15', '15–17', '15–17 tahun'), opt('a18', '18–19', '18–19 tahun'),
        opt('a20', '20–22', '20–22 tahun'), opt('a23', '23 or older', '23 tahun ke atas')
      ],
      // juniors never see the adult bands (the flow also skips this question for them: qNext)
      optsJr: [opt('a12', '12–14', '12–14 tahun'), opt('a15', '15–17', '15–17 tahun')] },
    { n: 6, key: 'care', optional: true,
      title: { en: 'Where have you lived?', ms: 'Kamu pernah tinggal di mana?' },
      titleJr: { en: 'Where do you live now?', ms: 'Sekarang kamu tinggal di mana?' },
      why: { en: 'You don’t have to answer. If you do, support made for young people in care moves up.', ms: 'Kamu tak perlu jawab. Kalau jawab, bantuan untuk anak muda dalam jagaan akan naik ke atas.' },
      opts: [
        opt('facility', 'JKM children\'s home', 'Rumah kanak-kanak JKM', 'Run by the welfare department', 'Di bawah Jabatan Kebajikan Masyarakat'),
        opt('jhome', 'NGO or religious care centre', 'Pusat jagaan NGO atau agama', 'e.g. a rumah anak yatim', 'Contoh: rumah anak yatim'),
        opt('foster', 'Foster family or relatives', 'Keluarga angkat atau saudara'),
        opt('other', 'Somewhere else', 'Tempat lain', 'e.g. a shelter', 'Contoh: rumah perlindungan')
      ] }
  ];
  var TOTAL = Q.length;

  // the protagonist's pose on each question's strip (VISUAL-SPEC §7.4)
  var POSE = ['stand', 'look', 'map', 'think', 'stand', 'wave'];
  var QRE = /#\/find\/q\/(\d+)/;

  /* ------------------------------------------------------------------ state (per viewer) */
  var ui = (SM.store && SM.store.get('find:ui', null)) || {};
  ui.filters = ui.filters || { free: false, now: false, near: false };
  delete ui.basis;   // v6's scope tab (stored); v7 keeps every list filter for this visit only (mem.f)
  ui.sort = ui.sort || 'fit';
  /* mem (this visit only):
     quiet      in-place re-render (SM.render): no reveals, nothing deferred
     nav        a hashchange happened since the last render (so the same hash again is a navigation, not a re-render)
     defer      render the first screen now and the rest after the transition
     fromQ      the question we came from (the counter rolls, the line grows and the figure walks from there)
     fromOutside arrived from another screen (not a reload / deep link)
     rollFrom   numbers on screen before an in-place re-render ({key: text}), so they roll to the new value
     leaveT     the pending forward navigation after an answer (restarts when another option is tapped) */
  var mem = {
    q: '', expanded: {}, browseShown: 24, leaving: false, leaveT: null, quiet: false, nav: false, defer: false,
    lastHash: null, fromQ: null, fromOutside: false, rollFrom: null, focusMore: null, afterFlush: [], spy: null,
    /* the list filters (this visit only, never stored): scope 'all' | 'national' | 'pref:NN' | 'local' | 'npo';
       here = only what can be used where the person lives (when they said where); jr = only what is open to
       中学生 (for 中学生); free = only money you never pay back. panel: the phone's しぼりこむ panel is open.
       areaPick: Q3 shows the prefecture step even though a prefecture is known (都県を変える) */
    f: { scope: 'all', here: true, jr: true, free: false }, panel: false, areaPick: false
  };
  function saveUi() { try { SM.store.set('find:ui', ui); } catch (e) { } }

  function answers() { return SM.state.answers; }
  function junior() {
    var a = answers();
    if (U().isJunior) return U().isJunior(a);
    return a.stage === 'jhs12' || a.stage === 'jhs3' || a.age === 'a12';
  }
  // 中学生 lists show only what is open to them (U().jrOk), shown as the removable 「中学生が使える」 filter;
  // taking it off lasts for this visit only (kept in memory, never stored)
  function jrFilter() { return junior() && mem.f.jr !== false; }
  // in a search: the same filter as one removable chip over the results (only when it held something back)
  function jrChip(hidden) {
    if (!jrFilter() || !hidden) return '';
    return '<div class="f-active" role="group" aria-label="' + esc(t('find.f.on')) + '"><span class="f-active-k" aria-hidden="true">' + esc(t('find.f.on')) + '</span>' +
      achip('jr', t('find.f.jr')) + '</div>';
  }
  function achip(k, label) {
    return '<button type="button" class="f-achip" id="f-ac-' + k + '" data-act="find-unf" data-k="' + k + '" aria-label="' + esc(t('find.f.remove', { x: label })) + '">' +
      '<span>' + esc(label) + '</span>' + ic('close') + '</button>';
  }
  /* a program row. why lines with kind 'for' (who the service is for) or 'note' (a tip) get their own
     labelled row (「対象」「ポイント」) so nobody reads them as the reason they were shown */
  function whyRow(kind, items) {
    var txt = items.map(function (w) { return L(w); }).filter(Boolean).join(' · ');
    if (!txt) return '';
    var lab = t(kind === 'for' ? 'find.whyFor' : 'find.whyNote');
    return '<p class="pcard-why pcard-why-' + kind + '"><span class="pcard-why-k" aria-hidden="true">' + esc(lab) + '</span>' +
      '<span><span class="sr-only">' + esc(lab) + ': </span>' + esc(txt) + '</span></p>';
  }
  function pcard(p, o) {
    o = o || {};
    var why = o.why ? (Array.isArray(o.why) ? o.why : [o.why]) : [];
    var plain = [], extra = { 'for': [], note: [] };
    why.forEach(function (w) { if (w && (w.kind === 'for' || w.kind === 'note')) extra[w.kind].push(w); else if (w) plain.push(w); });
    if (!extra['for'].length && !extra.note.length) return SM.ui.programCard(p, o);
    var copy = {}; for (var k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) copy[k] = o[k]; }
    copy.why = plain.length ? plain : null;
    var html = SM.ui.programCard(p, copy);
    var noteTxt = extra.note.map(function (w) { return L(w); }).filter(Boolean).join(' · ');
    var note = !noteTxt ? '' : SM.ui.more ? SM.ui.more(t('find.whyNote'), '<p class="pcard-why pcard-why-note">' + esc(noteTxt) + '</p>', { inline: true, cls: 'pcard-more' }) : whyRow('note', extra.note);
    var rows = whyRow('for', extra['for']) + note;
    // the row ends …</div>[save button]</article>: add the rows at the end of .pcard-main
    var end = html.lastIndexOf('<button type="button" class="pcard-save"');
    if (end === -1) end = html.lastIndexOf('</article>');
    var at = end === -1 ? -1 : html.lastIndexOf('</div>', end);
    return at === -1 ? html : html.slice(0, at) + rows + html.slice(at);
  }
  function answeredAny() {
    var a = answers();
    return !!(a.stage || a.path || a.area || (a.concerns && a.concerns.length) || a.age || (a.care && a.care !== 'skip'));
  }
  // one string per answer set: the results count rolls from 0 the first time a set is seen (MOTION-SPEC §4 Results)
  function answerSig() {
    var a = answers();
    return [a.stage, a.path, a.area, (a.concerns || []).join('+'), a.age, a.care, a.urgent ? 'u' : ''].join('|');
  }
  function catName(k) { return L(U().catLabel ? U().catLabel(k) : (SM.CATS && SM.CATS[k]) || k); }
  function catHint(k) {
    if (junior() && CAT_HINT_JR[k]) return L(CAT_HINT_JR[k]);
    var c = SM.CATS && SM.CATS[k]; return c ? L(c.hint) : '';
  }
  function catOrder() { return SM.CAT_ORDER || ['housing', 'money', 'education', 'work', 'procedures', 'consult']; }
  function programs() { return (SM.data && SM.data.programs) || []; }
  // a number that rolls (odometer) from its previous value after an in-place re-render (data-roll = its key)
  function rollNum(key, n, cls) {
    return '<b class="' + (cls || 'f-n') + '" data-roll="' + key + '">' + esc(fmtN(n)) + '</b>';
  }
  // every number that may change in place: [data-roll], chip counts and tab counts (keyed by their control's id)
  function rollEls(root) {
    var out = [];
    if (!root) return out;
    Array.prototype.forEach.call(root.querySelectorAll('[data-roll], .chip[id] .chip-count, button[id] > .f-tab-n'), function (el) {
      var k = el.getAttribute('data-roll');
      if (!k) { var host = el.parentNode; k = host && host.id ? 'c:' + host.id : null; }
      if (k) out.push({ k: k, el: el });
    });
    return out;
  }
  function shownText(el) { return el._smOdoShown != null ? el._smOdoShown : String(el.textContent || '').trim(); }
  function snapRolls() {
    var out = {};
    rollEls(document.getElementById('view')).forEach(function (x) { out[x.k] = shownText(x.el); });
    return out;
  }
  /* a count that rolls up the first time (and from the last value when it changed since): the start value is
     written at mount, before anything is visible, and the roll starts once its block has faded in, so the final
     number never flashes first. Back, reloads, re-renders and reduced motion simply show it */
  function countIn(root, delay) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-f-count]'), function (el) {
      var n = parseFloat(el.getAttribute('data-f-count')), key = el.getAttribute('data-f-seen');
      if (!isFinite(n)) return;
      var prev = key ? mcall('seen', key) : undefined;
      if (key) mcall('seen', key, n);
      if (mem.quiet || !animOn() || (SM.route && SM.route.instant) || prev === n) return;
      // built now (write-only), waiting out the delay inside the animation: its first frame (blank cells the first
      // time, never a '0' that reads as a value; else the old number) is what the fading block shows
      var from = typeof prev === 'number' && isFinite(prev) ? fmtN(prev) : '';
      mcall('odometer', el, fmtN(n), { from: from, duration: 640, delay: delay });
    });
  }
  function playRolls(root) {
    var from = mem.rollFrom; mem.rollFrom = null;
    if (!from || !animOn()) return;
    var n = 0;
    rollEls(root).forEach(function (x) {
      var was = from[x.k], now = String(x.el.textContent || '').trim();
      if (was == null || was === now || n >= 10) return;
      n++;
      mcall('odometer', x.el, now, { from: was, duration: 420 });
    });
  }
  /* ------------------------------------------------------------------ search */
  var hayCache = null, hayLen = -1;
  function both(o) { return o && typeof o === 'object' ? [o.en || '', o.ms || ''].join(' ') : String(o || ''); }
  function haystack(p) {
    var list = programs();
    if (!hayCache || hayLen !== list.length) { hayCache = {}; hayLen = list.length; }
    if (hayCache[p.id]) return hayCache[p.id];
    var parts = [];
    ['name', 'hook', 'summary', 'where', 'amount'].forEach(function (f) { parts.push(both(p[f])); });
    var weak = [];
    (p.cat || []).forEach(function (c) {
      var C = SM.CATS && SM.CATS[c];
      parts.push(both(U().catLabel ? U().catLabel(c) : C));
      if (C) weak.push(both(C.hint));
      weak.push(CAT_KW[c] || '');
    });
    U().areasOf(p).forEach(function (code) { var a = U().pref(code); if (a) parts.push(a.name, a.short, a.en, (a.merged || []).join(' ')); });
    if (SM.ui && SM.ui.basisLabel) parts.push(SM.ui.basisLabel(p));
    var c = p.contact || {};
    if (c.whatsapp) parts.push('whatsapp');
    if (c.facebook) parts.push('facebook');
    if (c.chat) parts.push('chat');
    // words are matched with their spaces (multi-word terms: 'sewa rumah', not 'sewarumah')
    var h = { s: ' ' + U().fold(parts.join(' ')).replace(/\s+/g, ' ') + ' ', w: ' ' + U().fold(weak.join(' ')).replace(/\s+/g, ' ') + ' ' };
    hayCache[p.id] = h;
    return h;
  }
  /* intents: how people say what they need, not the name of a scheme (the fallback search before js/search.js is in;
     the engine reads data/lexicon.js). Matched on folded text: no diacritics, lower case. */
  var INTENTS = [
    { key: 'housing', crisis: true,
      re: /khong co (cho o|nha|noi o|cho ngu)|vo gia cu|bi duoi|bo nha|ngu ngoai duong|khong (the|dam) ve nha|nowhere to (stay|sleep|live)|homeless|kicked out|no place to (stay|sleep)/ },
    { key: 'money',
      re: /het tien|khong co tien|thieu tien|khong du (tien|an)|doi|no tien|no nan|no money|broke|hungry|can.?t afford/ },
    { key: 'feel',
      re: /buon|co don|met moi|ap luc|tram cam|muon noi chuyen|tam su|lonely|sad|depress|stress|talk to someone/ },
    { key: 'violence',
      re: /bi danh|bao luc|bi hanh ha|bi xam hai|bi de doa|bo tron|hit me|beaten|violence|abuse|threat/ },
    { key: 'school', young: true,
      re: /bat nat|nghi hoc|bo hoc|so di hoc|bully|drop out/ },
    { key: 'work',
      re: /tim viec|mat viec|khong co viec|that nghiep|bi no luong|job|unemploy|lost my job/ }
  ];
  var LIFE_RE = /\b(tu tu|tu sat|muon chet|khong muon song|chan song|tu lam hai|tu hai|rach tay|cat tay)\b|suicid|kill myself|want to die|self.?harm/;
  // "khong co cho o" stays as it is; drop how-I-feel endings before the plain word search ('… thi sao?', 'giup em')
  var ENDINGS = /(\s+(thi sao|the nao|lam sao|o dau|giup (em|minh|toi)|duoc khong|khong)|[?!.,]+)+$/;
  function intentsFor(q) {
    var s = U().fold ? U().fold(q) : String(q || '').toLowerCase();
    // school-age lines (bullying, dropping out) only for people who are still school age
    var a = answers();
    var adult = /^(left0|left1)$/.test(a.stage || '') || /^(a18|a20|a23)$/.test(a.age || '');
    return INTENTS.filter(function (it) { return it.re.test(s) && !(it.young && adult); });
  }
  // the records an intent points at: its topic's records (housing crisis: the urgent list first)
  function intentRows(intents) {
    var a = answers(), jr = junior();
    var fits = {}; SM.match(jr ? a : { concerns: [], area: a.area || null }).forEach(function (r) { fits[r.p.id] = 1; });
    var seen = {}, out = [];
    var add = function (p) { if (p && fits[p.id] && !seen[p.id] && out.length < 6) { seen[p.id] = 1; out.push({ p: p, why: [] }); } };
    intents.forEach(function (it) {
      if (it.key === 'housing' && U().urgentIds) U().urgentIds(a).forEach(function (id) { add(SM.program(id)); });
      var cat = { housing: 'housing', money: 'money', feel: 'consult', violence: 'consult', school: 'education', work: 'work' }[it.key];
      programs().forEach(function (p) { if ((p.cat || [])[0] === cat && (it.key !== 'feel' && it.key !== 'violence' || p.kind === 'hotline')) add(p); });
    });
    return out;
  }
  function stripEnding(q) {
    var s = U().fold ? U().fold(q) : String(q || '').toLowerCase();
    var x = s.replace(ENDINGS, '').trim();
    return x || s;
  }

  /* The hotlines (data/sos.js, SPEC-vn §8): lines of some groups, in the file's order (most urgent first). */
  function sosData() { return (SM.data && SM.data.sos) || { groups: [], lines: [] }; }
  function sosLines(groups, max) {
    var out = [];
    (sosData().lines || []).forEach(function (l) {
      if (!l || !l.num || out.length >= (max || 99)) return;
      if (!groups || groups.indexOf(l.group) !== -1) out.push(l);
    });
    return out;
  }
  function sosByNum(num) {
    var ls = sosData().lines || [];
    for (var i = 0; i < ls.length; i++) if (ls[i] && String(ls[i].tel || ls[i].num).replace(/\D/g, '') === num) return ls[i];
    return null;
  }
  SM.findSosLines = sosLines;
  function isFreeNum(num) { return /^(1800|999$|112$|15999$)/.test(String(num || '').replace(/\D/g, '')); }
  function telRow(num, label, opts) {
    opts = opts || {};
    var digits = String(opts.tel || num).replace(/[^\d+#*]/g, '');
    var free = opts.free != null ? opts.free === true : isFreeNum(digits);
    return '<a class="contact-item contact-phone f-crisis-tel" href="tel:' + esc(digits) + '"' + (opts.press === false ? '' : ' data-press') + '>' +
      '<span class="contact-main"><span class="contact-label">' + esc(label) + (free ? '<span class="contact-free">' + esc(t('find.crisis.free')) + '</span>' : '') + '</span>' +
      '<span class="contact-value" data-noruby>' + esc(num) + '</span></span>' +
      '<span class="contact-cta">' + ic('phone') + '<span class="contact-cta-t">' + esc(t('find.crisis.call')) + '</span></span></a>' +
      (opts.hours ? '<p class="contact-hours' + (opts.open ? ' is-open' : '') + '"><span class="contact-hours-k">' + esc(opts.hoursK || t('find.crisis.hours')) + '</span><span>' + esc(opts.hours) + '</span></p>' : '');
  }
  function sosRow(l) { return telRow(l.num, L(l.name), { tel: l.tel, free: l.free, hours: L(l.hours) }); }
  function linkRow(href, label, external) {
    return '<a class="contact-item f-crisis-link" href="' + esc(href) + '"' + (external ? ' target="_blank" rel="noopener"' : '') + '>' +
      '<span class="contact-main"><span class="contact-value">' + esc(label) + '</span></span>' +
      (external ? ic('external', 'contact-go') + '<span class="sr-only">' + esc(t('core.newtab')) + '</span>' : '<span class="f-row-arrow">' + ARROW + '</span>') + '</a>';
  }
  // Talian Kasih 15999 (KPWKM: abuse, children at risk) when it is in data/sos.js; the bare number otherwise (SPEC-my §7)
  function line111() { return sosByNum('15999') || { num: '15999', tel: '15999', name: { en: 'Talian Kasih', ms: 'Talian Kasih' }, free: true, hours: null }; }
  /* "Nowhere to stay tonight?" — call rows, pinned wherever housing help is listed: the 'home' lines of data/sos.js
     (then the talk lines), the child line for anyone under 18, a link to the programs that take people in.
     Juniors get the child-protection line and the danger lines instead of adult housing schemes. */
  function crisisCard(o) {
    o = o || {};
    var id = 'f-crisis-h' + (o.id || '');
    var rows = '', title, lead, n = 0;
    var a = answers();
    var adult = /^(left0|left1)$/.test(a.stage || '') || /^(a18|a20|a23)$/.test(a.age || '');
    if (junior()) {
      title = t('find.crisis.jrTitle'); lead = t('find.crisis.jrLead');
      rows += sosRow(line111());
      sosLines(['abuse', 'home', 'danger'], 6).forEach(function (l) { if (n < 2 && String(l.tel || l.num).replace(/\D/g, '') !== '15999') { rows += sosRow(l); n++; } });
    } else {
      title = t('find.crisis.title'); lead = t('find.crisis.lead');
      var homes = sosLines(['home'], 3);
      if (homes.length < 2) homes = homes.concat(sosLines(['talk'], 2 - homes.length));
      homes.forEach(function (l) { rows += sosRow(l); });
      if (!adult) rows += telRow(line111().num, t('find.crisis.111'), { tel: line111().tel, free: line111().free });
      var ur = U().urgentIds ? U().urgentIds(a) : [];
      if (ur.length) rows += linkRow('#/find/cat/housing', t('find.crisis.hogo'));
      if (o.withTalk) sosLines(['talk'], 1).forEach(function (l) { if (homes.indexOf(l) === -1) rows += sosRow(l); });
      // no housing or listening line in data/sos.js yet: the police line, so the card is never empty
      if (!homes.length && adult) sosLines(['danger'], 1).forEach(function (l) { rows += sosRow(l); });
    }
    return '<section class="f-crisis' + (o.cls ? ' ' + o.cls : '') + '" aria-labelledby="' + id + '">' +
      '<h2 class="f-crisis-title" id="' + id + '">' + esc(title) + '</h2>' +
      '<p class="f-crisis-lead">' + esc(lead) + '</p>' +
      '<div class="contact f-crisis-rows">' + rows + '</div></section>';
  }
  SM.findCrisisCard = crisisCard;
  /* when nobody said "nowhere to stay now": one red row that opens the SOS sheet, not the full panel above the list */
  function crisisRow() {
    return '<button type="button" class="f-crisis-row" data-act="sos" aria-haspopup="dialog" data-press>' +
      '<span class="f-crisis-row-k">' + esc(t(junior() ? 'find.crisis.rowJr' : 'find.crisis.row')) + '</span>' +
      '<span class="f-crisis-row-v">' + ic('phone') + '<b>' + esc(t('find.crisis.rowGo')) + '</b>' + ARROW + '</span></button>';
  }

  // the fallback search (before js/search.js is in): every word must be in the record's text (folded, with spaces)
  function search(q) {
    var s = stripEnding(q);
    var terms = s.split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    var base = SM.match(jrFilter() ? answers() : { concerns: [] });
    var hitIn = function (hay, term) { return hay.indexOf(' ' + term) !== -1; };
    // strong = the record's own words; weak = topic keywords (used only when nothing strong matches)
    var hit = function (key) {
      return base.filter(function (r) {
        var h = haystack(r.p);
        return terms.every(function (term) { return hitIn(h.s, term) || (key === 'w' && hitIn(h.w, term)); });
      });
    };
    var found = hit('s');
    if (!found.length) found = hit('w');
    return found.map(function (r) {
      // titles that contain the term first
      var nm = ' ' + U().fold(both(r.p.name)) + ' ';
      r._t = (terms.some(function (term) { return hitIn(nm, term); }) ? 0 : 1) + (otherWard(r) ? 2 : 0);
      return r;
    }).sort(function (a, b) { return a._t - b._t; });
  }

  /* ------------------------------------------------------------------ sorting for browse */
  function sortRows(rows, how) {
    var u = U(), now = new Date();
    var idx = {}; rows.forEach(function (r, i) { idx[r.p.id] = i; });
    var by = {
      fit: null,
      free: function (a, b) { return (u.isFree(a.p) ? 0 : 1) - (u.isFree(b.p) ? 0 : 1); },
      effort: function (a, b) { return (u.EFFORT[a.p.effort] == null ? 1 : u.EFFORT[a.p.effort]) - (u.EFFORT[b.p.effort] == null ? 1 : u.EFFORT[b.p.effort]); },
      deadline: function (a, b) { return u.deadlineRank(a.p, now) - u.deadlineRank(b.p, now); }
    }[how];
    if (!by) return rows;
    return rows.slice().sort(function (a, b) { return by(a, b) || idx[a.p.id] - idx[b.p.id]; });
  }
  // a record the person cannot use where they live, or one made for a city they have not chosen yet
  function otherWard(r) {
    var use = U().usableIn ? U().usableIn(r.p, myArea()) : 'any';
    return use === false || use === 'later';
  }
  function isExtraWhy(w) { return !!(w && (w.kind === 'for' || w.kind === 'note')); }
  /* a ruled list of program rows. o.first: rows rendered now (the rest wait for the transition: lazyRows);
     o.block: no per-row stagger (the section reveals as one block) */
  function cards(rows, o) {
    o = o || {};
    var prev = null;
    var html = rows.map(function (r) {
      var why = o.noWhy ? null : r.why;
      // groups: the same 理由 on every row is noise — show it only when it changes from the row above
      if (o.dedupWhy && why) {
        var arr = Array.isArray(why) ? why : [why];
        var plain = arr.filter(function (w) { return w && !isExtraWhy(w); });
        var key = plain.map(function (w) { return w.en || String(w); }).join('|');
        if (plain.length && key === prev) why = arr.filter(isExtraWhy);
        else if (plain.length) prev = key;
      }
      var html1 = pcard(r.p, { why: why, compact: o.compact });
      // F31: inside a group, a row from another field says so (お金 › 学 rows: 「進学の支援」), next to its own mark
      if (o.group && r.p.cat && r.p.cat[0] && r.p.cat[0] !== o.group) html1 = groupTag(html1, r.p.cat[0]);
      return html1;
    });
    var first = o.first != null && mem.defer ? o.first : html.length;
    return '<div class="pcards"' + (o.block ? '' : R('data-reveal-stagger="40"')) + '>' + html.slice(0, first).join('') +
      (html.length > first ? lazyRows(html.slice(first).join('')) : '') + '</div>';
  }
  function groupTag(html, cat) {
    var tag = '<span class="f-xtag" data-cat="' + esc(cat) + '">' + esc(t('find.tag.from', { c: catName(cat) })) + '</span>';
    var i = html.indexOf('</h3>');
    if (i === -1) i = html.indexOf('</h2>');
    return i === -1 ? html : html.slice(0, i + 5) + tag + html.slice(i + 5);
  }
  function wide() { try { return !!(window.matchMedia && window.matchMedia('(min-width: 1100px)').matches); } catch (e) { return false; } }

  /* ================================================================== BROWSE */
  function resultCount() { return SM.match(answers()).filter(function (r) { return !r.local; }).length; }
  /* the way in, one compact block (SPEC-v5 Part B さがす): one line + one button.
     new:       6つの質問で、合う支援がわかる   [質問に答える →] 1分
     returning: 64件 あなたに合いそうな支援       [結果を見る →]  変える
     The block slides up after the search; its button's arrow nudges once when it has landed (mountBrowse). */
  function ctaBlock(mini) {
    var done = SM.state.answered || answeredAny();
    if (done && !mini) {
      var n = resultCount();
      return '<section class="f-way is-back" aria-labelledby="f-back-t"' + R('data-reveal="up" data-reveal-delay="200"') + '>' +
        '<h2 class="f-way-t" id="f-back-t"><span class="f-back-n"><span data-f-count="' + n + '" data-f-seen="find.browse.n">' + esc(fmtN(n)) + '</span>' +
        '<span class="unit">' + esc(t('find.cta.doneUnit')) + '</span></span><span class="f-back-line">' + esc(t('find.cta.doneLine')) + '</span></h2>' +
        '<div class="f-way-acts">' + SM.ui.button(t('find.cta.results'), { href: '#/find/results', attrs: 'data-press' }) +
        '<a class="f-way-alt" href="#/find/q/1">' + esc(t('find.res.change')) + '</a></div></section>';
    }
    return '<section class="f-way' + (mini ? ' is-mini' : '') + '" aria-labelledby="f-way-t' + (mini ? '2' : '') + '"' + (mini ? '' : R('data-reveal="up" data-reveal-delay="200"')) + '>' +
      '<h2 class="f-way-t" id="f-way-t' + (mini ? '2' : '') + '">' + esc(t('find.cta.line')) + '</h2>' +
      '<div class="f-way-acts">' + SM.ui.button(t('find.cta.go'), { href: '#/find/q/1', attrs: 'data-press' }) +
      '<span class="tag tag-neutral f-way-min">' + esc(t('find.cta.min')) + '</span></div></section>';
  }

  /* ------------------------------------------------------------------ the list and its filters (v7)
     #/find and #/find/cat/KEY show the same list: every support the person can use, best fit first when they
     answered. ONE filter system: 困りごと (the topic list — rows on a phone, the left column on desktop; a topic is
     its own page) and しぼりこむ (だれの支援 · 住む所で使える · 中学生が使える · 返さなくていい · 並べ方: a panel under
     しぼりこむ on a phone, always open in the left column on desktop). What is filtered is always on screen as
     removable chips over the list (one tap each; すべて外す). Every count is the number of rows a tap would show. */
  // the person's area as matching knows it: a 5-digit city, a 2-digit prefecture, 'other' or null
  function myArea() {
    var a = answers().area;
    if (a === 'other') return a;
    return a && U().prefOf && U().prefOf(a) ? String(a) : null;
  }
  function hereOn() { return !!myArea() && mem.f.here !== false; }
  function areaNm(code) { try { return U().areaName ? U().areaName(code, en()) : ''; } catch (e) { return ''; } }
  function hereLabel() {
    var a = myArea();
    if (a === 'other') return t('find.f.nation');
    var nm = areaNm(a);
    return nm ? t('find.f.here', { area: nm }) : t('find.f.hereAny');
  }
  function scopeKey(p) { return U().scopeOf ? U().scopeOf(p) : (p.basis || 'national'); }
  function scopeLabel(k) {
    if (k.indexOf('pref:') === 0) return (U().prefName && U().prefName(k.slice(5), en())) || k.slice(5);
    return t('find.scope.' + k);
  }
  // 国 · (the person's prefecture, 東京都, the other prefectures in code order) · 区市町村 · 団体
  function scopeOrder(counts) {
    var mine = U().prefOf ? U().prefOf(myArea()) : null;
    var prefKeys = Object.keys(counts).filter(function (k) { return k.indexOf('pref:') === 0 && k.length > 5; }).sort(function (x, y) {
      var rx = x === 'pref:' + mine ? 0 : 1, ry = y === 'pref:' + mine ? 0 : 1;
      return rx - ry || (x < y ? -1 : x > y ? 1 : 0);
    });
    return ['all', 'national'].concat(prefKeys, ['npo']);
  }
  function copyObj(o) { var c = {}; for (var k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) c[k] = o[k]; } return c; }
  /* every row the list can hold before the filters below: usable where the person lives (when 住む所で使える is
     on), the ones that fit their answers first (fit = their ids), then the rest by the default rank; 中学生が使える
     keeps only what is open to 中学生 */
  function pool() {
    var a = answers(), area = hereOn() ? myArea() : null;
    // 住む所で使える turned off: every record in Kanto (match.js everywhere); area unknown: match.js's unanswered rule
    var opts = !hereOn() && myArea() ? { everywhere: true } : null;
    // the same base as SM.matchUtil.catCounts (the home stations), so every count agrees
    var base = U().browseBase ? U().browseBase(a, { here: hereOn(), jr: false }) : SM.match({ concerns: [], area: area }, opts);
    var rows = base, fit = null;
    if (SM.state.answered || answeredAny()) {
      var ans = copyObj(a); ans.area = area;
      var inBase = {}; base.forEach(function (r) { inBase[r.p.id] = 1; });
      fit = {}; rows = [];
      SM.match(ans, opts).forEach(function (r) { if (!r.local && inBase[r.p.id]) { fit[r.p.id] = 1; rows.push(r); } });
      base.forEach(function (r) { if (!fit[r.p.id]) { r.why = []; rows.push(r); } });
    }
    if (jrFilter() && U().jrOk) rows = rows.filter(function (r) { return U().jrOk(r.p); });
    return { rows: rows, fit: fit };
  }
  /* the list for one topic (or all of them) with its honest counts: each topic's count is under the current
     しぼりこみ, each scope's under the current topic, so a tap shows exactly that many rows */
  function listData(cat) {
    var P = pool(), all = P.rows, f = mem.f, u = U();
    var inCat = function (r) { return !cat || (r.p.cat || []).indexOf(cat) !== -1; };
    var inScope = function (r) { return f.scope === 'all' || scopeKey(r.p) === f.scope; };
    var freeOk = function (r) { return !f.free || u.isFree(r.p); };
    var cats = { _all: 0 }, scopes = { all: 0 }, freeN = 0, beforeFree = 0;
    all.forEach(function (r) {
      var c = inCat(r), sc = inScope(r), fr = freeOk(r);
      if (sc && fr) { cats._all++; (r.p.cat || []).forEach(function (k) { cats[k] = (cats[k] || 0) + 1; }); }
      if (c && fr) { scopes.all++; var k = scopeKey(r.p); scopes[k] = (scopes[k] || 0) + 1; }
      if (c && sc) { beforeFree++; if (u.isFree(r.p)) freeN++; }
    });
    var rows = all.filter(function (r) { return inCat(r) && inScope(r) && freeOk(r); });
    // in a topic, the rows whose main topic it is lead (中学生: what is made for their stage), inside fit / rest
    if (cat && ui.sort === 'fit') {
      var lead = junior() ? function (r) { var st = (r.p.for && r.p.for.stages) || []; return st.indexOf('jhs12') !== -1 || st.indexOf('jhs3') !== -1; } :
        function (r) { return (r.p.cat || [])[0] === cat; };
      var isFit = function (r) { return !!(P.fit && P.fit[r.p.id]); };
      var part = function (rs) { return rs.filter(lead).concat(rs.filter(function (r) { return !lead(r); })); };
      rows = part(rows.filter(isFit)).concat(part(rows.filter(function (r) { return !isFit(r); })));
    }
    rows = sortRows(rows, ui.sort);
    // dev: with the default しぼりこみ the topic counts must equal the home stations' (one rule, SM.matchUtil.catCounts)
    if (SM.dev && f.scope === 'all' && !f.free && f.here !== false && f.jr !== false && u.catCounts) {
      try {
        var hc = u.catCounts(answers());
        catOrder().concat(['_all']).forEach(function (k) { if ((hc[k] || 0) !== (cats[k] || 0)) console.warn('[sm] count mismatch', k, hc[k] || 0, cats[k] || 0); });
      } catch (e) { }
    }
    return { cat: cat, rows: rows, fit: P.fit, cats: cats, scopes: scopes, freeN: freeN, beforeFree: beforeFree };
  }
  // the topic counts on their own (search none-found, the missing-topic page)
  function catCounts() { return listData(null).cats; }

  // 困りごとから見る: ruled rows (mark, name, count) whose kanji mark travels into the topic page. On desktop the same
  // rows form the left column's topic list (すべて on top, the current one marked)
  function catFacet(cur, d) {
    var counts = d.cats;
    var head = SM.ui.sectionHeader(t('find.cats.h'), { id: 'f-cats-h', reveal: !mem.quiet, cls: 'f-fac-h' });
    var row = function (k, i) {
      var all = k === '_all';
      var html = SM.ui.listItem({ title: all ? t('find.cats.all') : catName(k), subSr: all ? '' : catHint(k), href: all ? '#/find' : '#/find/cat/' + k,
        cat: all ? null : k, icon: all ? 'list' : null, id: all ? 'cat:all' : 'cat:' + k, meta: String(counts[k] || 0), unit: t('find.cats.unit'),
        count: !mem.quiet, attrs: 'data-press' + ((cur || '_all') === k ? ' aria-current="page"' : '') });
      // the kanji mark stamps in as its row arrives (a hanko on the station sign)
      if (!mem.quiet && !all) html = html.replace('<span class="cat-icon', '<span data-reveal="mark" data-reveal-delay="' + (240 + i * 50) + '" class="cat-icon');
      return '<li class="' + (all ? 'f-fac-all' : '') + '">' + html + '</li>';
    };
    return '<nav class="f-cats-sec f-fac-cats" aria-labelledby="f-cats-h">' + head +
      '<ul class="f-cats list" role="list"' + R('data-reveal-stagger="50"') + '>' + row('_all', 0) +
      catOrder().map(function (k, i) { return row(k, i); }).join('') + '</ul></nav>';
  }
  function catList() { return catFacet(null, { cats: catCounts() }); }
  // a phone's topic page: the other topics as one row of underline tabs (marks), the current one underlined
  function catTabs(cur, d) {
    var tab = function (k) {
      var all = k === '_all', on = (cur || '_all') === k;
      return '<a class="f-ctab" href="' + (all ? '#/find' : '#/find/cat/' + k) + '"' + (on ? ' aria-current="page"' : '') + ' data-press>' +
        (all ? '' : SM.ui.catIcon(k, 'xs')) + '<span class="f-ctab-l">' + esc(all ? t('find.cats.all') : catName(k)) + '</span>' +
        '<span class="f-ctab-n">' + esc(fmtN(d.cats[k] || 0)) + '</span></a>';
    };
    return '<nav class="f-ctabs" aria-label="' + esc(t('find.cat.nav')) + '"><div class="f-ctabs-row">' + tab('_all') + catOrder().map(tab).join('') + '</div></nav>';
  }
  function activeChips() {
    var items = [];
    if (hereOn()) items.push(['here', hereLabel()]);
    if (jrFilter()) items.push(['jr', t('find.f.jr')]);
    if (mem.f.scope !== 'all') items.push(['scope', scopeLabel(mem.f.scope)]);
    if (mem.f.free) items.push(['free', t('find.f.freeChip')]);
    if (!items.length) return '';
    return '<div class="f-active" role="group" aria-label="' + esc(t('find.f.on')) + '"><span class="f-active-k" aria-hidden="true">' + esc(t('find.f.on')) + '</span>' +
      items.map(function (x) { return achip(x[0], x[1]); }).join('') +
      (items.length > 1 ? '<button type="button" class="f-aclear" id="f-ac-all" data-act="find-unf" data-k="all">' + esc(t('find.f.clear')) + '</button>' : '') + '</div>';
  }
  // しぼりこむ: だれの支援 (only the scopes this person has rows in), 条件 (checkboxes), 並べ方
  function panelBody(d, sfx) {
    var keys = scopeOrder(d.scopes).filter(function (k) { return k === 'all' || d.scopes[k] || mem.f.scope === k; });
    var out = '';
    if (keys.length > 2 || mem.f.scope !== 'all') {
      out += '<div class="f-pg"><p class="f-pg-k" id="f-pg-s' + sfx + '">' + esc(t('find.f.scope')) + '</p>' +
        '<div class="f-fopts" role="radiogroup" aria-labelledby="f-pg-s' + sfx + '">' + keys.map(function (k) {
          var on = mem.f.scope === k;
          return '<button type="button" class="f-fopt" role="radio" aria-checked="' + on + '" id="f-sc-' + sfx + '-' + k.replace(':', '') + '" data-act="find-scope" data-value="' + esc(k) + '">' +
            '<span class="f-fopt-i" aria-hidden="true"></span><span class="f-fopt-l">' + esc(k === 'all' ? t('find.scope.all') : scopeLabel(k)) + '</span>' +
            '<span class="f-fopt-n">' + esc(fmtN(d.scopes[k] || 0)) + '</span></button>';
        }).join('') + '</div></div>';
    }
    var checks = [];
    if (myArea()) checks.push(['here', hereLabel(), hereOn()]);
    if (junior()) checks.push(['jr', t('find.f.jr'), jrFilter()]);
    if (mem.f.free || (d.freeN > 0 && d.freeN < d.beforeFree)) checks.push(['free', t('find.f.freeChip'), !!mem.f.free]);
    if (checks.length) {
      out += '<div class="f-pg"><p class="f-pg-k" id="f-pg-c' + sfx + '">' + esc(t('find.f.cond')) + '</p><div class="f-checks" role="group" aria-labelledby="f-pg-c' + sfx + '">' +
        checks.map(function (c) {
          return '<label class="f-check" for="f-ck-' + sfx + '-' + c[0] + '"><input type="checkbox" id="f-ck-' + sfx + '-' + c[0] + '" data-act="find-check" data-k="' + c[0] + '"' + (c[2] ? ' checked' : '') + '>' +
            '<span class="f-check-box" aria-hidden="true">' + ic('check') + '</span><span class="f-check-l">' + esc(c[1]) + '</span></label>';
        }).join('') + '</div></div>';
    }
    out += '<div class="f-pg"><label class="f-pg-k" for="f-sort-' + sfx + '">' + esc(t('find.sort.label')) + '</label>' +
      '<select class="select f-sort-sel" id="f-sort-' + sfx + '" data-act="find-sort">' + ['fit', 'free', 'effort', 'deadline'].map(function (k) {
        return '<option value="' + k + '"' + (ui.sort === k ? ' selected' : '') + '>' + esc(t('find.sort.' + k)) + '</option>';
      }).join('') + '</select></div>';
    return out;
  }
  // how many しぼりこみ differ from where a list starts (shown on the phone's しぼりこむ button)
  function changedN() {
    var n = 0;
    if (mem.f.scope !== 'all') n++;
    if (mem.f.free) n++;
    if (myArea() && !hereOn()) n++;
    if (junior() && !jrFilter()) n++;
    if (ui.sort !== 'fit') n++;
    return n;
  }
  function listRows(d) {
    if (!d.rows.length) {
      return SM.ui.empty(t('find.f.none'), '', SM.ui.button(t('find.empty.clear'), { act: 'find-unf', variant: 'secondary', attrs: 'data-k="all"' }), { illus: 'results-empty' });
    }
    var shown = d.rows.slice(0, mem.browseShown);
    var isFit = function (r) { return !!(d.fit && d.fit[r.p.id]); };
    var fitN = d.fit ? d.rows.filter(isFit).length : 0;
    var split = !!d.fit && ui.sort === 'fit' && fitN > 0 && fitN < d.rows.length;
    var body;
    var sub = function (key, n, id) {
      return '<h3 class="f-sub" id="' + id + '" data-flip-key="' + id + '"><span>' + esc(t(key)) + '</span><span class="f-sub-n">' + rollNum(id, n, 'f-sub-num') +
        '<span class="unit">' + esc(t('find.cats.unit')) + '</span></span></h3>';
    };
    if (split) {
      var a = shown.filter(isFit), b = shown.filter(function (r) { return !isFit(r); });
      body = sub('find.list.fit', fitN, 'f-sub-fit') + cards(a, { compact: true, first: 8 }) +
        (b.length ? sub('find.list.rest', d.rows.length - fitN, 'f-sub-rest') + cards(b, { compact: true, noWhy: true, first: Math.max(0, 8 - a.length) }) : '');
    } else body = cards(shown, { compact: true, first: 8 });
    var more = d.rows.length > shown.length ?
      '<div class="f-more-wrap">' + SM.ui.button(t('find.more', { n: d.rows.length - shown.length }), { act: 'find-browse-more', variant: 'secondary', block: true, arrow: 'down', attrs: 'id="f-browse-more"' }) + '</div>' : '';
    return body + more;
  }
  /* the list with its filters. o.lead: what stands above the list (a topic's crisis numbers); o.title: the list's
     heading (#/find), a topic page has its title in the header instead */
  function listLayout(cat, o) {
    o = o || {};
    var d = listData(cat);
    var n = d.rows.length, cn = changedN();
    var head = '<div class="f-lh">' + (o.title ? '<h2 class="f-lh-t" id="f-list-h" tabindex="-1">' + esc(o.title) + '</h2>' : '') +
      '<p class="f-lh-n" id="f-lh-n" tabindex="-1">' + rollNum('list-n', n, 'f-lh-num') + '<span class="unit">' + esc(t('find.cats.unit')) + '</span></p>' +
      '<button type="button" class="f-ftoggle" id="f-ftoggle" data-act="find-panel" aria-expanded="' + !!mem.panel + '" aria-controls="f-panel-p">' +
        ic('filter') + '<span>' + esc(t('find.f.toggle')) + '</span>' + (cn ? '<span class="f-ftoggle-n">' + cn + '</span>' : '') + '</button></div>';
    var panelP = '<div class="f-panel-wrap" id="f-panel-wrap"><div class="f-panel f-panel-p" id="f-panel-p" role="region" aria-label="' + esc(t('find.f.toggle')) + '"' + (mem.panel ? '' : ' hidden') + '>' + panelBody(d, 'p') + '</div></div>';
    var aside = '<aside class="f-fac" aria-label="' + esc(t('find.f.toggle')) + '">' + catFacet(cat, d) +
      '<div class="f-panel f-panel-d">' + panelBody(d, 'd') + '</div></aside>';
    // area not answered: say why no 区市町村 rows are here, and how to get them (one quiet line)
    var noArea = !myArea() ? '<p class="f-noarea"><span>' + esc(t('find.f.noArea')) + '</span>' +
      '<a class="f-noarea-go" href="#/find/q/3" data-press>' + esc(t('find.f.noAreaGo')) + ARROW + '</a></p>' : '';
    var main = '<section class="f-lst"' + (o.title ? ' aria-labelledby="f-list-h"' : ' aria-label="' + esc(t('find.list.aria', { n: n })) + '"') + '>' +
      (o.lead || '') + (cat ? catTabs(cat, d) : '') + head + panelP + activeChips() + noArea +
      '<p class="sr-only" role="status" id="f-list-status"></p>' +
      '<div class="f-lst-rows" id="f-lst-rows">' + listRows(d) + '</div></section>';
    return '<div class="f-lay ' + (cat ? 'is-cat' : 'is-all') + '">' + aside + main + '</div>';
  }

  /* ------------------------------------------------------------------ the さがす box (F05)
     It runs on SM.search, the engine behind きく (kana / width folding, the everyday-word lexicon, programs AND
     lessons, tools, やること and places). The engine's files load on first use (focus or a query in the address);
     until they are in, the built-in search below answers, and the list is redrawn when the engine arrives.
     Never a 「あなたに合いそうな理由」 line here (F07): a search is not a match. Other wards' and city windows wait in
     one closed row (F08). A crisis word puts the right numbers first; a typo never does (F35). */
  function engine() { return SM.search && typeof SM.search.query === 'function' ? SM.search : null; }
  var engineWait = null, engineFailed = false, engineWarm = false;
  function needEngine() {
    if (engine() || engineWait || engineFailed || !SM.need) return;
    var files = ((SM.lazy && SM.lazy.ask) || []).filter(function (f) { return !/views\/ask\.js$/.test(f); });
    if (!files.length) return;
    try {
      engineWait = SM.need(files).then(function () {
        engineWait = null;
        if (mem.q.trim() && document.getElementById('f-browse-body')) refreshBrowseBody();
      }, function () { engineWait = null; engineFailed = true; });
    } catch (e) { engineWait = null; engineFailed = true; }
  }
  function engineQuery(q) {
    var E = engine();
    if (!E) return null;
    var res = null;
    try { res = E.query(q, { partial: !!(E.full && !E.full()) }); } catch (e) { console.error('[find] search', e); return null; }
    // the rest of the index (body text, English) is built in idle slices; then the list is checked again
    if (res && E.full && !E.full() && E.warm && !engineWarm) {
      engineWarm = true;
      try { E.warm(function () { if (mem.q.trim() && document.getElementById('f-browse-body')) refreshBrowseBody(); }); } catch (e) { }
    }
    return res;
  }
  // the matched words get a 蛍光ペン band (find.css .f-hl; it sweeps in on a row that is new on screen)
  function hl(text, terms) {
    text = String(text == null ? '' : text);
    var E = engine();
    if (!E || !E.highlight || !terms || !terms.length) return esc(text);
    var r; try { r = E.highlight(text, terms) || []; } catch (e) { return esc(text); }
    var out = '', at = 0;
    r.forEach(function (x) {
      if (x[0] < at || x[1] <= x[0]) return;
      out += esc(text.slice(at, x[0])) + '<mark class="f-hl">' + esc(text.slice(x[0], x[1])) + '</mark>';
      at = x[1];
    });
    return out + esc(text.slice(at));
  }
  // highlighted text in place of the escaped text a component rendered (the first occurrence after `after`)
  function swapHl(html, text, terms, after) {
    var e = esc(text);
    if (!e || !terms || !terms.length) return html;
    var from = after ? html.indexOf(after) : 0;
    if (from < 0) return html;
    var i = html.indexOf('>' + e + '<', from);
    if (i < 0) return html;
    return html.slice(0, i + 1) + hl(text, terms) + html.slice(i + 1 + e.length);
  }
  function askLink(q) {
    return '<p class="f-s-ask"><a class="f-s-asklink" href="#/ask/' + encodeURIComponent(String(q || '').trim()) + '" data-press>' +
      '<span>' + esc(t('find.search.ask')) + '</span>' + arrow('r') + '</a></p>';
  }
  function tonightLink() {
    return '<p class="f-s-tonight"><a class="f-s-tonightlink" href="#/find/cat/housing"><span>' + esc(t('find.search.tonight')) + '</span>' + arrow('r') + '</a></p>';
  }
  function sChips(list, label, cls) {
    if (!list || !list.length) return '';
    return '<div class="f-s-chips' + (cls ? ' ' + cls : '') + '" role="group" aria-label="' + esc(label) + '"><p class="f-s-chips-k" aria-hidden="true">' + esc(label) + '</p>' +
      '<div class="chips">' + list.map(function (x) {
        var w = L(x.q || x.label || x);
        return SM.ui.chip(L(x.label || x), { act: 'find-suggest', attrs: 'data-q="' + esc(w) + '"' });
      }).join('') + '</div></div>';
  }
  // nothing found (F35): never the red card for a typo. もしかして, the popular words, きく, one quiet line for tonight
  function noneHtml(q, res, jrRow, crisis) {
    var maybe = res && res.suggest ? res.suggest : [];
    var E = engine();
    var starters = [];
    try { starters = E && E.starters ? E.starters(junior()) : []; } catch (e) { starters = []; }
    if (!starters.length) starters = (junior() ? SUGGEST_JR : SUGGEST).map(function (s) { return { label: L(s), q: L(s) }; });
    return '<div class="f-sresults is-none"><p class="f-count"><span class="f-count-q">' + esc(t('find.search.none')) + '</span></p>' +
      '<p class="f-snone-body">' + esc(t('find.search.noneBody')) + '</p>' + (jrRow || '') +
      (crisis ? crisisCard({ withTalk: true, id: '-s' }) : '') +
      sChips(maybe, t('find.search.maybe'), 'f-s-maybe') +
      sChips(maybe.length ? [] : starters.slice(0, 6), t('find.search.starters'), 'f-s-starters') +
      '<div class="list f-s-none-links">' + SM.ui.listItem({ title: t('find.search.askNone'), href: '#/ask/' + encodeURIComponent(q.trim()), icon: 'line' }) + '</div>' +
      (crisis ? '' : tonightLink()) +
      catList() + '</div>';
  }
  // crisis words other than "nowhere to stay": who to talk to now (the lexicon's own lines), then every line (緊急)
  // crisis kinds → the hotline groups of data/sos.js that answer them (most urgent first)
  var KIND_GROUPS = { suicide: ['talk', 'danger'], selfharm: ['talk', 'danger'], distress: ['talk'], violence: ['danger', 'abuse'],
    sexual: ['abuse', 'danger'], abuse: ['abuse', 'danger'], emergency: ['danger'], nowhere: ['home', 'abuse'] };
  SM.findKindGroups = KIND_GROUPS;
  // one Befrienders line first (the first in data/sos.js), the rest in their own order
  function befFirst(ls) {
    var i = -1;
    for (var j = 0; j < ls.length; j++) if (/befrienders/i.test(ls[j].id || '')) { i = j; break; }
    return i <= 0 ? ls : [ls[i]].concat(ls.slice(0, i), ls.slice(i + 1));
  }
  function isAdultNow() { var a = answers(); return /^(left0|left1)$/.test(a.stage || '') || /^(a18|a20|a23)$/.test(a.age || ''); }
  function talkNow(kinds) {
    var lines = [], seen = {};
    var addL = function (l) { if (l && !seen[l.id || l.num] && lines.length < 3) { seen[l.id || l.num] = 1; lines.push(l); } };
    if (junior() && kinds.some(function (k) { return /violence|sexual|abuse|nowhere/.test(k); })) addL(line111());
    kinds.forEach(function (k) { (KIND_GROUPS[k] || ['talk']).forEach(function (g) {
      var ls = sosLines([g], 9);
      // suicide / self-harm: Befrienders first
      if ((k === 'suicide' || k === 'selfharm') && g === 'talk') ls = befFirst(ls);
      ls.slice(0, 3).forEach(addL);
    }); });
    if (!lines.length && !isAdultNow()) addL(line111());
    var rows = lines.map(sosRow).join('');
    return '<section class="f-crisis f-talk" aria-labelledby="f-talk-h"><h2 class="f-crisis-title" id="f-talk-h">' + esc(t('find.search.talkNow')) + '</h2>' +
      '<p class="f-crisis-lead">' + esc(t('find.crisis.lead')) + '</p>' +
      (rows ? '<div class="contact f-crisis-rows">' + rows + '</div>' : '') +
      '<button type="button" class="btn btn-sos btn-block f-talk-all" data-act="sos">' + ic('phone') + '<span>' + esc(t('find.search.sosAll')) + '</span></button></section>';
  }
  function sRow(h, terms) {
    var title = L(h.title), rec = h.rec || {};
    var o = { title: title, href: h.href, id: 's:' + h.key };
    if (h.type === 'lesson') { o.cat = h.cat; o.sub = t('find.search.lesson', { n: rec.minutes || 3 }); }
    else if (h.type === 'tool') { o.cat = h.cat; }
    else if (h.type === 'area') { o.icon = 'pin'; o.meta = String(rec.count || 0); o.unit = t('find.search.places'); }
    else if (h.type === 'task') { o.icon = 'check-list'; var g = rec.group; if (g && g.title) o.sub = L(g.title); }
    o.vt = false;
    return swapHl(SM.ui.listItem(o), title, terms, 'class="list-title"');
  }
  function sCard(p, terms) {
    return swapHl(pcard(p, { compact: true }), L(p.name), terms, 'class="pcard-link"');
  }
  var S_CAPS = { support: 10, learn: 4, tools: 3, tasks: 4, places: 3 };
  function sGroup(g, inner, n, rest) {
    return '<section class="f-sg f-sg-' + g + '" aria-labelledby="f-sg-' + g + '">' +
      '<h2 class="f-sg-h" id="f-sg-' + g + '" data-flip-key="sgh-' + g + '"><span>' + esc(t('find.search.g.' + g)) + '</span>' +
      '<span class="f-sg-n">' + rollNum('sg-' + g, n, 'f-sg-num') + '<span class="unit">' + esc(t('find.search.unit')) + '</span></span></h2>' +
      inner + (rest || '') + '</section>';
  }
  function engineResults(q, res) {
    var terms = res.terms || [];
    var kinds = res.crisis && res.crisis.kinds ? res.crisis.kinds : [];
    var nowhere = kinds.indexOf('nowhere') !== -1;
    var other = kinds.filter(function (k) { return k !== 'nowhere'; });
    var housingWords = intentsFor(q).some(function (it) { return it.crisis; });
    // programs: 中学生 lists hold only what is open to them (a removable filter chip); other areas. and city
    // windows go into one closed row unless they are for the person's own ward
    var sup = res.groups.support || [];
    var jrOn = jrFilter() && !!U().jrOk, jrHidden = 0;
    var main = [], locals = [], seen = {};
    sup.forEach(function (h) {
      var p = h.rec;
      if (!p || seen[p.id]) return;
      seen[p.id] = 1;
      var r = { p: p };
      if (jrOn && !U().jrOk(p)) { if (!otherWard(r)) jrHidden++; return; }
      // a city's own window, or anything the person cannot use where they live, waits in one closed row
      var use = U().usableIn ? U().usableIn(p, myArea()) : 'any';
      if (use === false || (isLocalItem(r) && use !== 'city')) locals.push(p); else main.push(p);
    });
    var lists = { learn: res.groups.learn || [], tools: res.groups.tools || [], tasks: res.groups.tasks || [], places: res.groups.places || [] };
    var n = main.length + locals.length + lists.learn.length + lists.tools.length + lists.tasks.length + lists.places.length;
    var jrRow = jrChip(jrHidden);
    mem.sLive = { q: q.trim(), n: n, crisis: !!kinds.length };
    // crisis words first, also when nothing else matched
    if (!n) return (other.length ? talkNow(other) : '') + noneHtml(q, res, jrRow, nowhere || housingWords);
    var out = '<div class="f-sresults"><p class="f-count">' + rollNum('s-n', n, 'f-count-n') + '<span class="f-count-u">' + esc(t('find.search.unit')) + '</span>' +
      '<span class="f-count-q">' + esc(t('find.search.count', { q: q.trim() })) + '</span></p>' + jrRow;
    // the right numbers first: the housing card for "nowhere to stay", the talk lines (and 緊急) for the rest
    if (nowhere) out += crisisCard({ id: '-s', withTalk: true });
    if (other.length) out += talkNow(other);
    else if (!nowhere && housingWords) out += tonightLink();
    if (res.fuzzy && res.suggest && res.suggest.length) out += sChips(res.suggest, t('find.search.maybe'), 'f-s-maybe');
    var cap = S_CAPS.support;
    if (main.length || locals.length) {
      var inner = main.length ? '<div class="pcards">' + main.slice(0, cap).map(function (p) { return sCard(p, terms); }).join('') + '</div>' : '';
      var more = main.length > cap ? SM.ui.more(t('find.more', { n: main.length - cap }), '<div class="pcards">' + main.slice(cap).map(function (p) { return sCard(p, terms); }).join('') + '</div>', { inline: true, cls: 'f-s-more', closeLabel: t('find.less') }) : '';
      var loc = locals.length ? '<div class="f-s-local">' + SM.ui.more(t(myArea() ? 'find.search.elsewhere' : 'find.search.local', { n: locals.length }),
        '<p class="f-s-localpick"><a href="#/find/q/3" class="f-s-localpick-a">' + esc(t('find.search.localPick')) + arrow('r') + '</a></p>' +
        '<div class="pcards">' + locals.map(function (p) { return sCard(p, terms); }).join('') + '</div>', { inline: true, cls: 'f-s-localmore' }) + '</div>' : '';
      out += sGroup('support', inner, main.length + locals.length, more + loc);
    }
    ['learn', 'tools', 'places', 'tasks'].forEach(function (g) {
      var list = lists[g];
      if (!list.length) return;
      var c = S_CAPS[g] || 4;
      var rows = function (arr) { return '<div class="list">' + arr.map(function (h) { return sRow(h, terms); }).join('') + '</div>'; };
      out += sGroup(g, rows(list.slice(0, c)), list.length,
        list.length > c ? SM.ui.more(t('find.more', { n: list.length - c }), rows(list.slice(c, 40)), { inline: true, cls: 'f-s-more', closeLabel: t('find.less') }) : '');
    });
    return out + askLink(q) + '</div>';
  }
  function searchResults(q) {
    var res = engine() ? engineQuery(q) : null;
    if (res) return engineResults(q, res);
    needEngine();
    return legacyResults(q);
  }

  function legacyResults(q) {
    var intents = intentsFor(q);
    var pinned = intentRows(intents);
    var pinnedIds = {}; pinned.forEach(function (r) { pinnedIds[r.p.id] = 1; });
    var rows = search(q).filter(function (r) { return !pinnedIds[r.p.id]; });
    var crisis = intents.some(function (it) { return it.crisis; });
    var n = pinned.length + rows.length;
    // 中学生: how many hits the junior filter held back (so a supporter can tell something was filtered)
    var jrHidden = 0;
    if (jrFilter()) {
      var mine = {}; pinned.concat(rows).forEach(function (r) { mine[r.p.id] = 1; });
      var wasJr = mem.f.jr; mem.f.jr = false;
      try { search(q).forEach(function (r) { if (!mine[r.p.id] && !otherWard(r)) jrHidden++; }); } finally { mem.f.jr = wasJr; }
    }
    var jrRow = jrChip(jrHidden);
    // the engine is still coming in: a quiet 「さがしています」, never a 「見つかりませんでした」 that flips a moment later
    if (!n && engineWait) {
      mem.sLive = null;
      return '<div class="f-sresults is-loading"><p class="f-count"><span class="f-count-q">' + esc(t('find.search.loading')) + '</span></p></div>';
    }
    // words about ending one's life / self-harm (before js/search.js is in): the talk lines first, always
    var fq = U().fold ? U().fold(q) : String(q).toLowerCase();
    var life = LIFE_RE.test(fq) ? talkNow(['suicide']) : '';
    if (!n) {
      // never a dead end: who to call now, then the topics
      mem.sLive = { q: q.trim(), n: 0, crisis: crisis || !!life };
      return life + noneHtml(q, null, jrRow, crisis);
    }
    mem.sLive = { q: q.trim(), n: n, crisis: crisis };
    return '<div class="f-sresults"><p class="f-count">' + rollNum('s-n', n, 'f-count-n') + '<span class="f-count-u">' + esc(t('find.search.unit')) + '</span>' +
      '<span class="f-count-q">' + esc(t('find.search.count', { q: q.trim() })) + '</span></p>' + jrRow +
      (crisis ? crisisCard({ id: '-s' }) : '') + life +
      (pinned.length ? '<section class="f-intent" aria-labelledby="f-intent-h">' + SM.ui.sectionHeader(t('find.search.helpTitle'), { id: 'f-intent-h', level: 2, reveal: false }) +
        cards(pinned, { noWhy: true }) + '</section>' : '') +
      (rows.length ? cards(rows, { noWhy: true }) : '') + askLink(q) +
    '</div>';
  }

  function browseBody() {
    var q = mem.q.trim();
    if (q) return searchResults(q);
    return listLayout(null, { title: t('find.all.h') });
  }
  function searchBox() {
    var sug = junior() ? SUGGEST_JR : SUGGEST;
    return '<div class="f-searchbox" role="search">' +
      '<div class="f-search-wrap"' + R('data-reveal="up" data-reveal-delay="160"') + '>' + SM.ui.searchField({ id: 'f-q', placeholder: t('find.search.ph'), label: t('find.search.label'), value: mem.q }) +
      '<button type="button" class="search-clear" id="f-q-clear" aria-label="' + esc(t('find.search.clear')) + '"' + (mem.q ? '' : ' hidden') + '>' + ic('close') + '</button></div>' +
      '<div class="f-suggest" role="group" aria-label="' + esc(t('find.search.tryAria')) + '">' +
        '<div class="chips-scroll f-suggest-row"' + R('data-reveal-stagger="50"') + '>' + sug.map(function (x) {
          var w = L(x);
          return SM.ui.chip(w, { act: 'find-suggest', pressed: mem.q.trim() === w, attrs: 'data-q="' + esc(w) + '"' + (mem.quiet ? '' : ' data-reveal-delay="220"') });
        }).join('') + '</div>' +
      '</div>' +
      // F44: one polite status for the list under the box (count, or nothing found), said once typing pauses
      '<p class="sr-only" role="status" aria-live="polite" aria-atomic="true" id="f-s-live"></p>' +
    '</div>';
  }
  /* #/find: one headline, then the order you read it in — the guided way in (質問に答える; returning: 62件 結果を見る),
     the search box, then every support with its filters. Typing swaps the list for the search results (in place). */
  function renderBrowse() {
    return '<div class="f-browse wide-layout">' +
      '<header class="f-head"><h1 class="f-h1"' + R('data-reveal="line"') + '>' + esc(t('find.browse.h1')) + '</h1></header>' +
      '<div class="f-start">' + ctaBlock() + searchBox() + '</div>' +
      '<div id="f-browse-body" class="f-browse-body' + (mem.q.trim() ? ' is-search' : '') + '">' + browseBody() + '</div></div>';
  }

  function paintSuggest() {
    var q = mem.q.trim();
    Array.prototype.forEach.call(document.querySelectorAll('#view [data-act="find-suggest"]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-q') === q ? 'true' : 'false');
    });
  }
  // the rows on screen (search results and the list), by key: only rows that were not there before sweep their 蛍光ペン
  function shownKeys(root) {
    var out = {};
    if (root) Array.prototype.forEach.call(root.querySelectorAll('.pcard[data-id], .list-item[data-id]'), function (el) { out[el.getAttribute('data-id')] = 1; });
    return out;
  }
  function refreshBrowseBody() {
    var body = document.getElementById('f-browse-body');
    if (!body) return;
    var before = shownKeys(body);
    var hadRows = !!body.querySelector('.f-sresults');
    var update = function () {
      var was = mem.quiet; mem.quiet = true;           // typing: no reveal cascade on every keystroke
      var wasDefer = mem.defer; mem.defer = false;
      var rolls = snapRolls();
      mem.sLive = null;
      body.innerHTML = browseBody();
      body.classList.toggle('is-search', !!mem.q.trim());
      mem.quiet = was; mem.defer = wasDefer;
      try { SM.applyRuby(body); } catch (e) { }
      // rows that were already on screen keep their band still; new rows get .is-new (their band sweeps in)
      Array.prototype.forEach.call(body.querySelectorAll('.pcard[data-id], .list-item[data-id]'), function (el) {
        if (!before[el.getAttribute('data-id')]) el.classList.add('is-new');
      });
      mcall('mount', body, { instant: true });
      mem.rollFrom = rolls; playRolls(body);
      paintSuggest();
    };
    // rows glide to their new places, new rows rise in, gone rows fade where they were (FLIP)
    var m = M();
    if (m && m.flip && hadRows && mem.q.trim()) { try { m.flip(body, update, { selector: '.pcard, .list-item[data-id], [data-flip-key]' }); } catch (e) { update(); } }
    else update();
    sayResults();
    writeUrl();
  }
  // F44: the polite status (once typing has paused)
  var liveT = null, urlT = null;
  function sayResults() {
    clearTimeout(liveT);
    var st = mem.sLive;
    liveT = setTimeout(function () {
      var live = document.getElementById('f-s-live');
      if (!live) return;
      live.textContent = !st || !st.q ? '' : st.n ? t('find.search.live', { q: st.q, n: st.n }) : t('find.search.liveNone', { q: st.q });
    }, st && st.crisis ? 60 : 700);
  }
  // F18: the query goes into the address (#/find?q=…) once typing pauses, so a reload or a shared link keeps it.
  // Never a crisis word: nothing of that kind is kept in the address or the history.
  function canonBrowse() {
    var q = mem.q.trim();
    return q && !(mem.sLive && mem.sLive.crisis) ? '#/find?q=' + encodeURIComponent(q) : '#/find';
  }
  function writeUrl(now) {
    clearTimeout(urlT);
    var go = function () {
      if (!SM.replaceHash || !(SM.route && SM.route.name === 'find') || !document.getElementById('f-q')) return;
      var h = canonBrowse();
      if (SM.route.hash === h) return;
      if (SM.replaceHash(h)) mem.lastHash = SM.route.hash;
    };
    if (now) go(); else urlT = setTimeout(go, 400);
  }

  function mountBrowse(root) {
    countIn(root, 260);
    // the way in has landed: its arrow nudges once (a hint that it moves you on)
    if (!mem.quiet && animOn() && !(SM.route && SM.route.instant)) {
      var way = root.querySelector('.f-way .btn .arrow');
      if (way) anim(way, [{ translate: '0 0' }, { translate: '8px 0', offset: 0.3 }, { translate: '0 0', offset: 0.6 }, { translate: '5px 0', offset: 0.8 }, { translate: '0 0' }],
        { duration: 900, delay: 900, easing: 'ease-in-out', key: 'nudge' });
    }
    var input = root.querySelector('#f-q');
    var clear = root.querySelector('#f-q-clear');
    if (!input) return;
    // the engine's files come in as soon as the box is used (or now, for a query from the address)
    if (mem.q.trim()) {
      needEngine();
      sayResults();
      // a query kept in memory and reached by the tab (#/find): the address follows (F18)
      writeUrl(true);
    }
    ['focus', 'pointerdown'].forEach(function (ev) { input.addEventListener(ev, needEngine, { passive: true }); });
    // otherwise once the page has settled (not on a data-saver or 2G/3G connection: then on first use only)
    var lean = false;
    try { var cn = navigator.connection; lean = !!(cn && (cn.saveData || /2g|3g/.test(cn.effectiveType || ''))); } catch (e) { }
    if (!lean && !engine()) setTimeout(function () { if (document.getElementById('f-q') === input) needEngine(); }, 1600);
    var timer = null, composing = false;
    function update() {
      mem.q = input.value;
      if (clear) clear.hidden = !mem.q;
      refreshBrowseBody();
    }
    /* S4 (IME): while a kana→kanji conversion is open the list follows more slowly (the text still changes under
       the conversion); Enter and Esc then belong to the IME (never a search, a blur or the quick exit) */
    input.addEventListener('compositionstart', function () { composing = true; });
    input.addEventListener('compositionend', function () { composing = false; clearTimeout(timer); timer = setTimeout(update, 60); });
    input.addEventListener('input', function (e) { clearTimeout(timer); timer = setTimeout(update, composing || (e && e.isComposing) ? 360 : 120); });
    var touch = function () { try { return window.matchMedia('(pointer: coarse)').matches; } catch (er) { return false; } };
    input.addEventListener('keydown', function (e) {
      if (composing || e.isComposing || e.keyCode === 229) return;
      // no stopPropagation: clearing also counts as the 1st Esc of the Esc×2 quick exit
      if (e.key === 'Escape' && input.value) { clearTimeout(timer); input.value = ''; update(); }
      if (e.key === 'Enter') {
        e.preventDefault(); clearTimeout(timer); update();
        // a phone closes its keyboard so the list can be read; a desktop keeps typing
        if (touch()) { try { input.blur(); } catch (er) { } }
      }
    });
    if (clear) clear.addEventListener('click', function () { clearTimeout(timer); input.value = ''; update(); input.focus(); });
  }
  SM.on('find-suggest', function (el) {
    var input = document.getElementById('f-q');
    if (!input) return;
    var w = el.getAttribute('data-q') || '';
    // tapping the chosen word again clears it
    input.value = mem.q.trim() === w ? '' : w;
    mem.q = input.value;
    needEngine();
    refreshBrowseBody();
    var clear = document.getElementById('f-q-clear'); if (clear) clear.hidden = !mem.q;
  });
  /* an in-place re-render after a filter: the rows glide (FLIP), numbers roll; focus stays on the control that was
     used (same id), or — when that control is gone (a removed chip) — moves to the next chip or the count */
  function rerender() {
    var ae = document.activeElement, id = ae && ae.id && ae.closest && ae.closest('#view') ? ae.id : null;
    var chips = id && /^f-ac-/.test(id) ? Array.prototype.map.call(document.querySelectorAll('#view .f-lst .f-achip, #view .f-lst .f-aclear'), function (b) { return b.id; }) : null;
    mem.rollFrom = snapRolls();
    SM.render();
    if (!id) return;
    var el = document.getElementById(id);
    if (!el && chips) { var i = chips.indexOf(id); for (var j = i + 1; j < chips.length && !el; j++) el = document.getElementById(chips[j]); if (!el) el = document.getElementById('f-lh-n'); }
    if (el && el !== document.activeElement) { try { el.focus({ preventScroll: true }); } catch (e) { } }
  }
  var listSayT = null;
  function sayList() {
    clearTimeout(listSayT);
    listSayT = setTimeout(function () {
      var st = document.getElementById('f-list-status'), n = document.querySelector('#view [data-roll="list-n"]');
      if (st && n) st.textContent = t('find.list.aria', { n: String(n.textContent || '').replace(/[^\d]/g, '') });
    }, 250);
  }
  function refilter() {
    mem.browseShown = 24;
    if (mem.q.trim() && document.getElementById('f-q')) { refreshBrowseBody(); return; }
    reflow(rerender);
    sayList();
  }
  SM.on('find-scope', function (el) { mem.f.scope = el.getAttribute('data-value') || 'all'; refilter(); });
  SM.on('find-check', function (el) { var k = el.getAttribute('data-k'); if (k) { mem.f[k] = !!el.checked; refilter(); } });
  SM.on('find-unf', function (el) {
    var k = el.getAttribute('data-k');
    if (k === 'all') mem.f = { scope: 'all', here: false, jr: false, free: false };
    else if (k === 'scope') mem.f.scope = 'all';
    else if (k) mem.f[k] = false;
    refilter();
  });
  SM.on('find-sort', function (el) { ui.sort = el.value || 'fit'; saveUi(); refilter(); });
  // the phone's しぼりこむ panel opens in place (the list below slides down with it)
  SM.on('find-panel', function (btn) {
    var box = document.getElementById('f-panel-p'), wrap = document.getElementById('f-panel-wrap');
    if (!box) return;
    mem.panel = !mem.panel;
    btn.setAttribute('aria-expanded', mem.panel ? 'true' : 'false');
    var set = function (v) { box.hidden = !v; };
    if (wrap && M() && M().expand) mcall('expand', wrap, mem.panel, { setOpen: set, body: box }); else set(mem.panel);
  });
  SM.on('find-browse-more', function () {
    var before = mem.browseShown;
    mem.browseShown += 24;
    mem.focusMore = { sel: '.f-lst-rows .pcards > .pcard', idx: before };
    reflow(function () { mem.rollFrom = snapRolls(); SM.render(); });
    focusMore();
  });
  // もっと見る: focus moves to the first new row
  function focusMore() {
    var f = mem.focusMore; mem.focusMore = null;
    if (!f) return;
    var list = document.querySelectorAll('#view ' + f.sel);
    var row = list[f.idx];
    var link = row && row.querySelector('.pcard-link');
    if (link) { try { link.focus({ preventScroll: true }); } catch (e) { } }
  }
  /* ================================================================== QUESTIONS
     One question per screen. The journey strip (VISUAL-SPEC §7.4) is the signature: each question has its own
     scene on one ground line, and the protagonist walks along the green route from the last question to this one.
     q→q (MOTION-SPEC §4 Questions): the progress group (sm-progress) and the strip (f-q-journey) are named for the
     view transition, so they stay put while the question slides; inside them the counter rolls, the line grows
     and the figure walks. The names are on only while html.f-qq is set (the hashchange listener at the end). */
  // a walk: under way after a beat, steady, then slowing to a stop (in front of a question) or already moving (walking in)
  var WALK = [0.3, 0.1, 0.6, 1], WALK_IN = [0.2, 0.3, 0.6, 1];
  function bez(b) { return 'cubic-bezier(' + b.join(', ') + ')'; }
  var EASE_STD = 'cubic-bezier(0.2, 0, 0, 1)';
  var EASE_DRAW = 'cubic-bezier(0.5, 0, 0.15, 1)';
  function qNext(n, query) {
    if (query && query.ret === 'results') return '#/find/results';
    // F16: 中学生 skip 年齢 (their age follows from 中1〜中3: setStage), so 4 → 6
    if (n === 4 && junior()) return '#/find/q/6';
    return n < TOTAL ? '#/find/q/' + (n + 1) : '#/find/results';
  }
  function qPrev(n) { return n === 6 && junior() ? 4 : n - 1; }
  function retQ(query) { return query && query.ret === 'results' ? '?ret=results' : ''; }
  function qOpts(q) { return q.optsJr && junior() ? q.optsJr : q.opts; }
  // options arrive in reading order: 30ms apart from 120ms, capped at the 6th (MOTION-SPEC §4 Questions)
  // (the title rises at +0; options from +60, 30ms apart, capped at the 4th: a question is answerable at once)
  // v5: options cascade in 50ms apart from +120ms (cap 8), each rising 28px (SPEC-v5 Part A 5)
  function rv(i) { return R('data-reveal="up" data-reveal-delay="' + (120 + Math.min(i, 7) * 50) + '"'); }
  function routeW(k) { return (30 + (k - 1) * 54) / 360; }       // the green route to question k (strip units / 360)

  function radioOpt(q, o, selected, extraCls, i) {
    var cls = 'opt f-opt' + (selected ? ' is-selected' : '') + (extraCls ? ' ' + extraCls : '');
    return '<button type="button" class="' + cls + '" role="radio" aria-checked="' + (selected ? 'true' : 'false') + '" tabindex="-1"' +
      ' data-act="find-answer" data-key="' + q.key + '" data-value="' + esc(o.v) + '" data-press' + (i != null ? rv(i) : '') + '>' +
      '<span class="opt-ind">' + ic('check') + '</span>' +
      '<span class="opt-body"><span class="opt-title">' + esc(L(o.label)) + '</span>' +
      (o.hint && L(o.hint) ? '<span class="opt-hint">' + esc(L(o.hint)) + '</span>' : '') + '</span></button>';
  }

  /* Q3 (Malaysia): one step. The type-ahead on top finds any of the 16 states / federal territories by its name, its
     English name or another common name (`merged`: 'Penang', 'KL', 'Malacca', 'NS' …); under it "Not decided" /
     "Outside Malaysia", then the 16 units grouped by region (north / central / south / east coast / Borneo). */
  var REGIONS_FALLBACK = [
    { key: 'north', en: 'North', ms: 'Utara' }, { key: 'central', en: 'Central', ms: 'Tengah' }, { key: 'south', en: 'South', ms: 'Selatan' },
    { key: 'east', en: 'East Coast', ms: 'Pantai Timur' }, { key: 'borneo', en: 'Sabah, Sarawak, Labuan', ms: 'Sabah, Sarawak, Labuan' }
  ];
  function regions() { var r = SM.data && SM.data.regions; return r && r.length ? r : REGIONS_FALLBACK; }
  function provinces() { return U().prefs ? U().prefs() : []; }
  function provName(a) { return en() ? (a.en || a.short || a.name) : (a.short || a.name); }
  // the English name under a button when it differs (Pulau Pinang · Penang)
  function mergedLine(a) { var nm = provName(a); return a.en && a.en !== nm ? a.en : ''; }
  function areaBtn(a, cur, sub) {
    var on = cur === String(a.code);
    if (sub == null) sub = mergedLine(a);
    return '<button type="button" class="f-area-b' + (on ? ' is-selected' : '') + '" role="radio" aria-checked="' + on + '" tabindex="-1" data-act="find-answer" data-key="area" data-value="' + esc(a.code) + '" data-press>' +
      '<span class="f-area-name">' + esc(provName(a)) + '</span>' +
      (sub ? '<span class="f-area-kana">' + esc(sub) + '</span>' : '') + '</button>';
  }
  function areaGroup(key, label, list, cur) {
    if (!list.length) return '';
    return '<div class="f-area-group" data-group="' + esc(key) + '"><p class="opt-group-label f-ag-label"><span>' + esc(label) + '</span><span class="f-ag-n">' + list.length + '</span></p>' +
      '<div class="f-area-grid">' + list.map(function (a) { return areaBtn(a, cur); }).join('') + '</div></div>';
  }
  function areaStepHtml(q, cur) {
    var list = provinces();
    var groups = regions().map(function (r) {
      return areaGroup(r.key, L(r), list.filter(function (a) { return (a.region || a.group) === r.key; }), cur);
    }).join('');
    return '<div class="f-area-step" data-step="pref">' +
      '<div class="f-area-special" role="presentation"><div class="opts">' +
        radioOpt(q, { v: '', label: t('find.area.unsure'), hint: t('find.area.unsureHint') }, !cur && !!SM.state.answered, 'f-opt-special', 1) +
        radioOpt(q, { v: 'other', label: t('find.area.other'), hint: t('find.area.otherHint') }, cur === 'other', 'f-opt-special', 2) +
      '</div></div>' + groups + '</div>';
  }
  // the type-ahead: a name, an English name or an old (merged) province, diacritics folded; name matches first
  function areaHits(term, cur) {
    var nm = U().norm;
    var hits = [];
    provinces().forEach(function (a) {
      var names = [a.short, a.name, a.en].filter(Boolean).map(nm);
      var rank = names.some(function (x) { return x.indexOf(term) === 0; }) ? 0 : names.some(function (x) { return x.indexOf(term) !== -1; }) ? 1 : -1;
      // other names: the whole short form (KL, NS, JB) or the start of a longer one (malac → Malacca), never inside a word
      var old = (a.merged || []).filter(function (m) { var x = nm(m); return x === term || (term.length >= 3 && x.indexOf(term) === 0); });
      if (rank === -1 && old.length) rank = 2;
      if (rank === -1) return;
      hits.push({ a: a, rank: rank, sub: rank === 2 ? t('find.area.oldName', { old: old.join(', ') }) : null });
    });
    hits.sort(function (x, y) { return x.rank - y.rank; });
    var n = hits.length;
    return { n: n, html: n ? '<div class="f-area-grid">' + hits.map(function (h) { return areaBtn(h.a, cur, h.sub); }).join('') + '</div>' : '' };
  }

  /* 質問 3 / 6 · あとで — and the progress as a train line (SPEC-v5 Part A 5): six stations on a 4px rail, the run
     (green) from the first station to this one, passed stations filled, and the train (this question's station
     sign) standing at its stop. Between questions the train travels along the rail from the last stop to this one
     while the run grows behind it (playJourney); the stations it passes fill as it goes. */
  function stX(k) { return (k - 1) / (TOTAL - 1) * 100; }       // station k along the rail (%)
  function qProgress(n, q, query) {
    var ret = query && query.ret === 'results';
    var st = '';
    for (var i = 1; i <= TOTAL; i++) {
      st += '<span class="f-q-st' + (i < n ? ' is-done' : i === n ? ' is-cur' : '') + '" data-st="' + i + '" style="left:' + stX(i).toFixed(3) + '%"></span>';
    }
    return '<div class="f-q-top">' +
      '<div class="f-q-head">' +
        '<p class="f-q-step"><span class="f-q-k" aria-hidden="true">' + esc(t('find.q.k')) + '</span>' +
          '<span class="f-q-n" aria-hidden="true"><b class="f-q-cur">' + n + '</b><span class="f-q-of">/ ' + TOTAL + '</span></span>' +
          '<span class="sr-only">' + esc(t('find.q.of', { n: n, total: TOTAL })) + '</span></p>' +
        (q.optional ? '<span class="tag tag-neutral f-q-opt">' + esc(t('find.q.optional')) + '</span>' : '') +
        '<a class="f-q-quit" href="' + (ret ? '#/find/results' : '#/find') + '">' + esc(t(ret ? 'find.q.toResults' : 'find.q.quit')) + (ret ? '' : '<span class="sr-only">' + esc(t('find.q.quitSr')) + '</span>') + '</a>' +
      '</div>' +
      '<div class="f-q-line" role="progressbar" aria-label="' + esc(t('find.q.progress')) + '" aria-valuemin="0" aria-valuemax="' + TOTAL + '" aria-valuenow="' + n + '" aria-valuetext="' + esc(t('find.q.of', { n: n, total: TOTAL })) + '">' +
        '<span class="f-q-rail" aria-hidden="true"><i class="f-q-run" style="transform:scaleX(' + (stX(n) / 100).toFixed(4) + ')"></i>' + st +
        '<span class="f-q-trainbox" style="transform:translateX(' + stX(n).toFixed(3) + '%)"><b class="f-q-train">' + n + '</b></span></span></div>' +
    '</div>';
  }

  // the strip of this question + the protagonist standing at its place on the route (feet on the ground line)
  function qJourney(n, q) {
    var x = (24 + (n - 1) * 54) / 360 * 100;
    // arriving from another question the scene swaps in place (soft: no ground draw); otherwise it draws in
    var animate = mem.quiet ? false : (mem.fromQ != null ? 'soft' : true);
    // desktop (find.css ≥900px) shows the same scene twice as long (q-*-wide): same ground, same scale, the walker's
    // place and the route in the same % of the stage, so the walk lands on its spot at any width
    var wide = ill('q-' + q.key + '-wide', { size: 'fill', animate: animate, cls: 'f-q-strip f-q-strip-w' });
    return '<div class="f-q-journey' + (wide ? ' has-wide' : '') + '" aria-hidden="true">' +
      ill('q-' + q.key, { size: 'strip', animate: animate, cls: 'f-q-strip' }) + wide +
      '<i class="f-q-walk" style="transform:scaleX(' + routeW(n).toFixed(4) + ')"></i>' +
      '<div class="f-q-fig" style="left:' + x.toFixed(3) + '%">' +
        // the walk is two drawings swapped by distance (contact: legs apart / passing: legs together, a little higher),
        // then this question's pose. Only the pose is there when nothing moves (reduced motion, reload)
        '<span class="f-q-fig-m"><span class="f-q-fig-w">' + ill('q-figure', { pose: 'walk', animate: false }) + '</span>' +
          '<span class="f-q-fig-s">' + ill('q-figure', { pose: 'stand', animate: false }) + '</span></span>' +
        '<span class="f-q-fig-p">' + ill('q-figure', { pose: POSE[n - 1] || 'stand', animate: false }) + '</span>' +
      '</div></div>';
  }

  function renderQuestion(nRaw, query) {
    var n = parseInt(nRaw, 10);
    if (!(n >= 1 && n <= TOTAL)) n = 1;
    var q = Q[n - 1];
    var a = answers();
    var ret = query && query.ret === 'results';
    var titleId = 'f-q-title';
    var title = '<h1 class="q-title f-q-title" id="' + titleId + '"' + R('data-reveal="line"') + '>' + esc(L(junior() && q.titleJr ? q.titleJr : q.title)) + '</h1>';
    // 「なぜ聞くの」: closed by default, opens in place (SM.ui.more); the answers-stay-here line lives inside it
    var whyBody = '<p class="q-why f-why-t">' + esc(L(q.why)) + '</p><p class="f-why-priv">' + esc(t('find.q.private')) + '</p>';
    var why = '<div class="f-why"' + R('data-reveal="fade" data-reveal-delay="80"') + '>' +
      (SM.ui.more ? SM.ui.more(t('find.q.whyMore'), whyBody, { inline: true, id: 'f-why-' + n }) :
        '<details class="f-why-d"><summary>' + esc(t('find.q.whyMore')) + '</summary>' + whyBody + '</details>') + '</div>';

    var body = '', foot = '', k = 0;
    if (q.key === 'concerns') {
      var cs = a.concerns || [];
      body = '<p class="f-q-hint"' + rv(k++) + '>' + esc(t('find.q.multi')) + '</p>' +
        '<div class="opts f-opts" role="group" aria-labelledby="' + titleId + '">' +
        '<button type="button" class="opt opt-multi f-opt f-opt-urgent' + (a.urgent ? ' is-selected' : '') + '" role="checkbox" aria-checked="' + (!!a.urgent) + '" data-act="find-urgent" data-press' + rv(k++) + '>' +
          '<span class="opt-ind">' + ic('check') + '</span>' +
          '<span class="opt-body"><span class="opt-title">' + esc(t('find.urgent.label')) + '</span><span class="opt-hint">' + esc(t('find.urgent.hint')) + '</span></span></button>' +
        urgentInline(!!a.urgent) +
        catOrder().map(function (c) {
          var on = cs.indexOf(c) !== -1;
          return '<button type="button" class="opt opt-multi f-opt' + (on ? ' is-selected' : '') + '" role="checkbox" aria-checked="' + on + '" data-act="find-toggle" data-value="' + c + '" data-press' + rv(k++) + '>' +
            '<span class="opt-ind">' + ic('check') + '</span>' + SM.ui.catIcon(c, 'sm') +
            '<span class="opt-body"><span class="opt-title">' + esc(catName(c)) + '</span><span class="sr-only">' + esc(catHint(c)) + '</span></span></button>';
        }).join('') + '</div>';
      foot = '<div class="q-foot f-q-foot"><button type="button" class="btn btn-primary btn-lg btn-block f-next' + (cs.length || ret || a.urgent ? ' is-ready' : '') + '" id="f-next" data-act="find-next" data-press>' +
        '<span class="f-next-l">' + esc(concernBtnLabel(cs.length, ret, a.urgent)) + '</span>' + arrow('r') + '</button></div>';
    } else if (q.key === 'area') {

      body = '<div class="f-area-search"' + rv(k++) + '>' + SM.ui.searchField({ id: 'f-area-q', placeholder: t('find.area.search'), label: t('find.area.search') }) + '</div>' +
        '<div class="f-area" role="radiogroup" aria-labelledby="' + titleId + '">' +
        '<p class="f-area-none" id="f-area-none" role="status" aria-live="polite"></p>' +
        '<div class="f-area-hits" id="f-area-hits" hidden></div>' +
        '<div class="f-area-host" id="f-area-host">' + areaStepHtml(q, a.area || null) + '</div></div>';
    } else if (q.key === 'stage') {
      var cur0 = a.stage, lastG = null;
      body = '<div class="f-opts f-opts-grouped" role="radiogroup" aria-labelledby="' + titleId + '">' +
        q.opts.map(function (o) {
          var lab = '';
          if (o.g !== lastG) {
            lab = (lastG ? '</div>' : '') + '<p class="opt-group-label" aria-hidden="true"' + rv(k++) + '>' + esc(t('find.q.g.' + o.g)) + '</p><div class="opts">';
            lastG = o.g;
          }
          return lab + radioOpt(q, o, cur0 === o.v, '', k++);
        }).join('') + '</div></div>';
    } else {
      var cur = q.key === 'path' && U().effPath ? U().effPath(a) : a[q.key];
      body = '<div class="opts f-opts" role="radiogroup" aria-labelledby="' + titleId + '">' +
        qOpts(q).map(function (o) { return radioOpt(q, o, cur === o.v, '', k++); }).join('') + '</div>';
    }
    var skipVal = q.key === 'care' ? 'skip' : '';
    var skipLabel = q.key === 'care' ? U().labels.care.skip : null;
    var skip = q.key === 'concerns' ? '' :
      '<button type="button" class="opt opt-quiet f-skip" data-act="find-skip" data-key="' + q.key + '" data-value="' + skipVal + '"' +
        ((q.key === 'care' && a.care === 'skip') ? ' aria-pressed="true"' : '') + ' data-press' + rv(k++) + '>' +
        '<span class="opt-body"><span class="opt-title">' + esc(skipLabel ? L(skipLabel) : t('find.q.skip')) + '</span></span>' + '<span class="opt-end">' + arrow('r') + '</span></button>';

    // F27: one way back to the question before (the bar's 戻る); here only 結果を見る, once there are results
    var see = (SM.state.answered || ret) && n < TOTAL && q.key !== 'concerns';
    var nav = see ? '<nav class="f-q-nav" aria-label="' + esc(t('find.q.nav')) + '"><span></span>' +
      '<a class="f-q-see" href="#/find/results" data-act="find-finish"><span>' + esc(t('find.q.seeResults')) + '</span>' + arrow('r') + '</a></nav>' : '';
    return '<div class="f-q f-q-' + q.key + '" data-n="' + n + '" data-next="' + esc(qNext(n, query)) + '">' + qProgress(n, q, query) + qJourney(n, q) +
      '<div class="f-q-body">' + title + why + body + skip + '</div>' + foot + nav + '</div>';
  }
  function concernBtnLabel(k, ret, urgent) {
    if (ret) return t('find.q.toResults');
    // F01/F02: 今、いる場所がない goes straight to the numbers; the button says so (not a count)
    if (urgent) return t('find.q.urgentGo');
    return k ? t('find.q.nextN', { n: k }) : t('find.q.skipNext');
  }
  /* F01: 今、いる場所がない opens two numbers right under the option (a call is one tap away on this screen).
     Adults: TOKYOチャレンジネット (with today's hours) and よりそいホットライン (24h); 中学生: 189 and 子供SOSダイヤル. */
  function urgentRows() {
    var rows = '';
    if (junior()) {
      rows += sosRow(line111());
      sosLines(['abuse', 'home'], 4).forEach(function (l, i) { if (i < 1 && String(l.tel || l.num).replace(/\D/g, '') !== '15999') rows += sosRow(l); });
    } else {
      var homes = sosLines(['home'], 2);
      if (!homes.length) homes = sosLines(['talk'], 1);
      homes.forEach(function (l) { rows += sosRow(l); });
      if (!homes.length) rows += sosRow(line111());
    }
    return rows;
  }
  function urgentInline(on) {
    return '<div class="f-q-urgent-wrap" id="f-q-urgent-wrap">' +
      '<div class="f-q-urgent" id="f-q-urgent" role="region" aria-label="' + esc(t('find.q.urgentAria')) + '"' + (on ? '' : ' hidden') + '>' +
      '<p class="f-q-urgent-lead">' + esc(t('find.q.urgentLead')) + '</p>' +
      '<div class="contact f-crisis-rows">' + urgentRows() + '</div></div></div>';
  }
  // open / close the numbers in place: the options below slide down together, the red rule draws, the rows rise
  function toggleUrgentRows(on) {
    var wrap = document.getElementById('f-q-urgent-wrap'), box = document.getElementById('f-q-urgent');
    if (!wrap || !box) return;
    var set = function (v) { box.hidden = !v; };
    var m = M();
    if (!m || !m.expand) { set(on); return; }
    mcall('expand', wrap, on, { setOpen: set, body: [] });
    if (on && animOn()) {
      anim(box.querySelector('.f-q-urgent-lead'), [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 80, easing: 'cubic-bezier(0, 0, 0.2, 1)', fill: 'backwards' });
      Array.prototype.forEach.call(box.querySelectorAll('.contact-item, .contact-hours'), function (r, i) {
        anim(r, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 140 + i * 50, easing: 'cubic-bezier(0, 0, 0.2, 1)', fill: 'backwards' });
      });
      var ic2 = box.querySelector('.contact-cta svg');
      if (ic2) setTimeout(function () { mcall('nudge', ic2); }, reduced() ? 0 : 620);
    }
    box.classList.toggle('is-drawn', !!on && animOn());
  }

  /* after an answer: the app moves on 260ms after the tap so the choice is seen to register; another tap in that
     window moves the selection and restarts the wait (MOTION-SPEC §4 Questions). Reduced motion: 60ms. */
  function leaveTo(hash, delay) {
    if (mem.leaving) return;
    clearTimeout(mem.leaveT);
    var ret = SM.route && SM.route.query && SM.route.query.ret === 'results' && hash === '#/find/results';
    mem.leaveT = setTimeout(function () {
      mem.leaveT = null;
      if (mem.leaving) return;
      mem.leaving = true;
      // back to the results it came from: the back grammar (the results page is where we were)
      SM.go(hash, { transition: ret ? 'back' : 'forward' });
    }, reduced() ? Math.min(200, delay == null ? 200 : delay) : (delay == null ? 260 : delay));
  }
  function markAnsweredIfDone(hash) { if (hash === '#/find/results') { SM.state.answered = true; SM.save(); } }

  function setStage(val) {
    // keep Q2 meaningful when someone moves between 中学生 and older: 進学したい <-> 高校に行きたい
    var a = answers();
    var wasJr = junior();
    SM.setAnswer('stage', val);
    var isJr = junior();
    if (wasJr !== isJr) {
      if (isJr && a.path === 'study') SM.setAnswer('path', 'hs');
      else if (!isJr && a.path === 'hs') SM.setAnswer('path', 'study');
    }
    // F16: 中1〜中3 are 12〜15 (match.js widens 12〜14 to 15 for 中3), so 年齢 is not asked; leaving 中学生 clears it
    if (isJr && a.age !== 'a12' && a.age !== 'a15') SM.setAnswer('age', 'a12');
    else if (!isJr && wasJr && a.age === 'a12') SM.setAnswer('age', null);
  }
  // the chosen ward cell: its ink block presses in like a hanko, on the same stamp spring as every other marker
  function stampCell(el) {
    anim(el, [{ transform: 'scale(0.86)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { spring: 'stamp', pseudoElement: '::before', key: 'stamp' });
  }

  SM.on('find-answer', function (el) {
    if (mem.leaving) return;
    var key = el.getAttribute('data-key'), val = el.getAttribute('data-value');
    var box = el.closest('.f-q');
    var was = el.getAttribute('aria-checked') === 'true';
    if (box) {
      Array.prototype.forEach.call(box.querySelectorAll('[role="radio"]'), function (b) {
        var on = b === el;
        b.setAttribute('aria-checked', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1;
        b.classList.toggle('is-selected', on);
      });
      // the other options step back (50%, 160ms)
      box.classList.add('has-choice');
      Array.prototype.forEach.call(box.querySelectorAll('.opts, .f-area'), function (g) { g.classList.add('has-choice'); });
    }
    // the marker fills on the stamp spring and the check draws; a ward cell stamps its ink block
    if (!was) { var ind = el.querySelector('.opt-ind'); if (ind) mcall('check', ind); else stampCell(el); }
    if (key === 'area' && !val) val = null;   // まだ決めていない
    if (key === 'stage') setStage(val); else SM.setAnswer(key, val);
    var next = box ? box.getAttribute('data-next') : '#/find/results';
    if (key === 'care') next = '#/find/results';
    markAnsweredIfDone(next);
    // the choice is seen to register (the colour sweeps across the option, the check draws), then the flow moves on
    leaveTo(next, el.classList.contains('f-area-b') ? 300 : 420);
  });
  SM.on('find-skip', function (el) {
    if (mem.leaving) return;
    var key = el.getAttribute('data-key');
    var v = el.getAttribute('data-value') || null;
    if (key === 'stage') setStage(v); else SM.setAnswer(key, v);
    var box = el.closest('.f-q');
    if (box) Array.prototype.forEach.call(box.querySelectorAll('[role="radio"]'), function (b) { b.setAttribute('aria-checked', 'false'); b.classList.remove('is-selected'); });
    var next = key === 'care' ? '#/find/results' : (box ? box.getAttribute('data-next') : '#/find/results');
    markAnsweredIfDone(next);
    leaveTo(next, 200);
  });
  // 次へ（2つ選択中）: the label swaps, the button turns solid with the first choice and its arrow nudges once
  function setNextLabel(n) {
    var btn = document.getElementById('f-next');
    if (!btn) return;
    var ret = SM.route && SM.route.query && SM.route.query.ret === 'results';
    var lab = btn.querySelector('.f-next-l');
    var urgent = !!answers().urgent;
    var txt = concernBtnLabel(n, ret, urgent);
    var was = btn.classList.contains('is-ready'), ready = n > 0 || !!ret || urgent;
    // when the button also changes colour, the labels never overlap and the colour flips in the gap between them
    if (lab) { if (!M() || !M().swapText) lab.textContent = txt; else mcall('swapText', lab, txt, { flip: was !== ready, host: btn }); }
    btn.classList.toggle('is-ready', ready);
    if (!was && n > 0) mcall('nudge', btn.querySelector('.arrow'));
  }
  SM.on('find-toggle', function (el) {
    var c = el.getAttribute('data-value');
    var cs = (answers().concerns || []).slice();
    var i = cs.indexOf(c);
    if (i === -1) cs.push(c); else cs.splice(i, 1);
    SM.setAnswer('concerns', cs);
    el.setAttribute('aria-checked', i === -1 ? 'true' : 'false');
    el.classList.toggle('is-selected', i === -1);
    if (i === -1) mcall('check', el.querySelector('.opt-ind'));
    setNextLabel(cs.length);
  });
  SM.on('find-urgent', function (el) {
    var on = !answers().urgent;
    SM.setAnswer('urgent', on);
    var cs = (answers().concerns || []).slice();
    if (on && cs.indexOf('housing') === -1) {
      cs.unshift('housing'); SM.setAnswer('concerns', cs);
      var hb = document.querySelector('[data-act="find-toggle"][data-value="housing"]');
      if (hb) { hb.setAttribute('aria-checked', 'true'); hb.classList.add('is-selected'); mcall('check', hb.querySelector('.opt-ind')); }
    }
    el.setAttribute('aria-checked', on ? 'true' : 'false');
    el.classList.toggle('is-selected', on);
    if (on) mcall('check', el.querySelector('.opt-ind'));
    toggleUrgentRows(on);
    setNextLabel(cs.length);
  });
  SM.on('find-next', function (el) {
    var box = el.closest('.f-q');
    var next = box ? box.getAttribute('data-next') : '#/find/results';
    // F01: 今、いる場所がない: straight to the numbers (年齢・暮らし stay unanswered; they can be added on results)
    if (answers().urgent && box && box.classList.contains('f-q-concerns')) next = '#/find/results';
    markAnsweredIfDone(next);
    leaveTo(next, 0);
  });
  SM.on('find-finish', function () { SM.state.answered = true; SM.save(); SM.go('#/find/results', { transition: 'forward' }); });

  /* the journey: counter, line and walk (all inside the named groups during q→q, so they play in place) */
  function playJourney(root, n) {
    if (mem.quiet || !animOn()) return;
    var from = mem.fromQ;
    var inst = !!(SM.route && SM.route.instant);
    var mode = from != null && from !== n ? 'step' : (n === 1 && mem.fromOutside ? 'enter' : (inst ? null : 'rise'));
    if (!mode) return;
    var fig = root.querySelector('.f-q-fig'), walk = root.querySelector('.f-q-walk');
    var cur = root.querySelector('.f-q-cur');
    // entering from outside the counter rolls in from blank, never from a 0 that reads as a value (§4.1)
    if (cur && mode !== 'rise') mcall('odometer', cur, String(n), { from: mode === 'step' ? String(from) : '', duration: 420 });
    playLine(root, n, mode === 'step' ? from : null, mode);
    if (!fig) return;
    if (mode === 'rise') {
      anim(fig, [{ opacity: 0, transform: 'translateY(8%)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 200, easing: EASE_STD, fill: 'backwards' });
      anim(walk, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(' + routeW(n).toFixed(4) + ')' }], { duration: 440, delay: 140, easing: EASE_DRAW, fill: 'backwards' });
      return;
    }
    var d = mode === 'step' ? n - from : 1;
    var steps = Math.abs(d);
    var dur = mode === 'enter' ? 760 : Math.min(1080, 660 + (steps - 1) * 210);
    var curve = mode === 'enter' ? WALK_IN : WALK, ease = bez(curve);
    // arriving from another screen the page fades in first: walk in once it is there
    var delay = mode === 'enter' ? 170 : 70;
    // one step on the route = 54 strip units = 112.5% of the figure's own width (48 units)
    var dx = mode === 'enter' ? -160 : -d * 112.5;
    var w0 = mode === 'enter' ? 0 : routeW(from);
    fig.classList.toggle('is-back', d < 0);
    anim(fig, [{ transform: 'translateX(' + dx + '%)' }, { transform: 'none' }], { duration: dur, delay: delay, easing: ease, fill: 'backwards' });
    anim(walk, [{ transform: 'scaleX(' + w0.toFixed(4) + ')' }, { transform: 'scaleX(' + routeW(n).toFixed(4) + ')' }], { duration: dur, delay: delay, easing: ease, fill: 'backwards' });
    walkCycle(root, Math.abs(dx), dur, delay, curve);
  }
  /* the train line: the train leaves its last stop, runs along the rail (the green run grows behind it) and pulls in
     at this question's station with a small settle; each station it passes fills as the train reaches it, and the
     arriving one stamps. From outside (question 1) the stations come up one by one and the train rolls in. */
  function playLine(root, n, from, mode) {
    var run = root.querySelector('.f-q-run'), box = root.querySelector('.f-q-trainbox'), train = root.querySelector('.f-q-train');
    var sts = root.querySelectorAll('.f-q-st');
    if (!run || !box) return;
    var x1 = stX(n), r1 = 'scaleX(' + (x1 / 100).toFixed(4) + ')';
    if (from != null && from !== n) {
      var x0 = stX(from), d = Math.abs(n - from);
      var dur = Math.min(760, 480 + (d - 1) * 120), delay = 80;
      var ease = 'cubic-bezier(0.45, 0, 0.2, 1.04)';   // pulls away, runs, brakes into the stop with a ≈3% settle
      anim(box, [{ transform: 'translateX(' + x0.toFixed(3) + '%)' }, { transform: 'translateX(' + x1.toFixed(3) + '%)' }], { duration: dur, delay: delay, easing: ease, fill: 'backwards', key: 'train' });
      anim(run, [{ transform: 'scaleX(' + (x0 / 100).toFixed(4) + ')' }, { transform: r1 }], { duration: dur, delay: delay, easing: ease, fill: 'backwards', key: 'run' });
      if (train) {
        // the train's number turns over as it leaves (old stop → this one)
        mcall('odometer', train, String(n), { from: String(from), duration: 360, delay: delay });
        anim(train, [{ scale: '1' }, { scale: '1.18', offset: 0.5 }, { scale: '1' }], { duration: 360, delay: delay + dur - 80, easing: 'ease-out', key: 'arrive' });
      }
      // stations between the stops change state as the train passes them (forward: fill; back: empty)
      Array.prototype.forEach.call(sts, function (st) {
        var k = +st.getAttribute('data-st');
        var lo = Math.min(from, n), hi = Math.max(from, n);
        if (k < lo || k > hi) return;
        var tt = delay + dur * Math.abs(k - from) / d;
        anim(st, [{ opacity: 0.35, scale: '0.6' }, { opacity: 1, scale: '1' }], { duration: 260, delay: Math.max(0, tt - 40), spring: 'pop', fill: 'backwards', key: 'st' });
      });
      return;
    }
    if (mode === 'enter' || mode === 'rise') {
      // the line is laid down: stations pop up left to right, then the train rolls in to the first stop
      Array.prototype.forEach.call(sts, function (st, i) {
        anim(st, [{ opacity: 0, scale: '0.2' }, { opacity: 1, scale: '1' }], { spring: 'pop', delay: 120 + i * 50, fill: 'backwards', key: 'st' });
      });
      anim(run, [{ transform: 'scaleX(0)' }, { transform: r1 }], { duration: 520, delay: 160, easing: EASE_DRAW, fill: 'backwards', key: 'run' });
      anim(box, [{ transform: 'translateX(-12%)', opacity: 0 }, { transform: 'translateX(' + x1.toFixed(3) + '%)', opacity: 1 }],
        { duration: 620, delay: 200, easing: 'cubic-bezier(0.2, 0, 0, 1.04)', fill: 'backwards', key: 'train' });
    }
  }
  /* the two walk drawings alternate every quarter stride of distance travelled (not of time), so the feet
     never slide while the walk eases in and out; the last drawing is the passing one, which settles into the pose */
  function walkCycle(root, dist, dur, delay, curve) {
    var mLay = root.querySelector('.f-q-fig-m'), wLay = root.querySelector('.f-q-fig-w'), sLay = root.querySelector('.f-q-fig-s');
    var pLay = root.querySelector('.f-q-fig-p');
    if (!mLay || !wLay || !sLay || !pLay) return;
    var frames = Math.max(2, Math.round(dist / 22)); if (frames % 2) frames++;
    var T = delay + dur, at = function (p) { return (delay + dur * walkTime(curve, p)) / T; };
    var contact = [], passing = [], k;
    for (k = 0; k < frames; k++) {
      var o = k === 0 ? 0 : Math.min(0.999, at(k / frames));
      contact.push({ opacity: k % 2 ? 0 : 1, offset: o, easing: 'steps(1, end)' });
      passing.push({ opacity: k % 2 ? 1 : 0, offset: o, easing: 'steps(1, end)' });
    }
    contact.push({ opacity: 0, offset: 1 }); passing.push({ opacity: 1, offset: 1 });
    anim(wLay, contact, { duration: T, easing: 'linear', fill: 'both' });
    anim(sLay, passing, { duration: T, easing: 'linear', fill: 'both' });
    // the walking pair shows from the start until the figure stops; the pose takes over on the same frame
    anim(mLay, [{ opacity: 1, easing: 'steps(1, end)' }, { opacity: 1, offset: 0.999, easing: 'steps(1, end)' }, { opacity: 0 }], { duration: T, easing: 'linear' });
    anim(pLay, [{ opacity: 0, easing: 'steps(1, end)' }, { opacity: 0, offset: 0.999, easing: 'steps(1, end)' }, { opacity: 1 }], { duration: T, easing: 'linear' });
  }
  // time (0–1) at which the walk's easing curve has covered progress p (the curve inverted by bisection)
  function walkTime(c, p) {
    var x1 = c[0], y1 = c[1], x2 = c[2], y2 = c[3];
    var bz = function (a, b, s) { var u = 1 - s; return 3 * u * u * s * a + 3 * u * s * s * b + s * s * s; };
    var lo = 0, hi = 1;
    for (var i = 0; i < 24; i++) { var mid = (lo + hi) / 2; if (bz(y1, y2, mid) < p) lo = mid; else hi = mid; }
    return bz(x1, x2, (lo + hi) / 2);
  }

  function mountQuestion(root) {
    var box = root.querySelector('.f-q');
    if (!box) return;
    var n = parseInt(box.getAttribute('data-n'), 10) || 1;
    // the q→q names come off when this transition has finished
    if (document.documentElement.classList.contains('f-qq')) {
      var g = qqGen;
      var off = function () { if (g === qqGen) clearQQ(); };
      if (M() && M().afterTransition) mcall('afterTransition', off, { keep: true }); else off();
    }
    playJourney(root, n);
    var group = root.querySelector('[role="radiogroup"]');
    if (!group) return;
    var radios = function () {
      return Array.prototype.filter.call(group.querySelectorAll('[role="radio"]'), function (b) { return !b.hidden && !b.closest('[hidden]'); });
    };
    var setRoving = function () {
      var list = radios();
      var sel = list.filter(function (b) { return b.getAttribute('aria-checked') === 'true'; })[0] || list[0];
      Array.prototype.forEach.call(group.querySelectorAll('[role="radio"]'), function (b) { b.tabIndex = b === sel ? 0 : -1; });
    };
    setRoving();
    group.addEventListener('keydown', function (e) {
      var keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, Home: 'h', End: 'e' };
      if (!(e.key in keys)) return;
      var list = radios();
      var i = list.indexOf(document.activeElement);
      if (i === -1) return;
      e.preventDefault();
      var k = keys[e.key];
      var j = k === 'h' ? 0 : k === 'e' ? list.length - 1 : (i + k + list.length) % list.length;
      list.forEach(function (b, x) { b.tabIndex = x === j ? 0 : -1; });
      list[j].focus();
    });
    // area search (Q3): typing lists the matching provinces in place of the grid; clearing brings it back
    var input = root.querySelector('#f-area-q');
    mem.areaRoving = setRoving;
    if (input) {
      var none = root.querySelector('#f-area-none'), hitsBox = root.querySelector('#f-area-hits'), host = root.querySelector('#f-area-host');
      var filter = function () {
        var term = U().norm(input.value);
        var cur = answers().area || null;
        if (!term) {
          hitsBox.hidden = true; hitsBox.innerHTML = ''; host.hidden = false; none.textContent = '';
        } else {
          var h = areaHits(term, cur);
          hitsBox.innerHTML = h.html; hitsBox.hidden = !h.n; host.hidden = true;
          none.textContent = h.n ? t('find.area.found', { n: h.n }) : t('find.area.none');
          none.classList.toggle('is-none', !h.n);
          try { SM.applyRuby(hitsBox); } catch (e) { }
        }
        setRoving();
      };
      input.addEventListener('input', filter);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          var vis = radios().filter(function (b) { return b.classList.contains('f-area-b'); });
          if (vis.length === 1) vis[0].click();
          else if (vis.length) vis[0].focus();
        } else if (e.key === 'ArrowDown') {
          var v = radios(); if (v.length) { e.preventDefault(); v[0].focus(); }
        }
      });
      // bring the chosen area into view once the page has arrived (not inside the transition), but not
      // while walking through the questions: then the scene and the question stay in view
      var sel = group.querySelector('.f-area-b[aria-checked="true"]');
      var walking = mem.fromQ != null && mem.fromQ !== n;
      if (sel && sel.scrollIntoView && !walking && !(SM.route && SM.route.restoreY > 0)) {
        var bring = function () { try { if (sel.isConnected) sel.scrollIntoView({ block: 'center' }); } catch (e) { } };
        if (M() && M().afterTransition) mcall('afterTransition', bring); else setTimeout(bring, 0);
      }
    }
  }
  /* ================================================================== RESULTS
     The arrival (MOTION-SPEC §4 Results): the results-arrive strip draws (the protagonist reaches the house under the
     pin), the count stands on the same ground line and rolls from 0 like a station board (the first time for an
     answer set; after that only when it changed), the sentence rises with its 蛍光ペン, then the three picks and the
     filters arrive in order. Filters re-flow by FLIP and every number on screen rolls to its new value. */
  function applyFilters(rows) {
    var u = U(), area = answers().area, now = new Date();
    return rows.filter(function (r) {
      if (ui.filters.free && !u.isFree(r.p)) return false;
      if (ui.filters.now && !u.nowOpen(r.p, now)) return false;
      if (ui.filters.near && !u.nearby(r.p, area)) return false;
      return true;
    });
  }
  function countWith(rows, key) {
    var save = ui.filters; var f = { free: save.free, now: save.now, near: save.near }; f[key] = true;
    ui.filters = f; var n = applyFilters(rows).length; ui.filters = save; return n;
  }

  function ansCell(r) {
    var lbl = r.set ? r.label : t('find.res.unset');
    return '<li><a class="f-ans' + (r.set ? '' : ' is-unset') + '" href="#/find/q/' + r.q + '?ret=results" aria-label="' +
      esc(t('find.res.k.' + r.key) + ': ' + lbl + ' (' + t('find.res.change') + ')') + '">' +
      '<span class="f-ans-k">' + esc(t('find.res.k.' + r.key)) + '</span>' +
      '<span class="f-ans-v">' + esc(lbl) + '</span>' +
      '<span class="f-ans-go" aria-hidden="true">' + esc(r.set ? t('find.res.change') : t('find.res.add')) + '</span></a></li>';
  }
  // one ruled row (あなたの答え 高3／働きたい／練馬区 … 変える) that opens the editable list
  function answersBar(delay) {
    var rows = SM.matchSummary(answers());
    var list = '<ul class="f-ans-list" role="list">' + rows.map(ansCell).join('') + '</ul>';
    var set = rows.filter(function (r) { return r.set; });
    var key = set.filter(function (r) { return r.key === 'stage' || r.key === 'path' || r.key === 'area'; });
    if (!key.length) key = set.slice(0, 3);
    var rest = set.length - key.length;
    // each separator travels with the answer AFTER it, and 「ほか2つ」 with the last one, so no line ends on a
    // separator and nothing is orphaned (EN uses a middle dot, never the full-width ／)
    var sep = '\u00b7';
    var line = key.map(function (r, i) {
      return '<span class="f-ans-i">' + (i ? '<span class="f-ans-sep" aria-hidden="true">' + sep + '</span>' : '') + esc(r.label) +
        (i === key.length - 1 && rest > 0 ? '<span class="f-ans-more">' + esc(t('find.res.more', { n: rest })) + '</span>' : '') + '</span>';
    }).join(' ');
    return '<details class="disclose f-answers"' + (mem.expanded._answers ? ' open' : '') + R('data-reveal="fade" data-reveal-delay="' + delay + '"') + '>' +
      '<summary class="f-answers-sum"><span class="f-answers-sum-t"><span class="f-answers-title" id="f-ans-h">' + esc(t('find.res.answers')) + '</span>' +
        '<span class="f-answers-line">' + line + '</span></span>' +
        '<span class="f-answers-go">' + esc(t('find.res.change')) + '</span></summary>' +
      list + '</details>';
  }

  /* F06: a chip that would change nothing (its count is 0, or the whole list) is left out, unless it is on (so it
     can always be turned off) */
  function filterBar(rows, delay) {
    var total = applyFilters(rows).length;
    var keys = ['free', 'now', 'near'].filter(function (k) {
      if (ui.filters[k]) return true;
      var n = countWith(rows, k);
      return n > 0 && n < total;
    });
    if (!keys.length) return '';
    return '<div class="f-filters"' + R('data-reveal="fade" data-reveal-delay="' + delay + '"') + '><p class="f-filters-l eyebrow" id="f-filters-l">' + esc(t('find.res.filters')) + '</p>' +
      '<div class="chips-scroll f-filter-chips" role="group" aria-labelledby="f-filters-l">' + keys.map(function (k) {
        return SM.ui.chip(t('find.f.' + k), { act: 'find-filter', pressed: !!ui.filters[k], count: countWith(rows, k), attrs: 'data-value="' + k + '" id="f-f-' + k + '"' });
      }).join('') + '</div></div>';
  }

  // the programs the red 今夜 block names (F30: まずはこれ shows the next best instead of repeating them)
  // (the red block now names hotlines from data/sos.js, not program records: nothing to skip)
  var CRISIS_IDS = {};
  function pickTop(rows, skip) {
    var top = [], used = {};
    if (skip) for (var sk in skip) if (Object.prototype.hasOwnProperty.call(skip, sk)) used[sk] = 1;
    var concerns = answers().concerns || [];
    // one per concern first (in the order the user picked them), then by rank
    concerns.forEach(function (c) {
      if (top.length >= 3) return;
      for (var i = 0; i < rows.length; i++) { var r = rows[i]; if (r.group === c && !used[r.p.id] && !r.otherLocal) { top.push(r); used[r.p.id] = 1; break; } }
    });
    for (var i = 0; i < rows.length && top.length < 3; i++) { if (!used[rows[i].p.id] && !rows[i].otherLocal) { top.push(rows[i]); used[rows[i].p.id] = 1; } }
    // keep rank order
    var rank = {}; rows.forEach(function (r, j) { rank[r.p.id] = j; });
    return top.sort(function (x, y) { return rank[x.p.id] - rank[y.p.id]; });
  }

  // the three picks: on a phone only the first is on the first screen, the other two come after the transition
  function topItems(top) {
    var item = function (r, i, attrs) { return '<li class="f-top-item" data-rank="0' + (i + 1) + '"' + attrs + '>' + pcard(r.p, { why: answeredAny() ? r.why : null }) + '</li>'; };
    var now = mem.defer && !wide() ? 1 : top.length;
    return top.slice(0, now).map(function (r, i) { return item(r, i, R('data-reveal-delay="440"')); }).join('') +
      lazy(top.slice(now).map(function (r, i) { return item(r, i + now, ' data-reveal="up"'); }).join(''));
  }
  function groupOrder() {
    var cs = (answers().concerns || []).filter(function (c) { return catOrder().indexOf(c) !== -1; });
    // 進学したい / 高校に行きたい: 学 comes right after まずはこれ
    var ep = U().effPath ? U().effPath(answers()) : answers().path;
    if ((ep === 'study' || ep === 'hs') && cs.indexOf('education') !== -1) cs = ['education'].concat(cs.filter(function (c) { return c !== 'education'; }));
    else if (ep === 'study' || ep === 'hs') cs = ['education'].concat(cs);
    return cs.concat(catOrder().filter(function (c) { return cs.indexOf(c) === -1; }));
  }

  function consultPicks(all) {
    // the talk services the person can use, hotlines first
    var out = all.filter(function (r) { return (r.p.cat || [])[0] === 'consult' && r.p.kind === 'hotline' && (!junior() || U().jrOk(r.p)); }).slice(0, 3);
    if (out.length < 3) all.forEach(function (r) { if (out.length < 3 && (r.p.cat || [])[0] === 'consult' && out.indexOf(r) === -1) out.push(r); });
    return out.slice(0, 3);
  }

  // 64件 standing on the strip's ground line, the protagonist arriving at the house on the right; one headline
  // (あなたに合いそうな支援, its 蛍光ペン drawn after it rises) and one short caveat line
  function resHead(n, all) {
    if (all) {
      // F07 / S10: no answers, no claim of fit: 「すべての支援 84件」 and how to narrow it
      return '<header class="f-res-head is-all">' +
        '<div class="f-res-stage" aria-hidden="true">' + ill('results-arrive', { size: 'strip', cls: 'f-res-art' }) +
          '<p class="f-res-count"><b class="f-res-n" id="f-res-n" data-n="' + n + '">' + esc(fmtN(n)) + '</b><span class="unit">' + esc(t('find.res.unit')) + '</span></p></div>' +
        '<h1 class="f-res-title"' + R('data-reveal="line" data-reveal-delay="140"') + '><span class="sr-only">' + esc(t('find.res.srAll', { n: n })) + '</span>' + esc(t('find.res.hAll')) + '</h1>' +
        '<p class="f-res-sub ui-wrap"' + R('data-reveal="fade" data-reveal-delay="240"') + '>' + esc(t('find.res.subAll')) + '</p>' +
        '<p class="sr-only" role="status" id="f-res-status"></p></header>';
    }
    return '<header class="f-res-head">' +
      '<div class="f-res-stage" aria-hidden="true">' + ill('results-arrive', { size: 'strip', cls: 'f-res-art' }) +
        '<p class="f-res-count"><b class="f-res-n" id="f-res-n" data-n="' + n + '">' + esc(fmtN(n)) + '</b><span class="unit">' + esc(t('find.res.unit')) + '</span></p></div>' +
      '<h1 class="f-res-title"' + R('data-reveal="line" data-reveal-delay="140"') + '><span class="sr-only">' + esc(t('find.res.srCount', { n: n })) + '</span>' +
        '<mark class="f-mark"><span class="f-mark-ink" aria-hidden="true"></span><span class="f-mark-t">' + esc(t('find.res.h')) + '</span></mark></h1>' +
      (answers().area ? '<p class="f-res-sub ui-wrap"' + R('data-reveal="fade" data-reveal-delay="240"') + '>' + esc(t('find.res.sub')) + '</p>' :
        // area unknown: the list holds every 都県's programs — the next step is to say where (Q3), said first
        '<p class="f-res-sub f-res-area ui-wrap"' + R('data-reveal="fade" data-reveal-delay="240"') + '><span>' + esc(t('find.res.subArea')) + '</span>' +
        '<a class="f-res-area-go" href="#/find/q/3?ret=results" data-press>' + esc(t('find.res.areaGo')) + ARROW + '</a></p>') +
      '<p class="sr-only" role="status" id="f-res-status"></p></header>';
  }

  function resHeadUrgent(n) {
    var sub = esc(t('find.res.urgentSub', { n: '\u0000' })).replace('\u0000', '<b class="f-res-n" id="f-res-n" data-n="' + n + '">' + esc(fmtN(n)) + '</b>');
    return '<header class="f-res-head is-urgent">' +
      '<h1 class="f-res-title">' + esc(t('find.res.urgentTitle')) + '</h1>' +
      '<p class="f-res-sub ui-wrap">' + sub + '</p>' +
      '<p class="sr-only" role="status" id="f-res-status"></p></header>';
  }

  function groupHead(g, n, mine) {
    return '<div class="f-group-head" data-flip-key="gh-' + g + '"' + R('data-reveal="up"') + '>' +
      (mem.quiet ? SM.ui.catIcon(g, 'sm') : SM.ui.catIcon(g, 'sm').replace('<span class="cat-icon', '<span data-reveal="mark" data-reveal-delay="120" class="cat-icon')) +
      // the あなたが選んだ tag rides on the title line
      '<div class="f-group-text"><div class="f-group-tl"><h2 class="f-group-title" id="f-gh-' + g + '">' + esc(catName(g)) + '<span class="sr-only"> (' + esc(catHint(g)) + ')</span></h2>' +
      (mine ? '<span class="f-mine">' + esc(t('find.group.mine')) + '</span>' : '') + '</div></div>' +
      '<p class="f-group-n">' + rollNum('g-' + g, n, 'f-group-num') + '<span class="unit">' + esc(t('find.res.unit')) + '</span></p>' +
      '<span class="section-rule"' + R('data-reveal="rule"') + ' aria-hidden="true"></span></div>';
  }

  function renderResults() {
    var a = answers();
    var all = SM.match(a);
    var main = all.filter(function (r) { return !r.local; });
    var locals = all.filter(function (r) { return r.local; });
    var rows = applyFilters(main);
    var filtersOn = ui.filters.free || ui.filters.now || ui.filters.near;
    var any = answeredAny();
    var side = [], body = [];

    // 今、住む場所がない: the crisis numbers come first, under a calm headline (before the answers and filters)
    // (two copies, one per layout: under the headline on phones, at the top of the wide column on desktop; CSS shows one)
    var urgentLead = null;
    if (a.urgent) { urgentLead = side.length; side.push(''); side.push(crisisCard({ id: '-r', cls: 'is-narrow' })); body.push(crisisCard({ id: '-rw', cls: 'is-wide' })); }
    else side.push(resHead(rows.length, !any));
    if (!any) side.push('<div class="f-res-start"' + R('data-reveal="fade" data-reveal-delay="300"') + '>' + SM.ui.button(t('find.cta.start'), { href: '#/find/q/1', attrs: 'data-press' }) + '<span class="tag tag-neutral f-way-min">' + esc(t('find.cta.min')) + '</span></div>');
    if (any) side.push(answersBar(300));
    if (a.area === 'other') side.push(SM.ui.callout(esc(t('find.other.note')), 'info'));
    side.push(filterBar(main, 340));

    if (!rows.length) {
      if (urgentLead != null) side[urgentLead] = resHeadUrgent(0);
      body.push(filtersOn ?
        SM.ui.empty(t('find.empty.filter'), t('find.empty.filterBody'), SM.ui.button(t('find.empty.clear'), { act: 'find-filter-clear', variant: 'secondary' }), { illus: 'results-empty' }) :
        SM.ui.empty(t('find.empty.none'), t('find.empty.noneBody'), SM.ui.button(t('find.cta.change'), { href: '#/find/q/1', variant: 'secondary' }), { illus: 'results-empty' }));
    } else {
      // F30: what the red block names is not repeated in まずはこれ
      var skip = a.urgent ? CRISIS_IDS : null;
      var top = rows.length > 3 ? pickTop(rows, skip) : rows.slice();
      if (a.urgent && U().urgentIds) {
        // "今、住む場所がない": tonight's places come first, even if other answers would hide them
        var byId = {}; all.forEach(function (r) { byId[r.p.id] = r; });
        var ut = U().urgentIds(a).filter(function (id) { return !CRISIS_IDS[id]; }).map(function (id) {
          var r = byId[id], pr = SM.program(id);
          if (!pr) return null;
          return { p: pr, why: [{ en: 'You said you have nowhere to stay now', ms: 'Kamu kata kamu tiada tempat tinggal sekarang' }], group: (r && r.group) || 'housing' };
        }).filter(Boolean).slice(0, 3);
        // then the best fits that the red block does not already name
        if (ut.length < 3) { var have = {}; ut.forEach(function (r) { have[r.p.id] = 1; }); pickTop(rows, CRISIS_IDS).forEach(function (r) { if (ut.length < 3 && !have[r.p.id]) { ut.push(r); have[r.p.id] = 1; } }); }
        top = ut;
      }
      var topIds = {}; top.forEach(function (r) { topIds[r.p.id] = 1; });
      var rest = rows.filter(function (r) { return !topIds[r.p.id]; });
      // F29: the urgent lead counts what is listed below it
      if (urgentLead != null) side[urgentLead] = resHeadUrgent(rest.length);
      /* a row sits in its own main topic (cat[0], so its mark is the section's mark) whenever that topic is one the
         person chose (進学したい counts as choosing 学); only a row whose main topic was NOT chosen joins the chosen
         topic it also covers (it then carries 「〇〇の支援」 next to its mark) */
      var chosen = (a.concerns || []).slice();
      var epth = U().effPath ? U().effPath(a) : a.path;
      if ((epth === 'study' || epth === 'hs') && chosen.indexOf('education') === -1) chosen.push('education');
      var secOf = function (r) {
        var c0 = (r.p.cat || [])[0];
        if (catOrder().indexOf(c0) !== -1 && (!chosen.length || chosen.indexOf(c0) !== -1)) return c0;
        return catOrder().indexOf(r.group) !== -1 ? r.group : c0;
      };
      var groups = {}; rest.forEach(function (r) { var g = secOf(r); (groups[g] = groups[g] || []).push(r); });
      var alsoTop = {}; top.forEach(function (r) { var g = secOf(r); alsoTop[g] = (alsoTop[g] || 0) + 1; });
      var order = groupOrder().filter(function (g) { return groups[g] && groups[g].length; });
      var cs = a.concerns || [];

      // まずはこれ: a full-bleed band, three rows ranked like stations (01 02 03 under the kanji mark)
      body.push('<section class="f-top band" aria-labelledby="f-top-h">' +
        '<div class="f-top-head" data-flip-key="top-head"' + R('data-reveal="up" data-reveal-delay="360"') + '><h2 class="f-top-title" id="f-top-h">' + esc(t('find.top.h')) + '</h2>' +
        '<p class="sr-only">' + esc(t(any ? 'find.top.sub' : 'find.top.subAll')) + '</p></div>' +
        '<ol class="f-top-list" role="list"' + R('data-reveal-stagger="60"') + '>' + topItems(top) + '</ol></section>');

      // the category index: sticky underline tabs with marks and counts; the indicator follows the scroll
      if (order.length > 1) {
        body.push('<nav class="f-jump" aria-label="' + esc(t('find.res.jump')) + '"' + R('data-reveal="fade" data-reveal-delay="480"') + '><div class="seg-tabs f-jump-tabs">' + order.map(function (g) {
          return '<button type="button" class="f-jump-b" data-act="find-jump" data-g="' + g + '">' + SM.ui.catIcon(g, 'xs') +
            '<span class="f-jump-name">' + esc(catName(g)) + '</span>' + rollNum('j-' + g, groups[g].length, 'f-jump-n') + '</button>';
        }).join('') + '<i class="m-indicator f-jump-ind" aria-hidden="true"></i></div></nav>');
      }

      // groups: below the first screen, so they arrive after the transition; each reveals as one block
      var gh = order.map(function (g) {
        var list = groups[g];
        var mine = cs.indexOf(g) !== -1;
        var limit = mine || !cs.length ? 3 : 2;
        var open = !!mem.expanded[g];
        var shown = open ? list : list.slice(0, limit);
        return '<section class="f-group cat-' + g + (mine ? ' is-mine' : '') + '" id="f-g-' + g + '" aria-labelledby="f-gh-' + g + '">' +
          groupHead(g, list.length, mine) +
          (g === 'housing' && !a.urgent ? crisisRow() : '') +
          (alsoTop[g] ? '<p class="f-group-also">' + esc(t('find.group.alsoTop', { n: alsoTop[g] })) + '</p>' : '') +
          cards(shown, { dedupWhy: true, noWhy: !any, group: g }) +
          (list.length > limit ? '<button type="button" class="f-more" id="f-more-' + g + '" data-act="find-more" data-g="' + g + '" aria-expanded="' + open + '">' +
            '<span>' + esc(open ? t('find.less') : t('find.more', { n: list.length - limit })) + '</span>' + arrow(open ? 'u' : 'd') + '</button>' : '') +
        '</section>';
      }).join('');
      body.push(lazy(gh));
    }

    var tail = '';
    // local supports when the area is unknown
    if (locals.length && a.area !== 'other') {
      var lrows = applyFilters(locals);
      if (lrows.length) {
        tail += '<details class="disclose f-local"' + (mem.expanded._local ? ' open' : '') + '>' +
          '<summary><span class="f-local-text"><b>' + esc(t('find.local.h')) + '</b>' +
          '<small>' + esc(t('find.local.sub', { n: lrows.length })) + '</small></span></summary>' +
          '<div class="f-local-body">' + SM.ui.button(t('find.local.pick'), { href: '#/find/q/3?ret=results', variant: 'secondary', size: 'sm' }) +
          '<div class="pcards">' + lrows.map(function (r) { return pcard(r.p, { why: r.why, compact: true }); }).join('') + '</div></div></details>';
      }
    }
    // not here + consult links
    var picks = consultPicks(main);
    tail += '<section class="f-nothere" aria-labelledby="f-nh-h"' + R('data-reveal="fade"') + '>' +
      SM.ui.sectionHeader(t('find.notHere.title'), { id: 'f-nh-h', sub: t('find.notHere.body'), reveal: !mem.quiet }) +
      (picks.length ? '<div class="list">' + picks.map(function (r) {
        return SM.ui.listItem({ title: L(r.p.name), subSr: L(r.p.hook) || L(r.p.summary), href: '#/p/' + encodeURIComponent(r.p.id), cat: 'consult', id: r.p.id });
      }).join('') + '</div>' : '') +
      SM.ui.button(t('find.notHere.all'), { href: '#/find/cat/consult', variant: 'text' }) +
    '</section>';
    // privacy
    tail += '<div class="f-private">' +
      '<button type="button" class="f-reset" data-act="find-reset"><span>' + esc(t('find.reset')) + '</span></button></div>';
    body.push(lazy(tail));

    return '<div class="f-res wide-layout"><div class="f-res-side">' + side.join('') + '</div>' +
      '<div class="f-res-main">' + body.join('') + '</div></div>';
  }

  function resRerender() {
    mem.rollFrom = snapRolls();
    mem.jumpFrom = snapJump();
    var n = document.getElementById('f-res-n');
    mem.resFrom = n ? parseInt(n.getAttribute('data-n'), 10) : null;
    SM.render();
  }
  SM.on('find-filter', function (el) {
    var k = el.getAttribute('data-value');
    ui.filters[k] = !ui.filters[k]; saveUi();
    reflow(resRerender);
    announceResults();
  });
  SM.on('find-filter-clear', function () {
    ui.filters = { free: false, now: false, near: false }; saveUi();
    reflow(resRerender);
    announceResults();
  });
  /* a11y: the headline number is aria-hidden, so say the new count once the filter re-flow is done */
  var resStatusT = null;
  function announceResults() {
    clearTimeout(resStatusT);
    resStatusT = setTimeout(function () {
      var st = document.getElementById('f-res-status'), n = document.getElementById('f-res-n');
      if (!st || !n) return;
      var num = n.getAttribute('data-n') || String(n.textContent).replace(/[^\d]/g, '');
      st.textContent = t('find.res.status', { n: num });
    }, 150);
  }
  SM.on('find-more', function (el) {
    var g = el.getAttribute('data-g');
    var open = !mem.expanded[g];
    mem.expanded[g] = open;
    if (open) mem.focusMore = { sel: '#f-g-' + g + ' .pcards > .pcard', idx: document.querySelectorAll('#f-g-' + g + ' .pcards > .pcard').length };
    reflow(resRerender);
    focusMore();
  });
  SM.on('find-jump', function (el) {
    flushLater();
    var g = el.getAttribute('data-g');
    var s = document.getElementById('f-g-' + g);
    if (!s) return;
    var red = reduced();
    var bar = document.querySelector('#view .f-jump');
    var off = 120;
    try { if (bar) off = (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight + 12; } catch (e) { }
    var y = s.getBoundingClientRect().top + window.scrollY - off;
    try { window.scrollTo({ top: y, behavior: red ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, y); }
    var h = s.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { } }
    setJump(g);
    var mark = s.querySelector('.f-group-head .cat-mark');
    if (mark) setTimeout(function () { pulse(mark); }, red ? 0 : 420);
  });
  SM.on('find-reset', function () {
    SM.state.answers = { stage: null, path: null, area: null, concerns: [], age: null, care: null, urgent: false };
    SM.state.answered = false;
    SM.save();
    if (SM.syncJunior) { try { SM.syncJunior(); } catch (e) { } }
    mem.expanded = {};
    SM.toast(t('find.reset.done'));
    SM.go('#/find/q/1');
  });

  /* jump bar: the tab of the group under the bar is marked, its 2px indicator slides there and the row scrolls
     so the tab stays visible. Rects are read only in the observer and rAF, never while mounting. */
  function snapJump() {
    var ind = document.querySelector('#view .f-jump-ind'), bar = document.querySelector('#view .f-jump-tabs');
    return ind ? { tf: ind.style.transform, on: ind.classList.contains('is-on'), x: bar ? bar.scrollLeft : 0 } : null;
  }
  function setJump(g) {
    var bar = document.querySelector('#view .f-jump-tabs');
    if (!bar) return;
    var on = null;
    Array.prototype.forEach.call(bar.querySelectorAll('.f-jump-b'), function (b) {
      var me = b.getAttribute('data-g') === g;
      if (me) { b.setAttribute('aria-current', 'true'); on = b; } else b.removeAttribute('aria-current');
    });
    var ind = bar.querySelector('.f-jump-ind');
    if (!ind) return;
    ind.classList.toggle('is-on', !!on);
    if (!on) return;
    mcall('indicator', ind, on);
    // keep the tab in view inside the scroller (never scrolls the page)
    window.requestAnimationFrame(function () {
      var l = on.offsetLeft, r = l + on.offsetWidth;
      if (l < bar.scrollLeft + 16 || r > bar.scrollLeft + bar.clientWidth - 16) {
        var x = Math.max(0, l - 24);
        try { bar.scrollTo({ left: x, behavior: reduced() ? 'auto' : 'smooth' }); } catch (e) { bar.scrollLeft = x; }
      }
    });
  }
  function wireJump(root) {
    if (mem.spy) { try { mem.spy.disconnect(); } catch (e) { } mem.spy = null; }
    var bar = root.querySelector('.f-jump-tabs');
    var from = mem.jumpFrom; mem.jumpFrom = null;
    if (!bar) return;
    var ind = bar.querySelector('.f-jump-ind');
    if (from && ind) {
      if (from.x) bar.scrollLeft = from.x;
      if (from.tf) { ind.style.transform = from.tf; ind._smPlaced = true; }
      ind.classList.toggle('is-on', from.on);
    }
    var secs = Array.prototype.slice.call(root.querySelectorAll('.f-group'));
    if (!secs.length || typeof IntersectionObserver !== 'function') return;
    var live = {};
    var pick = function () {
      var g = null;
      for (var i = 0; i < secs.length; i++) if (live[secs[i].id]) { g = secs[i].id.slice(4); break; }
      if (g !== mem.jumpOn) { mem.jumpOn = g; setJump(g); }
    };
    mem.jumpOn = undefined;
    // the band just under the sticky bars (top 45% of the screen) decides which group is "here"
    mem.spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { live[e.target.id] = e.isIntersecting; });
      pick();
    }, { rootMargin: '-150px 0px -55% 0px', threshold: 0 });
    secs.forEach(function (s) { mem.spy.observe(s); });
  }

  /* the "searching" beat (SPEC-v5 Part A 6, ≤ 900ms; first time for an answer set only): over the arrival strip, a
     green line runs through the six category stations (住 金 学 働 手 話); each mark lights and stamps as the line
     reaches it; then the strip clears and the count rolls 0 → N. Built by JS only (no JS: nothing to hide), aria-hidden
     (the count is announced by the heading). Returns when the count should start rolling (ms), 0 when skipped. */
  function scanBeat(root) {
    var stage = root.querySelector('.f-res-stage');
    if (!stage || !animOn() || lite()) return 0;
    var keys = catOrder();
    var box = document.createElement('div');
    box.className = 'f-scan';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<p class="f-scan-l">' + esc(t('find.res.scan')) + '</p><div class="f-scan-rail"><i class="f-scan-run"></i>' +
      keys.map(function (k, i) { return '<span class="f-scan-st" style="left:' + (i / (keys.length - 1) * 100).toFixed(3) + '%">' + SM.ui.catIcon(k, 'xs') + '</span>'; }).join('') + '</div>';
    stage.appendChild(box);
    var RUN = 520, T0 = 140, OUT = 680;
    anim(box.querySelector('.f-scan-run'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: RUN, delay: T0, easing: 'cubic-bezier(0.4, 0, 0.6, 1)', fill: 'both' });
    Array.prototype.forEach.call(box.querySelectorAll('.f-scan-st'), function (st, i) {
      var at = T0 + RUN * i / (keys.length - 1);
      anim(st, [{ opacity: 0.25, scale: '0.7', filter: 'grayscale(1)' }, { opacity: 1, scale: '1.15', filter: 'grayscale(0)', offset: 0.55 }, { opacity: 1, scale: '1', filter: 'grayscale(0)' }],
        { duration: 300, delay: Math.max(0, at - 60), easing: 'ease-out', fill: 'both' });
    });
    anim(box.querySelector('.f-scan-l'), [{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 60, fill: 'both' });
    var out = anim(box, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-12px)' }], { duration: 220, delay: OUT, easing: 'cubic-bezier(0.3, 0, 0.8, 0.15)', fill: 'both' });
    var gone = function () { if (box.parentNode) box.parentNode.removeChild(box); };
    if (out && out.finished) out.finished.then(gone, gone); else gone();
    setTimeout(gone, 1400);   // never left behind (hidden tab, cancelled animation)
    // the strip's own figure and the rest of the head wait for the beat
    var art = stage.querySelector('.f-res-art');
    if (art) anim(art, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: OUT, fill: 'backwards' });
    Array.prototype.forEach.call(root.querySelectorAll('[data-reveal]'), function (el) {
      if (el.closest('.f-res-stage')) return;
      el.setAttribute('data-reveal-delay', String((parseInt(el.getAttribute('data-reveal-delay'), 10) || 0) + 480));
    });
    return OUT + 20;
  }
  function mountResults(root) {
    var fa = root.querySelector('.f-answers');
    if (fa) fa.addEventListener('toggle', function () { mem.expanded._answers = fa.open; });
    whenFlushed(root, function (r) {
      var d = r.querySelector('.f-local');
      if (d) d.addEventListener('toggle', function () { mem.expanded._local = d.open; });
      wireJump(r);
    });
    // the headline count: in from blank the first time for this answer set (never a '0件' that reads as "nothing
    // for you"), from the last count when it changed (also after a filter), otherwise it simply stands there
    // (back never replays it)
    var nEl = root.querySelector('#f-res-n');
    if (nEl && !answers().urgent) {
      var n = parseInt(nEl.getAttribute('data-n'), 10) || 0;
      var prev = mcall('seen', 'find.res') || null;
      mcall('seen', 'find.res', { sig: answerSig(), n: n });
      var from = null;
      if (mem.quiet) from = mem.resFrom;
      else if (!prev || prev.sig !== answerSig()) from = 0;
      else if (prev.n !== n) from = prev.n;
      mem.resFrom = null;
      if (from != null && isFinite(from) && from !== n && animOn()) {
        // the odometer reserves the final width from the first frame (nothing around the number moves).
        // The first time for an answer set, a short "searching" beat runs first (scanBeat) and the count rolls 0 → N
        // as it clears; otherwise it rolls from the last count at once (≤640ms, §4.1)
        var beat = !mem.quiet && from === 0 && !(SM.route && SM.route.instant) ? scanBeat(root) : 0;
        if (mem.quiet) mcall('odometer', nEl, fmtN(n), { from: fmtN(from), duration: 420 });
        else mcall('odometer', nEl, fmtN(n), { from: from === 0 ? '' : fmtN(from), duration: beat ? 720 : 640, delay: beat });
      }
    }
    playRolls(root);
  }
  /* ================================================================== CATEGORY
     The arrival morph lands in .f-cat-sign (the tapped row's kanji tile flies up and grows); the title line
     rises at +120ms; the topic's scene (cat-<key>) stands on the same ground line as the sign and the title. */
  function chatOf(c) {
    c = c || {};
    if (c.chat) return { url: c.chat, kind: 'chat' };
    if (c.whatsapp) return { url: c.whatsapp, kind: 'wa' };
    if (c.facebook) return { url: c.facebook, kind: 'fb' };
    if (c.line) return { url: c.line, kind: 'wa' };
    return null;
  }
  function hasChat(r) { return !!chatOf(r.p.contact); }
  function catHero(key, title, eyebrow, n, intro, o) {
    return '<header class="f-cat-hero cat-' + key + '">' +
      '<div class="f-cat-stage">' +
        '<div class="f-cat-sign">' + SM.ui.catIcon(key, 'xl', { hero: true }) + '</div>' +
        '<div class="f-cat-name">' + (eyebrow ? '<p class="eyebrow f-cat-eyebrow"' + R('data-reveal="fade"') + '>' + esc(eyebrow) + '</p>' : '') +
          '<h1 class="f-h1 f-cat-h1"' + R('data-reveal="line" data-reveal-delay="40"') + '>' + esc(title) + '</h1></div>' +
        '<div class="f-cat-art" data-parallax="0.04">' + ill('cat-' + key, { size: 'spot' }) + '</div>' +
      '</div>' +
      (n == null ? '' : '<p class="f-cat-count"' + R('data-reveal="fade" data-reveal-delay="80"') + '><span class="num-xl f-cat-n"><span data-f-count="' + n + '" data-f-seen="find.cat.' + key + '">' + esc(fmtN(n)) + '</span></span>' +
        '<span class="f-cat-unit">' + esc(t('find.cat.unit')) + '</span></p>') +
      // the topic's explanation is one tap away (it opens in place), not a lead paragraph
      (!intro ? '' : o && o.introOpen ? '<p class="f-cat-intro"' + R('data-reveal="fade" data-reveal-delay="120"') + '>' + esc(intro) + '</p>' :
        '<div class="f-cat-intro"' + R('data-reveal="fade" data-reveal-delay="120"') + '>' +
        (SM.ui.more ? SM.ui.more(null, '<p class="f-cat-intro-t">' + esc(intro) + '</p>', { inline: true, id: 'f-cat-more-' + key }) : '<p>' + esc(intro) + '</p>') + '</div>') +
    '</header>';
  }
  /* #/find/cat/KEY: the topic's sign, title and scene on one ground line, then the same list and filters as #/find
     for this topic. Home leads with tonight's numbers. */
  function renderCat(key, query) {
    if (!SM.CATS || !SM.CATS[key]) {
      return '<div class="f-cat-missing"><header class="f-head"><h1 class="f-h1"' + R('data-reveal="line"') + '>' + esc(t('find.cat.notFound')) + '</h1></header>' +
        '<p class="f-snone-body"' + R('data-reveal="fade" data-reveal-delay="80"') + '>' + esc(t('find.cat.notFoundBody')) + '</p>' + catList() + '</div>';
    }
    // SOS sheet → "If calling feels scary": #/find/cat/consult?chat=1 lists only chat services
    if (key === 'consult' && !!query && query.chat === '1') {
      var inCat = function (r) { return (r.p.cat || []).indexOf(key) !== -1; };
      var everything = SM.match({ concerns: [], area: myArea() }).filter(inCat);
      var jrHidden = 0;
      if (jrFilter()) {
        var ok = everything.filter(function (r) { return U().jrOk(r.p); });
        jrHidden = everything.filter(function (r) { return hasChat(r) && !U().jrOk(r.p); }).length;
        everything = ok;
      }
      return renderChat(everything, jrHidden);
    }
    var any = SM.state.answered || answeredAny();
    var lead = key === 'housing' ? (answers().urgent ? crisisCard({ id: '-c' }) : crisisRow()) : key === 'consult' ? SM.ui.callout(esc(t('find.cat.sos')), 'info') : '';
    return '<div class="f-catv wide-layout">' + catHero(key, catName(key), '', null, L(INTRO[key])) +
      '<div id="f-browse-body" class="f-browse-body">' + listLayout(key, { lead: lead }) + '</div>' +
      (any ? '' : lazy(ctaBlock(true))) + '</div>';
  }
  function renderChat(everything, jrHidden) {
    var rows = everything.filter(function (r) { return hasChat(r) && !otherWard(r); });
    // services that answer around the clock first, then by fit
    var h24 = function (r) { return /24\s*\/\s*7|24 ?h|24 jam/i.test(L((r.p.contact || {}).hours) || ''); };
    rows = rows.filter(h24).concat(rows.filter(function (r) { return !h24(r); }));
    var side = catHero('consult', t('find.chat.h'), catName('consult'), rows.length, t('find.chat.intro'), { introOpen: true });
    var list = jrChip(jrHidden) +
      (rows.length ? '<ul class="f-chat-list" role="list"' + R('data-reveal-stagger="50"') + '>' + rows.map(chatRow).join('') + '</ul>' : SM.ui.empty(t('find.none.basis'), '', '', { illus: 'results-empty' })) +
      '<p class="f-chat-all">' + SM.ui.button(t('find.chat.all'), { href: '#/find/cat/consult', variant: 'text' }) + '</p>';
    return '<div class="f-catv wide-layout">' + side + '<div class="f-chat-main-col">' + list + '</div></div>';
  }
  /* each row says how to reach them (WhatsApp / Facebook / chat), and opens it in one tap; the name opens the program page */
  function chatRow(r) {
    var p = r.p, ch = chatOf(p.contact) || { url: '', kind: 'chat' };
    var tag = t(ch.kind === 'wa' ? 'find.chat.lineTag' : ch.kind === 'fb' ? 'find.chat.fbTag' : 'find.chat.chatTag');
    var open = t(ch.kind === 'wa' ? 'find.chat.openLine' : ch.kind === 'fb' ? 'find.chat.openFb' : /chat|talk/i.test(ch.url) ? 'find.chat.openChat' : 'find.chat.openPage');
    var hours = L((p.contact || {}).hours);
    return '<li class="f-chat-row" data-id="' + esc(p.id) + '"' + R('data-reveal="up"') + '>' +
      '<div class="f-chat-main"><p class="f-chat-k"><span class="tag f-chat-tag' + (ch.kind === 'wa' ? ' is-line' : '') + '">' + esc(tag) + '</span>' +
        (hours ? '<span class="f-chat-hours">' + esc(hours) + '</span>' : '') + '</p>' +
        '<h3 class="f-chat-name"><a href="#/p/' + encodeURIComponent(p.id) + '">' + esc(L(p.name)) + '</a></h3>' +
        (L(p.hook) ? '<p class="f-chat-hook">' + esc(L(p.hook)) + '</p>' : '') + '</div>' +
      '<a class="btn btn-secondary f-chat-open" href="' + esc(ch.url) + '" target="_blank" rel="noopener" data-press>' + ic('external') +
        '<span>' + esc(open) + '</span><span class="sr-only">' + esc(t('core.newtab')) + '</span></a></li>';
  }
  // (v7: a city's own record; there is no city level in Malaysia's picker)
  function isLocalItem() { return false; }
  function mountList(root) {
    countIn(root, 20);
    // a topic page: the list arrives after the header (sign, title +40, くわしく +120), never ahead of it
    if (!mem.quiet && !(SM.route && SM.route.instant) && root.querySelector('.f-catv')) {
      Array.prototype.forEach.call(root.querySelectorAll('.f-lst > .f-lst-rows [data-reveal-stagger] > *'), function (c) {
        if (!c.hasAttribute('data-reveal-delay')) c.setAttribute('data-reveal-delay', '220');
      });
    }
  }
  /* desktop: a side column stays in view only when all of it fits the screen; it never gets a scroller of its
     own (a nested scroller hid categories with no affordance). Same rule as the tools pages (wireSide). */
  var sideRO = null, sideFit = null;
  function fitSides(root) {
    if (sideRO) { try { sideRO.disconnect(); } catch (e) { } sideRO = null; }
    if (sideFit) { window.removeEventListener('resize', sideFit); sideFit = null; }
    var els = root.querySelectorAll('.f-fac, .f-res-side');
    if (!els.length || !window.matchMedia) return;
    var mq = window.matchMedia('(min-width: 1100px)');
    // no layout reads on phones, and none inside the page transition's update (MOTION-SPEC §6 rule 2): the
    // ResizeObserver's first callback comes after the frame's own layout; without one, measure in a frame
    var fit = function () {
      Array.prototype.forEach.call(els, function (el) {
        if (!el.isConnected) return;
        if (!mq.matches) { el.classList.remove('is-stick'); return; }
        var h = el.getBoundingClientRect().height;
        el.classList.toggle('is-stick', h + 104 <= (window.innerHeight || 800));
      });
    };
    sideFit = fit;
    window.addEventListener('resize', fit, { passive: true });
    if (window.ResizeObserver) {
      try { sideRO = new ResizeObserver(fit); Array.prototype.forEach.call(els, function (el) { sideRO.observe(el); }); } catch (e) { sideRO = null; }
    }
    if (!sideRO) requestAnimationFrame(fit);
  }

  /* ================================================================== VIEW */
  SM.views.find = {
    tab: 'find',
    title: function (args) {
      args = args || [];
      if (args[0] === 'q') return t('find.title.q');
      if (args[0] === 'results') return t('find.title.res');
      if (args[0] === 'cat' && SM.CATS && SM.CATS[args[1]]) return catName(args[1]);
      return t('find.browse.h1');
    },
    back: function (args, query) {
      args = args || [];
      if (args[0] === 'q') {
        if (query && query.ret === 'results') return '#/find/results';
        var n = parseInt(args[1], 10) || 1;
        return n > 1 ? '#/find/q/' + qPrev(n) : '#/find';
      }
      if (args[0] === 'results' || args[0] === 'cat') return '#/find';
      return null;
    },
    render: function (args, query) {
      args = args || [];
      clearTimeout(mem.leaveT); mem.leaveT = null;
      mem.leaving = false;
      var hash = (SM.route && SM.route.hash) || location.hash || '';
      var prev = mem.lastHash;
      // the same hash again without a hashchange is an in-place re-render (SM.render), not a navigation
      mem.quiet = !mem.nav && prev === hash;
      mem.nav = false;
      mem.lastHash = hash;
      if (!mem.quiet) {
        later = {}; mem.afterFlush = [];
        if (mem.spy) { try { mem.spy.disconnect(); } catch (e) { } mem.spy = null; }
        mem.rollFrom = null; mem.resFrom = null; mem.jumpFrom = null;
      }
      var kind = SM.route && SM.route.kind;
      mem.defer = !mem.quiet && !!(M() && M().afterTransition) && !((SM.route && SM.route.restoreY) > 0);
      var pm = mem.quiet ? null : QRE.exec(prev || '');
      mem.fromQ = pm ? parseInt(pm[1], 10) : null;
      mem.fromOutside = !mem.quiet && !pm && kind !== 'none';
      var html;
      mem.canon = null;
      // F18: a query in the address (#/find?q=…) fills the box (a reload or a shared link keeps the search)
      if (!args[0] && !mem.quiet && query && typeof query.q === 'string') mem.q = query.q;
      // F17: an address that does not exist is shown as what it is: #/find/q/9 → question 1 (and the address says so)
      if (args[0] === 'q') { var qn = parseInt(args[1], 10); if (!(qn >= 1 && qn <= TOTAL)) mem.canon = '#/find/q/1' + retQ(query); }
      if (args[0] && args[0] !== 'q' && args[0] !== 'results' && args[0] !== 'cat') mem.canon = '#/find';
      if (args[0] === 'q') html = renderQuestion(args[1], query || {});
      else if (args[0] === 'results') html = renderResults();
      else if (args[0] === 'cat') html = renderCat(args[1], query || {});
      else html = renderBrowse();
      return html;
    },
    mount: function (root, args) {
      args = args || [];
      if (mem.canon && SM.replaceHash) { try { if (SM.replaceHash(mem.canon)) mem.lastHash = SM.route.hash; } catch (e) { } mem.canon = null; }
      if (args[0] === 'q') mountQuestion(root);
      else if (args[0] === 'results') mountResults(root);
      else if (args[0] === 'cat') mountList(root);
      else mountBrowse(root);
      scheduleLater(root);
      if (args[0] !== 'q') fitSides(root);
    },
    /* q N → q N±1 in place (core's view.swap; MOTION-SPEC §3.5): the chrome, the progress group and the strip stay,
       only the question changes, with no document view transition. The old question leaves where it is (80ms fade,
       32px travel; its strip props fade with it), so the screen moves on the first frame after the 260ms beat
       without any new layout; only then is it replaced, the page scrolls if it must, and the new question arrives
       from the other side (220ms fade, 300ms travel) while the counter rolls, the line grows and the figure walks
       (playJourney). Nothing is cloned or moved, so the swap lays out the new question once and nothing else.
       Returns 'later' and calls o.ready() when the new question is in the DOM (core focuses it then), true when
       it swapped at once (reduced motion), false for anything else (core runs the normal transition). */
    swap: function (root, args, query, o) {
      args = args || []; o = o || {};
      if (args[0] !== 'q' || !root) return false;
      if (mem.swapNow) mem.swapNow();   // a swap still leaving lands first
      var box = root.querySelector('.f-q');
      var pm = QRE.exec(mem.lastHash || '');
      var n = parseInt(args[1], 10);
      if (!box || !pm || !(n >= 1 && n <= TOTAL) || +pm[1] === n || box.parentNode !== root) return false;
      var hash = (SM.route && SM.route.hash) || location.hash || '';
      var from = +pm[1];
      var dir = (o.kind === 'back' || n < from) ? -1 : 1;
      var moving = animOn();
      // the same bookkeeping as render() for a navigation
      clearTimeout(mem.leaveT); mem.leaveT = null;
      mem.leaving = false; mem.quiet = false; mem.nav = false; mem.lastHash = hash;
      later = {}; mem.afterFlush = [];
      if (mem.spy) { try { mem.spy.disconnect(); } catch (e) { } mem.spy = null; }
      mem.rollFrom = null; mem.resFrom = null; mem.jumpFrom = null;
      mem.defer = !!(M() && M().afterTransition);
      mem.fromQ = from; mem.fromOutside = false;
      qqGen++; clearQQ();
      var done = false, arrive = moving;
      var commit = function () {
        if (done) return;
        done = true; mem.swapNow = null;
        if (box.parentNode !== root || mem.lastHash !== hash) return;   // another screen took over meanwhile
        mem.leaving = false;
        var t0 = Date.now(), sy = window.scrollY || 0;   // read before any write: free
        var tpl = document.createElement('template');
        tpl.innerHTML = renderQuestion(args[1], query || {});
        var nb = tpl.content.firstElementChild;
        if (!nb) return;
        root.replaceChild(nb, box);
        if (arrive) {
          // the new question: everything but the progress group and the strip, from the other side
          Array.prototype.forEach.call(nb.children, function (c) {
            if (c.classList.contains('f-q-top') || c.classList.contains('f-q-journey')) return;
            anim(c, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'cubic-bezier(0, 0, 0.2, 1)', fill: 'backwards', key: 'qin-o' });
            anim(c, [{ translate: (48 * dir) + 'px 0' }, { translate: '0 0' }], { spring: 'rise', key: 'qin-t' });
          });
        } else if (reduced()) {
          // reduced motion: no travel, a short cross-fade (SPEC-v5 Part A)
          Array.prototype.forEach.call(nb.children, function (c) {
            if (c.classList.contains('f-q-top')) return;
            mcall('animate', c, [{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'linear' });
          });
        }
        mountQuestion(root);
        scheduleLater(root);
        try { if (SM.syncJunior) SM.syncJunior(); } catch (e) { }
        try { if (SM.paintJrBanner) SM.paintJrBanner(root); } catch (e) { }
        try { if (SM.applyRuby) SM.applyRuby(nb); } catch (e) { }
        // back returns mount instantly (§3.8): only the swap itself moves
        if (M() && M().mount) { try { M().mount(nb, { instant: !!o.instant }); } catch (e) { } }
        // every write is done: the scroll and the focus are the only steps that lay out (one style + layout pass)
        var toY = o.kind === 'back' && SM.route && SM.route.restoreY ? SM.route.restoreY : 0;
        if (sy !== toY) { try { window.scrollTo({ top: toY, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, toY); } }
        if (typeof o.ready === 'function') { try { o.ready(); } catch (e) { } }
        if (arrive) { swapCost.push(Date.now() - t0); if (swapCost.length > 3) swapCost.shift(); }
      };
      if (!moving) { commit(); return true; }
      // the old question leaves in place: compositor-only work, so this frame costs no layout (and no inherited
      // property on the box, which would restyle all of it). Its answers are shut by mem.leaving until it is gone.
      mem.leaving = true;
      var last = null;
      Array.prototype.forEach.call(box.children, function (c) {
        if (c.classList.contains('f-q-top') || c.classList.contains('f-q-journey')) return;
        var a = anim(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 80, easing: 'cubic-bezier(0.3, 0, 0.8, 0.15)', fill: 'forwards', key: 'qout-o' });
        anim(c, [{ translate: '0 0' }, { translate: (-48 * dir) + 'px 0' }], { duration: 300, easing: EASE_STD, fill: 'forwards', key: 'qout-t' });
        if (a) last = a;
      });
      // the strip keeps its ground line and its walker; its props go with the question and the next strip draws its own
      Array.prototype.forEach.call(box.querySelectorAll('.f-q-strip svg > g:not([data-il="base"])'), function (g) {
        anim(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 80, easing: 'linear', fill: 'forwards', key: 'qout-p' });
      });
      mem.swapNow = function () { arrive = false; commit(); };
      /* when to build the new question: when the fade has run (its exit curve holds the old question near full
         strength until the last frames, so building any earlier would cut it off visibly). On a phone where the
         last builds took long, the build starts sooner, after the leave's first frame, and the fade, which runs
         on the compositor, finishes on its own while the main thread works: build cost c starts c/2 early. */
      var cost = swapCost.length ? Math.min.apply(Math, swapCost) : 0;
      if (cost > 0) {
        var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
        raf(function () { setTimeout(commit, Math.max(0, 80 - cost / 2)); });
      }
      if (last && last.finished) last.finished.then(commit, commit);
      setTimeout(commit, 200);   // in case no frame comes (a hidden tab)
      return 'later';
    },
    // boot.js runs the save sequence (stamp, flight to やること, badge, toast); the row only keeps its state
    onSave: function (id, on) {
      var view = document.getElementById('view');
      if (!view) return;
      Array.prototype.forEach.call(view.querySelectorAll('article.pcard[data-id]'), function (a) {
        if (a.getAttribute('data-id') === id) a.classList.toggle('is-saved', !!on);
      });
    }
  };

  /* ------------------------------------------------------------------ q→q naming (MOTION-SPEC §4 Questions)
     Registered before the router's own hashchange listener (boot.js), so the class is on <html> when the view
     transition captures the old page. Only when both ends are questions, the strip is fully on screen (the
     shared group must not fly in from above) and the transition will be a real view transition. */
  var qqGen = 0;
  var swapCost = [];   // ms the last in-place question swaps took to build (find.swap)
  function clearQQ() { document.documentElement.classList.remove('f-qq', 'f-qq-back'); }
  window.addEventListener('hashchange', function (e) {
    mem.nav = true;
    qqGen++;
    clearQQ();
    var a = QRE.exec((e && e.oldURL) || ''), b = QRE.exec((e && e.newURL) || location.href);
    if (!a || !b || a[1] === b[1]) return;
    if (reduced() || lite() || !document.startViewTransition) return;
    var j = document.querySelector('#view .f-q-journey');
    if (!j) return;
    var r = j.getBoundingClientRect(), h = window.innerHeight || 800;
    if (!r.height || r.top < 0 || r.bottom > h) return;
    document.documentElement.classList.add('f-qq');
    if (+b[1] < +a[1]) document.documentElement.classList.add('f-qq-back');
    var g = qqGen;
    setTimeout(function () { if (g === qqGen) clearQQ(); }, 1600);   // safety: never leave the names on
  });
})();
