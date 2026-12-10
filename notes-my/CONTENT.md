# CONTENT (Malaysia) — data/learn.js, data/tools.js, data/timeline.js
Checked 2026-12-10. Node vm validation passes: contracts, en+ms on every text, no VI/JA chars, every source has url (+checked).

## Lessons (20) — id · cat · level (for UI-B lexicon)
akaun-bank-pertama money all · akaun-keldai money all · bajet-gaji-bulanan money all (budget calc)
gaji-minimum work all · slip-gaji-kwsp-perkeso work hs (takehome) · kontrak-kerja-pertama work hs
kerja-bawah-18 work jr · ptptn-biasiswa education hs · bnpl-kad-kredit money hs (interest)
akpk-bantuan-hutang money all · scam-dalam-talian consult all · kerja-luar-negara work hs
ah-long money all (interest) · sewa-bilik housing hs · talian-telefon procedures all
simpanan-faedah money jr · cukai-pendapatan work hs (takehome) · belanja-game money jr
mykad-dokumen procedures all · bantuan-guaman consult all
Glossary terms used: KWSP/EPF, PERKESO/SOCSO, SIP/EIS, PCB, LHDN, AKPK, PTPTN, SSPN, BNPL, Ah Long, akaun keldai, NSRC 997, JPN, JBG, STR, i-Kredit, PIDM.

## Calculators
takehome(1700) = 1700 − 187 (EPF 11%, ceil) − 8.50 (SOCSO 0.5%) − 3.40 (EIS 0.2%) − tax 0 = 1501.10.
SOCSO/EIS use plain % of min(gross, 6000), not the official contribution table (small rounding gap).
Tax: YA2023–25 bands, reliefs self 9,000 / EPF 4,000 / SOCSO 350, rebate 400 up to 35,000 chargeable.

## Links
related / p / checkInfo.ids / simJr.programs now point at ids in programs-my-*.js and sos.js (all resolve).
Timeline p uses program ids only (plan.js resolves via SM.program); lessons also use sos ids (my-nsrc-997, my-999, my-talian-kasih, my-jbg).

## Timeline: 56 tasks (43 leaving in 12 groups, 13 junior in 6 groups)
33 fact tasks carry src{org,url,checked} (some src2); 23 advice-only tasks (talk, folder, contacts…) have no src and no figures.

## Requests for UI-A (plan.js)
- School year is Jan–Dec: junior groups use months 1–12 of one calendar year; adapt any Apr–Mar logic.
- `who:'city'` = government counter (JPN/JKM/LHDN/JTK): label it so.
- New fields: src, src2 (show as source link); hrefs used: #/sos, #/learn/<id>, #/tools/money, #/tools/check.
- plan.js line ~413 still reads o.ja / o.jr; tasks only have en/ms.

## Requests for UI-B (tools.js)
- sim presets: ft (region 'national', income 1501.10), own; defaultPreset 'ft'. New expense key 'ptptn'.
- minWage is a map with one key 'national' {month 1700, hour 8.72, day6 65.38, from 2025-02-01}.
- simJr presets f13 / f45, defaultPreset f13, wage {region:'national', hours 4, days 8}.

## Gaps
- No official per-person living cost: DOSM HES 2024 is household-level (RM5,566; food 876, housing 1,307, transport 611), so presets leave costs 0 for user input.
- No published JKM aftercare / leaving-care procedure; tasks 'until' and 'home' are advice only.
- PKSK (Kolej Vokasional entry) dates and the 2027/28 matriculation window are not yet announced.
- kwsp.gov.my, perkeso.gov.my, mohr/jtksm, upu.mohe.gov.my were unreachable from here; secondary official pages used (see below).

## Double-check before launch
- Act 350 age bands: lawplayer reprint shows old 14/16 definitions; 2019 amendment (A1586: child <15, young person <18) taken from wageindicator.
- EPF 11% from MyGov page; SOCSO 0.5%/EIS 0.2% from MIDA; RM6,000 ceiling (1 Oct 2024) from RTM — confirm on perkeso.gov.my.
- Minimum wage gazette P.U.(A) 376/2024 read from an amcham.com.my copy; RM2,000 from June 2027 is a Budget 2027 announcement (Bernama), not yet gazetted.
- Consumer Credit Act 2025 in force 1 Mar 2026: source RinggitPlus (not official).
- Credit card 18% cap comes from a 1998 BNM rule; age 21 / RM24k income from UOB + BNM.
- Rental deposit 2 + 0.5–1 months is market practice (The Edge), not law; Residential Tenancy Act not in force.
- Driving licence ages (motorcycle 16, car 17): mapping of class to age inferred from MyGov page.
- Prepaid SIM limit 5 per telco from 26 Feb 2026 (The Star report of MCMC rule).
- s.424B penalty from Bernama court report; Poipet rescue (60 Malaysians) from The Star.
