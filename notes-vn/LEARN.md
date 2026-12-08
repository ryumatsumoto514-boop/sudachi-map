# LEARN — notes (Vietnam edition)

Files: data/learn.js, data/tools.js, js/views/learn.js, js/views/tools.js, css/learn.css, js/illus.js.
Two sessions (the first was cut off by a usage limit); this file is written at the end of the second.

## What changed
- data/learn.js: 19 Vietnam lessons, en/vi, 4–7 steps each (57 text, 19 quiz, 8 compare, 5 calc), each with
  `sources` + `checked: '2026-12-08'`. `learnFacts` / `learnCalc` (interest, takehome, budget) rebuilt for VND
  (BHXH 8% + BHYT 1.5% + BHTN 1%, personal income tax 15.5M allowance / 6.2M per dependant, 5 brackets).
- data/tools.js: Vietnam scripts (Vietnamese only on purpose, polite "em / anh chị": commune office, first helpline call,
  talk to a carer, grade-10 costs, renting a room, job centre, fees/loans, registering temporary residence),
  checklist (4 scenes, 19 items incl. account/SIM lending, fake police, "easy job abroad"), 7 sourced info notes.
  Money tool presets = minimum-wage **regions I–IV, Decree 293/2025/NĐ-CP (from 1 Jan 2026)**: 5.31M / 4.73M / 4.14M /
  3.70M a month (hourly 25,500 / 22,700 / 20,000 / 17,800). Example income = region wage − 10.5% insurance. Food =
  1.4M (NSO Household Living Standards Survey 2024, national). Rent/utilities/etc start at 0 (no official statistic,
  the person types their own). `regionsByPref` picks the start region from answers.area (34 province codes).
  Pocket-money mode (grades 6–12) uses example numbers only + Labour Code Art. 145–146 limits for under-18s.
- Fixed dead ids this session: lessons/checks linked to non-existent programs (vn-bhyt, vn-vbsp-hssv, vn-labour-hotline,
  vn-mien-hoc-phi, vn-tro-giup-xa-hoi) → real GOV ids (vn-the-bhyt-mien-phi, vn-vay-von-hoc-sinh-sinh-vien,
  vn-trung-tam-dich-vu-viec-lam, vn-tro-giup-phap-ly, vn-mien-hoc-phi-dai-hoc-nghe / -cong-lap, vn-roi-trung-tam-hoa-nhap,
  vn-tong-dai-111). Check page "learn more" used old Japanese lesson ids → new ids.
- js/illus.js: every alt is now {vi, en} (no Japanese; "Tokyo"/"hanko" wording removed), API falls back vi→en.
  Old Japanese lesson covers removed; 19 `learn-cover-<id>` registered: 7 newly drawn, prop-only
  (bank card + phone, wage-region bars, phishing hook, SIM + ID card, savings jar, signed contract, suitcase + warning
  flag), 12 reuse earlier art (bhyt cover now shows 2 of 10 squares, figure removed from the rent cover).
- css/learn.css: money tool fixes for long VND numbers (big balance wraps its unit, in/out and breakdown columns wider,
  320 px floating bar keeps the amount), Vùng I–IV control no longer collapses on desktop.

## Lesson ids (for FIND's lexicon `l:`) — id · cat · level
tai-khoan-ngan-hang money all · ngan-sach-thang money all · luong-toi-thieu work all ·
vay-online-tin-dung-den money all · lua-dao-online consult all · sim-chinh-chu procedures all ·
bhyt-di-kham procedures all · tro-giup-phap-ly consult all · duoi-18-di-lam work jr · nap-game money jr ·
tiet-kiem-lai-suat money jr · hop-dong-lao-dong work hs · phieu-luong-bao-hiem work hs ·
thue-thu-nhap-ca-nhan work hs · the-tin-dung-tra-sau money hs · thue-phong-dat-coc housing hs ·
tam-tru-chuyen-nha procedures hs · vay-hoc-sinh-sinh-vien education hs · di-lam-nuoc-ngoai work hs
Routes kept: #/learn, #/learn/<id>, #/tools/money, #/tools/check, #/tools/script.

## Main sources (all opened 2026-12-08; full list in the S / SRC tables of the two data files)
Decree 293/2025/NĐ-CP (minimum wage) · Labour Code 2019 consolidated 125/VBHN-VPQH · Luật BHXH 2024 contribution rates ·
Resolution 110/2025/UBTVQH15 + Decree 253/2026 (personal income tax) · NSO Living Standards Survey 2024 ·
Circular 17/2024/TT-NHNN (accounts) · Decree 163/2024 (SIM registration) · Decree 147/2024 (games) ·
Bộ Công an warnings (account lending, "online kidnapping", tín dụng đen) · chinhphu.vn BHYT pages ·
Civil Code Art. 21, 328 · Luật Cư trú 2020 · Decision 50/2026/QĐ-TTg (student loans) · Law 22/2026/QH16 (work abroad).

## Tests
Headless Chrome (playwright + /usr/bin/google-chrome, port 8104), vi + en × 390×844, 320×640, 1280×800:
#/learn, 3 lessons walked to the end (ngan-sach-thang calc, phieu-luong-bao-hiem calc, lua-dao-online quiz),
#/tools/money, #/tools/check (3 ticks → level shown), #/tools/script. 0 console errors, no Japanese in
body.innerText, no horizontal page scroll. `node tools/strings-check.js`: nothing flagged in my files.

## Gaps / for others
- No official rent statistic for one person in Vietnam → rent etc. are typed by the user (by design).
- Food 1.4M is a national average (NSO gives no regional split); regionsByPref is coarse (by province, while the
  decree sets the region by commune/ward) — the user can switch region.
- No national labour-complaint hotline record exists in GOV data; work lessons link the job centre + legal aid.
- Checklist info notes link programs only (SOS-only lines like 113 are named in the text, not linked).
- FIND: add the lesson ids above to data/lexicon.js. ENGINE/FIND: other views' `illus({label:{ja…}})` callers should
  pass {vi,en} (illus falls back to en).
