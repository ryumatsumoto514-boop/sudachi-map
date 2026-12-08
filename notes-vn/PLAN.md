# PLAN — #/plan (Việc cần làm / To-do), Vietnam edition

## What changed
- **js/views/plan.js**: every SM.strings entry is now `{en, vi}` (ja/jr deleted); 2 tables, ~330 keys. Inline
  Japanese and `en() ? … : …` text replaced. `en()` now only picks text; the layout is always Latin.
  Dates: `tháng 5/2027`, `31/5/2027 (T2)`, `9/12` (vi) / `May 2027`, `31 May 2027 (Mon)`, `9 Dec` (en).
  Separators `・：（）` → `· : ()`; sheet/ICS bullets `•`; canvas line-wrap breaks at spaces only.
- Anchors for Vietnam: unknown leaving day = **31 May** (end of school year); grade 10 starts **5 Sept**;
  junior school year runs Sept→Aug (month ≥ 9 = the year the school year starts); grades 6–8 = Sept Y-4 → Aug Y-1.
- Tokyo/Kanto task overrides (LOCAL_TASK, KYOTEN, outsideTokyo) emptied; furigana hooks are no-ops.
- `who` keys now: staff · teacher · school · city (UBND xã/phường) · police (Công an xã/phường) · bank · self · org
  (`jiso` removed). PULL (still-useful after leaving) = bhyt, cutru, contacts, bank.
- Task drawer has a new **"Nguồn chính thức / Source"** row: the page the fact was checked on + "Kiểm tra ngày 8/12/2026".
- Short station names: `|` now renders as a space + `<wbr>` (Japanese needed no space; "Kế hoạchtiền" bug fixed).
- Intro SVG: the "Bây giờ / Now" flag widens with its word.
- Staff-sheet PNG: brand drawn as the app name in the display font (SM.brand.data glyphs were ja/en "Sudachi Map").
- **Bug fix (existed in v10)**: switching track (Vào lớp 10 ↔ Rời tổ) kept the old track's top card with the new
  total ("0/40"). The card is now swapped with the road.
- Countdown reads naturally: "Ngày rời tổ còn 174 ngày", "Vào lớp 10 còn 271 ngày", "Đã rời tổ 191 ngày".
- **css/plan.css**: `.tl-dr-src` / `.tl-src*` styles; removed `body.is-ruby` and `.plan-ja` rules.
- **data/timeline.js**: rebuilt. 18 groups (12 leaving, 6 junior), **56 tasks**, 31 with a source. Header documents
  the contract. **New field: `src:{org,url,checked}` (+ optional `src2`) per task** — plan.js reads both.
  Leaving: CCCD at 14 / change at 25, birth-certificate copies online, SIM in own name (15+), VNeID level 2,
  university choices (July, MOET system), vocational tuition exemption, under-18 work rules, Decree 20 (care to 16,
  up to 22 if studying; 16+ not studying: housing/job help + monthly support up to 24 months; handover record),
  bank account (under 18: counter only), renting, never lending accounts, labour contract + CCCD = BHXH number,
  BHYT on leaving, tạm trú (30 days) / VNeID registration, tuition exemption (Decree 238/2025), VBSP student loan
  (8 M VND/month from 1/1/2027, QĐ 50/2026). Junior: grade-10 exam (HCMC 2026 example dates), enrolment, BHYT/fees.

## Sources (all opened 2026-12-08)
caselaw.vn (Decree 20/2021 full text) · xaydungchinhsach.chinhphu.vn (Luật Căn cước) · congan.khanhhoa.gov.vn (VNeID
level 2; residence on VNeID) · congan.thainguyen.gov.vn (Luật Cư trú Đ27, 30 days) · luatvietnam.vn (ND 163/2024 SIM;
TT 17/2024 bank) · bocongan.gov.vn (account renting) · binhan.dongnai.gov.vn (trích lục online) · trian.dongnai.gov.vn
(CCCD = BHXH code from 1/8/2025) · hcc.nghean.gov.vn (Law 51/2024 BHYT, students) · vieclamvinhphuc.gov.vn (Labour
Code under-18) · hatinh.gov.vn ×2 (Decree 238/2025; QĐ 50/2026) · baohatinh.vn (2026 university schedule) ·
tuoitre.vn (HCMC grade-10 2026). Also checked: MOH took social protection + children (Decree 42/2025, from 1/3/2025).

## Left out / unsure (phrased as "ask staff", no number)
- Dorm priority for care leavers; NGO/religious homes' own leaving ages; local aftercare programmes (NGO agent's job).
- Student BHYT support % (sources disagree 30%/50%): only "the state helps pay".
- Current VBSP student-loan cap before 2027 and where to file: vbsp.org.vn returned 503 — not stated.
- Grade-10 dates differ by province: HCMC 2026 is given as an example only.

## For other agents
- **GOV/NGO**: timeline `p:` uses these ids — create them or tell the integrator the real ids (missing ids are
  dropped silently): `vn-tro-giup-xa-hoi`, `vn-can-cuoc`, `vn-vneid`, `vn-trich-luc-khai-sinh`, `vn-mien-hoc-phi`,
  `vn-bhyt`, `vn-cu-tru`, `vn-vbsp-hssv`. Program `ask` items are read with `SM.L` (so `{en,vi}` works).
- **ENGINE**: canvas sheet uses `--font-display`/`--font-body`; if SM.brand gains a vi lockup with path data we can
  draw it again. strings-check: plan.js reports only `dynamic plan.who.*` (8 keys, all defined).
- **LEARN**: tasks link `#/tools/money` and `#/tools/check` — keep those routes.
- **Integrator**: hrefs `#/find/cat/consult`, `#/find` used.

## Tested (headless Chrome, port 8103)
Q1 → Q2 (hs / jhs grade / already left), road, drawer + source row, not-for-me, own task, ICS sheet + file,
staff sheet + PNG (1080×1293), date sheets (both tracks), track switch; 320×700, 390×844, 1100×800, 1280×800;
vi + en. No console errors; no Japanese characters in #view. Known: desktop station names wrap to 2–3 lines
at 1100–1280 (13 columns), words never split.
