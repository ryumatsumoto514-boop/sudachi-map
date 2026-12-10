/* Peta Keluar Sarang (Malaysia edition) — match.js (UI-B)
   Tag-based scoring of the program records against the six answers (SPEC-my §5–6; forked from the Vietnam edition). Nothing here touches the network
   or storage.

   Areas (SPEC-vn §5): answers.area is a 2-digit state / FT code ('10'), 'other' (outside Malaysia) or null. There is no
   city / district level any more, so isCity() is always false and every area is a province.
   Records: basis 'national' · 'pref' (a province's own office or program, field pref: '79') · 'npo';
   for.areas [] = all of Malaysia, ['79'] = that province only (an NGO with offices in several provinces lists them).
     area = province X → records with no area limit, records naming X; another province's own records are out
     'other'          → national + NGO records with no area limit only
     null             → everything; a record limited to some provinces stays, a step lower
   Junior logic (stage jhs12/jhs3 or age a12): a record is hidden when for.age.min > 15, or when its stages do not
   include jhs12/jhs3 — unless stages is [] and the record is open to under-15s. Path 'hs' (Form 4 / vocational after Form 3) is
   the junior form of 'study'; the two map onto each other when the stage answer changes.

   SM.match(answers)        -> [{ p, score, why:[{en,ms,kind?}], group, local, careNote }] sorted by fit
   SM.matchSummary(answers) -> [{ key, q, label, set }] for the answers bar (all 6 questions, in order)
   SM.matchUtil             -> helpers shared with the views (names kept from v8; city / ward helpers are inert)
   why lines are {en, ms} plus an optional kind: 'for' (who the service is for) or 'note' (a tip); plain lines are
   reasons. */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};

  function L(o) { return SM.L ? SM.L(o) : (o && (o.ms || o.en || o)) || ''; }
  function lang() { try { return SM.lang ? SM.lang() : 'ms'; } catch (e) { return 'ms'; } }

  /* ---------------- answer labels (shared with find.js) ---------------- */
  var LABELS = {
    stage: {
      jhs12: { en: 'Form 1–2', ms: 'Tingkatan 1–2' },
      jhs3: { en: 'Form 3', ms: 'Tingkatan 3' },
      hs12: { en: 'Form 4', ms: 'Tingkatan 4' },
      hs3: { en: 'Form 5 (SPM year)', ms: 'Tingkatan 5 (tahun SPM)' },
      left0: { en: 'Left care < 1 year ago', ms: 'Keluar dari jagaan kurang 1 tahun' },
      left1: { en: 'Left care 1+ years ago', ms: 'Keluar dari jagaan 1 tahun lebih' },
      nohs: { en: 'Not in school', ms: 'Tidak bersekolah' }
    },
    stageShort: {
      jhs12: { en: 'Form 1–2', ms: 'Tingkatan 1–2' }, jhs3: { en: 'Form 3', ms: 'Tingkatan 3' },
      hs12: { en: 'Form 4', ms: 'Tingkatan 4' }, hs3: { en: 'Form 5', ms: 'Tingkatan 5' },
      left0: { en: 'Left < 1 yr', ms: 'Keluar < 1 thn' }, left1: { en: 'Left 1+ yrs', ms: 'Keluar 1+ thn' },
      nohs: { en: 'Not in school', ms: 'Tidak bersekolah' }
    },
    path: {
      hs: { en: 'Form 4 or vocational after Form 3', ms: 'Tingkatan 4 atau vokasional selepas Tingkatan 3' },
      study: { en: 'Keep studying', ms: 'Sambung belajar' },
      work: { en: 'Work', ms: 'Bekerja' },
      unsure: { en: 'Not decided yet', ms: 'Belum pasti' }
    },
    age: {
      a12: { en: '12–14', ms: '12–14 tahun' },
      a15: { en: '15–17', ms: '15–17 tahun' }, a18: { en: '18–19', ms: '18–19 tahun' },
      a20: { en: '20–22', ms: '20–22 tahun' }, a23: { en: '23+', ms: '23 tahun ke atas' }
    },
    care: {
      facility: { en: 'JKM children\'s home', ms: 'Rumah kanak-kanak JKM' },
      foster: { en: 'Foster family / relatives', ms: 'Keluarga angkat / saudara' },
      jhome: { en: 'NGO or religious care centre', ms: 'Pusat jagaan NGO / agama' },
      other: { en: 'Somewhere else', ms: 'Tempat lain' },
      skip: { en: 'Prefer not to say', ms: 'Tidak mahu jawab' }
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
  // 'hs' (Form 4 / vocational after Form 3) is the junior form of 'study': map so an answer given under one stage still means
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
    housing: { en: 'Home', ms: 'Rumah' }, money: { en: 'Money', ms: 'Wang' }, education: { en: 'Study', ms: 'Pendidikan' },
    work: { en: 'Work', ms: 'Kerja' }, procedures: { en: 'Papers', ms: 'Dokumen' }, consult: { en: 'Talk', ms: 'Berbual' }
  };
  function catLabel(k) {
    var c = SM.CATS && SM.CATS[k], f = CAT_FALLBACK[k] || { en: k, ms: k };
    if (!c) return f;
    return { en: c.en || f.en, ms: c.ms || f.ms };
  }

  /* ---------------- text normalisation (search) ---------------- */
  // NFKC, lower case, diacritics folded (NFD marks dropped), spaces and punctuation dropped,
  // so 'Pulau Pinang' and 'pulau  pinang' both become 'pulaupinang'.
  function fold(s) {
    s = String(s == null ? '' : s);
    try { s = s.normalize('NFKC'); } catch (e) { }
    s = s.toLowerCase();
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
  // 'Pulau Pinang' / 'Penang' (the everyday name; the official one is p.name)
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
  // v7 kept one row per scheme run by each prefecture; here the state records are separate programs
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
    jhs12: { en: "You're in Form 1–2", ms: 'Kamu di Tingkatan 1–2' },
    jhs3: { en: "You're in Form 3, the year you choose Form 4 or vocational school", ms: 'Kamu di Tingkatan 3, tahun kamu pilih Tingkatan 4 atau sekolah vokasional' },
    hs12: { en: "You're in Form 4", ms: 'Kamu di Tingkatan 4' },
    hs3: { en: "You're in Form 5, the SPM year", ms: 'Kamu di Tingkatan 5, tahun SPM' },
    left0: { en: 'You left care less than a year ago', ms: 'Kamu keluar dari jagaan kurang setahun lalu' },
    left1: { en: 'You can use it after leaving care', ms: 'Kamu masih boleh guna selepas keluar dari jagaan' },
    nohs: { en: 'You can use it without being in school', ms: 'Boleh guna walaupun tidak bersekolah' }
  };
  var STAGE_PRE = {
    jhs12: { en: "You're in Form 1–2 and ", ms: 'Kamu di Tingkatan 1–2 dan ' },
    jhs3: { en: "You're in Form 3 and ", ms: 'Kamu di Tingkatan 3 dan ' },
    hs12: { en: "You're in Form 4 and ", ms: 'Kamu di Tingkatan 4 dan ' },
    hs3: { en: "You're in Form 5 and ", ms: 'Kamu di Tingkatan 5 dan ' },
    left0: { en: 'You just left care and ', ms: 'Kamu baru keluar dari jagaan dan ' },
    left1: { en: 'You have left care and ', ms: 'Kamu sudah keluar dari jagaan dan ' }
  };
  var PATH_WHY = {
    hs: { en: 'want to go on to Form 4 or vocational school', ms: 'mahu sambung ke Tingkatan 4 atau sekolah vokasional' },
    study: { en: 'want to keep studying', ms: 'mahu sambung belajar' },
    work: { en: 'want to work, or already work', ms: 'mahu bekerja, atau sudah bekerja' }
  };
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function both(pre, path) { return { en: pre.en + path.en, ms: pre.ms + path.ms }; }

  /* ---------------- audience-specific records ---------------- */
  // Records made for one group of people rank lower (we never ask about these things) and carry a visible
  // "for whom" line so nobody wonders why a women's service is in their list. Set by the data: p.audience.
  var AUDIENCE_WHY = {
    women: { en: 'A service for women and girls', ms: 'Untuk wanita dan remaja perempuan' },
    boys: { en: 'A service for boys and young men', ms: 'Untuk remaja lelaki' },
    girls: { en: 'A service for girls', ms: 'Untuk remaja perempuan' },
    disability: { en: 'For people with a disability', ms: 'Untuk orang kurang upaya (OKU)' },
    foreign: { en: 'For people from other countries', ms: 'Untuk orang dari negara lain' },
    ethnic: { en: 'For Orang Asli and indigenous young people', ms: 'Untuk anak muda Orang Asli dan pribumi' }
  };
  function audienceOf(p) { return (p && p.audience) || null; }
  function hasJrStage(p) {
    var st = (p && p.for && p.for.stages) || [];
    return st.indexOf('jhs12') !== -1 || st.indexOf('jhs3') !== -1;
  }
  /** may this record be shown to a junior (Form 1–3, or 12–14) at all? (answers-independent; also used by the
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
  var URGENT_IDS = ['my-ngo-yayasan-chow-kit', 'my-jkm-jagaan-perlindungan', 'my-ngo-wao'];
  var CHILD_ONLY = { 'my-jkm-jagaan-perlindungan': 1 };
  var URGENT_JR = ['my-jkm-jagaan-perlindungan', 'my-ngo-yayasan-chow-kit'];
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
  SM.tokyoVersion = {};   // (v7 Tokyo versions of national schemes: none in Malaysia)
  /* o.everywhere: every record in Malaysia, whatever the area (Find with "usable where you live" turned off) */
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
      var nm = prefName(area, true), nmMs = prefName(area, false);
      if (nm) why.push({ prio: 0.5, w: a.stage === 'hs3' || a.stage === 'hs12' ?
        { en: 'For people in ' + nm, ms: 'Untuk penduduk ' + nmMs } :
        { en: 'You live in ' + nm, ms: 'Kamu tinggal di ' + nmMs } });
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
    // Form 5 and wants to study: university / college money first; Form 4 entry records step back
    if (a.stage === 'hs3' && path === 'study') {
      if (stages.indexOf('jhs3') !== -1 && paths.indexOf('study') === -1) score -= 4;
    }
    // --- age band overlap
    var band = BANDS[a.age];
    if (band && a.stage === 'jhs3' && band[1] < 15) band = [band[0], 15];  // Form 3: 15 during the year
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
        why.push({ prio: 1, w: { en: 'Made for young people who grew up in care', ms: 'Dibuat untuk anak muda yang membesar dalam jagaan' } });
      } else {
        careNote = true; score += 1;
        why.push({ prio: 1, w: { en: 'For young people who grew up in care', ms: 'Untuk anak muda yang membesar dalam jagaan' } });
      }
    } else if (cares.length && answeredCare && cares.indexOf(care) !== -1) {
      score += 3;
      why.push({ prio: 2, w: care === 'facility' ?
        { en: 'Open to young people from JKM children\'s homes', ms: 'Terbuka untuk anak muda dari rumah kanak-kanak JKM' } :
        care === 'jhome' ? { en: 'Open to young people from NGO and religious care centres', ms: 'Terbuka untuk anak muda dari pusat jagaan NGO dan agama' } :
        care === 'foster' ? { en: 'Open to young people in foster or kinship care', ms: 'Terbuka untuk anak muda dalam keluarga angkat atau tinggal dengan saudara' } :
        { en: 'Welcomes young people who grew up in care', ms: 'Mengalu-alukan anak muda yang membesar dalam jagaan' } });
    }

    // stage/path why (combined when both are specific). Juniors get their own, plainer reasons.
    if (junior && jrStage) {
      var cs0 = p.cat || [];
      var toHs = cs0.indexOf('education') !== -1 && stages.indexOf('hs12') !== -1 &&
        (cs0.indexOf('money') !== -1 || /^(grant|loan|loan_forgivable|procedure|right)$/.test(p.kind || ''));
      score += 2 + (pathHit ? 3 : 0);
      if (pathHit && STAGE_PRE[a.stage] && PATH_WHY[path]) why.push({ prio: 0, w: both(STAGE_PRE[a.stage], PATH_WHY[path]) });
      else if (cs0[0] === 'consult') why.push({ prio: 0.8, w: { en: 'Children your age can call too', ms: 'Kanak-kanak seusia kamu pun boleh telefon' } });
      else if (toHs) why.push({ prio: 0.8, w: { en: 'Good to know before Form 4', ms: 'Elok tahu sebelum masuk Tingkatan 4' } });
      else if (stages.every(function (s) { return JR_STAGES[s]; })) why.push({ prio: 0, w: STAGE_WHY[a.stage] || STAGE_WHY.jhs12 });
      else why.push({ prio: 0.8, w: { en: 'Open to Form 1–3 students', ms: 'Murid Tingkatan 1–3 juga boleh guna' } });
    } else if (stageHit && pathHit && STAGE_PRE[a.stage] && PATH_WHY[path]) {
      why.push({ prio: 0, w: both(STAGE_PRE[a.stage], PATH_WHY[path]) });
    } else if (pathHit && PATH_WHY[path]) {
      why.push({ prio: 0, w: { en: cap('you ' + PATH_WHY[path].en), ms: 'Kamu ' + PATH_WHY[path].ms } });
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
      why.push({ prio: 2, w: { en: 'You chose “' + cl.en + '”', ms: 'Kamu pilih “' + cl.ms + '”' } });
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
      if (aw) why.push({ prio: -1, w: { kind: 'for', en: aw.en, ms: aw.ms } });
    }
    // no home + no money after leaving care: the safety-net rights go to the top
    if (p.right && cats.indexOf('money') !== -1 && concerns.indexOf('housing') !== -1 && concerns.indexOf('money') !== -1 &&
        (a.stage === 'left0' || a.stage === 'left1' || a.stage === 'nohs')) {
      score += 5;
      why.push({ prio: 0.2, w: { en: 'You chose both a home and money', ms: 'Kamu pilih rumah dan wang' } });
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
    if (a.area === 'other') al = L({ en: 'Outside Malaysia', ms: 'Luar Malaysia' });
    else if (isPrefCode(a.area)) al = prefName(a.area) || null;
    rows.push({ key: 'area', q: 3, label: al, set: !!al });
    var cs = (a.concerns || []).map(function (k) { return L(catLabel(k)); });
    if (a.urgent) cs.unshift(L({ en: 'Nowhere to stay now', ms: 'Tiada tempat tinggal sekarang' }));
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
     it off, every record in Malaysia), juniors only what is open to them (o.jr !== false) */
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
