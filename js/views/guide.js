/* 巣立ちマップ v11 — js/views/guide.js (GUIDE): 「だれが・どこで・なにに困っているか」→ この区の窓口と制度
   #/guide · #/guide/<who>/<area>/<need>[?from=<area>]      (choices and rules: js/guide.js, SM.guide)

   Top: the sentence with three selects. Under it, one route in the order to act:
     1 まず、ここに電話   ONE desk: name, number, hours, floor, map, the sentence to say, and its real target
     2 使える制度         at most 5: what you get, and where THIS person applies (いた施設の職員 / the ward's desk …);
                          then いた施設の区 — the ward schemes that depend on where you left care, not where you live
     3 手伝ってくれる団体   部屋さがし: 居住支援法人 whose official list says they accept 施設退所者, nearest first;
                          other needs: people who go with you (拠点, LINE相談)
   A change repaints the answer in place (SM.replaceHash: the address can be shared, nothing is routed).
   Desktop ≥1100: the sentence stays in a left column, the route fills the right.
   Motion: the line draws down, the numbers stamp in, the desk's number rises. Reduced motion: a short fade. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.views = SM.views || {};
  var G = SM.guide;
  function t(k, v) { return SM.t ? SM.t(k, v) : k; }
  function L(o) { return SM.L ? SM.L(o) : (o && o.ja) || o || ''; }
  function esc(s) { return SM.esc ? SM.esc(s) : String(s == null ? '' : s); }
  function ic(n) { return SM.icon ? SM.icon(n) : ''; }
  function en() { try { return SM.lang() === 'en'; } catch (e) { return false; } }
  function tel(n) { return 'tel:' + String(n).replace(/[^\d+#*]/g, '').replace(/#/g, '%23'); }
  function reduced() { try { return !SM.motion || SM.motion.reduced(); } catch (e) { return true; } }

  SM.strings({
    'gv.title': { ja: '区の窓口と制度', en: 'Your local desk' },
    'gv.h1': { ja: 'どの制度を、どの窓口で？', en: 'Which support, at which desk?' },
    'gv.pick': { ja: 'えらぶと、答えが変わります。', en: 'Change any of the three to update the answer.' },
    'gv.ans': { ja: '{area}で「{need}」', en: '{area}: {need}' },
    'gv.noarea': { ja: '住んでいる区か市をえらんでください', en: 'Choose the city you live in' },
    'gv.noareaB': { ja: '最初に電話する窓口が、1つ出ます。', en: 'You will see the one desk to call first.' },
    'gv.st1': { ja: 'まず、ここに電話', en: 'Call here first' },
    'gv.st1web': { ja: 'まず、ここで窓口をさがす', en: 'Find your desk here first' },
    'gv.st2': { ja: '使える制度', en: 'Support you can use' },
    'gv.st3': { ja: '部屋さがしを手伝う団体', en: 'Groups that help you find a room' },
    'gv.st3p': { ja: 'いっしょに動いてくれる人', en: 'People who will go with you' },
    'gv.hours': { ja: '時間', en: 'Hours' },
    'gv.place': { ja: '場所', en: 'Place' },
    'gv.target': { ja: '対象', en: 'For' },
    'gv.say': { ja: 'こう言う', en: 'What to say' },
    'gv.map': { ja: '地図', en: 'Map' },
    'gv.more': { ja: 'くわしく', en: 'Details' },
    'gv.call': { ja: '電話する', en: 'Call' },
    'gv.noTel': { ja: '窓口は住んでいる場所で分かれます。', en: 'The office depends on your address.' },
    'gv.openPage': { ja: '窓口の一覧を見る', en: 'See the offices' },
    'gv.alt.life': { ja: 'うまくいかないとき', en: 'If that does not work' },
    'gv.alt.narrow': { ja: '部屋さがし専門の窓口もあります', en: 'There is also a housing desk' },
    'gv.alt.narrowB': { ja: '公式の対象は「{who}」。使えるかは電話で聞きます。', en: 'Its official target is “{who}”. Call to ask whether you can use it.' },
    'gv.u18': { ja: '18歳になっていない人は、189（24時間・無料）へ。', en: 'Under 18? Call 189 (24 hours, free).' },
    'gv.at': { ja: '相談先', en: 'Ask' },
    'gv.origin.h': { ja: 'いた施設・里親家庭は、どこの区？', en: 'Which ward was your home in?' },
    'gv.origin.b': { ja: '今住む区ではなく、いた区で決まるお金があります。', en: 'Some money depends on the ward you left, not where you live now.' },
    'gv.origin.pick': { ja: 'いた区をえらぶ', en: 'Choose the ward' },
    'gv.origin.other': { ja: 'ほかの区・市', en: 'Another place' },
    'gv.origin.no': { ja: 'この区市だけの制度は、まだ確かめられていません。いた施設の職員に聞いてみてください。', en: 'We have not confirmed a scheme there yet. Ask the staff of the home you left.' },
    'gv.g.note': { ja: '「児童養護施設を出た人」を受け入れる団体です。費用は先に聞きます。', en: 'These groups accept people who left children’s homes. Ask about fees first.' },
    'gv.g.noteNone': { ja: '東京都が指定した団体です。使えるか、費用はいくらかを先に聞きます。', en: 'Designated by Tokyo. Ask first whether you can use them, and what it costs.' },
    'gv.g.near': { ja: '{area}で活動', en: 'Works in {area}' },
    'gv.g.more': { ja: 'ほか{n}団体', en: '{n} more groups' },
    'gv.g.ask': { ja: 'できることは電話で確認', en: 'Call to ask what they do' },
    'gv.d.care': { ja: '施設を出た人のための団体', en: 'made for care leavers' },
    'gv.d.C': { ja: '見学や契約についてくる', en: 'comes to viewings and signing' },
    'gv.d.E': { ja: '緊急連絡先になる', en: 'emergency contact' },
    'gv.d.F': { ja: '家賃の保証', en: 'rent guarantee' },
    'gv.d.G': { ja: '団体が借りた部屋に入れる', en: 'rooms they rent out' },
    'gv.d.I': { ja: '引っ越しの手伝い', en: 'help moving' },
    'gv.d.L': { ja: '生活の手伝い', en: 'daily-life help' },
    'gv.d.P': { ja: '仕事さがし', en: 'job support' },
    'gv.d.B': { ja: '部屋や不動産屋の紹介', en: 'finds rooms and agents' },
    'gv.share': { ja: 'この答えを送る', en: 'Send this answer' },
    'gv.shareD': { ja: '職員や支援者にも、同じ画面が開きます。', en: 'Staff or supporters will see the same page.' },
    'gv.copied': { ja: 'リンクをコピーしました', en: 'Link copied' },
    'gv.src': { ja: '窓口の情報：{org}（{date}に確認）', en: 'Desk information: {org} (checked {date})' },
    'gv.sr': { ja: '{area}の答えに変わりました。最初の窓口は{desk}です。', en: 'Updated for {area}. First desk: {desk}.' },
    'gd.of.shisetsu': { ja: 'いた施設の職員', en: 'Staff at the home you left' },
    'gd.of.satooya': { ja: '里親か、児童相談所の担当の人', en: 'Your foster parent or child guidance worker' },
    'gd.of.soon': { ja: '今いる施設の職員・里親', en: 'Staff or foster parent where you live now' },
    'gd.of.fukushi': { ja: '{area}の福祉事務所（生活保護の担当）', en: 'Welfare office of {area}' },
    'gd.of.jiso': { ja: '児童相談所（189）', en: 'Child guidance center (189)' },
    // what to say: who + need
    'gv.w.shisetsu': { ja: '児童養護施設を出て、ひとりで暮らしています。', en: 'I left a children’s home and live on my own.' },
    'gv.w.satooya': { ja: '里親家庭を出て、ひとりで暮らしています。', en: 'I left foster care and live on my own.' },
    'gv.w.soon': { ja: 'もうすぐ、施設（里親家庭）を出ます。', en: 'I will leave my children’s home (foster home) soon.' },
    'gv.w.none': { ja: '親や家族を頼れません。', en: 'I can’t rely on my family.' },
    'gv.n.heya': { ja: '部屋をさがしています。相談できますか？', en: 'I am looking for a room. Can I talk to you about it?' },
    'gv.n.yachin': { ja: '家賃がはらえません。「住居確保給付金」は使えますか？', en: 'I can’t pay my rent. Can I use the housing security benefit (住居確保給付金)?' },
    'gv.n.okane': { ja: '生活費がたりません。使える制度を教えてください。', en: 'I don’t have enough to live on. What support can I use?' },
    'gv.n.shigoto': { ja: '仕事をさがしています。相談できますか？', en: 'I am looking for a job. Can you help?' },
    'gv.n.konya': { ja: '今夜、泊まる場所がありません。', en: 'I have nowhere to sleep tonight.' }
  });

  var st = null;      // the choices on screen

  function readRoute() {
    var r = SM.route || {}, a = r.args || [], q = r.query || {};
    if (!a.length) return G.start();
    return G.clean({ who: a[0], area: a[1], need: a[2], from: q.from });
  }

  /* ---------------------------------------------------------------- parts */
  function station(n, title, inner, i) {
    return '<li class="gv-st" style="--i:' + i + '"><span class="gv-no" aria-hidden="true"><span class="num">' + n + '</span></span>' +
      '<section class="gv-b" aria-labelledby="gv-h' + n + '"><h2 class="gv-h" id="gv-h' + n + '">' + esc(title) + '</h2>' + inner + '</section></li>';
  }
  function row(k, html) { return html ? '<div class="gv-kv"><dt>' + esc(t(k)) + '</dt><dd>' + html + '</dd></div>' : ''; }
  function mapHref(p, area) { return (p.locations || []).length ? '#/map/' + encodeURIComponent(p.locations[0].area || area) + '/' + encodeURIComponent(p.id + '~0') : ''; }
  function pHref(p) { return '#/p/' + encodeURIComponent(p.id); }

  function desk(A) {
    var p = A.main, c = p.contact || {}, s = A.s, loc = (p.locations || [])[0], mh = mapHref(p, s.area);
    var page = c.web || (p.source || {}).url;
    var facts = row('gv.hours', c.hours ? esc(L(c.hours)) : '') +
      row('gv.place', loc ? '<span>' + esc(p.desk === 'sumai' ? L(p.where) : L(loc.name)) + '</span>' + (mh ? ' <a class="gv-in" href="' + esc(mh) + '">' + esc(t('gv.map')) + '</a>' : '') : L(p.where) && c.phone ? esc(L(p.where)) : '') +
      (p.desk === 'sumai' ? row('gv.target', esc(L(p.who).replace(/。$/, ''))) : '');
    var num = c.phone ? '<a class="gv-tel" href="' + esc(tel(c.phone)) + '" data-press aria-label="' + esc(t('gv.call') + ' ' + L(p.name) + ' ' + c.phone) + '">' +
        '<span class="gv-tel-n" data-noruby>' + esc(c.phone) + '</span><span class="gv-tel-c">' + ic('phone') + esc(t('gv.call')) + '</span></a>' :
      '<p class="gv-note">' + esc(t('gv.noTel')) + '</p>' + (page ? '<a class="btn btn-primary gv-page" href="' + esc(page) + '" target="_blank" rel="noopener"><span>' + esc(t('gv.openPage')) + '</span>' + ic('external') + '<span class="sr-only">' + esc(t('core.newtab')) + '</span></a>' : '');
    var note = p.desk === 'sumai' && p.caution ? '<p class="gv-note">' + esc(L(p.caution)) + '</p>' : '';
    var say = '<div class="gv-say"><p class="gv-say-k">' + esc(t('gv.say')) + '</p><p class="gv-say-t">' + (en() ? '' : '「') + esc(t('gv.w.' + s.who)) + esc((en() ? ' ' : '') + t('gv.n.' + s.need)) + (en() ? '' : '」') + '</p></div>';
    var alt = '';
    if (A.alt) {
      var ac = A.alt.contact || {};
      alt = '<div class="gv-alt"><p class="gv-alt-k">' + esc(t('gv.alt.' + A.altKind)) + '</p>' +
        '<p class="gv-alt-t"><a class="gv-in" href="' + esc(pHref(A.alt)) + '">' + esc(L(A.alt.name)) + '</a>' +
        (ac.phone ? '<a class="gv-in gv-num" href="' + esc(tel(ac.phone)) + '" data-noruby>' + esc(ac.phone) + '</a>' : '') + '</p>' +
        (A.altKind === 'narrow' ? '<p class="gv-note">' + esc(t('gv.alt.narrowB', { who: L(A.alt.who).replace(/。$/, '') })) + '</p>' : '') + '</div>';
    }
    return '<div class="gv-desk"><h3 class="gv-name"><a href="' + esc(pHref(p)) + '">' + esc(L(p.name)) + '</a></h3>' + num +
      (facts ? '<dl class="gv-dl">' + facts + '</dl>' : '') + note + say +
      (s.need === 'konya' ? '<p class="gv-note"><b>' + esc(t('gv.u18')) + '</b></p>' : '') + '</div>' + alt;
  }

  function office(o) {
    if (!o) return '';
    var name = o.p ? '<a class="gv-in" href="' + esc(pHref(o.p)) + '">' + esc(L(o.p.name)) + '</a>' : '<span>' + esc(o.key ? t(o.key, o.vars) : o.text) + '</span>';
    var ph = o.phone ? '<a class="gv-in gv-num" href="' + esc(tel(o.phone)) + '" data-noruby>' + esc(o.phone) + '</a>' : '';
    return '<p class="gv-at"><span class="gv-at-k">' + esc(t('gv.at')) + '</span><span class="gv-at-v">' + name + ph + '</span></p>';
  }
  function shortName(p) { return L(p.name).replace(/（[^）]*）\s*$/, ''); }
  function program(x) {
    var p = x.p, amt = L(p.amount) ? SM.ui.amountClause(L(p.amount)) : null, cat = (p.cat || [])[0];
    return '<li class="gv-p">' + SM.ui.catIcon(cat, 'sm') + '<div class="gv-p-b"><h3 class="gv-p-t"><a href="' + esc(pHref(p)) + '">' + esc(shortName(p)) + '</a></h3>' +
      (amt && amt.text ? '<p class="gv-p-a">' + SM.ui.amountHtml(amt.text) + '</p>' : '<p class="gv-p-h">' + esc(SM.ui.factSplit(L(p.summary)).head) + '</p>') +
      SM.ui.factTags(p, { max: 2 }) + office(x.office) + '</div></li>';
  }
  function origin(A) {
    if (!A.asksOrigin) return '';
    var from = A.s.from, codes = Object.keys(G.ORIGIN);
    var opts = '<option value="">' + esc(t('gv.origin.pick')) + '</option>' +
      ((SM.data && SM.data.areas) || []).filter(function (a) { return a.pref === '13' && (a.group === '23ku' || a.group === 'tama'); }).map(function (a) {
        return '<option value="' + a.code + '"' + (a.code === from ? ' selected' : '') + '>' + esc(en() ? a.en : a.name) + '</option>';
      }).join('');
    var res = !from ? '' : A.origin ? '<ul class="gv-ps is-origin" role="list">' + program({ p: A.origin, office: { text: L((A.origin.contact || {}).phoneLabel) || L(A.origin.where), phone: (A.origin.contact || {}).phone } }) + '</ul>' :
      '<p class="gv-note">' + esc(t('gv.origin.no')) + '</p>';
    return '<div class="gv-origin" data-n="' + codes.length + '"><label class="gv-origin-k" for="gv-from">' + esc(t('gv.origin.h')) + '</label>' +
      '<p class="gv-note">' + esc(t('gv.origin.b')) + '</p>' +
      '<select class="gd-sel' + (from ? '' : ' is-empty') + '" id="gv-from" data-gd="from" autocomplete="off">' + opts + '</select><div id="gv-from-out">' + res + '</div></div>';
  }
  var DO = ['C', 'E', 'F', 'G', 'I', 'L', 'P', 'B'];
  function group(x, area) {
    var h = x.h, does = DO.filter(function (k) { return (h.does || '').indexOf(k) !== -1; }).slice(0, 4).map(function (k) { return t('gv.d.' + k); });
    if (h.care) does.unshift(t('gv.d.care'));
    return '<li class="gv-g"><div class="gv-g-b"><h3 class="gv-g-t">' + esc(en() ? h.en : h.name) + '</h3>' +
      '<p class="gv-g-d">' + (x.near === 2 ? '<b>' + esc(t('gv.g.near', { area: G.areaName(area) })) + '</b>' : '') + (does.length ? does.map(function (d) { return '<span>' + esc(d) + '</span>'; }).join('') : '<span>' + esc(t('gv.g.ask')) + '</span>') + '</p></div>' +
      '<a class="gv-g-n" href="' + esc(tel(h.phone)) + '" data-press aria-label="' + esc(t('gv.call') + ' ' + (en() ? h.en : h.name) + ' ' + h.phone) + '">' + ic('phone') + '<span data-noruby>' + esc(h.phone) + '</span></a></li>';
  }
  function third(A) {
    var s = A.s;
    if (A.groups.length) {
      var first = A.groups.slice(0, 4), rest = A.groups.slice(4);
      var ul = function (a) { return '<ul class="gv-gs" role="list">' + a.map(function (x) { return group(x, s.area); }).join('') + '</ul>'; };
      return { h: t('gv.st3'), html: '<p class="gv-note">' + esc(t(s.who === 'none' ? 'gv.g.noteNone' : 'gv.g.note')) + '</p>' + ul(first) +
        (rest.length ? '<details class="disclose gv-more"><summary>' + esc(t('gv.g.more', { n: rest.length })) + '</summary>' + ul(rest) + '</details>' : '') };
    }
    var list = A.people;
    if (s.need === 'heya') {
      var slug = { '08': 'ibaraki', '09': 'tochigi', '10': 'gunma', '11': 'saitama', '12': 'chiba', '14': 'kanagawa' }[s.area.slice(0, 2)];
      list = [slug && SM.program(slug + '-kyoju-shien-hojin'), SM.program('b4s-line-soudan')].filter(Boolean);
    }
    return { h: t(s.need === 'heya' ? 'gv.st3' : 'gv.st3p'), html: '<div class="list">' + list.map(function (p) {
      var c = p.contact || {};
      return SM.ui.listItem({ title: L(p.name), sub: c.phone ? c.phone + (c.line ? (en() ? ' · LINE' : '・LINE') : '') : L(p.hook), href: pHref(p), cat: (p.cat || [])[0], vt: false });
    }).join('') + '</div>' };
  }

  function answerHtml(s) {
    var A = G.answer(s);
    if (!A || !A.main) return '<div class="gv-empty"><p class="gv-empty-t">' + esc(t('gv.noarea')) + '</p><p class="gv-note">' + esc(t('gv.noareaB')) + '</p></div>';
    var x = third(A), src = A.main.source || {}, date = '';
    try { date = SM.fmtDate ? SM.fmtDate(src.checked) : src.checked; } catch (e) { date = src.checked; }
    return '<h2 class="gv-ans" id="gv-ans">' + esc(t('gv.ans', { area: G.areaName(s.area), need: t('gd.need.' + s.need) })) + '</h2>' +
      '<div class="gv-route"><span class="gv-ln" aria-hidden="true"></span><ol class="gv-sts" role="list">' +
        station(1, t((A.main.contact || {}).phone ? 'gv.st1' : 'gv.st1web'), desk(A), 0) +
        station(2, t('gv.st2'), '<ul class="gv-ps" role="list">' + A.programs.map(program).join('') + '</ul>' + origin(A), 1) +
        station(3, x.h, x.html, 2) + '</ol></div>' +
      '<div class="gv-foot"><p class="gv-src">' + esc(t('gv.src', { org: src.org || '', date: date })) + '</p>' +
        '<button type="button" class="btn btn-secondary gv-share is-narrow" data-act="guide-share"><span>' + esc(t('gv.share')) + '</span>' + SM.ui.arrow() + '</button></div>';
  }

  /* ---------------------------------------------------------------- paint + motion */
  function animate(out) {
    var m = SM.motion;
    if (!m || !m.animate) return;
    if (reduced()) { m.animate(out, [{ opacity: 0 }, { opacity: 1 }], { duration: 180, key: 'fade' }); return; }
    var go = function (el, kf, o) { if (el) try { m.animate(el, kf, o); } catch (e) { } };
    go(out.querySelector('.gv-ans'), [{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(0.25,1,0.5,1)', key: 'in' });
    go(out.querySelector('.gv-ln'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 760, easing: 'cubic-bezier(0.5,0,0.15,1)', key: 'draw' });
    Array.prototype.forEach.call(out.querySelectorAll('.gv-st'), function (li, i) {
      go(li.querySelector('.gv-no'), [{ opacity: 0, transform: 'scale(1.5)' }, { opacity: 1, transform: 'none' }], { spring: 'stamp', delay: 80 + i * 110, key: 'stamp' });
      go(li.querySelector('.gv-b'), [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { spring: 'rise', delay: 120 + i * 110, key: 'rise' });
    });
  }
  function paint(quiet) {
    var out = document.getElementById('gv-out');
    if (!out) return;
    out.innerHTML = answerHtml(st);
    try { if (SM.applyRuby) SM.applyRuby(out); } catch (e) { }
    out.classList.toggle('is-none', !st.area);
    if (!quiet) animate(out);
    var A = st.area ? G.answer(st) : null, sr = document.getElementById('gv-sr');
    if (sr && A && A.main) sr.textContent = t('gv.sr', { area: G.areaName(st.area), desk: L(A.main.name) });
  }
  function onChange(e) {
    var el = e.target;
    if (!el || !el.getAttribute || !el.getAttribute('data-gd')) return;
    var from = st.from, k = el.getAttribute('data-gd'), root = document.querySelector('.gv');
    if (!root) return;
    if (k === 'from') from = el.value;
    st = G.read(root.querySelector('.gd-pick')); st.from = from; st = G.clean(st);
    G.keep(st);
    if (SM.replaceHash) SM.replaceHash(G.href(st));
    el.classList.toggle('is-empty', !el.value);
    paint(k === 'from');
    if (k === 'from') {
      var s2 = document.getElementById('gv-from'), r = document.getElementById('gv-from-out');
      if (s2) try { s2.focus({ preventScroll: true }); } catch (x) { }
      if (r && r.firstChild && SM.motion && SM.motion.animate) SM.motion.animate(r, [{ opacity: 0, transform: reduced() ? 'none' : 'translateY(14px)' }, { opacity: 1, transform: 'none' }], reduced() ? { duration: 180, key: 'in' } : { spring: 'rise', key: 'in' });
    }
  }
  SM.on('guide-share', function () {
    var url = location.origin + location.pathname + G.href(st || G.start());
    var copy = function () { SM.copy(url, t('gv.copied')); };
    if (navigator.share && window.matchMedia && matchMedia('(pointer: coarse)').matches) {
      navigator.share({ title: t('gv.title'), url: url }).catch(function (e) { if (e && e.name !== 'AbortError') copy(); });
    } else copy();
  });

  SM.views.guide = {
    tab: 'find',
    title: function () { return t('gv.title'); },
    back: '#/find',
    render: function () {
      st = readRoute();
      return '<div class="gv wide-layout">' +
        '<div class="gv-side"><h1 class="gv-h1" tabindex="-1">' + esc(t('gv.h1')) + '</h1>' + G.pick(st, { id: 'gv' }) +
          '<p class="gv-hint">' + esc(t('gv.pick')) + '</p>' +
          '<div class="gv-send"><button type="button" class="btn btn-secondary gv-share" data-act="guide-share"><span>' + esc(t('gv.share')) + '</span>' + SM.ui.arrow() + '</button><p class="gv-note">' + esc(t('gv.shareD')) + '</p></div></div>' +
        '<div class="gv-out' + (st.area ? '' : ' is-none') + '" id="gv-out">' + answerHtml(st) + '</div>' +
        '<p class="sr-only" role="status" id="gv-sr"></p></div>';
    },
    mount: function (main) {
      var root = main && main.querySelector('.gv');
      if (!root) return;
      root.addEventListener('change', onChange);
      if (!(SM.route && SM.route.instant)) animate(document.getElementById('gv-out'));
    }
  };
})();
