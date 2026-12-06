# 🕵️ SQL Detective Game

An interactive SQL investigation game where players solve a museum theft by writing SQL queries and analyzing database tables.

Players act as detectives and progress through multiple rounds by identifying suspects using SQL.

---

## 🎮 Game Concept

A priceless artifact called the **Golden Sun Idol** has been stolen from the Royal Museum.

Security cameras failed, but the **database logs remain intact**.

Teams must investigate:

- Visitor records
- Staff access logs
- Camera logs

Using SQL queries to identify the culprit.

---

## 🧩 Game Features

- 4 investigation rounds
- SQL query execution system
- Dynamic case briefs
- Score tracking
- Real-time leaderboard (Firebase)
- Podium style ranking display
- Progress timeline
- Team login system

---

## 🛠 Tech Stack

Frontend
- HTML
- CSS
- JavaScript

Backend / Database
- Firebase Firestore

Tools
- VS Code
- GitHub

---

## 📂 Project Structure
SQL-DetectiveGame
│
├── assets
│ └── images, backgrounds, logo
│
├── css
│ └── style.css
│
├── data
│ └── tables.js
│
├── js
│ ├── dashboard.js
│ ├── game.js
│ ├── leaderboard.js
│ ├── login.js
│ └── firebase-config.js
│
├── dashboard.html
├── game.html
├── index.html
├── leaderboard.html
├── login.html

---

## 🚀 How to Run

```sh
git clone https://github.com/ShreySharma15/SQL-DetectiveGame.git
cd SQL-DetectiveGame
python -m http.server 5500 --bind 127.0.0.1
```

Open `http://127.0.0.1:5500/index.html`. Python 3 is only a convenient static
server; a trusted equivalent static server also works. Do not open pages via
`file://`, because the game uses browser modules and WASM assets.

SQL runs in the browser using sql.js/WASM; Firebase persists team/leaderboard
data. Browser imports load Firebase, sql.js and Monaco from external CDNs, so
internet access is required for those assets. `npm install` is not required to
serve these committed pages; package dependencies and CDN versions have not
been reconciled or upgraded in this cleanup. `npm test` is a failing placeholder,
not an available test suite.

The committed Firebase web configuration points to an existing project. Use a
separately configured test project with reviewed rules before testing team or
leaderboard writes. No live database permissions/settings were changed. Team
registration is not a verified identity/authentication system.

---

## 👥 Team Login

Teams register using:

- Team Name
- Email

Duplicate names and emails are prevented.

---

## 🏆 Leaderboard

Leaderboard ranking is determined by:

1. Highest score
2. If scores are equal → team that solved first ranks higher

---

## 📌 Future Improvements

- Timer for each round
- More SQL challenges
- Admin dashboard
- More investigation cases

---

## 👨‍💻 Author

Shrey Sharma  
SRM University KTR
