# ⚡ Skillify — Computer Science Academic Evaluation Arena (Phase 3 React Edition)

<p align="center">
  <img src="https://img.shields.io/badge/Skillify-Phase%203%20React%2018-4ADE80?style=for-the-badge&logo=react&logoColor=black" alt="Phase 3 React Badge">
  <img src="https://img.shields.io/badge/Stack-React%2018%20%7C%20Vite%20%7C%20CSS3-38BDF8?style=for-the-badge&logo=vite&logoColor=white" alt="Tech Stack">
  <img src="https://img.shields.io/badge/Theme-Dark%20Forest%20Green-22C55E?style=for-the-badge&logo=treehouse&logoColor=white" alt="Dark Forest Theme">
  <img src="https://img.shields.io/badge/Team-PID--6%20%28FEE--II%29-F59E0B?style=for-the-badge" alt="Team PID-6">
</p>

<p align="center">
  <strong>A responsive, component-driven React 18 SPA for evaluating Computer Science fundamentals across 7 challenge modes, deterministic 1v1 QR Ghost Duels, Custom Question Studio, Topic Skill Analytics, and a real-attempt 3D Medal Leaderboard.</strong>
</p>

---

## ✨ What's New in Phase 3 (React 18 + Responsive Architecture)

| Feature Area | Phase 2 (Vanilla Multi-Page) | Phase 3 (Final React 18 SPA) |
| :--- | :--- | :--- |
| **Framework & Structure** | Vanilla HTML/JS files | **React 18 + Vite SPA** with Context Providers, Custom Hooks & modular JSX components |
| **Academic Leaderboard** | Hardcoded 5 sample rows | **Real-Attempts-Only React Standings** dynamically ranked from verified quiz runs + Subject filters |
| **1v1 Ghost QR Challenge** | Required finishing quiz first | **2-Tab Peer Challenge Panel** (Instant QR & `SKL-...` Code Generator + Friend Code Joiner) |
| **Topic Analytics** | Basic local score cards | **Reactive `useMemo` Analytics Dashboard** (KPIs, 5-subject progress bars & coaching) |
| **Question Authoring** | Edited JS files manually | **Custom Question Studio (`#/studio`)** with controlled CRUD forms & JSON Import/Export |
| **Responsiveness** | `640px` nav collapse, wide table scroll | **Tablet Drawer (`<= 960px`)**, Card-Stacked Mobile Leaderboard (`<= 720px`), & Sticky Quiz HUD |

---

## 🎮 7 Interactive Game Modes + Question Studio

1. 🎯 **Standard Timed Quiz (20s/Q):** Fisher-Yates randomized MCQs with immediate answer rationale review.
2. ⚔️ **1v1 CyberBot AI Duel:** Split-screen progress HUD racing a **Promise-simulated AI opponent** (`simulateDelay`).
3. 🔗 **1v1 Seeded Ghost Challenge:** Pure-JS **ISO/IEC 18004 SVG QR generator** (`src/utils/qrChallenge.js`) + Mulberry32 deterministic PRNG so two players face identical question ordering.
4. ⚡ **True / False Speed Round (5s/Q):** Circular SVG countdown ring + keyboard hotkeys (`T`/`F` or `←`/`→`).
5. 🐛 **Find the Bug:** Interactive numbered-line code inspector highlighting syntax/memory bugs on click.
6. 🧩 **Interactive Drag & Drop:** Reorder SQL clauses (`SELECT -> FROM -> WHERE -> GROUP BY`) or OS lifecycles via drag, buttons, or arrow keys.
7. ⌨️ **Syntax Fill-in:** Direct keyword completion with whitespace/case normalization.
8. 🛠️ **Custom Question Studio:** Create custom MCQs per CS module (`Frontend`, `DBMS`, `Java`, `C Prog`, `OS`), export/import `.json`, and merge cleanly into Quiz Arena.

---

## 📂 React Directory Structure

```text
Skillify/
├── index.html                        # Vite entry + instant pre-paint Dark Forest theme script
├── package.json                      # React 18, ReactDOM 18 & Vite config
├── vite.config.js                    # Vite build config (base: './')
└── src/
    ├── main.jsx                      # React root mount
    ├── App.jsx                       # Hash router, deep-link ?c= loader & shared shell
    ├── styles/skillify.css           # Unified Dark/Light theme + mobile card-stacked responsive CSS
    ├── context/SkillifyContext.jsx   # Global Context (Theme, Sound, Auth Promises, History, Studio, Inbox)
    ├── data/questionBank.js          # 5 CSE subjects + all interactive datasets
    ├── utils/
    │   ├── shuffle.js                # Unseeded Fisher-Yates & Mulberry32 seeded PRNG
    │   ├── qrChallenge.js            # Base64 URL codec & ISO/IEC 18004 Reed-Solomon QR encoder
    │   ├── audioSynth.js             # Zero-asset Web Audio API synthesizer
    │   └── quizEval.js               # Uniform grading, review formatter, Cert Verify ID & Promises
    ├── components/
    │   ├── Navbar.jsx                # Responsive navbar & mobile drawer (<= 960px)
    │   ├── Footer.jsx                # Team PID-6 footer
    │   ├── ParticleCanvas.jsx        # 60fps HTML5 interactive particle network
    │   ├── GhostChallengePanel.jsx   # 2-tab Instant Challenge Link/QR builder & Joiner
    │   ├── TopicAnalytics.jsx        # Real-time 5-subject progress bars & study coaching
    │   ├── ChallengeModal.jsx        # Inline React SVG QR modal + copyable SKL- code
    │   └── CertificateModal.jsx      # Verified CERT-SKL-2026 PDF printable certificate
    └── pages/
        ├── HomePage.jsx              # Hero, interactive MCQ preview widget, stats & deep links
        ├── QuizArenaPage.jsx         # Unified React quiz runner across all 7 game modes
        ├── QuestionStudioPage.jsx    # Controlled CRUD authoring & JSON import/export
        ├── LeaderboardPage.jsx       # Real-only 3D Medal Podium leaderboard & filters
        ├── AboutPage.jsx             # Architecture & syllabus showcase
        ├── ContactPage.jsx           # Promise-backed form + persistent local inbox
        └── AuthPages.jsx             # Promise-based Sign In & Sign Up
```

---

## 🚀 Quick Start & How to Run

Make sure **Node.js (v18+)** is installed, then inside `C:\Users\ASUS\OneDrive\Desktop\Skillify`:

```bash
# 1. Install React & Vite dependencies
npm install

# 2. Start local development server (opens http://localhost:3000)
npm run dev

# 3. Build optimized production bundle (optional, outputs to dist/)
npm run build
```

---

## 👥 Project Team (PID-6)

Course: **Front End Engineering-II (25CSE0203)** · Chitkara University Institute of Engineering & Technology (CUIET)

* **Rhythm Uppal** *(Team Lead)* — React Architecture, Quiz State Engine & Fisher-Yates Shuffler
* **Heemanshu Singh** — Interactive Game Modes, QR Challenge Codec & Dark Theme Engine
* **Pehoo Angrish** — UI/UX Responsive Design, Real-Data 3D Medal Leaderboard & Certificates
