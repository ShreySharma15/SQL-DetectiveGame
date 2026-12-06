![SQL Detective original project banner](docs/assets/banner.svg)

# SQL Detective

Investigate a museum theft by querying visitor, staff, access and camera records through four browser-based SQL rounds.

![JavaScript](docs/assets/badges/javascript.svg) ![HTML](docs/assets/badges/html5.svg) ![Firestore](docs/assets/badges/firebase.svg)

### [Open the investigation →](https://sql-detective-game.vercel.app)

*Public page returned HTTP 200 on 4 December 2026; application actions were not tested.*

![Genuine SQL Detective investigation introduction](docs/assets/investigation-home.png)

*Unchanged local introduction captured with external requests blocked; this is not a gameplay-round capture.*

## The investigation

Use case briefs, inspect tables, write SQL in Monaco and compare returned results to each round's expected answer. Hints deduct points once per round; successful rounds update local progress and write a score to Firestore. The source includes a victory popup and a leaderboard. Team registration collects a name/email; it does not establish verified authentication.

![SQL Detective source-based architecture](docs/assets/architecture.svg)

*Diagram reflects the current source, not proposed production infrastructure.*

## Run the committed pages

```sh
git clone https://github.com/ShreySharma15/SQL-DetectiveGame.git
cd SQL-DetectiveGame
python -m http.server 5500 --bind 127.0.0.1
```

Open `http://127.0.0.1:5500/index.html`. Do not open module/WASM pages via `file://`. Python 3 is only the static server; npm installation is not required for these committed pages. Browser imports fetch Firebase, sql.js/WASM and Monaco from CDNs, so a normal gameplay session needs those runtime resources.

## What runs where

| Source | Responsibility |
|---|---|
| `data/tables.js` | Investigation tables |
| `js/game.js` | Round briefs, Monaco, browser SQL, hints, answer checks and score updates |
| `js/login.js` | Team registration |
| `js/leaderboard.js` | Firestore-backed rankings |
| `game.html`, `dashboard.html`, `rules.html` | Game, progression and instructions |

SQL executes inside the browser's sql.js database. Firestore stores team/leaderboard information; it is not the SQL query backend. npm dependencies and browser CDN versions differ and were not reconciled. `npm test` is an explicitly failing placeholder, not a test suite.

## Trust and demonstration limits

Use a separately configured test project with reviewed Firestore rules before testing registration or score writes. The configured Firebase project is live; frontend checks cannot establish leaderboard integrity or server authorization. No live registration, leaderboard write or database-rule probe was performed. A genuine gameplay capture was deferred because it requires the CDN/provider-backed runtime; only the static introduction is shown. No dependencies, hosting configuration or game behavior were changed.


## Attribution and verification

Original author credit: Shrey Sharma. Application source, dependencies, existing assets and licensing are preserved. No new build, model training, dependency installation or provider/database test is claimed by this documentation refresh. [Technology icon notices](docs/assets/badges/THIRD_PARTY_NOTICES.md). No project software licence was added.
