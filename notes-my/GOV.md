# GOV — Malaysia round (checked 2026-12-10)

## Files and counts
- data/sos.js: rewritten for Malaysia. 4 groups (danger, abuse, talk, money), 13 lines in urgency order:
  999, 112, Talian Kasih 15999 (+ WhatsApp 019-261 5999), P.S. The Children crisis line, WAO (+ TINA WhatsApp),
  MIASA 1800 180 066, Befrienders KL 24h, HEAL 15555, Befrienders Penang/KK/Kuching, NSRC 997, JBG legal aid.
- data/programs-my-national.js: 28 records (JKM care/protection, BKK, BAP foster, Bantuan Am, EPOKU, MyKad 12/18,
  birth-cert extract, STR, SARA, BAP school aid, TVET, GIATMARA, PTPK, PTPTN, Dermasiswa B40, minimum wage, KWSP,
  PERKESO, SIP, MYFutureJobs, MySTEP, JBG legal aid, clinics RM1, KafeTEEN, Skim Perubatan MADANI, PPR, zakat).
- data/programs-my-states.js: 17 records — JBG (Legal Aid Dept) for all 16 states/FTs (+7 sub-branches as
  locations) and JKM Negeri Selangor.
- data/programs-my-ngo.js: 12 records — WAO, P.S. The Children, SUKA, OrphanCare, Yayasan Chow Kit, Montfort
  (3 centres), Dignity for Children, Khazanah Watan (Equity Pathway), Befrienders network, MIASA, MMHA, Agape.
- Validator (/home/user/govbuild-my/validate.js, vm + window={}): OK, 0 errors. 57 programs, all 16 state codes
  covered. 38 locations, 15 without lat/lng (Nominatim gave no building/street match; address kept).

## States covered
- JBG: all 16 (01–16). JKM Negeri: only Selangor (10).

## Left out (could not confirm on an opened page)
- JKM Negeri offices for 15 states: jkm.gov.my returned 503 all session. Numbers seen ONLY in search snippets:
  Melaka 06-232 4670, Johor 07-233 0400, Pahang 09-565 0222, Perak 05-254 5505, Kedah 04-700 1700 (Zon C,
  Bandar Muadzam Shah), Terengganu 09-627 4251 (Wisma Negeri). Not used.
- JTK / JobsMalaysia state centres (perkeso/jtksm pages unreachable); state zakat offices (one national record).
- JKM aftercare / Bantuan Latihan Perantis (ex-residents 16–35): snippets only.
- NGOs: SOS Children's Villages Malaysia, Childline Foundation, Voice of the Children, WCC Penang, AWAM, Hope Place,
  Tenaganita and KRYSS (no 2025–26 activity / youth service seen), Good Shepherd Seri Murni KK, Teach For Malaysia
  (graduates only), Bar Council Legal Aid Centre KL, Shelter Home (no address), Kechara, SAWO, SWWS.
- Child Act 2001 statutory text: JBG risalah PDFs are image-only, AGC site unreachable; cited via mygov + news.

## Ryu: please phone-check
1. JKM: is there any support after 18 for care leavers (aftercare, BLP)? Record says "no public page found".
2. 112 from mobile still works / free? (source is a 2015 article; free=null).
3. HEAL 15555 cost and hours (8am–midnight per Star, 7 Jan 2026).
4. Befrienders KL 24h and free? (free=null); P.S. The Children crisis line hours (null).
5. OrphanCare branch phone numbers (site lists 010-283 0528, 019-726 2368, 04-442 3900 without clear mapping).
6. JBG Kelantan, Penang, Kedah, Perlis, Labuan addresses (no geocode match) — still current?
7. JKM Negeri Selangor 03-5545 2599 (directory) vs 03-5545 5598 (snippet) — which is the public line?
8. BAP school aid: RM150 (mygov) — Budget 2027 RM200 seen only in unofficial reports.
9. PTPTN first-class exemption status (under review, RTM 3 Nov 2026); SARA 2027 RM150/mo for STR recipients.
10. Montfort: residential or day? fees for children from JKM homes? Dignity for Children age range.
11. Bantuan Am page talks about W.P. residents — same scheme in all states?

## Facts with change dates
- Minimum wage RM1,700 now; RM2,000 from June 2027 (Budget 2027). KWSP auto-account at 18 (Budget 2027).
- JBG means test: full aid ≤ RM50,000/yr, P.U.(A) 129/2023.
