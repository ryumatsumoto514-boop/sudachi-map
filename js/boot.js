/* 巣立ちマップ v5 — shell & boot (ENGINE)
 * Paints the app shell (patching the static HTML in place: nothing pops), registers built-in acts (go, save,
 * copy, sheet-close, sos, exit, settings, back), the SOS + settings sheets, keyboard handling, and starts the
 * router. Save = stamp → flight to やること → badge roll → undo toast (MOTION-SPEC §4.1). Loaded before launch.js. */
(function () {
  'use strict';
  var SM = window.SM;
  var esc = SM.esc, t = SM.t, ic = SM._ic;

  /* v7 (SYSTEM): the programs come from five data files (国・東京都・都内の区市町村・関東南部・関東北部). A file that
     failed to load just adds nothing; a record without an id or a Japanese name, or a second record with an id
     already listed, is set aside here (in place: views hold the same array), so no view meets a broken row. */
  (function () {
    var ps = SM.data && SM.data.programs;
    if (!Array.isArray(ps)) return;
    var seen = {}, out = [], bad = [];
    ps.forEach(function (p) {
      var ok = p && typeof p.id === 'string' && p.id && !seen[p.id] && p.name && (typeof p.name === 'string' || p.name.vi || p.name.en);
      if (!ok) { bad.push(p && p.id); return; }
      seen[p.id] = 1;
      if (!p.for || typeof p.for !== 'object') p.for = {};
      if (!Array.isArray(p.cat) || !p.cat.length) p.cat = ['procedures'];
      out.push(p);
    });
    if (bad.length) {
      ps.length = 0;
      Array.prototype.push.apply(ps, out);
      if (SM.dev) { try { console.warn('[SM] set aside ' + bad.length + ' program record(s): ' + bad.join(', ')); } catch (e) { } }
    }
  })();

  /* ------------------------------------------------------------------ strings */
  SM.strings({
    'shell.brand': { en: 'Leaving the Nest Map', vi: 'Bản đồ Rời Tổ' },
    'shell.short': { en: 'Leaving the Nest', vi: 'Rời Tổ' },
    'shell.docTitle': { en: 'Leaving the Nest Map | Support for young people leaving care in Vietnam', vi: 'Bản đồ Rời Tổ | Hỗ trợ cho bạn trẻ rời trung tâm, mái ấm, gia đình nhận nuôi' },
    'shell.skip': { en: 'Skip to content', vi: 'Đến nội dung chính' },
    'shell.exit': { en: 'Quick exit', vi: 'Thoát nhanh' },
    'shell.exitHint': { en: 'Switch to a weather search at once (or press Esc twice)', vi: 'Chuyển ngay sang trang tìm thời tiết (hoặc nhấn Esc hai lần)' },
    'shell.sos': { en: 'SOS', vi: 'Khẩn cấp' },
    'shell.sosLabel': { en: 'SOS — emergency numbers', vi: 'Khẩn cấp — số điện thoại cần gọi ngay' },
    'shell.settings': { en: 'Settings', vi: 'Cài đặt' },
    'shell.lang': { en: 'Language', vi: 'Ngôn ngữ' },
    'shell.nav': { en: 'Main', vi: 'Điều hướng chính' },
    'tab.home': { en: 'Home', vi: 'Trang chủ' },
    'tab.find': { en: 'Find', vi: 'Tìm' },
    'tab.ask': { en: 'Ask', vi: 'Hỏi' },
    'tab.map': { en: 'Map', vi: 'Bản đồ' },
    'tab.plan': { en: 'To-do', vi: 'Việc cần làm' },
    'tab.planCount': { en: 'To-do ({n} saved)', vi: 'Việc cần làm (đã lưu {n})' },
    'tab.learn': { en: 'Learn', vi: 'Học' },
    'tab.learnSub': { en: 'Money basics', vi: 'Tiền bạc cơ bản' },

    'sos.title': { en: 'Someone to talk to, now', vi: 'Cần người giúp ngay' },
    'sos.lead': { en: 'Tap a number to call. You don’t have to give your name.', vi: 'Chạm vào số để gọi. Bạn không cần nói tên.' },
    'sos.free': { en: 'Free', vi: 'Miễn phí' },
    'sos.paid': { en: 'Normal call charge', vi: 'Có tính cước' },
    'sos.copy': { en: 'Copy number for {name}', vi: 'Sao chép số của {name}' },
    'sos.copied': { en: 'Number copied', vi: 'Đã sao chép số' },
    'sos.zalo': { en: 'Zalo', vi: 'Zalo' },
    'sos.web': { en: 'Website', vi: 'Trang web' },
    'sos.chat': { en: 'Chat', vi: 'Nhắn tin' },
    'sos.chatTitle': { en: 'If calling feels too hard', vi: 'Nếu gọi điện khó quá' },
    'sos.chatBody': { en: 'Some places let you write instead — by Zalo, Facebook or chat.', vi: 'Một số nơi cho bạn nhắn tin thay vì gọi — qua Zalo, Facebook hoặc chat.' },
    'sos.chatBtn': { en: 'Places you can message', vi: 'Những nơi bạn có thể nhắn tin' },
    'sos.homeBtn': { en: 'Nowhere to stay tonight? Housing help', vi: 'Tối nay không có chỗ ở? Xem hỗ trợ nhà ở' },
    'sos.checked': { en: 'Numbers checked on official pages, {date}', vi: 'Các số được kiểm tra trên trang chính thức ngày {date}' },
    'sos.none': { en: 'The list of numbers could not be loaded. In danger, call 113 (police) or 115 (ambulance). For children: 111.', vi: 'Không tải được danh sách số. Khi gặp nguy hiểm, gọi 113 (công an) hoặc 115 (cấp cứu). Trẻ em cần giúp đỡ: gọi 111.' },
    // short names of the universal numbers (other views may use them; the full list is SM.data.sos)
    'sos.111': { en: 'Child protection hotline', vi: 'Tổng đài bảo vệ trẻ em' },
    'sos.113': { en: 'Police', vi: 'Công an' },
    'sos.114': { en: 'Fire and rescue', vi: 'Cứu hỏa, cứu nạn' },
    'sos.115': { en: 'Ambulance', vi: 'Cấp cứu' },

    'set.title': { en: 'Settings', vi: 'Cài đặt' },
    'set.gView': { en: 'Display', vi: 'Hiển thị' },
    'set.lang': { en: 'Language', vi: 'Ngôn ngữ' },
    'set.langd': { en: 'Tiếng Việt or English', vi: 'Tiếng Việt hoặc tiếng Anh' },
    'set.big': { en: 'Larger text', vi: 'Chữ to hơn' },
    'set.bigd': { en: 'Bigger text everywhere', vi: 'Phóng to chữ trên mọi trang' },
    'set.dark': { en: 'Dark screen', vi: 'Màn hình tối' },
    'set.darkd': { en: 'Dark background (light by default)', vi: 'Nền tối (bình thường là nền sáng)' },
    'set.motion': { en: 'Reduce motion', vi: 'Giảm chuyển động' },
    'set.motiond': { en: 'No movement; screens simply fade', vi: 'Không có hiệu ứng chuyển động, chỉ mờ dần' },
    'set.gSup': { en: 'For supporters', vi: 'Dành cho người hỗ trợ' },
    'set.sup': { en: 'Show supporter notes', vi: 'Hiện ghi chú cho người hỗ trợ' },
    'set.supd': { en: 'Legal details for staff, carers, teachers and social workers', vi: 'Chi tiết pháp lý cho cô chú ở trung tâm, người chăm sóc, thầy cô, cán bộ xã hội' },
    'set.gPriv': { en: 'Data on this device', vi: 'Dữ liệu trên máy này' },
    'set.priv': { en: 'No name, no login. Your answers and saved items stay on this device only. Nothing you type is sent anywhere.', vi: 'Không cần tên, không cần đăng nhập. Câu trả lời và mục đã lưu chỉ nằm trên máy này. Những gì bạn nhập không được gửi đi đâu cả.' },
    'set.noStore': { en: 'This browser can’t keep data. It’s gone when you close the page.', vi: 'Trình duyệt này không giữ được dữ liệu. Đóng trang là mất.' },
    'set.erase': { en: 'Erase everything on this device', vi: 'Xóa hết dữ liệu trên máy này' },
    'set.eraseNote': { en: 'On a shared phone or computer, erase when you’re done.', vi: 'Nếu dùng chung điện thoại hay máy tính, hãy xóa khi dùng xong.' },
    'set.about': { en: 'About, sources & privacy', vi: 'Giới thiệu, nguồn thông tin và quyền riêng tư' },
    'set.learn': { en: 'Learn — money basics', vi: 'Học — tiền bạc cơ bản' },
    'set.gMore': { en: 'More', vi: 'Thêm' },
    'set.version': { en: 'Version {v} · Info checked {d}', vi: 'Phiên bản {v} · Thông tin kiểm tra ngày {d}' },
    'set.confirmTitle': { en: 'Erase everything?', vi: 'Xóa hết thật không?' },
    'set.confirmBody': { en: 'Your answers, saved items, checks, dates and lesson progress will be removed. This can’t be undone.', vi: 'Câu trả lời, mục đã lưu, dấu đã làm, ngày tháng và bài học đã xong sẽ bị xóa. Không thể khôi phục.' },
    'set.confirmYes': { en: 'Erase all', vi: 'Xóa hết' },
    'set.confirmNo': { en: 'Cancel', vi: 'Thôi' },
    'set.erased': { en: 'Everything was erased', vi: 'Đã xóa hết dữ liệu' },
    'set.on': { en: 'On', vi: 'Bật' },
    'set.off': { en: 'Off', vi: 'Tắt' }
  });

  /* ------------------------------------------------------------------ shell */
  // S16: the tab list lives in core.js (SM.tabs), where the router also reads it
  var TABS = SM.tabs;

  // まなぶ exists when its view is loaded or can be loaded on first use (index.html window.__smLazy)
  function hasLearn() { return !!(SM.views.learn || (SM.lazy && SM.lazy.learn)); }
  function brandHtml() {
    var mark = SM.brand && typeof SM.brand.lockup === 'function' ? SM.brand.lockup({ label: false }) : ic('logo');
    return '<a class="brand" href="#/" aria-label="' + esc(t('shell.brand')) + ' — ' + esc(t('tab.home')) + '">' + mark +
      '<span class="brand-name">' + esc(t('shell.brand')) + '</span></a>';
  }
  function actionsHtml() {
    return '<div class="appbar-actions">' +
      '<button type="button" class="pill pill-exit" data-act="exit" title="' + esc(t('shell.exitHint')) + '">' + esc(t('shell.exit')) + '</button>' +
      '<button type="button" class="pill pill-sos" data-act="sos" aria-label="' + esc(t('shell.sosLabel')) + '">' + ic('phone') + '<span>' + esc(t('shell.sos')) + '</span></button>' +
      langToggleHtml() +
      '<button type="button" class="icon-btn" data-act="settings" aria-label="' + esc(t('shell.settings')) + '">' + ic('settings') + '</button>' +
      '</div>';
  }
  function tabsHtml() {
    return TABS.map(function (tb, i) {
      return '<a class="tab" href="' + tb.href + '" data-tab="' + tb.key + '" style="--i:' + i + '">' + ic(tb.icon) +
        '<span class="tab-label">' + esc(t('tab.' + tb.key)) + '</span>' +
        (tb.key === 'plan' ? '<span class="tab-badge" aria-hidden="true" hidden></span>' : '') + '</a>';
    }).join('') +
      // まなぶ: not a 5th tab — a row under the tabs on the desktop rail (hidden in the phone tab bar)
      (hasLearn() ? '<a class="tab tab-extra tab-learn" href="#/learn" data-tab="learn" style="--i:' + TABS.length + '">' + ic('book') +
        '<span class="tab-label">' + esc(t('tab.learn')) + '<small class="tab-sub">' + esc(t('tab.learnSub')) + '</small></span></a>' : '');
  }
  /* VI | EN: always in the header. Each button names its language in that language (lang attribute), so a
     screen reader reads it right; aria-pressed marks the current one. */
  function langToggleHtml(cls) {
    var cur = SM.lang();
    return '<div class="lang-toggle' + (cls ? ' ' + cls : '') + '" role="group" aria-label="' + esc(t('shell.lang')) + ' / Language">' +
      '<button type="button" data-act="lang" data-lang="vi" lang="vi" aria-pressed="' + (cur === 'vi') + '" aria-label="Tiếng Việt">VI</button>' +
      '<button type="button" data-act="lang" data-lang="en" lang="en" aria-pressed="' + (cur === 'en') + '" aria-label="English">EN</button>' +
      '</div>';
  }
  function frag(html) { var tpl = document.createElement('template'); tpl.innerHTML = html; return tpl.content; }
  /* Replace a node only when it differs from what we would paint. index.html carries the complete app bar
     (MOTION-SPEC §2.7): on a normal start nothing is replaced, so nothing pops or re-lays out; a language
     change swaps just the parts that changed. */
  function patch(old, html) {
    var fresh = frag(html).firstElementChild;
    if (!fresh) return old;
    if (old && old.isEqualNode(fresh)) return old;
    if (old && old.parentNode) old.parentNode.replaceChild(fresh, old);
    return fresh;
  }

  SM.paintShell = function () {
    var skip = document.querySelector('.skip');
    if (skip && skip.textContent !== t('shell.skip')) skip.textContent = t('shell.skip');
    var bar = document.querySelector('.appbar');
    if (bar) {
      var brand = bar.querySelector(':scope > .brand'), acts = bar.querySelector(':scope > .appbar-actions');
      if (brand && acts && bar.children.length === 2) { patch(brand, brandHtml()); patch(acts, actionsHtml()); }
      else bar.innerHTML = brandHtml() + actionsHtml();
    }
    var sub = document.querySelector('.subbar');
    if (sub) {
      var bl = sub.querySelector('.back-label');
      if (!bl || !sub.querySelector('.subbar-title')) {
        sub.innerHTML =
          '<button type="button" class="back" data-act="back">' + ic('chevron-left') + '<span class="back-label">' + esc(t('core.back')) + '</span></button>' +
          '<span class="subbar-title"></span>';
      } else if (bl.textContent !== t('core.back')) bl.textContent = t('core.back');
    }
    var nav = document.querySelector('.tabbar');
    if (nav) {
      if (nav.getAttribute('aria-label') !== t('shell.nav')) nav.setAttribute('aria-label', t('shell.nav'));
      var tabs = nav.querySelectorAll('.tab');
      var want = TABS.length + (hasLearn() ? 1 : 0);
      if (tabs.length !== want) nav.innerHTML = tabsHtml();
      else {
        // same tabs: relabel in place, so the indicator, badge and active state are kept
        Array.prototype.forEach.call(tabs, function (a) {
          var key = a.getAttribute('data-tab'), lab = a.querySelector('.tab-label');
          if (!lab) return;
          if (key === 'learn') {
            var sm = lab.querySelector('.tab-sub');
            if (lab.firstChild && lab.firstChild.nodeType === 3) lab.firstChild.nodeValue = t('tab.learn');
            if (sm) sm.textContent = t('tab.learnSub');
          } else if (lab.textContent !== t('tab.' + key)) lab.textContent = t('tab.' + key);
        });
      }
    }
    SM.updateBadge();
    if (SM.paintChrome) SM.paintChrome();
    if (SM.paintJrBanner) SM.paintJrBanner();
  };

  /* The Vietnam edition has no furigana: the one-time 中学生 offer is gone (kept as no-ops for older callers). */
  SM.paintJrBanner = function (main) {
    var old = (main || document.getElementById('view') || document).querySelector('.jr-banner');
    if (old && old.parentNode) old.parentNode.removeChild(old);
  };
  SM.offerJrRuby = function () { return false; };

  /* SM.updateBadge([{roll}]) — the やること count. roll:true rolls the digits (odometer) instead of
     rewriting them; used after a save lands. Without roll it is a plain sync (every render). */
  SM.updateBadge = function (o) {
    var n = (SM.state.saved || []).length;
    var tab = document.querySelector('.tabbar .tab[data-tab="plan"]');
    if (!tab) return;
    var roll = !!(o && o.roll);
    if (SM.motion && SM.motion.badge) SM.motion.badge(tab, n, { roll: roll, bump: roll });
    else {
      var b = tab.querySelector('.tab-badge');
      if (b) { b.hidden = n === 0; b.textContent = n > 99 ? '99+' : String(n); }
    }
    if (n) tab.setAttribute('aria-label', t('tab.planCount', { n: n }));
    else tab.removeAttribute('aria-label');
  };

  /* ------------------------------------------------------------------ built-in acts */
  SM.on('go', function (el) {
    SM.go(el.getAttribute('data-href') || el.getAttribute('href') || '#/');
  });

  /* Save (☆): stamp the star → it flies to やること → the tab nudges and its badge rolls → toast with
     元に戻す at +120ms. Unsave: the star goes to outline, the badge rolls down, no flight. Undo reverses. */
  function paintSaveButtons(id, on) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="save"]'), function (b) {
      if (b.getAttribute('data-id') !== id) return;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-saved', on);
      var lab = b.querySelector('.save-label');
      var lOn = b.getAttribute('data-label-on'), lOff = b.getAttribute('data-label-off');
      if (lab && lOn && lOff) {
        if (SM.motion && SM.motion.swapText && b.offsetParent !== null) SM.motion.swapText(lab, on ? lOn : lOff);
        else lab.textContent = on ? lOn : lOff;
      }
      var svg = b.querySelector('svg');
      if (svg && b.getAttribute('data-icon') !== 'none' && typeof SM.icon === 'function') {
        var tmp = document.createElement('span');
        tmp.innerHTML = SM.icon(on ? 'star-fill' : 'star');
        if (tmp.firstElementChild) svg.parentNode.replaceChild(tmp.firstElementChild, svg);
      }
    });
  }
  function setSaved(id, on, src, undo) {
    SM.store.quiet = true;
    try { SM.toggleSave(id, { quiet: true, on: on }); } finally { SM.store.quiet = false; }
    paintSaveButtons(id, on);
    var mo = SM.motion;
    var tab = document.querySelector('.tabbar .tab[data-tab="plan"]');
    var star = src && src.isConnected ? src.querySelector('svg') : null;
    var landed = false;
    var land = function () { if (landed) return; landed = true; SM.updateBadge({ roll: true }); };
    // S9: a save that will not outlive this page (storage blocked or full) flies in amber and says so
    var temp = !SM.store.available;
    if (on && !undo && star && mo && !mo.reduced()) {
      if (mo.stamp) mo.stamp(star);
      if (mo.flyTo && tab) setTimeout(function () { mo.flyTo(star, tab, { onArrive: land, tone: temp ? 'warn' : '' }); }, 90);
      else land();
    } else land();
    var v = SM.views[SM.route.key];
    if (v && typeof v.onSave === 'function') { try { v.onSave(id, on, { stamped: !!star, undo: !!undo }); } catch (e) { console.error(e); } }
    else if (v && v.tab === 'plan') SM.render();
    document.dispatchEvent(new CustomEvent('sm:save', { detail: { id: id, saved: on, undo: !!undo } }));
    if (undo) { SM.toast(t('core.undone'), 1600); return; }
    setTimeout(function () {
      SM.toast(t(on ? (temp ? 'core.savedTemp' : 'core.saved') : 'core.unsaved'), {
        action: { label: t('core.undo'), fn: function () { setSaved(id, !on, null, true); } }
      });
    }, on ? 120 : 0);
  }
  SM.on('save', function (el) {
    var id = el.getAttribute('data-id');
    if (!id) return;
    setSaved(id, !SM.isSaved(id), el, false);
  });

  /* Copy: a button with a visible label swaps it (コピーしました, width reserved, reverts after 2s);
     the toast still carries a custom message, and screen readers hear it either way. */
  SM.on('copy', function (el) {
    var msg = el.getAttribute('data-msg') || undefined;
    var lab = el.classList.contains('btn') ? el.querySelector(':scope > span:not(.arrow):not(.sr-only)') : null;
    if (!lab || !SM.motion || !SM.motion.swapText || el.offsetParent === null) {
      SM.copy(el.getAttribute('data-text') || '', msg);
      return;
    }
    var orig = el._smCopyLabel || (el._smCopyLabel = lab.textContent);
    var text = el.getAttribute('data-text') || '';
    var done = t('core.copied');
    var ok = function () {
      SM.motion.swapText(lab, done);
      clearTimeout(el._smCopyT);
      el._smCopyT = setTimeout(function () { if (lab.isConnected) SM.motion.swapText(lab, orig); }, 2000);
      if (msg && msg !== done) SM.toast(msg); else if (SM.announce) SM.announce(done);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
        navigator.clipboard.writeText(text).then(ok, function () { SM.copy(text, msg); });
        return;
      }
    } catch (e) { }
    SM.copy(text, msg);
  });

  SM.on('sheet-close', function () { SM.closeSheet(); });
  SM.on('back', function () { SM.back(); });
  SM.on('exit', function () { quickExit(); });
  SM.on('sos', function () { openSOS(); });
  SM.on('settings', function () { openSettings(); });

  function quickExit() {
    exited = true;
    // no animation of any kind (MOTION-SPEC §3.7): stop a running transition and the splash, then leave
    try { if (SM.motion && SM.motion.skipTransition) SM.motion.skipTransition(); } catch (e) { }
    try { var lx = document.getElementById('launch'); if (lx && lx.parentNode) lx.parentNode.removeChild(lx); } catch (e) { }
    try { document.body.style.visibility = 'hidden'; } catch (e) { }
    try { SM.closeSheet({ noFocus: true, instant: true }); } catch (e) { }
    try { var v = document.getElementById('view'); if (v) v.innerHTML = ''; } catch (e) { }
    try { document.title = ''; } catch (e) { }
    try { sessionStorage.clear(); } catch (e) { }
    // routes replace the current history entry; with the guard entry (core.js "browser Back") the head gate steps
    // back off it first, so the weather page replaces the app's own entry: Back can't bring any screen back
    var L = window.__lx;
    if (L && typeof L.leave === 'function') L.leave();
    else location.replace('https://www.google.com/search?q=th%E1%BB%9Di+ti%E1%BA%BFt');
  }
  var exited = false;
  SM.quickExit = quickExit;

  /* ------------------------------------------------------------------ SOS sheet
     Rendered from SM.data.sos (data/sos.js, SPEC-vn §8): groups in their order, lines in their order inside each group.
     The 'danger' group is the urgent pair (big coral numbers). Every line carries its source; the footer shows the
     latest check date. If the data file failed to load, the sheet still shows the four universal numbers in words. */
  var URGENT = { danger: 1 };
  function sosData() {
    var d = SM.data && SM.data.sos;
    if (!d || !Array.isArray(d.lines) || !d.lines.length) return null;
    var groups = Array.isArray(d.groups) && d.groups.length ? d.groups : [];
    var known = {};
    groups.forEach(function (g) { if (g && g.id) known[g.id] = 1; });
    // a line in a group the file does not list still shows (in its own untitled group at the end)
    var extra = [];
    d.lines.forEach(function (l) { if (l && l.group && !known[l.group]) { known[l.group] = 1; extra.push({ id: l.group, title: null }); } });
    return { groups: groups.concat(extra), lines: d.lines.filter(function (l) { return l && (l.num || l.tel); }) };
  }
  SM.sosData = sosData;
  function telOf(l) { return String(l.tel || l.num || '').replace(/[^0-9+]/g, ''); }
  function sosHours(l) {
    var h = SM.L(l.hours) || '';
    var f = l.free === true ? t('sos.free') : l.free === false ? t('sos.paid') : '';
    return [h, f].filter(Boolean).join(' · ');
  }
  function safeUrl(u) { return /^https:\/\//i.test(String(u || '')) ? String(u) : ''; }
  function sosAlso(l) {
    var a = l.also || {}, out = [];
    [['zalo', 'sos.zalo'], ['chat', 'sos.chat'], ['web', 'sos.web']].forEach(function (k) {
      var u = safeUrl(a[k[0]]);
      if (u) out.push('<a class="sos-also-link" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(t(k[1])) +
        '<span class="sr-only"> ' + esc(t('core.newtab')) + '</span>' + ic('external') + '</a>');
    });
    return out.length ? '<span class="sos-also">' + out.join('') + '</span>' : '';
  }
  function sosRow(l, urgent) {
    var name = SM.L(l.name), desc = SM.L(l.desc), hours = sosHours(l), num = String(l.num || l.tel);
    return '<li class="sos-li' + (urgent ? ' is-urgent' : '') + '" data-sos="' + esc(l.id || num) + '">' +
      '<a class="sos-row" href="tel:' + esc(telOf(l)) + '" data-press aria-label="' + esc(name + ' ' + num + '. ' + desc + (hours ? '. ' + hours : '')) + '">' +
        '<span class="sos-ic" aria-hidden="true">' + ic('phone') + '</span>' +
        '<span class="sos-text">' +
          '<span class="sos-name">' + esc(name) + '</span>' +
          '<span class="sos-num">' + esc(num) + '</span>' +
          (desc ? '<span class="sos-desc">' + esc(desc) + '</span>' : '') +
          (hours ? '<span class="sos-hours">' + esc(hours) + '</span>' : '') +
        '</span>' +
      '</a>' +
      (urgent ? '' : '<button type="button" class="sos-copy" data-act="copy" data-text="' + esc(num) + '" data-msg="' + esc(t('sos.copied')) + '" aria-label="' + esc(t('sos.copy', { name: name })) + '">' + ic('copy') + '</button>') +
      (urgent ? '' : sosAlso(l)) +
    '</li>';
  }
  function sosChecked(lines) {
    var max = '';
    lines.forEach(function (l) { var c = l.source && l.source.checked; if (typeof c === 'string' && c > max) max = c; });
    return max || SM.updated;
  }

  function openSOS() {
    var d = sosData(), html;
    if (!d) {
      html = '<p class="sos-lead">' + esc(t('sos.none')) + '</p>';
      SM.sheet(html, { title: t('sos.title'), cls: 'sheet-sos' });
      return;
    }
    html = '<p class="sos-lead">' + esc(t('sos.lead')) + '</p>' +
      d.groups.map(function (g) {
        var lines = d.lines.filter(function (l) { return l.group === g.id; });
        if (!lines.length) return '';
        var urgent = !!URGENT[g.id];
        return '<section class="sos-group' + (urgent ? ' sos-group-urgent' : '') + '" data-group="' + esc(g.id) + '">' +
          (g.title ? '<h3 class="sos-gtitle">' + esc(SM.L(g.title)) + '</h3>' : '') +
          '<ul class="sos-list">' + lines.map(function (l) { return sosRow(l, urgent); }).join('') + '</ul>' +
          (g.id === 'home' ? '<a class="sos-chat-link sos-home-link" href="#/find/cat/housing"><span>' + esc(t('sos.homeBtn')) + '</span>' + ic('chevron-right') + '</a>' : '') +
          '</section>';
      }).join('') +
      '<div class="sos-chat">' +
        '<div class="sos-chat-text"><p class="sos-chat-title">' + esc(t('sos.chatTitle')) + '</p>' +
        '<p class="sos-chat-body">' + esc(t('sos.chatBody')) + '</p>' +
        // only the places you can reach by message (find.js filters on ?chat=1)
        '<a class="sos-chat-link" href="#/find/cat/consult?chat=1">' + esc(t('sos.chatBtn')) + ic('chevron-right') + '</a></div>' +
      '</div>' +
      '<p class="sos-foot">' + esc(t('sos.checked', { date: SM.fmtDate(sosChecked(d.lines)) })) + '</p>';
    SM.sheet(html, { title: t('sos.title'), cls: 'sheet-sos', mount: sosEnter });
  }
  SM.openSOS = openSOS;
  /* The SOS list lands with the sheet: rows rise 12px into place 30ms apart (transform only: every number is
     readable from the first frame), the 110 / 119 phone marks stamp, and each other phone mark nudges once.
     Reduced motion: the sheet's own fade only. */
  function sosEnter(dlg) {
    var mo = SM.motion;
    if (!mo || !mo.animate || (mo.reduced && mo.reduced())) return;
    var rows = dlg.querySelectorAll('.sos-li, .sos-chat');
    Array.prototype.forEach.call(rows, function (li, i) {
      if (i > 9) return;
      mo.animate(li, [{ transform: 'translateY(12px)' }, { transform: 'none' }], { spring: 'smooth', delay: 60 + i * 30, fill: 'backwards' });
    });
    setTimeout(function () {
      if (!dlg.isConnected) return;
      Array.prototype.forEach.call(dlg.querySelectorAll('.sos-li.is-urgent .sos-ic svg'), function (svg, i) {
        setTimeout(function () { if (svg.isConnected && mo.stamp) mo.stamp(svg, { ring: true }); }, i * 70);
      });
      Array.prototype.forEach.call(dlg.querySelectorAll('.sos-li:not(.is-urgent) .sos-ic'), function (ic0, i) {
        if (i > 6) return;
        setTimeout(function () { if (ic0.isConnected && mo.nudge) mo.nudge(ic0); }, 140 + i * 30);
      });
    }, 160);
  }

  function btn(label, o) {
    if (SM.ui && typeof SM.ui.button === 'function') {
      try { return SM.ui.button(label, { act: o.act, variant: o.variant, icon: o.icon, block: true, size: o.size || 'md' }); } catch (e) { }
    }
    return '<button type="button" class="btn btn-' + o.variant + ' btn-block" data-act="' + o.act + '">' +
      (o.icon ? ic(o.icon) : '') + '<span>' + esc(label) + '</span></button>';
  }

  /* ------------------------------------------------------------------ settings sheet */
  function toggleRow(key, iconName, checked) {
    var id = 'set-' + key;
    return '<label class="switch-row set-row" for="' + id + '">' +
      '<span class="switch-text"><b>' + esc(t('set.' + key)) + '</b>' +
        '<small id="' + id + '-d">' + esc(t('set.' + key + 'd')) + '</small></span>' +
      '<input type="checkbox" role="switch" class="switch" id="' + id + '" data-act="setting" data-key="' + key + '"' +
        ' aria-describedby="' + id + '-d"' + (checked ? ' checked' : '') + '>' +
      // F45: the state in words beside the switch (a filled knob alone read as 'on' on a dim screen)
      '<span class="switch-state" aria-hidden="true" data-on="' + esc(t('set.on')) + '" data-off="' + esc(t('set.off')) + '"></span>' +
    '</label>';
  }

  // language: a two-way choice, not an on/off switch
  function langRow() {
    var cur = SM.lang();
    return '<div class="set-row set-lang" role="group" aria-labelledby="set-lang-t" aria-describedby="set-lang-d">' +
      '<span class="switch-text"><b id="set-lang-t">' + esc(t('set.lang')) + '</b><small id="set-lang-d">' + esc(t('set.langd')) + '</small></span>' +
      '<div class="seg set-lang-seg">' +
        '<button type="button" id="set-lang" data-act="lang" data-lang="vi" lang="vi" aria-pressed="' + (cur === 'vi') + '">Tiếng Việt</button>' +
        '<button type="button" data-act="lang" data-lang="en" lang="en" aria-pressed="' + (cur === 'en') + '">English</button>' +
      '</div></div>';
  }
  function settingsHtml() {
    var s = SM.state.settings;
    return '<section class="set-group"><h3 class="set-gtitle">' + esc(t('set.gView')) + '</h3>' +
        '<div class="set-card">' +
          langRow() +
          toggleRow('big', 'text-size', s.big) +
          toggleRow('dark', 'moon', !!s.dark) +
          toggleRow('motion', 'motion', s.motion === 'reduce') +
        '</div></section>' +
      '<section class="set-group"><h3 class="set-gtitle">' + esc(t('set.gSup')) + '</h3>' +
        '<div class="set-card">' + toggleRow('sup', 'users', s.supporter) + '</div></section>' +
      '<section class="set-group"><h3 class="set-gtitle">' + esc(t('set.gPriv')) + '</h3>' +
        '<div class="set-card set-privacy">' +
          '<p class="set-priv"><span>' + esc(t('set.priv')) + '</span></p>' +
          (SM.store.available ? '' : '<p class="set-warn">' + esc(t('set.noStore')) + '</p>') +
          '<div class="set-erase">' + btn(t('set.erase'), { act: 'erase', variant: 'danger' }) + '</div>' +
          '<p class="set-note">' + esc(t('set.eraseNote')) + '</p>' +
        '</div></section>' +
      '<section class="set-group set-more"><h3 class="set-gtitle">' + esc(t('set.gMore')) + '</h3>' +
        (hasLearn() ? '<a class="set-link" href="#/learn"><span>' + esc(t('set.learn')) + '</span>' + ic('chevron-right') + '</a>' : '') +
        '<a class="set-link" href="#/about"><span>' + esc(t('set.about')) + '</span>' + ic('chevron-right') + '</a>' +
      '</section>' +
      '<p class="set-version">' + esc(t('set.version', { v: SM.version, d: SM.fmtDate(SM.updated) })) + '</p>';
  }

  function openSettings(focusSel) {
    SM.sheet(settingsHtml(), { title: t('set.title'), cls: 'sheet-settings', focus: focusSel });
  }
  SM.openSettings = openSettings;

  SM.on('setting', function (el) {
    var key = el.getAttribute('data-key');
    var on = !!el.checked;
    var s = SM.state.settings;
    if (key === 'sup') s.supporter = on;
    else if (key === 'motion') s.motion = on ? 'reduce' : 'auto';
    else s[key] = on;
    SM.save();
    var apply = function () {
      SM.applySettings();
      if (key === 'lang') SM.paintShell();
      SM.render();
      // re-paint the sheet (language / furigana may have changed) and keep focus on the same switch
      openSettings('#set-' + key);
      // the re-painted switch is a new element: its knob still slides across on the snappy spring
      var sw = document.getElementById('set-' + key);
      if (sw && sw.animate && !(SM.motion && SM.motion.reduced && SM.motion.reduced())) {
        try {
          sw.animate([{ transform: 'translateX(' + (on ? 0 : 20) + 'px)' }, { transform: 'translateX(' + (on ? 20 : 0) + 'px)' }],
            { duration: 260, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1.04)', pseudoElement: '::before' });
        } catch (e) { }
      }
    };
    var mo = SM.motion;
    // theme: a 200ms cross-fade of the whole screen, nothing moves (MOTION-SPEC §3.5)
    if (key === 'dark' && mo && mo.transition) { mo.transition('theme', apply); return; }
    // 文字を大きく / ふりがな / English re-flow the whole page: it cross-fades (the old page out 160ms, the new one in
    // 200ms) instead of snapping; furigana arrive a beat after their base text (motion.css html.m-ruby-in), so
    // the change reads as "readings added". The switch's knob has already slid on its spring.
    if ((key === 'big' || key === 'lang') && mo && mo.transition && !(mo.reduced && mo.reduced())) {
      mo.transition('fade', apply);
      return;
    }
    apply();
  });

  /* VI | EN (header toggle and the settings row). The whole page cross-fades into the other language; focus stays
     on the button for the language now chosen (header or sheet, wherever the press came from). */
  SM.on('lang', function (el) {
    var want = el.getAttribute('data-lang') === 'en' ? 'en' : 'vi';
    var s = SM.state.settings;
    var inSheet = !!(el.closest && el.closest('.sheet'));
    if (s.lang === want) return;
    s.lang = want;
    SM.save();
    var apply = function () {
      SM.applySettings();
      SM.paintShell();
      SM.render();
      if (inSheet) openSettings('.set-lang-seg [data-lang="' + want + '"]');
      else {
        var b = document.querySelector('.appbar .lang-toggle [data-lang="' + want + '"]');
        try { if (b) b.focus({ preventScroll: true }); } catch (e) { }
      }
    };
    var mo = SM.motion;
    if (mo && mo.transition && !(mo.reduced && mo.reduced())) mo.transition('fade', apply);
    else apply();
  });

  SM.on('erase', function () {
    var html =
      '<div class="set-confirm">' +
        '<p class="set-confirm-body">' + esc(t('set.confirmBody')) + '</p>' +
        '<div class="set-confirm-actions">' +
          btn(t('set.confirmYes'), { act: 'erase-yes', variant: 'danger' }) +
          btn(t('set.confirmNo'), { act: 'erase-no', variant: 'secondary' }) +
        '</div>' +
      '</div>';
    SM.sheet(html, { title: t('set.confirmTitle'), cls: 'sheet-confirm', label: t('set.confirmTitle'), focus: '[data-act="erase-no"]' });
  });
  SM.on('erase-no', function () { openSettings('[data-act="erase"]'); });
  SM.on('erase-yes', function () {
    SM.store.clearAll();
    try { sessionStorage.setItem('sm2:erased', '1'); } catch (e) { }
    if (location.hash && location.hash !== '#/') {
      try { history.replaceState(null, '', location.pathname + location.search + '#/'); } catch (e) { location.hash = '#/'; }
    }
    location.reload();
  });

  /* ------------------------------------------------------------------ keyboard */
  /* The 2nd Esc within 1s always exits. Caught on window in the capture phase, which runs before every
     document listener: full-screen modes (窓口で見せる, 読みあげモード), the map and search boxes handle Esc
     themselves and stop it, and must never be able to swallow the quick exit. onKey below still closes a
     sheet and shows the "press again" hint on the first press. */
  var lastEscW = 0;
  // S4: an Esc (or Enter) that belongs to a kana→kanji conversion is the input method's, never the app's
  function composing(ev) { return !!(ev.isComposing || ev.keyCode === 229); }
  SM.composing = composing;
  function onEscFirst(ev) {
    if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
    if (composing(ev)) return;
    var n = Date.now();
    if (n - lastEscW < 1000) { ev.preventDefault(); ev.stopImmediatePropagation(); quickExit(); return; }
    lastEscW = n;
  }
  /* Tab never lands on content that is still fading in: when keyboard focus moves into an entrance that has not
     landed yet (scrolled in by the Tab itself, or still waiting on its stagger), that block and its siblings land
     at once through SM.motion.finishAll, and any running animation on the way up (a view's own entrance) jumps to
     its end. Only Tab moves count, so the h1 focus after a route keeps its entrance. */
  var lastTab = 0;
  function onTabKey(ev) { if (ev.key === 'Tab') lastTab = Date.now(); }
  function onFocusReveal(ev) {
    if (Date.now() - lastTab > 400) return;
    var el = ev.target, M = SM.motion;
    if (!el || !el.closest) return;
    var p = el.closest('.m-pending, .m-in'), top = p, up;
    if (p && M && M.finishAll) {
      while (top.parentElement && (up = top.parentElement.closest('.m-pending, .m-in'))) top = up;
      try { M.finishAll(top.parentElement || document, { all: true, noFlush: true }); } catch (e) { }
    }
    for (var n = el; n && n !== document.body && n.getAnimations; n = n.parentElement) {
      var an = n.getAnimations();
      for (var i = 0; i < an.length; i++) {
        try { if (an[i].playState !== 'finished' && isFinite(an[i].effect.getComputedTiming().endTime)) an[i].finish(); } catch (e) { }
      }
    }
  }
  var lastEsc = 0;
  function onKey(ev) {
    if (ev.key === 'Tab') { SM._trapTab(ev); return; }
    if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
    if (composing(ev)) return;
    var now = Date.now();
    // the 2nd Esc within 1s always exits, even if the 1st one closed a sheet or cleared a search box
    if (now - lastEsc < 1000) { ev.preventDefault(); quickExit(); return; }
    lastEsc = now;
    if (SM.sheetOpen()) { ev.preventDefault(); SM.closeSheet(); SM.toast(t('core.escAgain'), 1000); return; }
    SM.toast(t('core.escAgain'), 1000);
  }

  /* ------------------------------------------------------------------ start */
  function idle(f) { if (window.requestIdleCallback) window.requestIdleCallback(f, { timeout: 2500 }); else setTimeout(f, 250); }
  function afterLaunch(fn) {
    var L = window.__lx, done = false;
    var go = function () { if (done) return; done = true; idle(fn); };
    if (L && L.mode && !L.done) {
      document.addEventListener('sm:launched', go);
      setTimeout(go, 4000);   // never wait on an opening that did not report back
    } else setTimeout(go, 600);   // no opening: after the first screen has settled
  }
  SM.start = function () {
    if (SM._started || SM._starting) return;
    // S2: _started (read by the head gate's "could not start" card) is set only once the first screen is up, so a
    // start that throws shows that card, with its 保存した内容を消して開く button, instead of a blank page
    SM._starting = true;
    SM.applySettings();
    SM.paintShell();
    SM._bindEvents();
    window.addEventListener('keydown', onEscFirst, true);
    window.addEventListener('keydown', onTabKey, true);
    document.addEventListener('focusin', onFocusReveal, true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', function () { if (SM._onHashChange) SM._onHashChange(); else SM._route(); });
    if (SM._guardStart) SM._guardStart();   // a deep link: the phone's Back goes to the parent screen, not out
    document.documentElement.classList.add('js');
    SM._route();
    SM._started = true;
    // 緊急 tapped before the app started: the static list (index.html #sos-static) hands over to the full sheet,
    // which slides up over it; the list goes once the sheet covers it
    var sst = document.getElementById('sos-static');
    if (sst && !sst.hidden) {
      var sb = document.querySelector('.appbar [data-act="sos"]');
      try { if (sb) sb.focus({ preventScroll: true }); } catch (e) { }
      try { sst.inert = true; } catch (e) { }
      openSOS();
      setTimeout(function () { sst.hidden = true; try { sst.inert = false; } catch (e) { } }, 450);
    }
    // once the opening is over: the other views in idle time, and the web fonts if the head gate held them back
    afterLaunch(function () {
      var L = window.__lx;
      if (L && L.fonts === 'later' && L.loadFonts) idle(function () { try { L.loadFonts(); } catch (e) { } });
      if (SM.preloadViews) SM.preloadViews();
    });
    try {
      if (sessionStorage.getItem('sm2:erased')) { sessionStorage.removeItem('sm2:erased'); SM.toast(t('set.erased')); }
    } catch (e) { }
    // keep everything in one tab when the app is installed / opened offline
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      if (exited) {
        // restored from the back/forward cache after a quick exit: never show the app again, leave at once
        try { location.replace('https://www.google.com/search?q=th%E1%BB%9Di+ti%E1%BA%BFt'); } catch (x) { }
        return;
      }
      document.body.style.visibility = '';
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', SM.start);
  else SM.start();
})();
