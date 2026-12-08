/* Bản đồ Rời Tổ (Vietnam edition) — match.js (FIND)
   Tag-based scoring of the program records against the six answers (SPEC-vn §5–6). Nothing here touches the network
   or storage.

   Areas (SPEC-vn §5): answers.area is a 2-digit province code ('79'), 'other' (outside Vietnam) or null. There is no
   city / district level any more, so isCity() is always false and every area is a province.
   Records: basis 'national' · 'pref' (a province's own office or program, field pref: '79') · 'npo';
   for.areas [] = all of Vietnam, ['79'] = that province only (an NGO with offices in several provinces lists them).
     area = province X → records with no area limit, records naming X; another province's own records are out
     'other'          → national + NGO records with no area limit only
     null             → everything; a record limited to some provinces stays, a step lower
   Junior logic (stage jhs12/jhs3 or age a12): a record is hidden when for.age.min > 15, or when its stages do not
   include jhs12/jhs3 — unless stages is [] and the record is open to under-15s. Path 'hs' (study after grade 9) is
   the junior form of 'study'; the two map onto each other when the stage answer changes.

   SM.match(answers)        -> [{ p, score, why:[{en,vi,kind?}], group, local, careNote }] sorted by fit
   SM.matchSummary(answers) -> [{ key, q, label, set }] for the answers bar (all 6 questions, in order)
   SM.matchUtil             -> helpers shared with the views (names kept from v8; city / ward helpers are inert)
   why lines are {en, vi} plus an optional kind: 'for' (who the service is for) or 'note' (a tip); plain lines are
   reasons. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  function L(o) { return SM.L ? SM.L(o) : (o && (o.vi || o.en || o)) || ''; }
  function lang() { try { return SM.lang ? SM.lang() : 'vi'; } catch (e) { return 'vi'; } }

  /* ---------------- answer labels (shared with find.js) ---------------- */
  var LABELS = {
    stage: {
      jhs12: { en: 'Grade 6–8', vi: 'Lớp 6–8' },
      jhs3: { en: 'Grade 9', vi: 'Lớp 9' },
      hs12: { en: 'Grade 10–11', vi: 'Lớp 10–11' },
      hs3: { en: 'Grade 12', vi: 'Lớp 12' },
      left0: { en: 'Left care < 1 year ago', vi: 'Rời tổ chưa tới 1 năm' },
      left1: { en: 'Left care 1+ years ago', vi: 'Rời tổ hơn 1 năm' },
      nohs: { en: 'Not in school', vi: 'Không đi học' }
    },
    stageShort: {
      jhs12: { en: 'Grade 6–8', vi: 'Lớp 6–8' }, jhs3: { en: 'Grade 9', vi: 'Lớp 9' },
      hs12: { en: 'Grade 10–11', vi: 'Lớp 10–11' }, hs3: { en: 'Grade 12', vi: 'Lớp 12' },
      left0: { en: 'Left < 1 yr', vi: 'Rời tổ < 1 năm' }, left1: { en: 'Left 1+ yrs', vi: 'Rời tổ > 1 năm' },
      nohs: { en: 'Not in school', vi: 'Không đi học' }
    },
    path: {
      hs: { en: 'Keep studying after grade 9', vi: 'Học tiếp sau lớp 9' },
      study: { en: 'Keep studying', vi: 'Học tiếp' },
      work: { en: 'Work', vi: 'Đi làm' },
      unsure: { en: 'Not decided yet', vi: 'Chưa biết' }
    },
    age: {
      a12: { en: '12–14', vi: '12–14 tuổi' },
      a15: { en: '15–17', vi: '15–17 tuổi' }, a18: { en: '18–19', vi: '18–19 tuổi' },
      a20: { en: '20–22', vi: '20–22 tuổi' }, a23: { en: '23+', vi: 'Từ 23 tuổi' }
    },
    care: {
      facility: { en: 'Social protection centre', vi: 'Trung tâm bảo trợ xã hội' },
      foster: { en: 'Foster family / relatives', vi: 'Gia đình nhận nuôi / họ hàng' },
      jhome: { en: 'SOS Village / NGO or religious home', vi: 'Làng SOS / mái ấm / chùa' },
      other: { en: 'Somewhere else', vi: 'Nơi khác' },
      skip: { en: 'Prefer not to say', vi: 'Không muốn trả lời' }
    }
  };
  var BANDS = { a12: [12, 14], a15: [15, 17], a18: [18, 19], a20: [20, 22], a23: [23, 30] };
  var JR_STAGES = { jhs12: 1, jhs3: 1 };
  // junior? Core's SM.isJunior when present (same rule), so the view and the matcher always agree.
  function isJunior(a) {
    a = a || {};
    if (SM.isJunior) { try { return !!SM.isJunior(a); } catch (e) { } }
    return !!JR_STAGES[a.stage] || a.age === 'a12';
  }
  // 'hs' (study after grade 9) is the junior form of 'study': map so an answer given under one stage still means
  // the same thing after the stage changes.
  function effPath(a) {
    var p = (a || {}).path || null;
    if (isJunior(a)) return p === 'study' ? 'hs' : p;
    return p === 'hs' ? 'study' : p;
  }
  var EFFORT = { low: 0, mid: 1, high: 2 };
  var CARE_YES = { facility: 1, foster: 1, jhome: 1, other: 1 };
  var CAT_ORDER = ['housing', 'money', 'education', 'work', 'procedures', 'consult'];
  function catOrder() { return SM.CAT_ORDER || CAT_ORDER; }
  var CAT_FALLBACK = {
    housing: { en: 'Home', vi: 'Nhà ở' }, money: { en: 'Money', vi: 'Tiền' }, education: { en: 'Study', vi: 'Học tập' },
    work: { en: 'Work', vi: 'Việc làm' }, procedures: { en: 'Papers', vi: 'Giấy tờ' }, consult: { en: 'Talk', vi: 'Trò chuyện' }
  };
  function catLabel(k) {
    var c = SM.CATS && SM.CATS[k], f = CAT_FALLBACK[k] || { en: k, vi: k };
    if (!c) return f;
    return { en: c.en || f.en, vi: c.vi || f.vi };
  }

  /* ---------------- text normalisation (search) ---------------- */
  // NFKC, lower case, Vietnamese diacritics folded (đ → d, NFD marks dropped), spaces and punctuation dropped,
  // so 'ha noi', 'hà nội' and 'Hanoi' all become 'hanoi'.
  function fold(s) {
    s = String(s == null ? '' : s);
    try { s = s.normalize('NFKC'); } catch (e) { }
    s = s.toLowerCase().replace(/đ/g, 'd');
    try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { }
    return s;
  }
  function norm(s) {
    return fold(s).replace(/[\s.,·•\-‐–—_/\\()'"“”‘’!?:;]+/g, '');
  }

  /* ---------------- area helpers ---------------- */
  function isCity() { return false; }                       // no city / district level since 2025
  function isWard() { return false; }
  function inTokyo() { return false; }
  function isPrefCode(code) { return typeof code === 'string' && /^\d{2}$/.test(code); }
  function prefOf(code) {
    code = code == null ? '' : String(code);
    return isPrefCode(code) ? code : null;
  }
  function isKu() { return false; }
  function cityOf() { return null; }
  function prefs() { var p = SM.data && SM.data.prefs; return p && p.length ? p : []; }
  function pref(code) {
    var list = prefs();
    for (var i = 0; i < list.length; i++) if (list[i] && String(list[i].code) === String(code)) return list[i];
    return null;
  }
  // 'Hà Nội' / 'Hanoi' (the everyday name; the official one is p.name)
  function prefName(code, en) {
    var p = pref(code);
    if (!p) return '';
    if (en == null) en = lang() === 'en';
    return en ? (p.en || p.short || p.name) : (p.short || p.name);
  }
  function areaName(code, en) { return isPrefCode(String(code || '')) ? prefName(code, en) : ''; }
  function areaFull(code, en) { return areaName(code, en); }
  function areasOf(p) { return ((p && p.for && p.for.areas) || []).map(String).filter(isPrefCode); }
  function regional(p) { return !!p && p.basis === 'pref'; }
  // the province a record belongs to: its pref field, or its one area (null for national / multi-province records)
  function recPref(p) {
    if (!p) return null;
    if (p.pref) return String(p.pref);
    var ar = areasOf(p);
    return ar.length === 1 ? ar[0] : null;
  }
  /* who runs it, as one key for the scope filter: 'national' · 'npo' · 'pref:79' */
  function scopeOf(p) {
    if (!p) return 'national';
    if (p.basis === 'pref') return 'pref:' + (recPref(p) || '');
    return p.basis === 'npo' ? 'npo' : 'national';
  }
  /* can someone living in `area` use this record at all? false (no), 'pref' (made for their province, or the area is
     unknown and the record is limited to some provinces) or 'any' (no area limit) */
  function usableIn(p, area) {
    var areas = areasOf(p), rp = regional(p) ? recPref(p) : null;
    if (area === 'other') return !areas.length && !regional(p) ? 'any' : false;
    var my = prefOf(area);
    if (!my) return !areas.length && !rp ? 'any' : 'pref';
    if (rp && rp !== my) return false;
    if (!areas.length) return rp ? 'pref' : 'any';
    return areas.indexOf(my) !== -1 ? 'pref' : false;
  }
  // v7 kept one row per scheme run by each prefecture; in Vietnam the province records are separate programs
  var VERSIONED = {};
  var PREF_SLUG = {};
  function prefVersion() { return null; }
  function versionBase() { return null; }
  function ownVersion(id) { return id; }

  /* ---------------- deadline helpers ---------------- */
  function nowOpen(p, now) {
    var d = p.deadline;
    if (!d) return true;
    if (d.always) return true;
    if (d.months && d.months.length) {
      var m = (now || new Date()).getMonth() + 1;
      return d.months.indexOf(m) !== -1;
    }
    return false;
  }
  // smaller = sooner. Fixed windows: months until the window opens/closes; relative or open-ended later.
  function deadlineRank(p, now) {
    var d = p.deadline;
    if (!d) return 60;
    if (d.months && d.months.length) {
      var m = (now || new Date()).getMonth() + 1, best = 99;
      d.months.forEach(function (x) { var dist = (x - m + 12) % 12; if (dist < best) best = dist; });
      return best;
    }
    if (typeof d.leaveMonths === 'number') return 20 + Math.max(0, 12 + d.leaveMonths);
    if (d.always) return 50;
    return 40;
  }
  // money you never pay back: repay 'none', or a grant with no repay field
  function isFree(p) {
    if (!p) return false;
    if (p.repay === 'none') return true;
    return !p.repay && p.kind === 'grant';
  }
  // an office in the person's province
  function nearby(p, area) {
    var locs = p.locations || [];
    var my = prefOf(area);
    if (!locs.length || !my) return false;
    return locs.some(function (l) { return l && (String(l.pref || '') === my || String(l.area || '') === my); });
  }

  /* ---------------- why lines ---------------- */
  var STAGE_WHY = {
    jhs12: { en: "You're in grade 6–8", vi: 'Bạn đang học lớp 6–8' },
    jhs3: { en: "You're in grade 9, the year of the grade-10 entrance exam", vi: 'Bạn học lớp 9, năm thi vào lớp 10' },
    hs12: { en: "You're in upper secondary school", vi: 'Bạn đang học cấp 3' },
    hs3: { en: "You're in grade 12", vi: 'Bạn đang học lớp 12' },
    left0: { en: 'You left care less than a year ago', vi: 'Bạn rời nơi chăm sóc chưa tới 1 năm' },
    left1: { en: 'You can use it after leaving care', vi: 'Bạn vẫn dùng được sau khi rời nơi chăm sóc' },
    nohs: { en: 'You can use it without being in school', vi: 'Không đi học vẫn dùng được' }
  };
  var STAGE_PRE = {
    jhs12: { en: "You're in grade 6–8 and ", vi: 'Bạn học lớp 6–8 và ' },
    jhs3: { en: "You're in grade 9 and ", vi: 'Bạn học lớp 9 và ' },
    hs12: { en: "You're in grade 10–11 and ", vi: 'Bạn học lớp 10–11 và ' },
    hs3: { en: "You're in grade 12 and ", vi: 'Bạn học lớp 12 và ' },
    left0: { en: 'You just left care and ', vi: 'Bạn vừa rời nơi chăm sóc và ' },
    left1: { en: 'You have left care and ', vi: 'Bạn đã rời nơi chăm sóc và ' }
  };
  var PATH_WHY = {
    hs: { en: 'want to keep studying after grade 9', vi: 'muốn học tiếp sau lớp 9' },
    study: { en: 'want to keep studying', vi: 'muốn học tiếp' },
    work: { en: 'want to work, or already work', vi: 'muốn đi làm hoặc đang đi làm' }
  };
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function both(pre, path) { return { en: pre.en + path.en, vi: pre.vi + path.vi }; }

  /* ---------------- audience-specific records ---------------- */
  // Records made for one group of people rank lower (we never ask about these things) and carry a visible
  // "for whom" line so nobody wonders why a women's service is in their list. Set by the data: p.audience.
  var AUDIENCE_WHY = {
    women: { en: 'A service for women and girls', vi: 'Dành cho phụ nữ và trẻ em gái' },
    girls: { en: 'A service for girls', vi: 'Dành cho trẻ em gái' },
    disability: { en: 'For people with a disability', vi: 'Dành cho người khuyết tật' },
    foreign: { en: 'For people from other countries', vi: 'Dành cho người nước ngoài' },
    ethnic: { en: 'For ethnic-minority young people', vi: 'Dành cho bạn trẻ dân tộc thiểu số' }
  };
  function audienceOf(p) { return (p && p.audience) || null; }
  function hasJrStage(p) {
    var st = (p && p.for && p.for.stages) || [];
    return st.indexOf('jhs12') !== -1 || st.indexOf('jhs3') !== -1;
  }
  /** may this record be shown to a junior (grade 6–9, or 12–14) at all? (answers-independent; also used by the
   *  related lists on program / lesson pages so nothing adult-only reaches a 12-year-old) */
  function jrOk(p) {
    if (!p) return false;
    var f = p.for || {};
    var stages = f.stages || [];
    var ag = f.age || null;
    var aMin = ag && ag.min != null ? ag.min : null;
    var hasAge = !!(ag && (ag.min != null || ag.max != null));
    if (aMin != null && aMin > 15) return false;
    if (hasJrStage(p)) return true;
    if (stages.length) return false;
    return !(hasAge && !(aMin == null || aMin <= 14));
  }

  /* "Nowhere to stay now" (Q4): records that come first. A record may mark itself with `urgent: true` (adults) or
     `urgentJr: true` (children); these lists hold the ids the data agents gave (only ids that exist are used). When
     none is there, a rule picks them: housing / talk services and hotlines that the person can use. */
  var URGENT_IDS = ['vn-ngo-bluedragon-street', 'vn-ngo-peacehouse', 'vn-bao-ve-khan-cap', 'vn-ngo-sos-youth-house', 'vn-ngo-maisonchance-home'];
  var CHILD_ONLY = { 'vn-bao-ve-khan-cap': 1, 'vn-tong-dai-111': 1 };
  var URGENT_JR = ['vn-tong-dai-111', 'vn-bao-ve-khan-cap', 'vn-ngo-bluedragon-street'];
  function urgentFallback(a, jr) {
    var out = [];
    (SM.data.programs || []).forEach(function (p) {
      if (!p || !p.id || out.length >= 6) return;
      var cats = p.cat || [];
      var ok = jr ? (cats[0] === 'consult' && (p.kind === 'hotline' || p.kind === 'service') && jrOk(p)) :
        ((cats[0] === 'housing' && p.kind !== 'loan' && p.kind !== 'loan_forgivable') || (cats[0] === 'consult' && p.kind === 'hotline'));
      if (!ok) return;
      try { if (!usableIn(p, (a || {}).area || null)) return; } catch (e) { }
      out.push(p.id);
    });
    return out;
  }
  function urgentIds(a) {
    a = a || {};
    var jr = isJunior(a);
    var adult = a.age === 'a18' || a.age === 'a20' || a.age === 'a23' || a.stage === 'left0' || a.stage === 'left1';
    var P = SM.data.programs || [];
    var flagged = P.filter(function (p) { return p && p.id && (jr ? p.urgentJr : p.urgent); }).map(function (p) { return p.id; });
    var list = (jr ? URGENT_JR : URGENT_IDS).concat(flagged).filter(function (id, i, arr) {
      return arr.indexOf(id) === i && !!(SM.program && SM.program(id));
    });
    // a child line (for.age.max < 18, or a child-protection service) is not for an adult; a shelter in another
    // province is not "tonight"
    list = list.filter(function (id) {
      var p = SM.program(id), ag = p && p.for && p.for.age;
      if (adult && (CHILD_ONLY[id] || (ag && ag.max != null && ag.max < 18))) return false;
      try { if (a.area && usableIn(p, a.area) === false) return false; } catch (e) { }
      return true;
    });
    return list.length ? list : urgentFallback(a, jr);
  }

  /* ---------------- core scoring ---------------- */
  SM.tokyoVersion = {};   // (v7 Tokyo versions of national schemes: none in Vietnam)
  /* o.everywhere: every record in Vietnam, whatever the area (Find with "usable where you live" turned off) */
  function evaluate(p, a, o) {
    o = o || {};
    var f = p.for || {};
    var stages = f.stages || [], paths = f.paths || [], cares = f.care || [], areas = areasOf(p);
    var score = 10, why = [], local = false, careNote = false, otherLocal = false;
    var stageHit = false, pathHit = false;
    var junior = isJunior(a);
    var path = effPath(a);
    var jrStage = hasJrStage(p);

    // --- junior: nothing made only for older people
    if (junior && !jrOk(p)) return null;

    // --- area rule (see the header)
    var area = o.everywhere ? null : (a.area || null);
    if (area && area !== 'other' && !prefOf(area)) area = null;   // an unknown value counts as unanswered
    var use = usableIn(p, area);
    if (!use) return null;
    // area unknown: a record limited to some provinces may not be the person's — it stays, a step lower
    if (!area && !o.everywhere && (regional(p) || areas.length)) score -= 3;
    if (use === 'pref' && prefOf(area)) {
      score += 4;
      var nm = prefName(area, true), nmVi = prefName(area, false);
      if (nm) why.push({ prio: 0.5, w: a.stage === 'hs3' || a.stage === 'hs12' ?
        { en: 'For people in ' + nm, vi: 'Dành cho người ở ' + nmVi } :
        { en: 'You live in ' + nm, vi: 'Bạn sống ở ' + nmVi } });
    }

    // --- stage gate (a record that names stages must name this one)
    if (a.stage && stages.length && stages.indexOf(a.stage) === -1) return null;
    // --- path ('hs' also accepts records tagged 'study' that are open to juniors)
    if (path && paths.length) {
      if (paths.indexOf(path) !== -1 || (path === 'hs' && jrStage && paths.indexOf('study') !== -1)) { pathHit = true; score += 3; }
      else if (path === 'unsure') score -= 2;
      // a junior who wants to work still sees the school money: it may change the choice
      else if (junior && path === 'work' && (paths.indexOf('hs') !== -1 || paths.indexOf('study') !== -1)) score -= 2;
      else return null;
    }
    // --- stage score: a full hit when the record is narrow, made for juniors, or the path also matches
    if (a.stage && stages.length) {
      stageHit = stages.length <= 3 || (junior && jrStage) || pathHit; score += stageHit ? 3 : 1;
    }
    // grade 12 and wants to study: university / college money first; grade-10 entry records step back
    if (a.stage === 'hs3' && path === 'study') {
      if (stages.indexOf('jhs3') !== -1 && paths.indexOf('study') === -1) score -= 4;
    }
    // --- age band overlap
    var band = BANDS[a.age];
    if (band && a.stage === 'jhs3' && band[1] < 15) band = [band[0], 15];  // grade 9: 15 by the end of the year
    if (band && f.age && (f.age.min != null || f.age.max != null)) {
      var mn = f.age.min == null ? 0 : f.age.min, mx = f.age.max == null ? 999 : f.age.max;
      if (mx < band[0] || mn > band[1]) return null;
      if (mx <= 30) score += 1;
    }
    // --- care
    var care = a.care || null;
    var answeredCare = !!CARE_YES[care];
    if (f.careOnly) {
      if (answeredCare) {
        if (cares.length && cares.indexOf(care) === -1) return null;
        score += 5;
        why.push({ prio: 1, w: { en: 'Made for young people who grew up in care', vi: 'Dành cho bạn lớn lên ở nơi chăm sóc' } });
      } else {
        careNote = true; score += 1;
        why.push({ prio: 1, w: { en: 'For young people who grew up in care', vi: 'Dành cho bạn lớn lên ở nơi chăm sóc' } });
      }
    } else if (cares.length && answeredCare && cares.indexOf(care) !== -1) {
      score += 3;
      why.push({ prio: 2, w: care === 'facility' ?
        { en: 'Open to young people from social protection centres', vi: 'Nhận cả bạn từ trung tâm bảo trợ xã hội' } :
        care === 'jhome' ? { en: 'Open to young people from SOS Villages and homes', vi: 'Nhận cả bạn từ Làng SOS và mái ấm' } :
        care === 'foster' ? { en: 'Open to young people in foster or kinship care', vi: 'Nhận cả bạn sống với gia đình nhận nuôi, họ hàng' } :
        { en: 'Welcomes young people who grew up in care', vi: 'Chào đón bạn lớn lên ở nơi chăm sóc' } });
    }

    // stage/path why (combined when both are specific). Juniors get their own, plainer reasons.
    if (junior && jrStage) {
      var cs0 = p.cat || [];
      var toHs = cs0.indexOf('education') !== -1 && stages.indexOf('hs12') !== -1 &&
        (cs0.indexOf('money') !== -1 || /^(grant|loan|loan_forgivable|procedure|right)$/.test(p.kind || ''));
      score += 2 + (pathHit ? 3 : 0);
      if (pathHit && STAGE_PRE[a.stage] && PATH_WHY[path]) why.push({ prio: 0, w: both(STAGE_PRE[a.stage], PATH_WHY[path]) });
      else if (cs0[0] === 'consult') why.push({ prio: 0.8, w: { en: 'Children your age can call too', vi: 'Bạn ở tuổi này cũng gọi được' } });
      else if (toHs) why.push({ prio: 0.8, w: { en: 'Good to know before grade 10', vi: 'Nên biết trước khi vào lớp 10' } });
      else if (stages.every(function (s) { return JR_STAGES[s]; })) why.push({ prio: 0, w: STAGE_WHY[a.stage] || STAGE_WHY.jhs12 });
      else why.push({ prio: 0.8, w: { en: 'Open to grade 6–9 students', vi: 'Học sinh lớp 6–9 cũng dùng được' } });
    } else if (stageHit && pathHit && STAGE_PRE[a.stage] && PATH_WHY[path]) {
      why.push({ prio: 0, w: both(STAGE_PRE[a.stage], PATH_WHY[path]) });
    } else if (pathHit && PATH_WHY[path]) {
      why.push({ prio: 0, w: { en: cap('you ' + PATH_WHY[path].en), vi: 'Bạn ' + PATH_WHY[path].vi } });
    } else if (stageHit && STAGE_WHY[a.stage]) {
      why.push({ prio: 0, w: STAGE_WHY[a.stage] });
    }

    // --- concerns -> group
    var concerns = (a.concerns || []).filter(function (c) { return catOrder().indexOf(c) !== -1; });
    var cats = p.cat || [];
    var group = null;
    var aud = audienceOf(p);
    // a record joins a group through its main category; a secondary category only counts when it matches a chosen
    // concern and the record is not for one specific group of people
    var asPrimary = false;
    // juniors who chose Money: school money (cat [education, money]) is their money
    if (junior && jrStage && concerns.indexOf('money') !== -1 && cats[0] === 'education' && cats.indexOf('money') !== -1) { group = 'money'; asPrimary = true; }
    else if (cats.length && concerns.indexOf(cats[0]) !== -1) group = cats[0];
    else if (!aud) { for (var i = 0; i < concerns.length; i++) { if (cats.indexOf(concerns[i]) > 0) { group = concerns[i]; break; } } }
    if (group) {
      var bonus = cats[0] === group || asPrimary ? 6 : 3;
      if (junior && !jrStage) bonus = cats[0] === group ? 2 : 1;
      score += bonus;
      var cl = catLabel(group);
      why.push({ prio: 2, w: { en: 'You chose “' + cl.en + '”', vi: 'Bạn chọn “' + cl.vi + '”' } });
    } else {
      if (concerns.length) score -= 2;
      group = cats[0] || 'procedures';
    }

    // --- small nudges
    if ((p.kind === 'hotline' || p.kind === 'place') && concerns.length && concerns.indexOf('consult') === -1) score -= 1;
    if (p.right) score += 1;
    if (p.repay === 'none' || p.kind === 'grant') score += 1;
    if (aud) {
      score -= 6;
      var aw = AUDIENCE_WHY[aud];
      if (aw) why.push({ prio: -1, w: { kind: 'for', en: aw.en, vi: aw.vi } });
    }
    // no home + no money after leaving care: the safety-net rights go to the top
    if (p.right && cats.indexOf('money') !== -1 && concerns.indexOf('housing') !== -1 && concerns.indexOf('money') !== -1 &&
        (a.stage === 'left0' || a.stage === 'left1' || a.stage === 'nohs')) {
      score += 5;
      why.push({ prio: 0.2, w: { en: 'You chose both a home and money', vi: 'Bạn chọn cả nhà ở và tiền' } });
    }
    if (a.urgent && urgentIds(a).indexOf(p.id) !== -1) score += 8;

    why.sort(function (x, y) { return x.prio - y.prio; });
    return { p: p, score: score, why: why.slice(0, 2).map(function (x) { return x.w; }), group: group, local: local, careNote: careNote, otherLocal: otherLocal, audience: aud };
  }

  function cmp(now) {
    return function (x, y) {
      var tx = Math.floor(x.score / 3), ty = Math.floor(y.score / 3);
      if (tx !== ty) return ty - tx;
      var rx = isFree(x.p) ? 0 : 1, ry = isFree(y.p) ? 0 : 1;
      if (rx !== ry) return rx - ry;
      var ex = EFFORT[x.p.effort] == null ? 1 : EFFORT[x.p.effort], ey = EFFORT[y.p.effort] == null ? 1 : EFFORT[y.p.effort];
      if (ex !== ey) return ex - ey;
      var dx = deadlineRank(x.p, now), dy = deadlineRank(y.p, now);
      if (dx !== dy) return dx - dy;
      if (x.score !== y.score) return y.score - x.score;
      return 0;
    };
  }

  SM.match = function (answers, opts) {
    var a = answers || (SM.state && SM.state.answers) || {};
    var now = new Date();
    var out = [];
    (SM.data.programs || []).forEach(function (p) {
      if (!p || !p.id) return;
      var r = null;
      try { r = evaluate(p, a, opts); } catch (e) { r = null; }
      if (r) out.push(r);
    });
    out.forEach(function (r, i) { r._i = i; });
    var c = cmp(now);
    out.sort(function (x, y) { return c(x, y) || x._i - y._i; });
    out.forEach(function (r) { delete r._i; });
    return out;
  };

  SM.matchSummary = function (answers) {
    var a = answers || (SM.state && SM.state.answers) || {};
    function pick(map, v) { return map[v] ? L(map[v]) : null; }
    var rows = [];
    rows.push({ key: 'stage', q: 1, label: pick(LABELS.stageShort, a.stage), set: !!a.stage });
    var ep = effPath(a);
    rows.push({ key: 'path', q: 2, label: pick(LABELS.path, ep), set: !!ep });
    var al = null;
    if (a.area === 'other') al = L({ en: 'Outside Vietnam', vi: 'Ngoài Việt Nam' });
    else if (isPrefCode(a.area)) al = prefName(a.area) || null;
    rows.push({ key: 'area', q: 3, label: al, set: !!al });
    var cs = (a.concerns || []).map(function (k) { return L(catLabel(k)); });
    if (a.urgent) cs.unshift(L({ en: 'Nowhere to stay now', vi: 'Không có chỗ ở' }));
    rows.push({ key: 'concerns', q: 4, label: cs.length ? cs.join(', ') : null, set: cs.length > 0 });
    rows.push({ key: 'age', q: 5, label: pick(LABELS.age, a.age), set: !!a.age });
    var care = a.care && a.care !== 'skip' ? pick(LABELS.care, a.care) : null;
    rows.push({ key: 'care', q: 6, label: care, set: !!care });
    return rows;
  };

  /* ---------------- the browse list and its honest counts (one rule for home, Find and Ask) ---------------- */
  function cleanArea(a) {
    var v = a && a.area;
    if (v === 'other') return v;
    return v && prefOf(v) ? String(v) : null;
  }
  /* every support the Find list holds before its own filters: usable where the person lives (o.here !== false; with
     it off, every record in Vietnam), juniors only what is open to them (o.jr !== false) */
  function browseBase(answers, o) {
    o = o || {};
    var a = answers || (SM.state && SM.state.answers) || {};
    var area = cleanArea(a), here = o.here !== false;
    var rows = SM.match({ concerns: [], area: here ? area : null }, here || !area ? null : { everywhere: true });
    if (isJunior(a) && o.jr !== false) rows = rows.filter(function (r) { return jrOk(r.p); });
    return rows;
  }
  // the number of supports in each topic (a record counts in every topic it has), plus _all
  function catCounts(answers, o) {
    var counts = { _all: 0 };
    browseBase(answers, o).forEach(function (r) {
      counts._all++;
      (r.p.cat || []).forEach(function (k) { counts[k] = (counts[k] || 0) + 1; });
    });
    return counts;
  }

  SM.matchUtil = {
    cleanArea: cleanArea, browseBase: browseBase, catCounts: catCounts,
    versioned: VERSIONED, prefSlug: PREF_SLUG, prefVersion: prefVersion, versionBase: versionBase, ownVersion: ownVersion,
    norm: norm, fold: fold, bands: BANDS, labels: LABELS, nowOpen: nowOpen, isFree: isFree, nearby: nearby,
    deadlineRank: deadlineRank, EFFORT: EFFORT, inTokyo: inTokyo, isWard: isWard,
    audienceOf: audienceOf, urgentIds: urgentIds, isJunior: isJunior, effPath: effPath, jrOk: jrOk,
    isCity: isCity, isPrefCode: isPrefCode, prefOf: prefOf, prefs: prefs, pref: pref, prefName: prefName, areaName: areaName,
    recPref: recPref, areasOf: areasOf, scopeOf: scopeOf, usableIn: usableIn,
    isKu: isKu, cityOf: cityOf, areaFull: areaFull, catLabel: catLabel
  };
})();
