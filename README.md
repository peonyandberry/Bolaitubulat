# 🐯 Bolaitubulat

*A retro-styled web project for Malaysian football fans* — covering the **Harimau Malaya** (Malaysia national football team) and the **Liga Super Malaysia** on one vintage page.

> "Bolaitubulat" — bola (ball) + titubulat, the beautiful game, Malaysian style.

## ✨ Features

- **Theatre-ticket hero** — Harimau Malaya intro with vintage typography and a real match-day photo
- **Match Center** — finished results & upcoming fixtures for the national team and Liga Super (real data from Sofascore)
- **Liga Super standings** — full 2026/27 table with all 12 clubs
- **Club crests & country flags** — 12 club logos from Wikipedia, 13 country flags
- **Legends section** — Mokhtar Dahari, Soh Chin Ann, and the trophy cabinet (from Wikipedia)
- **Retro design** — 20th-century art-deco/vintage style: `Rye` + `Playfair Display` + `Special Elite` fonts, cream paper texture, offset shadows, ticket perforations

## 🛠️ Built With

Plain **HTML + CSS + JavaScript** — no frameworks, no build tools, no dependencies.

## 📂 Project Structure

```
sportshub-my/
├── index.html      # page structure (hero, match center, sections)
├── style.css       # retro theme (fonts, paper texture, deco borders)
├── data.js         # all data lives here — edit this to update content
├── app.js          # rendering logic (no framework, plain DOM)
└── img/            # logos, flags, player photo
    └── clubs/      # 12 club crests (from Wikipedia)
```

## 🚀 Run It

**Option 1 — open directly:**
Double-click `index.html`.

**Option 2 — local server:**
```bash
npx serve .
```
Then open http://localhost:3000.

## 📊 Data Sources

| Data | Source |
|------|--------|
| Liga Super standings & results | [Sofascore](https://www.sofascore.com/) (2026/27 season) |
| National team results & FIFA ranking | [Sofascore](https://www.sofascore.com/) / [Wikipedia](https://en.wikipedia.org/wiki/Malaysia_national_football_team) |
| League facts & legends | [Wikipedia — Malaysia Super League](https://en.wikipedia.org/wiki/Malaysia_Super_League) |
| Club crests | Wikipedia (official crests) |
| Flags | [flagcdn.com](https://flagpedia.net) |

Player spotlight stats (caps/goals/assists) are demo figures.

## ✏️ How to Update Content

All content lives in **`data.js`**:
- Add a result → append to `NT_RESULTS` or `LEAGUE_RESULTS`
- Add a fixture → append to `LEAGUE_UPCOMING`
- New country flag → drop a PNG in `img/` and add to `FLAGS`

## 🗺️ Ideas for the Future

- [ ] Fetch live data from an API instead of hardcoded `data.js`
- [ ] Player profile pages
- [ ] Stadium gallery
- [ ] Deploy to Netlify / GitHub Pages

---

Built with 💛 by [peonyandberry](https://github.com/peonyandberry) · 2026
