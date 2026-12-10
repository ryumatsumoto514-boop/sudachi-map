# CRITIC — Malaysia edition review (2026-12-10)

Method: I read SPEC-my, notes-my/*, notes-vn/CRITIC. I opened 20 source pages with curl and checked them against the records.
I ran headless Chrome on :8220 / :8110 at 390×844, 1280×800 and 320 px, in ms and en. I walked through the opening (?lx=1),
3 personas through Q1–Q6 to results, 4 program pages, the map, the to-do list on first visit (the "left care" road), a lesson,
the money tool, Ask with Malay crisis words, the SOS sheet and quick exit (it goes to Google "cuaca"). `node tools/strings-check.js`
is clean, the smoke test has 0 errors and 0 overflow, and all data files load. Nothing is committed.

## Fixed (about 50 items)
Glossary and Malay
- **Tugasan → Senarai Tugas** in 26 strings: tab, h1, the hints for save, home, offline, ask/find groups, about, the .ics name
  and the search words. "Tugasan" in a school context means homework or assignment. In running text the word is now "tugas".
  At 320–479 px the tab label goes onto 2 lines ("Senarai / Tugas"; base.css breakpoint 379 → 479 px). Before this it was cut off at 390.
- Plan: "Tingkatan 4 atau lebih tua" (older, as for a person) → "Tingkatan 4 ke atas". At 1280, "Sekolah menengah rendah
  (Tingkatan 1–3)" broke inside "1–3", so it is now "Tingkatan 1–3". The .ics switch "Guna nama biasa yang peribadi" → "Sembunyikan kata
  seperti “jagaan” dan “bantuan”" (en to match).
- e-wallet → e-dompet. "Walaupun kamu sudah terbuat" → "Kalau kamu sudah terlibat…". "tab baru" → "tab baharu" (same as core).
  "Bantuan negeri keluar bila…" → "muncul" ("keluar" clashes with "leaving"). The filter-empty line is reworded. Learn h1 → "Asas wang dan dokumen".
- Placeholders were cut off at 320/390: Q3 search → "Taip negeri (cth. KL, Penang)", Ask → "cth. tak cukup duit sewa", Find → "cth. sewa,
  biasiswa, MyKad". The money tool rows "Makan dan mi…" / "Hiburan dan k…" now have short labels (Makanan / Hiburan).
- Results "Jawapan kamu": "Tingkatan 4 atau vokasional selepas Tingkatan 3" ran under "Tukar". The label is shorter now, and answers can wrap (find.css).
- Program page: "Sederha|na" broke mid-word in the effort cell (program.css: break-word + the row can wrap).
Facts and data
- JKM protection record had the tag "Ada tarikh tutup" (has a deadline) although its deadline is "any time". It now has `always:true`.
- "Percuma" was invented for **112 and HEAL 15555** in Ask, the program page, Find and the map. GOV left `free:null` on both, so I removed it in 4 places.
- "Tak perlu bayar balik / No payback" showed on hotlines (Befrienders, MIASA) and on JBG (which has an RM10 fee): repay is now null.
- JBG state hooks said "bantuan guaman **percuma**" → "perlukan peguam … tak mampu bayar mahal" (registration fee is RM10).
- SARA: amount now leads with what every 18+ gets (RM100). The RM150/month is only for STR recipients (single STR starts at 21), and an
  18-year-old who has left care saw it as the #1 result. Its "Hak kamu" (legal right) tag is removed (it is a scheme, not a right).
- Zakat record name → "…untuk orang Islam yang memerlukan (asnaf)". It is in the top 3 for non-Muslim users too, so the name has to say who it is for.
- The 30 program phone numbers are now printed in Malaysian format (03-7627 2929). Before, they showed as raw digits in Ask, program and plan. tel: links
  strip non-digits, so nothing breaks. Note: /home/user/govbuild-my/validate.js still demands digits-only and will flag them. Its rule is out of date.
- `SM.fmtVND` alias removed (no callers left). /home/user/qa/smoke-my.js used two Vietnamese-era ids; I fixed them.

## Checked against the source today (match)
Talian Kasih 15999 24/7 toll-free + WhatsApp 019-261 5999 (malaysia.gov.my, upd. 11/3/2026). MERS 999 agencies. Befrienders KL
24 h, Penang 3pm–midnight, KK 7–10pm, Kuching. MIASA 1800 180 066 free 24 h + WA 03-9765 6088. WAO 03-3000 8858 Mon–Fri 9–5, Sat–Sun
8–4, TINA 24 h. P.S. The Children 018-236 3252. HEAL 15555 8am–midnight (The Star 7/1/2026). BKK RM200 (7–18) / RM250 (≤6), max RM1,000.
MyKad 12: free within 30 days, RM10 until 16. MyKad 18 mandatory (Reg. 18), no fine if done by 25 (JPN FAQ). Birth-cert extract RM5 (search RM10).
PTPTN repay from month 13 (no charge before). Deferment ≤RM2,500 and RM50 min for 2,501–3,000 (RTM 3/11/2026). STR single RM600, 21–59, ≤RM2,500.
SARA RM150/month (max 1,800) and RM100 for 18+ (Utusan, Budget 2027). Minimum wage RM1,700 → RM2,000 from June 2027 (Utusan).
JBG RM10, full aid ≤RM50,000, partial to RM70,000. JKM institutions (malaysia.gov.my). timeline/learn/programs agree on ages, MyKad, RM5, JBG, STR and PTPTN.
**Not reachable today:** jkm.gov.my (timeout), perkeso.gov.my (timeout), kwsp.gov.my (403). So JKM aftercare, the SOCSO/EIS tables and EPF rates rest on secondary pages.

## Left for Ryu (with reasons)
- Ranking: GIATMARA (Bumiputera only) is #1 for a Form 3 girl who wants Form 4. SARA and Skim Perubatan MADANI rank high for every leaver.
  This is a match.js weighting decision, not a text bug. The questions ask neither religion nor ethnicity.
- JBG state records show "Dikendalikan oleh: Sabah" (basis `pref`), but JBG is a federal department. Changing the basis would break the state filter.
- Budget 2027 raises personal tax relief RM9,000 → RM12,000 (Utusan). The tax lesson/calculator uses RM9,000, which is correct for 2026 income. Update it in 2027.
- Take-home RM1,501.10 uses flat 0.5% / 0.2%. The official SOCSO/EIS bands give about RM8.25 / RM3.30 at RM1,700, but I could not open perkeso.gov.my.
- Plan does not reuse Find's stage. "Just left" + "Tak pasti" assumes 31 Dec last year (344 days ago), so the road opens at "Enam bulan".
- The tab label is on 2 lines at ≤479 px. If Ryu prefers one line, the shortest clear option is "Tugas".
- Map at 390 px: Malaysia is small in the default fit, and city labels sit under the markers at z≈4 (cosmetic, as in VN).

## Ryu: please check these by phone
1. JKM (any district office): is there any support after 18 for care leavers (aftercare, Bantuan Latihan Perantis 16–35)?
2. 112 from a mobile: free, and still routed to MERS 999? (source is from 2015)
3. Talian HEAL 15555: is the call free? Hours 8am–midnight?
4. Befrienders KL 03-7627 2929: is the call itself free (it is an ordinary landline)?
5. P.S. The Children 018-236 3252: hours of the crisis line (the page lists office hours only, Mon–Fri 8:30–5:30).
6. SARA "RM100 for all 18+": once or twice in 2027 (before Hari Raya *and* before Hari Kebangsaan)? Does a care leaver need to do anything?
7. Minimum wage RM2,000 from June 2027: gazetted yet, and the exact exemption for small firms?
8. PTPTN: is the 1% ujrah still the rate in 2027? Is the first-class exemption kept?
9. JKM Negeri Selangor: 03-5545 2599 or 03-5545 5598?
10. SOCSO/EIS employee share at RM1,700 (official table): RM8.25 / RM3.30?
11. OrphanCare branch numbers (010-283 0528, 019-726 2368, 04-442 3900): which office is which?
12. Bantuan Am: the same scheme and rates (RM150–500) in all states, incl. Sabah/Sarawak?
