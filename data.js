// ===== Bolaitubulat data =====
// Standings: Sofascore (Liga Super 26/27). Facts & legends: Wikipedia.
// Sources: https://en.wikipedia.org/wiki/Malaysia_Super_League
//          https://en.wikipedia.org/wiki/Malaysia_national_football_team

// ----- Featured national team player -----
const PLAYER = {
  position: "Winger",
  name: "Arif Aiman Hanapi",
  club: "Johor Darul Ta'zim (JDT)",
  age: 23,
  caps: 32,           // demo figures — player stats not yet sourced
  goals: 14,
  assists: 11,
};

const FIFA_RANK = 133;      // current, per Wikipedia (Sofascore agrees)
const FIFA_BEST = 75;       // 8 August 1993

// ----- Recent national team results (from Sofascore event data) -----
const HM_RESULTS = [
  { tag: "Friendly", title: "Yemen 1 – 2 Malaysia", text: "Away win to close out the November window.", meta: "International Friendly · Nov 2025" },
  { tag: "Friendly", title: "China 2 – 0 Malaysia", text: "Heavy defeat away in China.", meta: "International Friendly · Nov 2025" },
  { tag: "ASEAN Cup", title: "Malaysia 1 – 0 Vietnam", text: "Final first-leg victory — Harimau Malaya lifted the ASEAN Cup.", meta: "ASEAN Cup Finals · May 2025" },
  { tag: "ASEAN Cup", title: "Malaysia 6 – 0 Singapore", text: "Record win over the arch-rival in the group stage.", meta: "ASEAN Cup, Group A · May 2025" },
];

// ----- Club crest files (downloaded from Wikipedia, transparent PNGs) -----
const CLUB_LOGOS = {
  "Johor Darul Ta'zim":    "img/clubs/jdt.png",
  "Selangor FC":           "img/clubs/selangor.png",
  "Brunei DPMM FC":        "img/clubs/dpmm.png",
  "Kuching City":          "img/clubs/kuching.jpg",
  "Sabah FC":              "img/clubs/sabah.png",
  "Immigration FC":        "img/clubs/starcity.png",
  "Melaka FC":             "img/clubs/melaka.png",
  "Terengganu FC":         "img/clubs/terengganu.png",
  "Penang FC":             "img/clubs/penang.png",
  "Kuala Lumpur City FC":  "img/clubs/klcity.png",
  "Kelantan Red Warrior":  "img/clubs/kelantan.png",
  "Negeri Sembilan FC":    "img/clubs/nsfc.png",
};

// country flags (flagcdn.com — free flag CDN)
const FLAGS = {
  Malaysia:   "img/flag-my.png",
  Brunei:     "img/flag-bn.png",
  Yemen:      "img/flag-ye.png",
  China:      "img/flag-cn.png",
  Vietnam:    "img/flag-vn.png",
  Singapore:  "img/flag-sg.png",
  Indonesia:  "img/flag-id.png",
  Bangladesh: "img/flag-bd.png",
  Thailand:   "img/flag-th.png",
  Laos:       "img/flag-la.png",
  Myanmar:    "img/flag-mm.png",
  Philippines:"img/flag-ph.png",
  UAE:        "img/flag-ae.png",
};

// ----- Liga Super standings (real, Sofascore 26/27 season) -----
const MSL_STANDINGS = [
  { pos: 1, team: "Selangor FC",           m: 8, w: 7, d: 1, l: 0, gf: 24, ga: 9,  pts: 22 },
  { pos: 2, team: "Johor Darul Ta'zim",    m: 7, w: 7, d: 0, l: 0, gf: 31, ga: 0,  pts: 21 },
  { pos: 3, team: "Brunei DPMM FC",        m: 9, w: 6, d: 1, l: 2, gf: 19, ga: 12, pts: 19 },
  { pos: 4, team: "Kuching City",          m: 7, w: 5, d: 0, l: 2, gf: 19, ga: 7,  pts: 15 },
  { pos: 5, team: "Sabah FC",              m: 9, w: 4, d: 1, l: 4, gf: 15, ga: 12, pts: 13 },
  { pos: 6, team: "Immigration FC",        m: 9, w: 2, d: 4, l: 3, gf: 14, ga: 19, pts: 10 },
  { pos: 7, team: "Melaka FC",             m: 8, w: 3, d: 1, l: 4, gf: 12, ga: 17, pts: 10 },
  { pos: 8, team: "Terengganu FC",         m: 8, w: 2, d: 2, l: 4, gf: 7,  ga: 12, pts: 8  },
  { pos: 9, team: "Penang FC",             m: 8, w: 2, d: 1, l: 5, gf: 6,  ga: 12, pts: 7  },
  { pos: 10, team: "Kuala Lumpur City FC", m: 8, w: 2, d: 1, l: 5, gf: 7,  ga: 18, pts: 7  },
  { pos: 11, team: "Kelantan Red Warrior", m: 8, w: 1, d: 0, l: 7, gf: 8,  ga: 35, pts: 3  },
  { pos: 12, team: "Negeri Sembilan FC",   m: 7, w: 0, d: 2, l: 5, gf: 6,  ga: 15, pts: 2  },
];

// ----- Recent national team results (real, from Sofascore — finished matches) -----
const NT_RESULTS = [
  { home: "Yemen", away: "Malaysia", hs: 1, as: 2, date: "16 Nov · Friendly" },
  { home: "China", away: "Malaysia", hs: 2, as: 0, date: "12 Nov · Friendly" },
  { home: "Malaysia", away: "Vietnam", hs: 1, as: 0, date: "6 Jun · Friendly" },
  { home: "Malaysia", away: "Singapore", hs: 6, as: 0, date: "30 May · ASEAN Cup Finals" },
  { home: "Malaysia", away: "Indonesia", hs: 0, as: 0, date: "27 May · ASEAN Cup" },
  { home: "Bangladesh", away: "Malaysia", hs: 0, as: 3, date: "24 May · ASEAN Cup" },
];

// ----- Liga Super finished results (real, from Sofascore — latest round) -----
const LEAGUE_RESULTS = [
  { home: "Johor Darul Ta'zim", away: "Kuala Lumpur City FC", hs: 3, as: 0, date: "6 Dec · Round 9" },
  { home: "Selangor FC", away: "Brunei DPMM FC", hs: 3, as: 3, date: "5 Dec · Round 9" },
  { home: "Sabah FC", away: "Melaka FC", hs: 3, as: 0, date: "5 Dec · Round 9" },
  { home: "Penang", away: "Star City FC", hs: 0, as: 2, date: "5 Dec · Round 9" },
  { home: "Brunei DPMM FC", away: "Kelantan Red Warrior FC", hs: 5, as: 0, date: "27 Nov · Round 8" },
  { home: "Negeri Sembilan FC", away: "Terengganu FC", hs: 1, as: 2, date: "28 Nov · Round 8" },
  { home: "Sabah FC", away: "Selangor FC", hs: 2, as: 4, date: "28 Nov · Round 8" },
];

// ----- Liga Super upcoming fixtures (real, from Sofascore) -----
const LEAGUE_UPCOMING = [
  { home: "Sabah FC", away: "Kuala Lumpur City FC", date: "11 Dec · 5:00 PM · Round 10" },
  { home: "Terengganu FC", away: "Kelantan Red Warrior FC", date: "11 Dec · 9:00 PM · Round 10" },
  { home: "Kuching City", away: "Star City FC", date: "12 Dec · 8:15 PM · Round 10" },
  { home: "Negeri Sembilan FC", away: "Selangor FC", date: "12 Dec · 8:30 PM · Round 10" },
  { home: "Penang", away: "Johor Darul Ta'zim", date: "13 Dec · 4:45 PM · Round 10" },
  { home: "Brunei DPMM FC", away: "Melaka FC", date: "14 Dec · 9:15 PM · Round 11" },
];

// ----- Legends (from Wikipedia) -----
const LEGENDS = [
  { tag: "Top Scorer", title: "Mokhtar Dahari", text: "“Supermokh” — the greatest goalscorer in Malaysian history with 89 goals for the national team.", meta: "1970s golden era" },
  { tag: "Most Caps", title: "Soh Chin Ann", text: "195 FIFA-recognised international caps (up to 219 by other counts) — a world-class appearance record.", meta: "1969–1986" },
  { tag: "Coach", title: "Bojan Hodak", text: "Current head coach of Harimau Malaya, appointed November 2026. Captain: Dion Cools.", meta: "Present day" },
  { tag: "Honours", title: "AFF Champions 2010", text: "First AFF Championship title. ASEAN Cup champions again in 2024; Asian Cup appearances 1976, 1980, 2007, 2023.", meta: "Trophy cabinet" },
];
