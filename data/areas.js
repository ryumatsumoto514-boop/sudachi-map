/* Peta Keluar Sarang (Malaysia edition) — data/areas.js (MAP)
   The 16 state-level units of Malaysia: 13 states (negeri) + 3 federal territories (Wilayah Persekutuan, W.P.).
   The picker has no district level, so SM.data.areas holds the same 16 entries as SM.data.prefs.
   Sources (checked 2026-12-10):
   - Codes and official names: ISO 3166-2:MY (MY-01 … MY-16; 13 states + 3 federal territories; MY-16 Putrajaya
     added later), https://www.iso.org/obp/ui/#iso:code:3166:MY , as listed in
     https://en.wikipedia.org/wiki/ISO_3166-2:MY . The same 01–16 numbers are the state codes of the Department of
     Statistics Malaysia (DOSM) and the place-of-birth digits 7–8 of a MyKad number for people born in Malaysia.
   - Region groups: SPEC-my §5 (north 02 07 08 09 · central 05 10 14 16 · south 01 04 · east coast 03 06 11 ·
     Borneo 12 13 15). These are the app's groups, not an official division.
   Fields: code (2 digits, string), name (Malay name used in the app; federal territories as "W.P. …"),
   short (everyday name), en (English everyday name), full {ms, en} (official long form), type 'state' | 'ft',
   region, merged = other spellings / abbreviations people type (for search only: "Penang", "KL", "Malacca", "NS").
   group/pref mirror region/code (older code reads a.group / a.pref). */
(function () {
  'use strict';
  var SM = window.SM = window.SM || {};
  SM.data = SM.data || {};
  function u(code, type, short, en, region, merged, fullMs, fullEn) {
    var name = type === 'ft' ? 'W.P. ' + short : short;
    return {
      code: code, name: name, short: short, en: en, type: type, region: region, merged: merged || [],
      full: { ms: fullMs || (type === 'ft' ? 'Wilayah Persekutuan ' + short : 'Negeri ' + short), en: fullEn || (type === 'ft' ? 'Federal Territory of ' + en : en) },
      group: region, pref: code
    };
  }
  SM.data.prefs = [
    u('01', 'state', 'Johor', 'Johor', 'south', ['Johore', 'JB', 'Johor Bahru', 'Johor Darul Ta\'zim']),
    u('02', 'state', 'Kedah', 'Kedah', 'north', ['Kedah Darul Aman', 'Alor Setar', 'Langkawi']),
    u('03', 'state', 'Kelantan', 'Kelantan', 'east', ['Kelantan Darul Naim', 'Kota Bharu']),
    u('04', 'state', 'Melaka', 'Melaka', 'south', ['Malacca']),
    u('05', 'state', 'Negeri Sembilan', 'Negeri Sembilan', 'central', ['NS', 'N. Sembilan', 'Negri Sembilan', 'Seremban']),
    u('06', 'state', 'Pahang', 'Pahang', 'east', ['Pahang Darul Makmur', 'Kuantan']),
    u('07', 'state', 'Pulau Pinang', 'Penang', 'north', ['Penang', 'P. Pinang', 'Pinang', 'George Town', 'Georgetown']),
    u('08', 'state', 'Perak', 'Perak', 'north', ['Perak Darul Ridzuan', 'Ipoh']),
    u('09', 'state', 'Perlis', 'Perlis', 'north', ['Perlis Indera Kayangan', 'Kangar']),
    u('10', 'state', 'Selangor', 'Selangor', 'central', ['Selangor Darul Ehsan', 'Shah Alam', 'Petaling Jaya', 'PJ', 'Klang']),
    u('11', 'state', 'Terengganu', 'Terengganu', 'east', ['Trengganu', 'Terengganu Darul Iman', 'Kuala Terengganu']),
    u('12', 'state', 'Sabah', 'Sabah', 'borneo', ['Kota Kinabalu', 'KK', 'Sabah Negeri di Bawah Bayu']),
    u('13', 'state', 'Sarawak', 'Sarawak', 'borneo', ['Kuching', 'Bumi Kenyalang']),
    u('14', 'ft', 'Kuala Lumpur', 'Kuala Lumpur', 'central', ['KL', 'WPKL', 'W.P. KL']),
    u('15', 'ft', 'Labuan', 'Labuan', 'borneo', ['WP Labuan', 'Pulau Labuan', 'Victoria']),
    u('16', 'ft', 'Putrajaya', 'Putrajaya', 'central', ['WP Putrajaya'])
  ];
  // the five groups, in display order (Find / Map pickers group by these)
  SM.data.regions = [
    { key: 'north', en: 'North', ms: 'Utara' },
    { key: 'central', en: 'Central', ms: 'Tengah' },
    { key: 'south', en: 'South', ms: 'Selatan' },
    { key: 'east', en: 'East Coast', ms: 'Pantai Timur' },
    { key: 'borneo', en: 'Sabah, Sarawak & Labuan', ms: 'Sabah, Sarawak dan Labuan' }
  ];
  SM.data.areas = SM.data.prefs.slice();
})();
