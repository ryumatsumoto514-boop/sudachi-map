/* Peta Keluar Sarang (Malaysia edition) — js/search.js (owner: UI-B) — SM.search, the engine behind "Tanya / Ask" (#/ask)
   A LOCAL search engine for everyday Malay (incl. short forms: tak, nak, takde, duit) and English. No LLM, no network:
   everything runs on this phone, over the data files already loaded (programs, lessons, tools, timeline tasks, the 16
   states / federal territories) and data/lexicon.js
   (everyday words → topics, categories and record ids). Nothing is stored: no search history, no logs.

   How a query is read
     1. normalise: NFKC, lower case, diacritics folded, punctuation → space. Words keep their edges: ' sewa rumah '.
     2. lexicon: multi-word phrases found in the query («takde rumah», «tak cukup duit», «can't pay rent») switch on
        topics; a topic boosts its records (ids, in the curated order), its categories (every record of that
        category) and its lessons / tools / tasks. Crisis words switch on crisis kinds (the view shows the SOS lines
        first, always). Crisis phrases may carry `not` exceptions (an everyday "nak mati dah penat" is not a crisis).
     3. text: word tokens against each document's fields, weights name > tags > category words > summary
        > body, IDF-weighted; neighbouring query words found together (a phrase) count extra; English words are
        lightly stemmed; one typo is forgiven in longer words.
     4. context: the person's state (records of another state go down, unless the query names that state —
        also by another everyday name, SM.data.prefs[].merged: Penang, KL, Malacca …), junior / adult (records not for them go down).

   API (SM.search) — the same as v6, so views/ask.js did not change shape
     build() -> ms · warm(done?) · ready() · full()
     query(q, ctx?) -> { q, n, empty, crisis: null|{kinds}, best, hits, groups{support,learn,tools,tasks,places},
                         topics[{id,label}], fuzzy, suggest[{label,q}], terms[] }
       hit = { key, type: 'program'|'lesson'|'tool'|'task'|'area', id, href, title, cat, score, rec }
     route(ids, crisis) · starters(junior) -> [{en,ms}] · norm(s) · fold(s) (keeps the length: highlighting)
     highlight(text, terms) -> [[start,end]…] · doc(key) · stats() · _reset()
   ===================================================================== */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  var now = function () { return (window.performance && performance.now) ? performance.now() : Date.now(); };
  function lang() { return SM.lang ? SM.lang() : 'ms'; }
  function L(o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    if (SM.L) { try { return SM.L(o); } catch (e) { } }
    return o[lang()] || o.ms || o.en || '';
  }
  function lex() { return SM.data.lexicon || { concepts: [], crisis: [], starters: {} }; }

  /* ------------------------------------------------------------------ normalisation */
  // one char in, one char out: lower case, diacritics off (highlight ranges stay valid on the original text)
  var FC = {};
  function foldChar(c) {
    if (FC[c] != null) return FC[c];
    var k = c.charCodeAt(0), r;
    if (k < 0x80) r = c.toLowerCase();
    else if (k >= 0xff01 && k <= 0xff5e) r = String.fromCharCode(k - 0xfee0).toLowerCase();
    else if (k === 0x3000 || k === 0xa0) r = ' ';
    else if (c === '’' || c === '‘' || c === 'ʼ') r = '\'';
    else {
      var d = c;
      try { d = c.normalize('NFD'); } catch (e) { }
      r = d.charAt(0).toLowerCase();
      if (d.length > 1 && !/[a-z]/.test(r)) r = c.toLowerCase();
      if (r.length !== 1) r = c;
    }
    FC[c] = r;
    return r;
  }
  function fold(s) {
    s = String(s == null ? '' : s);
    var out = '';
    for (var i = 0; i < s.length; i++) out += foldChar(s.charAt(i));
    return out;
  }
  // query/document form: folded, combining marks gone, punctuation → space, single spaces, no edges
  var MARKS = /[̀-ͯ]/g;
  var PUNCT = /[^a-z0-9À-ɏḀ-ỿ']+/g;
  function norm(s) {
    s = String(s == null ? '' : s);
    try { s = s.normalize('NFKC'); } catch (e) { }
    return fold(s).replace(MARKS, '').replace(/'/g, '').replace(PUNCT, ' ').replace(/\s+/g, ' ').trim();
  }
  // with diacritics kept (crisis words written with them must match with them)
  function normD(s) {
    s = String(s == null ? '' : s);
    try { s = s.normalize('NFC'); } catch (e) { }
    return s.toLowerCase().replace(/[’‘ʼ']/g, '').replace(/[^0-9a-zÀ-ɏḀ-ỿ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function hasMarks(s) { return /[À-ɏḀ-ỿ]/.test(String(s || '')); }

  // words that carry no meaning on their own (Malay function words incl. chat forms, English stop words). Lexicon
  // phrases are matched with these words kept ("takde rumah", "tak cukup duit"), so only the loose text search drops them.
  var STOP = {};
  ('saya aku sy ak gua kamu awak korang dia mereka kami kita ni tu ini itu yang di ke dari dan atau dengan untuk utk ' +
   'pada kat dekat apa apakah macam mana bagaimana camne kenapa knp bila siapa boleh blh nak mahu mau ingin hendak ' +
   'perlu tolong la lah je jer pun ke kah tak tidak x ada adakah sudah dah belum lagi juga jugak sangat sgt ' +
   'i me my a an the to of for in on at is am are be do does how what where when who can could should want need help ' +
   'with and or it this that about get have has from any some there if so im ive dont not no will would you your')
    .split(' ').forEach(function (w) { STOP[w] = 1; });
  function stem(w) {
    if (!/^[a-z]+$/.test(w)) return w;
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 5 && /(ches|shes|sses|xes)$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /[^su]s$/.test(w)) return w.slice(0, -1);
    if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
    if (w.length > 6 && /nya$/.test(w)) return w.slice(0, -3);     // Malay: rumahnya → rumah
    if (w.length > 4 && /ed$/.test(w)) return w.slice(0, -2);
    return w;
  }
  // a field as ' word word ' (stemmed), for ' tok ' / ' tok' lookups
  function field(s) {
    var n = norm(s);
    if (!n) return '';
    return ' ' + n.split(' ').map(stem).join(' ') + ' ';
  }
  function tokens(s, keepStop) {
    var n = norm(s);
    if (!n) return [];
    return n.split(' ').filter(function (w) { return w && (keepStop || !STOP[w]); }).map(stem);
  }

  // edit distance ≤ max (a swapped pair counts as one), with an early exit
  function within(a, b, max) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return false;
    var pp = null, prev = [], cur, i, j;
    for (j = 0; j <= lb; j++) prev[j] = j;
    for (i = 1; i <= la; i++) {
      cur = [i];
      var best = i;
      for (j = 1; j <= lb; j++) {
        var v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
        if (pp && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) v = Math.min(v, pp[j - 2] + 1);
        cur[j] = v;
        if (v < best) best = v;
      }
      if (best > max) return false;
      pp = prev; prev = cur;
    }
    return prev[lb] <= max;
  }

  /* ------------------------------------------------------------------ documents */
  var W = [10, 7, 5, 4, 1.5];          // name > aliases/tags > category words > summary > body
  var DOCS = null, BYKEY = null, DF = null, BUILD_MS = 0, AREA_NAMES = null;
  var CONCEPTS = null, CRISIS = null, FW = {};

  // every language of a text object ({en, ms} or a string or a list of them), as one string
  function txt(o) {
    if (o == null) return '';
    if (typeof o === 'string' || typeof o === 'number') return String(o);
    if (Array.isArray(o)) return o.map(txt).join(' ');
    var s = [];
    if (o.ms) s.push(o.ms);
    if (o.en) s.push(o.en);
    return s.join(' ');
  }
  function cachedField(s) { return FW[s] != null ? FW[s] : (FW[s] = field(s)); }

  function mkDoc(type, id, o) {
    var f = [field(o.f[0]), field(o.f[1]), cachedField(o.f[2] || ''), field(o.f[3]), ''];
    var d = {
      type: type, id: id, key: type + ':' + id, title: o.title, href: o.href, cat: o.cat || null, rec: o.rec || null,
      f: f, prior: o.prior || 0, areas: o.areas || null, level: o.level || null, track: o.track || null,
      raw: o.body || null
    };
    d.all = f.join('');
    return d;
  }
  function full(d) {
    if (!d.raw) return;
    var b = d.raw;
    d.raw = null;
    d.f[4] = field(typeof b === 'function' ? b() : b);
    d.all = d.f.join('');
  }

  function U() { return SM.matchUtil || {}; }
  function prefList() { var l = SM.data.prefs; return Array.isArray(l) ? l : []; }
  function prefRec(code) {
    var l = prefList();
    for (var i = 0; i < l.length; i++) if (l[i] && String(l[i].code) === String(code)) return l[i];
    return null;
  }
  function prefOf(code) { code = code == null ? '' : String(code); return /^\d{2}$/.test(code) ? code : null; }
  function recPref(p) {
    if (U().recPref) { try { return U().recPref(p); } catch (e) { } }
    if (!p) return null;
    if (p.pref) return String(p.pref);
    var ar = (p.for && p.for.areas) || [];
    return ar.length === 1 ? prefOf(ar[0]) : null;
  }
  var CAT_WORDS = {
    housing: 'rumah tempat tinggal bilik sewa asrama home housing room rent place to live',
    money: 'wang duit bantuan elaun pinjaman money grant allowance loan cash',
    education: 'pendidikan belajar sekolah kolej universiti study school education college university',
    work: 'kerja pekerjaan jawatan latihan work job career training',
    procedures: 'dokumen urusan borang papers documents id procedure',
    consult: 'berbual kaunseling nasihat talian talk advice someone to talk to hotline'
  };
  function catWords(cats) {
    return (cats || []).map(function (c) {
      var C = SM.CATS && SM.CATS[c], s = CAT_WORDS[c] || '';
      if (C) s += ' ' + txt({ en: C.en, ms: C.ms });
      return s;
    }).join(' ');
  }
  function kindWords(k) {
    return ({ grant: 'bantuan tak perlu bayar balik grant', loan: 'pinjaman loan', loan_forgivable: 'pinjaman boleh dikecualikan bayar balik loan',
      service: 'perkhidmatan bantuan service', hotline: 'talian bantuan telefon hotline phone', procedure: 'urusan dokumen procedure',
      housing: 'rumah tempat tinggal housing', place: 'tempat lokasi place' })[k] || '';
  }
  function areaWords(code) {
    var a = prefRec(code);
    if (!a) return '';
    return [a.name, a.short, a.en].concat(a.merged || []).join(' ');
  }

  function programDoc(p) {
    var areas = ((p.for && p.for.areas) || []).map(String);
    var rp = recPref(p), codes = areas.slice();
    if (rp && codes.indexOf(rp) === -1) codes.push(rp);
    var c = p.contact || {};
    var chat = [c.whatsapp || c.line ? 'whatsapp wasap ws' : '', c.facebook ? 'facebook fb' : '', c.chat ? 'chat mesej' : ''].join(' ');
    return mkDoc('program', p.id, {
      title: p.name, href: '#/p/' + encodeURIComponent(p.id), cat: (p.cat && p.cat[0]) || 'procedures', rec: p,
      areas: areas.length ? areas : null,
      f: [
        txt(p.name),
        [txt(p.aka), txt(p.tags), txt(p.supporter), codes.map(areaWords).join(' ')].join(' '),
        [catWords(p.cat), kindWords(p.kind), chat].join(' '),
        [txt(p.hook), txt(p.summary)].join(' ')
      ],
      body: function () {
        var dl = p.deadline || {};
        return [txt(p.who), txt(p.how), txt(p.where), txt(p.amount), txt(p.docs), txt(p.ask), txt(p.caution),
          txt(dl), txt(c.phoneLabel), (p.locations || []).map(function (l) { return txt(l.name) + ' ' + txt(l.addr); }).join(' ')].join(' ');
      }
    });
  }
  function lessonDoc(l) {
    return mkDoc('lesson', l.id, {
      title: l.title, href: '#/learn/' + encodeURIComponent(l.id), cat: l.cat || 'money', rec: l, level: l.level, prior: -3,
      f: [txt(l.title), txt(l.tags), 'belajar pelajaran bacaan learn lesson ' + catWords([l.cat]), txt(l.lead)],
      body: function () {
        var b = [];
        (l.steps || []).forEach(function (s) {
          b.push(txt(s.head), txt({ en: s.en, ms: s.ms }), txt(s.q));
          if (s.left) b.push(txt(s.left.title), txt(s.left.body));
          if (s.right) b.push(txt(s.right.title), txt(s.right.body));
          (s.options || []).forEach(function (o) { b.push(txt({ en: o.en, ms: o.ms })); });
        });
        (l.recap || []).forEach(function (r) { b.push(txt(r)); });
        return b.join(' ');
      }
    });
  }
  function toolDocs() {
    var out = [], lx = lex().tools || {};
    Object.keys(lx).forEach(function (key) {
      var t = lx[key] || {};
      out.push(mkDoc('tool', key, {
        title: t.title || key, href: t.href || '#/tools/' + key, cat: t.cat || 'procedures', prior: -1,
        f: [txt(t.title), txt(t.alias), 'alat tool ' + (t.words || ''), txt(t.sub)]
      }));
    });
    return out;
  }
  function taskDocs() {
    var out = [], T = SM.data.timeline || [];
    T.forEach(function (g) {
      (g.tasks || []).forEach(function (t) {
        if (!t || !t.id) return;
        var gid = g.track === 'junior' ? g.id : 'm' + g.m;
        var title = t.title && (t.title.en || t.title.ms) ? t.title : { en: t.en, ms: t.ms };
        if (!title.en && !title.ms) return;
        out.push(mkDoc('task', gid + ':' + t.id, {
          title: title, href: '#/plan', cat: null, prior: -3, track: g.track,
          rec: { task: t, group: g, ps: t.p || [] },
          f: [txt(title), txt({ en: t.en, ms: t.ms }), 'tugasan tugas senarai tugas perlu buat to do ' + txt(g.title), txt(g.sub)]
        }));
      });
    });
    return out;
  }
  function areaDocs() {
    var counts = {};
    (SM.data.programs || []).forEach(function (p) {
      (p && p.locations || []).forEach(function (l) { var c = l && (l.pref || l.area); if (c) counts[c] = (counts[c] || 0) + 1; });
    });
    return prefList().map(function (a) {
      return mkDoc('area', a.code, {
        title: { en: (a.en || a.short) + ' — places', ms: 'Tempat bantuan di ' + (a.short || a.name) },
        href: '#/map/' + a.code, cat: null, prior: -2, rec: { area: a, count: counts[a.code] || 0 }, areas: [a.code],
        f: [[a.name, a.short, a.en].join(' '), (a.merged || []).join(' '), 'peta tempat lokasi pejabat map place office', '']
      });
    });
  }

  /* lexicon. Words: phrases separated by '|' (or a list), matched as whole words inside the normalised query. */
  function splitList(s) { return Array.isArray(s) ? s : String(s || '').split(/\s+/).filter(Boolean); }
  function splitPhrases(s) { return (Array.isArray(s) ? s : String(s || '').split('|')).map(function (x) { return String(x).trim(); }).filter(Boolean); }
  function prepPhrases(list) {
    var out = [];
    splitPhrases(list).forEach(function (w) {
      var n = tokens(w, true).join(' ');
      if (n) out.push({ n: n, d: hasMarks(w) ? normD(w) : null, raw: w });
    });
    out.sort(function (a, b) { return b.n.length - a.n.length; });
    return out;
  }
  function prepConcepts() {
    var L0 = lex();
    CONCEPTS = (L0.concepts || []).map(function (c) {
      return {
        id: c.id, w: prepPhrases(c.w), label: c.q || null, weight: c.weight == null ? 1 : c.weight,
        p: splitList(c.p), l: splitList(c.l), t: splitList(c.t), k: splitList(c.k), cat: splitList(c.cat), kind: splitList(c.kind),
        jr: c.jr != null ? splitList(c.jr) : null, a: c.a ? splitList(c.a) : null, young: !!c.young, not: prepPhrases(c.not)
      };
    });
    CRISIS = (L0.crisis || []).map(function (c) {
      return { kind: c.kind, w: prepPhrases(c.w), not: prepPhrases(c.not) };
    });
  }

  /* Two phases, so opening "Tanya" is instant: names, tags and summaries at once; the long text by full() — in idle
     time (warm) or, at the latest, by the first query that runs before warm has finished. */
  var JOBS = null, JOB_I = 0, PART = null, BUILD_T = 0;
  function jobs() {
    if (JOBS) return;
    PART = [];
    JOBS = [prepConcepts];
    var P = SM.data.programs || [];
    for (var i = 0; i < P.length; i += 24) {
      JOBS.push((function (list) { return function () { list.forEach(function (p) { if (p && p.id) PART.push(programDoc(p)); }); }; })(P.slice(i, i + 24)));
    }
    JOBS.push(function () { (SM.data.lessons || []).forEach(function (l) { if (l && l.id) PART.push(lessonDoc(l)); }); });
    JOBS.push(function () { PART = PART.concat(toolDocs(), taskDocs(), areaDocs()); });
    JOBS.push(finishBuild);
  }
  function runJob() {
    var t0 = now();
    try { JOBS[JOB_I++](); } catch (e) { console.error('[SM] search: build step failed', e); }
    BUILD_T += now() - t0;
    if (JOB_I === JOBS.length) BUILD_MS = BUILD_T;
  }
  function build() {
    if (DOCS) return BUILD_MS;
    jobs();
    while (JOB_I < JOBS.length) runJob();
    return BUILD_MS;
  }
  // everyday names that also mean a state / FT: short forms and the state capital or best-known city
  var AREA_ALIAS = { '01': 'jb|johor bahru', '02': 'alor setar|alor star', '03': 'kota bharu', '04': 'malacca|melaka',
    '05': 'ns|n sembilan|seremban', '06': 'kuantan', '07': 'penang|pulau pinang|georgetown|george town', '08': 'ipoh',
    '09': 'kangar', '10': 'shah alam|petaling jaya|pj|klang|subang jaya', '11': 'kuala terengganu', '12': 'kota kinabalu|kk',
    '13': 'kuching|miri|sibu', '14': 'kl|kuala lumpur|wp kuala lumpur', '15': 'labuan|wp labuan', '16': 'putrajaya|wp putrajaya' };
  function finishBuild() {
    var list = PART || [];
    PART = null;
    BYKEY = {};
    list.forEach(function (d) { BYKEY[d.key] = d; });
    DF = {};
    AREA_NAMES = prefList().map(function (a) {
      var names = [a.short, a.en].concat(a.merged || []).concat(splitPhrases(AREA_ALIAS[a.code] || ''));
      var ns = [];
      names.forEach(function (x) { var n = tokens(x, true).join(' '); if (n && n.length >= 2 && ns.indexOf(n) === -1) ns.push(n); });
      return { code: String(a.code), names: ns };
    });
    DOCS = list;
  }
  var FULL = false, WARM_I = 0, WARM_CB = [];
  function fullDone() { FULL = true; DF = {}; var cb = WARM_CB; WARM_CB = []; cb.forEach(function (f) { try { f(); } catch (e) { } }); }
  function ensureFull() {
    if (FULL) return;
    build();
    while (WARM_I < DOCS.length) full(DOCS[WARM_I++]);
    fullDone();
  }
  var warming = false;
  function warm(done) {
    if (FULL) { if (done) done(); return; }
    jobs();
    if (done) WARM_CB.push(done);
    if (warming) return;
    warming = true;
    var idle = window.requestIdleCallback ? function (f) { window.requestIdleCallback(f, { timeout: 500 }); } : function (f) { setTimeout(f, 16); };
    (function step() {
      if (FULL) { warming = false; return; }
      var t0 = now();
      while (!DOCS && JOB_I < JOBS.length) { runJob(); if (now() - t0 > 8) break; }
      if (!DOCS) { idle(step); return; }
      while (WARM_I < DOCS.length) { full(DOCS[WARM_I++]); if (now() - t0 > 8) break; }
      if (WARM_I < DOCS.length) idle(step);
      else { warming = false; fullDone(); }
    })();
  }
  function df(w) {
    if (DF[w] != null) return DF[w];
    var n = 0, k = ' ' + w + ' ';
    for (var i = 0; i < DOCS.length; i++) if (DOCS[i].all.indexOf(k) !== -1) n++;
    DF[w] = n;
    return n;
  }

  /* ------------------------------------------------------------------ query analysis */
  function padded(s) { return ' ' + s + ' '; }
  // a phrase occurs in the query (as whole words); with diacritics when both were written with them
  function phraseAt(qn, qd, ph) {
    if (ph.d && qd) return qd.indexOf(padded(ph.d)) !== -1;
    return qn.indexOf(padded(ph.n)) !== -1;
  }
  function matchConcepts(qn, qd) {
    var hits = [];
    CONCEPTS.forEach(function (c) {
      var best = 0, words = [];
      c.w.forEach(function (ph) {
        if (!phraseAt(qn, qd, ph)) return;
        var len = ph.n.split(' ').length;
        var s = Math.min(1, 0.6 + len * 0.15);
        if (s > best) best = s;
        words.push(ph.n);
      });
      if (best > 0 && c.not.length && c.not.some(function (ph) { return phraseAt(qn, qd, ph); })) best = 0;
      if (best > 0) hits.push({ c: c, s: best, words: words, fuzzy: false });
    });
    // a phrase inside a longer phrase of another topic gives way ("rumah" inside "takde rumah")
    var all = [];
    hits.forEach(function (h) { h.words.forEach(function (w) { all.push(w); }); });
    return hits.filter(function (h) {
      h.words = h.words.filter(function (w) {
        return !all.some(function (o) { return o !== w && o.length > w.length && padded(o).indexOf(padded(w)) !== -1; });
      });
      return h.words.length > 0;
    });
  }
  // one typo in a longer word (≥5 letters) of a one-word phrase
  function fuzzyConcepts(toks, exactIds) {
    var hits = [];
    CONCEPTS.forEach(function (c) {
      if (exactIds[c.id]) return;
      var hit = null;
      for (var j = 0; j < c.w.length && !hit; j++) {
        var w = c.w[j].n;
        if (w.indexOf(' ') !== -1 || w.length < 5) continue;
        for (var k = 0; k < toks.length && !hit; k++) {
          if (toks[k].length >= 4 && toks[k].charAt(0) === w.charAt(0) && within(toks[k], w, w.length >= 8 ? 2 : 1)) hit = w;
        }
      }
      if (hit) hits.push({ c: c, s: 0.75, words: [hit], fuzzy: true });
    });
    return hits;
  }
  function matchCrisis(qn, qd) {
    var kinds = [];
    (CRISIS || []).forEach(function (c) {
      var on = c.w.some(function (ph) { return phraseAt(qn, qd, ph); });
      // an everyday phrase («penat nak mati», "dying to") does not count — unless another crisis word is there too
      if (on && c.not.length && c.not.some(function (ph) { return phraseAt(qn, qd, ph); })) {
        var rest = qn, restD = qd;
        c.not.forEach(function (ph) { rest = rest.split(padded(ph.n)).join(' '); if (restD && ph.d) restD = restD.split(padded(ph.d)).join(' '); });
        on = c.w.some(function (ph) { return phraseAt(padded(rest.trim()), restD ? padded(restD.trim()) : null, ph); });
      }
      if (on && kinds.indexOf(c.kind) === -1) kinds.push(c.kind);
    });
    return kinds;
  }
  function mentionedAreas(qn) {
    var out = {};
    (AREA_NAMES || []).forEach(function (a) {
      for (var i = 0; i < a.names.length; i++) if (qn.indexOf(padded(a.names[i])) !== -1) { out[a.code] = a.names[i]; return; }
    });
    return out;
  }

  /* ------------------------------------------------------------------ scoring */
  function textScore(d, toks) {
    if (!toks.length) return 0;
    var total = 0, den = 0;
    for (var t = 0; t < toks.length; t++) {
      var w = toks[t];
      if (w.length < 2) continue;
      var dfi = df(w);
      var idf = dfi ? Math.log(1 + DOCS.length / dfi) : 1.2;
      den += idf;
      var best = 0;
      for (var fi = 0; fi < 5; fi++) {
        var F = d.f[fi];
        if (!F) continue;
        var sc = 0;
        if (F.indexOf(' ' + w + ' ') !== -1) sc = W[fi];
        else if (w.length >= 4 && F.indexOf(' ' + w) !== -1) sc = W[fi] * 0.6;
        if (sc > best) best = sc;
      }
      if (!best && w.length >= 5) {
        var vocab = d.all.split(' ');
        for (var v = 0; v < vocab.length; v++) {
          var vw = vocab[v];
          if (vw.length >= 4 && vw.charAt(0) === w.charAt(0) && within(w, vw, w.length >= 8 ? 2 : 1)) { best = 2; break; }
        }
      }
      total += best * idf;
    }
    if (!den) return 0;
    var s = total / den * Math.min(2, 0.8 + toks.length * 0.3);
    // neighbouring words found together (meaning often lives in pairs: "sewa rumah", "cari kerja")
    for (var i = 0; i + 1 < toks.length; i++) {
      var pair = ' ' + toks[i] + ' ' + toks[i + 1] + ' ';
      for (var f2 = 0; f2 < 4; f2++) if (d.f[f2] && d.f[f2].indexOf(pair) !== -1) { s += W[f2] * 0.5; break; }
      if (d.f[4] && d.f[4].indexOf(pair) !== -1) s += 1;
    }
    return s;
  }

  function context(c) {
    c = c || {};
    var st = SM.state || {}, a = st.answers || {};
    var junior = c.junior != null ? c.junior : (SM.isJunior ? !!SM.isJunior() : false);
    var adult = c.adult != null ? c.adult : (/^(left0|left1)$/.test(a.stage || '') || /^(a18|a20|a23)$/.test(a.age || ''));
    return { area: c.area !== undefined ? c.area : (a.area || null), junior: junior, adult: adult && !junior, lang: c.lang || lang() };
  }
  function jrOk(p) {
    if (typeof U().jrOk === 'function') { try { return !!U().jrOk(p); } catch (e) { } }
    var ag = p.for && p.for.age;
    return !(ag && ag.min != null && ag.min > 15);
  }
  // can the person use it where they live? (SM.matchUtil.usableIn, SPEC-vn §6) — false / 'pref' / 'any'
  function usable(p, area) {
    if (!area || !U().usableIn) return 'any';
    try { return U().usableIn(p, area); } catch (e) { return 'any'; }
  }
  function ctxScore(d, ctx, named, ts, pureArea) {
    var s = 0;
    if (d.type === 'program') {
      var p = d.rec, rp = recPref(p), ar = d.areas || [];
      var anyNamed = Object.keys(named).length > 0;
      var namedHit = (rp && named[rp]) || ar.some(function (c) { return named[c]; });
      if (namedHit) s += 12 + (ts >= 2 ? 18 : 0);
      else if (anyNamed && (rp || ar.length)) s -= 24;
      if (pureArea && namedHit) s += (p.cat || []).length * 0.5;
      if (!namedHit && ctx.area) {
        var u = usable(p, ctx.area);
        if (u === false) s -= 18;
        else if (u === 'pref') s += 3;
      }
      if (ctx.junior && !jrOk(p)) s -= 22;
      var ag = p.for && p.for.age;
      if (ctx.adult && ag && ag.max != null && ag.max < 18) s -= 12;
    } else if (d.type === 'lesson') {
      if (ctx.junior) s += d.level === 'jr' ? 5 : d.level === 'hs' ? -3 : 0;
      else if (ctx.adult && d.level === 'jr') s -= 5;
    } else if (d.type === 'task') {
      if (ctx.junior) s += d.track === 'junior' ? 3 : -8;
      else s += d.track === 'junior' ? -8 : 0;
    } else if (d.type === 'area') {
      if (named[d.id]) s += pureArea ? 50 : 20;
      else s -= 40;
      if (ctx.area === d.id) s += 2;
    }
    return s;
  }

  /* the lexicon's ids, kept only when the record exists and the person can use it where they live (with no area
     answered, everything stays). Also SM.search.route(ids, crisis) for the view's own crisis rows. */
  function routeIds(ids, crisis, ctx) {
    ctx = ctx || context();
    var out = [];
    (ids || []).forEach(function (id) {
      var p = SM.program ? SM.program(id) : null;
      if (!p || out.indexOf(id) !== -1) return;
      if (ctx.area && usable(p, ctx.area) === false) return;
      out.push(id);
    });
    return out;
  }

  var GROUP = { program: 'support', lesson: 'learn', tool: 'tools', task: 'tasks', area: 'places' };
  var PLACE_WORDS = /^(o|tai|gan|noi|dia diem|van phong|ban do|map|office|near|place|places|in|tinh|thanh pho|tp)$/;

  function query(q, c) {
    build();
    if (!(c && c.partial)) ensureFull();
    var ctx = context(c);
    var raw = String(q == null ? '' : q);
    var n = norm(raw);
    var out = { q: raw, n: n, empty: !n, crisis: null, best: null, hits: [], groups: { support: [], learn: [], tools: [], tasks: [], places: [] },
      topics: [], fuzzy: false, suggest: [], terms: [] };
    if (!n) return out;
    var qn = padded(tokens(raw, true).join(' '));
    var qd = hasMarks(raw) ? padded(normD(raw)) : null;
    var toks = tokens(raw, false);

    // crisis first: never depends on anything else
    var kinds = matchCrisis(qn, qd);
    if (kinds.length) out.crisis = { kinds: kinds };

    var hits = matchConcepts(qn, qd);
    if (!hits.length) {
      var fz = fuzzyConcepts(toks, {});
      if (fz.length) { hits = fz; out.fuzzy = true; }
    }
    var named = mentionedAreas(qn);
    hits.forEach(function (h) { (h.c.a || []).forEach(function (code) { named[code] = named[code] || code; }); });
    // the words left once the place names are taken out
    var restToks = toks;
    var pureArea = false;
    if (Object.keys(named).length) {
      var rest = qn;
      Object.keys(named).forEach(function (code) { var nm = named[code]; if (nm && nm !== code) rest = rest.split(padded(nm)).join(' '); });
      restToks = tokens(rest, false);
      pureArea = tokens(rest, false).filter(function (w) { return !PLACE_WORDS.test(w); }).length === 0;
    }

    var boost = {};
    var addB = function (key, v) { boost[key] = (boost[key] || 0) + v; };
    Object.keys(named).forEach(function (code) { if (BYKEY['area:' + code]) addB('area:' + code, 1); });
    var catB = {};
    hits.forEach(function (h) {
      var c2 = h.c, s = h.s * c2.weight;
      if (c2.young && ctx.adult) s *= 0.4;
      var ps = routeIds((ctx.junior && c2.jr) ? c2.jr : c2.p, false, ctx);
      ps.forEach(function (id, i) { addB('program:' + id, s * Math.max(14, 40 - i * 4)); });
      c2.l.forEach(function (id, i) { addB('lesson:' + id, s * Math.max(10, 30 - i * 5)); });
      c2.t.forEach(function (id, i) { addB('tool:' + id, s * Math.max(8, 16 - i * 4)); });
      c2.k.forEach(function (id, i) { addB('task:' + id, s * Math.max(6, 16 - i * 3)); });
      c2.cat.forEach(function (k, i) { catB[k] = Math.max(catB[k] || 0, s * (i === 0 ? 14 : 8)); });
      if (c2.kind.length) c2.kind.forEach(function (k) { catB['kind:' + k] = Math.max(catB['kind:' + k] || 0, s * 6); });
      if (c2.label) out.topics.push({ id: c2.id, label: c2.label, fuzzy: h.fuzzy });
      h.words.forEach(function (w) { if (out.terms.indexOf(w) === -1) out.terms.push(w); });
    });
    // crisis: the lexicon's crisis records are also the first results
    if (kinds.length) {
      var CR = lex().crisisIds || {};
      kinds.forEach(function (k) {
        routeIds((ctx.junior && CR[k + ':jr']) || CR[k] || [], true, ctx).forEach(function (id, i) { addB('program:' + id, 60 - i * 5); });
      });
    }

    var res = [];
    for (var i = 0; i < DOCS.length; i++) {
      var d = DOCS[i];
      var ts = textScore(d, toks);
      var b = boost[d.key] || 0;
      if (d.type === 'program' && d.rec) {
        var cs = 0;
        (d.rec.cat || []).forEach(function (k, j) { if (catB[k]) cs = Math.max(cs, catB[k] * (j === 0 ? 1 : 0.6)); });
        if (catB['kind:' + d.rec.kind]) cs += catB['kind:' + d.rec.kind];
        b += cs;
      } else if (d.type === 'lesson' && d.cat && catB[d.cat]) b += catB[d.cat] * 0.5;
      if (ts < 2.2 && !b) continue;
      var tsW = restToks !== toks && d.type === 'program' ? textScore(d, restToks) : ts;
      var score = ts + b + d.prior + ctxScore(d, ctx, named, tsW, pureArea);
      if (score < 3) continue;
      res.push({ d: d, score: score, ts: ts });
    }
    res.sort(function (x, y) { return y.score - x.score || (x.d.type === 'program' ? -1 : 0); });
    out.hits = res.map(function (r) {
      return { key: r.d.key, type: r.d.type, id: r.d.id, href: r.d.href, title: r.d.title, cat: r.d.cat,
        score: Math.round(r.score * 10) / 10, text: Math.round(r.ts * 10) / 10, rec: r.d.rec };
    });
    out.hits.forEach(function (h) { out.groups[GROUP[h.type]].push(h); });
    var top = null;
    for (var bi = 0; bi < Math.min(3, out.hits.length) && !top; bi++) if (out.hits[bi].type !== 'task') top = out.hits[bi];
    // a support record close to the top is the better "answer" than a tool or a lesson
    if (top && top.type !== 'program' && top.type !== 'area') {
      var pr = out.groups.support[0];
      if (pr && pr.score >= top.score * 0.6) top = pr;
    }
    if (top && top.score >= 16) out.best = top;
    toks.forEach(function (t) { if (t.length >= 3 && out.terms.indexOf(t) === -1) out.terms.push(t); });

    if (out.fuzzy) out.suggest = out.topics.filter(function (t) { return t.fuzzy; }).map(function (t) { return { label: t.label, q: L(t.label) }; });
    if (!out.hits.length) out.suggest = out.suggest.concat(nearest(toks));
    out.suggest = dedupe(out.suggest).slice(0, 4);
    return out;
  }
  function dedupe(list) {
    var seen = {};
    return list.filter(function (s) { var k = L(s.label); if (!k || seen[k]) return false; seen[k] = 1; return true; });
  }
  // the topics whose words look most like the query (shared words, or one/two typos)
  function nearest(toks) {
    var out = [];
    if (!toks.length) return out;
    CONCEPTS.forEach(function (c) {
      if (!c.label) return;
      var best = 0;
      c.w.forEach(function (ph) {
        var ws = ph.n.split(' '), inter = 0;
        ws.forEach(function (w) { toks.forEach(function (t) { if (t === w || (t.length >= 4 && w.length >= 4 && within(t, w, 1))) inter++; }); });
        var dice = 2 * inter / (ws.length + toks.length);
        if (dice > best) best = dice;
      });
      if (best >= 0.5) out.push({ s: best, label: c.label, q: L(c.label) });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, 3);
  }

  /* highlight ranges: every place in `text` where a term occurs as whole words (case and diacritics folded) */
  function highlight(text, terms) {
    var src = fold(text || ''), ranges = [];
    (terms || []).forEach(function (t) {
      var f = norm(t);
      if (!f || f.length < 3) return;
      var at = 0, guard = 0;
      while ((at = src.indexOf(f, at)) !== -1 && guard++ < 20) {
        var pre = src.charAt(at - 1), post = src.charAt(at + f.length);
        var word = /[a-z0-9]/;
        // a stemmed English term may end inside the word ("rent" in "rental", "loan" in "loans"): take the word's end
        var end = at + f.length;
        if (/^[a-z]+$/.test(f)) while (end < src.length && /[a-z]/.test(src.charAt(end))) end++;
        else if (post && word.test(post)) { at += f.length; continue; }
        if (pre && word.test(pre)) { at += f.length; continue; }
        ranges.push([at, end]);
        at = end;
      }
    });
    ranges.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var merged = [];
    ranges.forEach(function (r) {
      var last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
      else merged.push([r[0], r[1]]);
    });
    return merged;
  }

  // starter chips: {en, ms} labels (the chip searches the label in the language on screen)
  function starters(junior) {
    var s = lex().starters || {};
    return (junior ? s.jr : s.all) || s.all || [];
  }

  SM.search = {
    build: build,
    warm: warm,
    ready: function () { return !!DOCS; },
    full: function () { return FULL; },
    query: query,
    route: function (ids, crisis) { return routeIds(ids, crisis); },
    starters: starters,
    norm: norm,
    fold: fold,
    highlight: highlight,
    doc: function (key) { build(); return BYKEY[key] || null; },
    stats: function () { build(); return { docs: DOCS.length, ms: BUILD_MS }; },
    _reset: function () { DOCS = null; JOBS = null; JOB_I = 0; PART = null; BUILD_T = 0; BUILD_MS = 0; FW = {}; FULL = false; WARM_I = 0; }
  };
})();
