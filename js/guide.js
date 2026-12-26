/* 巣立ちマップ v11 — js/guide.js (GUIDE): 「だれが・どこで・なにに困っているか」
   The three choices behind #/guide/<who>/<area>/<need> and the rules that turn them into one desk, a few programs and
   the groups that help. Loaded at start-up: home shows the same sentence (SM.guide.pick) as the guide page
   (js/views/guide.js). Nothing is sent; the last choices are kept on this device only (store 'guide').

     who   shisetsu 施設を出た · satooya 里親家庭を出た · soon これから出る · none 施設の経験はない
     area  a 区市町村 code of 関東 (政令市 = the city)
     need  heya 部屋をさがしたい · yachin 家賃がはらえない · okane 生活費がたりない · shigoto 仕事をさがしたい ·
           konya 今夜いる場所がない

   SM.guide.answer({who, area, need, from}) → { main, alt, altKind, programs:[{p, office}], origin, groups, people }
     main   the record to contact first. For 部屋さがし it is the ward's housing desk ONLY when its official target
            includes people with a low income (deskOpen); otherwise the 生活の相談窓口 comes first and the housing desk
            is second, with its real target written next to it: a young single person must not be sent to a desk that
            will turn them away without knowing it.
   Every fact comes from the records (data/programs-*.js, SM.data.hojin); this file only chooses and orders. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  function t(k, v) { return SM.t ? SM.t(k, v) : k; }
  function L(o) { return SM.L ? SM.L(o) : (o && o.ja) || o || ''; }
  function esc(s) { return SM.esc ? SM.esc(s) : String(s == null ? '' : s); }
  function en() { try { return SM.lang() === 'en'; } catch (e) { return false; } }
  function MU() { return SM.matchUtil || {}; }

  SM.strings && SM.strings({
    'gd.who.k': { ja: 'だれが', en: 'Who' },
    'gd.area.k': { ja: 'どこで', en: 'Where' },
    'gd.need.k': { ja: 'なにに困ってる', en: 'What you need' },
    'gd.who.shisetsu': { ja: '施設を出た', en: 'left a children’s home' },
    'gd.who.satooya': { ja: '里親家庭を出た', en: 'left foster care' },
    'gd.who.soon': { ja: 'これから出る', en: 'will leave care soon' },
    'gd.who.none': { ja: '親を頼れない', en: 'can’t rely on my parents' },
    'gd.need.heya': { ja: '部屋をさがしたい', en: 'a room' },
    'gd.need.yachin': { ja: '家賃がはらえない', en: 'help with rent' },
    'gd.need.okane': { ja: '生活費がたりない', en: 'money to live on' },
    'gd.need.shigoto': { ja: '仕事をさがしたい', en: 'a job' },
    'gd.need.konya': { ja: '今夜いる場所がない', en: 'a place to stay tonight' },
    // the words between the three choices
    'gd.s1': { ja: '', en: 'I' },
    'gd.s2': { ja: '人が、', en: ',' },
    'gd.s2b': { ja: '', en: 'I live in' },
    'gd.s3': { ja: 'で', en: '' },
    'gd.s3b': { ja: '', en: 'and I need' },
    // the row on 結果 / さがす / きく that leads here
    'gd.row': { ja: '{area}の窓口と使える制度', en: 'Desk and support in {area}' },
    'gd.rowAny': { ja: '区の窓口と使える制度', en: 'The desk and support where you live' },
    'gd.rowSub': { ja: 'どこに電話して、何を使うか', en: 'Who to call, and what to use' },
    'gd.area.none': { ja: '区・市をえらぶ', en: 'choose a city' },
    'gd.area.ku': { ja: '東京23区', en: 'Tokyo: 23 wards' },
    'gd.area.tama': { ja: '東京の市・町・村', en: 'Tokyo: cities and towns' }
  });

  var WHO = ['shisetsu', 'satooya', 'soon', 'none'];
  var NEED = ['heya', 'yachin', 'okane', 'shigoto', 'konya'];
  var PREF_SLUG = { '08': 'ibaraki', '09': 'tochigi', '10': 'gunma', '11': 'saitama', '12': 'chiba', '13': 'tokyo', '14': 'kanagawa' };

  function prog(id) { try { return SM.program ? SM.program(id) || null : null; } catch (e) { return null; } }
  function areaOf(code) { try { return (code && SM.area && SM.area(code)) || null; } catch (e) { return null; } }
  function areaName(code) { var a = areaOf(code); return a ? (en() ? (a.en || a.name) : a.name) : ''; }
  // a 区市町村 of 関東; a ward of a 政令市 counts as its city
  function cleanArea(code) {
    code = String(code || '');
    var a = /^\d{5}$/.test(code) ? areaOf(code) : null;
    return a ? String(a.parent || a.code) : '';
  }

  /* ---------------------------------------------------------------- the choices */
  function clean(s) {
    s = s || {};
    return {
      who: WHO.indexOf(s.who) !== -1 ? s.who : 'shisetsu',
      area: cleanArea(s.area),
      need: NEED.indexOf(s.need) !== -1 ? s.need : 'heya',
      from: cleanArea(s.from)
    };
  }
  // the last choices; else what the six questions already say
  function start() {
    var last = SM.store && SM.store.get ? SM.store.get('guide', null) : null;
    var a = (SM.state && SM.state.answers) || {};
    var s = last && typeof last === 'object' ? last : {};
    var fromStage = a.stage === 'hs3' || a.stage === 'hs12' ? 'soon' : null;
    return clean({
      who: s.who || fromStage || (a.care === 'foster' ? 'satooya' : a.care === 'other' ? 'none' : 'shisetsu'),
      area: a.area && a.area !== 'other' && cleanArea(a.area) ? a.area : s.area,
      need: s.need || (a.urgent ? 'konya' : 'heya')
    });
  }
  function keep(s) { if (SM.store && SM.store.set) SM.store.set('guide', { who: s.who, area: s.area, need: s.need }); }
  function href(s) {
    s = clean(s);
    return '#/guide/' + s.who + '/' + (s.area || '0') + '/' + s.need + (s.from ? '?from=' + s.from : '');
  }

  /* ---------------------------------------------------------------- the sentence: three native selects */
  function opt(v, label, on) { return '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(label) + '</option>'; }
  function areaOptions(cur) {
    var list = ((SM.data && SM.data.areas) || []).filter(function (a) { return !a.parent; });
    var group = function (label, arr) {
      return arr.length ? '<optgroup label="' + esc(label) + '">' + arr.map(function (a) { return opt(a.code, en() ? (a.en || a.name) : a.name, a.code === cur); }).join('') + '</optgroup>' : '';
    };
    var out = opt('', t('gd.area.none'), !cur) +
      group(t('gd.area.ku'), list.filter(function (a) { return a.group === '23ku'; })) +
      group(t('gd.area.tama'), list.filter(function (a) { return a.pref === '13' && a.group !== '23ku'; }));
    ((SM.data && SM.data.prefs) || []).slice().reverse().forEach(function (p) {
      if (p.code !== '13') out += group(en() ? p.en : p.name, list.filter(function (a) { return a.pref === p.code; }));
    });
    return out;
  }
  function sel(k, id, options, empty) {
    return '<span class="gd-f gd-f-' + k + '"><label class="gd-k" for="' + id + '">' + esc(t('gd.' + k + '.k')) + '</label>' +
      '<select class="gd-sel' + (empty ? ' is-empty' : '') + '" id="' + id + '" data-gd="' + k + '" autocomplete="off">' + options + '</select></span>';
  }
  function word(k) { var w = t(k); return w ? '<span class="gd-w">' + esc(w) + '</span>' : ''; }
  // pick(state, {id}) — 「[施設を出た]人が、[大田区]で[部屋をさがしたい]」
  function pick(s, o) {
    o = o || {}; s = clean(s);
    var id = o.id || 'gd';
    return '<div class="gd-pick">' +
      '<span class="gd-line">' + word('gd.s1') + sel('who', id + '-who', WHO.map(function (w) { return opt(w, t('gd.who.' + w), w === s.who); }).join('')) + word('gd.s2') + '</span>' +
      '<span class="gd-line">' + word('gd.s2b') + sel('area', id + '-area', areaOptions(s.area), !s.area) + word('gd.s3') + '</span>' +
      '<span class="gd-line">' + word('gd.s3b') + sel('need', id + '-need', NEED.map(function (n) { return opt(n, t('gd.need.' + n), n === s.need); }).join('')) + '</span>' +
    '</div>';
  }
  function read(root) {
    var v = function (k) { var e = root.querySelector('[data-gd="' + k + '"]'); return e ? e.value : ''; };
    return clean({ who: v('who'), area: v('area'), need: v('need') });
  }

  /* ---------------------------------------------------------------- the answer */
  function use(p, area) { try { return MU().usableIn ? MU().usableIn(p, area) : 'any'; } catch (e) { return false; } }
  function prefOf(area) { return String(area || '').slice(0, 2); }
  function isLifeDesk(p) { return /-jiritsu-sodan$/.test(p.id) || p.id === 'kawasaki-daijob'; }
  function lifeDesk(area) {
    var ps = SM.data.programs || [], own = null, pref = null;
    ps.forEach(function (p) {
      if (!isLifeDesk(p)) return;
      var u = use(p, area);
      if (u === 'city' && !own) own = p; else if (u === 'pref' && !pref) pref = p;
    });
    return own || pref || prog('jiritsu-sodan');
  }
  var CITY_HOUSING = { '14100': 'yokohama-sumai-support', '14130': 'kawasaki-sumai-sodan', '12100': 'chiba-city-sumai-support' };
  function housingDesk(area) {
    var ps = SM.data.programs || [];
    for (var i = 0; i < ps.length; i++) if (ps[i].desk === 'sumai' && ((ps[i].for || {}).areas || []).indexOf(area) !== -1) return ps[i];
    if (CITY_HOUSING[area] && prog(CITY_HOUSING[area])) return prog(CITY_HOUSING[area]);
    var slug = PREF_SLUG[prefOf(area)];
    return slug && slug !== 'tokyo' ? prog(slug + '-kyoju-shien-kyogikai') || prog(slug + '-sumai-sodan') : null;
  }
  var LISTS = {
    heya: ['nerima-habataku', 'tokyo-kyojuhi-shien', '*jiritsu-start', '*jiritsu-shikin', 'mimoto-hosho', 'tokyo-sasaeru-jutaku', 'ur-chintai', 'jukyo-kakuho', 'jiritsu-enjo'],
    yachin: ['jukyo-kakuho', 'nerima-habataku', 'tokyo-kyojuhi-shien', '*jiritsu-shikin', 'seikatsu-hogo', 'seikatsu-fukushi'],
    okane: ['seikatsu-hogo', 'nerima-habataku', '*jiritsu-shikin', '*jiritsu-start', 'jukyo-kakuho', 'seikatsu-fukushi', 'nenkin-menjo'],
    shigoto: ['hellowork-wakamono', '*saposute', 'kyushokusha-shien', '*jiritsu-start', '*jiritsu-shikin'],
    konya: ['seikatsu-hogo', 'jiritsu-enjo', 'jukyo-kakuho']
  };
  // ward schemes decided by where you LEFT care, not where you live (the records' eligibleBy 'origin')
  var ORIGIN = { '13103': 'minato-jiritsu-shien', '13112': 'setagaya-fairstart', '13115': 'suginami-jiritsu-shitakukin', '13116': 'toshima-careleaver-money',
    '13118': 'arakawa-taishosha-shien', '13119': 'itabashi-careleaver', '13122': 'katsushika-careleaver' };
  var CARE_OF = { shisetsu: 'facility', satooya: 'foster' };
  function fits(p, s) {
    var f = p.for || {};
    if (!use(p, s.area)) return false;
    if (s.who === 'none' && f.careOnly) return false;
    if (CARE_OF[s.who] && f.careOnly && (f.care || []).length && f.care.indexOf(CARE_OF[s.who]) === -1) return false;
    var st = f.stages || [];
    if (!st.length) return true;
    return s.who === 'soon' ? st.indexOf('hs3') !== -1 : st.indexOf('left0') !== -1 || st.indexOf('left1') !== -1;
  }
  function pickPrograms(s) {
    var slug = PREF_SLUG[prefOf(s.area)] || '', out = [], seen = {};
    (LISTS[s.need] || []).forEach(function (id) {
      var p = id.charAt(0) === '*' ? (prog(slug + '-' + id.slice(1)) || prog(id.slice(1))) : prog(id);
      if (!p || seen[p.id] || !fits(p, s)) return;
      seen[p.id] = 1; out.push(p);
    });
    return out.slice(0, 5);
  }
  /* where THIS person applies for a program: { ja/en text or a record, phone } */
  function officeOf(p, s, life, housing) {
    var c = p.contact || {}, viaCare = /^(tokyo-kyojuhi-shien|mimoto-hosho)$/.test(p.id) || /jiritsu-(shikin|start)$/.test(p.id);
    if (viaCare) return { key: s.who === 'satooya' ? 'gd.of.satooya' : s.who === 'soon' ? 'gd.of.soon' : 'gd.of.shisetsu', phone: null, sub: c.phone ? { name: L(c.phoneLabel) || '', phone: c.phone } : null };
    if (p.id === 'seikatsu-hogo') return { key: 'gd.of.fukushi', vars: { area: areaName(s.area) }, phone: null };
    if (p.id === 'jiritsu-enjo') return { key: 'gd.of.jiso', phone: null };
    if (p.id === 'tokyo-sasaeru-jutaku' && housing) return { p: housing, phone: (housing.contact || {}).phone };
    if ((p.id === 'jukyo-kakuho') && life) return { p: life, phone: (life.contact || {}).phone };
    if (c.phone) return { text: L(c.phoneLabel) || L(p.where) || L(p.name), phone: c.phone };
    return { text: L(p.where) || '', phone: null };
  }
  function groups(area) {
    if (prefOf(area) !== '13') return [];
    var a = areaOf(area) || {}, w = 'FECIL';
    return (SM.data.hojin || []).map(function (h, i) {
      var near = h.areas.indexOf(area) !== -1 ? 2 : h.areas.indexOf('23ku') !== -1 && a.group === '23ku' ? 1 : h.areas.indexOf('13') !== -1 && a.group !== 'islands' ? 0 : -1;
      var n = 0; for (var k = 0; k < w.length; k++) if ((h.does || '').indexOf(w.charAt(k)) !== -1) n++;
      return { h: h, near: near, n: n + (h.care ? 10 : 0), i: i };
    }).filter(function (x) { return x.near >= 0; }).sort(function (x, y) { return y.near - x.near || y.n - x.n || x.i - y.i; });
  }
  function people(s) {
    var out = [];
    (SM.data.programs || []).forEach(function (p) {
      if ((p.cat || [])[0] === 'consult' && (p.for || {}).careOnly && p.basis === 'local' && use(p, s.area) === 'city') out.push(p);
    });
    ['b4s-line-soudan', 'yogo-kyoten'].forEach(function (id) { var p = prog(id); if (p) out.push(p); });
    return out.slice(0, 3);
  }
  function answer(s) {
    s = clean(s);
    if (!s.area) return null;
    var life = lifeDesk(s.area), housing = housingDesk(s.area), main = life, alt = null, altKind = '';
    if (s.need === 'heya' && housing) {
      if (housing.deskOpen === false) { alt = housing; altKind = 'narrow'; }
      else { main = housing; alt = life; altKind = 'life'; }
    } else if (s.need === 'konya') {
      var net = prefOf(s.area) === '13' ? prog('tokyo-challenge-net') : null;
      if (net) { main = net; alt = life; altKind = 'life'; }
    }
    var ps = pickPrograms(s).map(function (p) { return { p: p, office: officeOf(p, s, life, housing) }; });
    var op = s.from && ORIGIN[s.from] ? prog(ORIGIN[s.from]) : null;
    return { s: s, main: main, alt: alt, altKind: altKind, life: life, housing: housing, programs: ps, origin: op,
      asksOrigin: s.who !== 'none' && prefOf(s.area) === '13' && s.need !== 'konya',
      groups: s.need === 'heya' ? groups(s.area) : [], people: s.need === 'heya' ? [] : people(s) };
  }

  // one row to the guide, with what is already known filled in (o.need: the need to open on)
  function row(o) {
    o = o || {};
    var s = o.s ? clean(o.s) : start(); if (o.need) s.need = o.need;
    return '<a class="gd-row" href="' + esc(href(s)) + '" data-press><span class="gd-row-t">' + esc(s.area ? t('gd.row', { area: areaName(s.area) }) : t('gd.rowAny')) + '</span>' +
      '<span class="gd-row-s">' + esc(t('gd.rowSub')) + '</span>' + (SM.ui && SM.ui.arrow ? SM.ui.arrow() : '') + '</a>';
  }

  /* fromText(words) → { area, need } for きく: a 区市町村 named in the words (or the one already answered) and the
     trouble they describe; null when either is missing, so the row shows only when it can open on an answer */
  var WORDS = [['konya', /今夜|泊ま|寝る(場所|ところ)|ネットカフェ|tonight/i], ['yachin', /家賃|やちん|\brent\b/i], ['heya', /部屋|アパート|住まい|住む|引っ?越|ひっこし|賃貸|保証人|apartment|\broom\b/i],
    ['shigoto', /仕事|就職|バイト|はたら|働|\b(job|work)\b/i], ['okane', /生活費|お金|おかね|食費|money/i]];
  function fromText(q) {
    q = String(q || '');
    var a0 = start(), area = '', need = '', named = '';
    ((SM.data && SM.data.areas) || []).forEach(function (a) { if (!a.parent && a.name.length > named.length && q.indexOf(a.name) !== -1) { named = a.name; area = a.code; } });
    for (var i = 0; i < WORDS.length && !need; i++) if (WORDS[i][1].test(q)) need = WORDS[i][0];
    if (!area && need) { var mine = cleanArea(((SM.state && SM.state.answers) || {}).area); area = mine; }
    return area ? { who: a0.who, area: area, need: need || 'heya' } : null;
  }

  SM.guide = { fromText: fromText, row: row, WHO: WHO, NEED: NEED, ORIGIN: ORIGIN, clean: clean, start: start, keep: keep, href: href, pick: pick, read: read, answer: answer, areaName: areaName };
})();
