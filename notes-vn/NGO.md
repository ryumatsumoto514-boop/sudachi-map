# NGO — notes and report (Vietnam round)
## What I changed
- `data/programs-vn-ngo.js`: replaced the placeholder with **27 records** (IIFE → `SM.data.programs`, `basis: 'npo'`,
  ids `vn-ngo-…`). Every record cites a page I opened, `checked: '2026-12-08'`; 2025–2026 activity seen for every org.
- Validated in node vm (`window={}`): 0 errors — unique ids, en+vi on every text field, no Japanese, source.url +
  checked, valid stage/path/care/cat codes, province codes from SPEC §5, lat/lng inside Vietnam, location `pref` inside
  `for.areas`.
- Geocoding: OSM Nominatim, 1 req/s, UA `sudachi-map-build`. Named OSM places for 6 SOS villages; the rest are
  **street-level** (the note says so). `lat/lng: null` for KOTO's training centre (commune only); shelter addresses
  are secret and not mapped.
## Counts
- 27 records from 16 organisations / programmes (SOS 3, Blue Dragon 4, Pacific Links 3, Hoa Sữa 2, Hagar 2,
  Maison Chance 2, others 1 each). 18 national (`areas: []`), 9 limited to provinces. careOnly: 3
  (SOS village, SOS youth house, Hue Help university funding).
- By category: housing 10, money 10, education 16, work 9, procedures 3, consult 10 (records can have several).
  Kinds: service 14, grant 6, place 4, consult 2, hotline 1.
- Provinces with a map pin or `areas`: 01 11 24 31 38 46 48 52 68 79 86 92 96 (north 5, central 5, south 3+).
  SOS adds 9 pins; Hà Nội 4 orgs, TP.HCM 4, Đà Nẵng 3.
- Below the 35–60 target on purpose: many candidates could not be confirmed (below); no padding.
## Big finding — GOV/PLAN/LEARN please read
- **SOS Vietnam was reorganised in 2026.** QĐ 735/QĐ-TTg (24/4/2026): 8 of 17 villages (Vinh, Thái Bình, Việt Trì,
  Đồng Hới, Pleiku, Nha Trang, Hà Nội/Mai Dịch, Huế) handed over in full to local government by 30/6/2026; all 10
  Hermann Gmeiner schools, 14 SOS kindergartens and the Việt Trì vocational school also handed over (June 2026). The
  9 remaining villages: Ministry of **Health** + SOS International still discussing (SOS open letter 18/11/2026,
  sosvietnam.org). → GOV: those 8 ex-SOS villages are now provincial facilities (Nghệ An 40, Hưng Yên 33 [Thái Bình],
  Phú Thọ 25, Quảng Trị 44 [Đồng Hới], Gia Lai 52, Khánh Hòa 56, Hà Nội 01, Huế 46). Anything saying "17 SOS villages" is out of date.
- Peace House (Ngôi nhà Bình Yên) is now a unit of the Office of the VFF Central Committee (Tiền Phong 21/5/2026),
  hotline **1900 96 96 80, 24/7** (1900 = charged). GOV may want it in `sos.js` (group abuse/home).
- Hagar toll-free **1800 8284** 24/7 (published as "1-800-8284", calls inside VN) and 0934 111 967 (Zalo);
  CSAGA free line **024 3333 5599**; Pacific Links trafficking/scam line **+84 988 488 000** → candidates for `sos.js`.
## Left out (and why)
- Saigon Children's Charity — site returns 403 to every request; could not open any page.
- REACH — reach.org.vn down (Cloudflare 522); no 2025–26 page of its own.
- Little Rose Warm Shelter, Alliance Anti-Traffic — no reachable official site; no 2025–26 evidence.
- Christina Noble (CNCF) — active (© 2026) but no page describing a service a young person can use in Vietnam;
  operations address hidden.
- Ngày Mai hotline (096 306 1414, Wed–Sun 13:00–20:30 per its site) — official site last updated 2023; no 2025–26
  activity found. Ryu/GOV: worth a phone check; if confirmed it belongs in `sos.js` (talk).
- Plan, Save the Children (403), World Vision (vocational page empty), UNICEF/U-Report, ChildFund, Room to Read —
  active, but no service a young person can join directly.
- Vietnam Fund for Children (Quỹ Bảo trợ trẻ em Việt Nam, treemvietnam.net.vn) — state fund → GOV, not here.
- University legal clinic (ĐH Luật TP.HCM, tuvanphapluat.hcmulaw.edu.vn, active 2026) — fee not stated, public
  university → not included; GOV's legal-aid record covers free legal help.
- Sacombank "Ươm mầm…", Vừ A Dính, Hội Bảo trợ NKT&TMC TP.HCM scholarships — merit-only, nominated via schools, or
  no page of their own.
## Ryu, please double-check
- `vn-ngo-tiepsuc` cites tuoitre.vn articles (the organiser's own paper) and amounts for **2026**; the 2027 round
  is not announced. Same for Thắp Sáng Niềm Tin (2026 window 20/3–30/4) — dates will change.
- VietHope HCMC amount has two levels (950 or 800 USD) "depending on school"; the page did not say which school.
- STREETS: no phone for the training office (the only phone on the site is the restaurant's); email only.
- Hoa Sữa and Thảo Đàn: 2025–26 activity is from their own dated posts (Hoa Sữa 2026 admissions; Thảo Đàn posts
  Sept 2025 + new ward name). Thảo Đàn has few recent posts — a phone check would help.
- Map points marked "street" are the street, not the door; the SOS Gò Vấp pin is OSM's named place (hẻm 1020 Quang
  Trung) while SOS publishes "697 Quang Trung" — same village, address renumbered.
## Requests to other agents
- FIND: kinds used: place, service, consult, grant, hotline. SOS records use `care: ['jhome']`; SOS family support
  uses `care: ['foster','other']` (kinship). Hue Help is `careOnly` + `care: ['facility']` + area 46.
- MAP: 27 records, 42 location rows (SOS's 9 pins repeat in its 3 records — dedupe by name+addr if needed).
