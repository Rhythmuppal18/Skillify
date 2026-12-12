<div align="center">

# ⚡ Skillify — CS Academic Evaluation & 1v1 Quiz Arena

**Phase 3 · Final React 18 + Vite Single-Page Application**

<p>
  <img src="https://img.shields.io/badge/React-18.3.1-43A047?style=for-the-badge&logo=react&logoColor=white" alt="React 18.3.1" />
  <img src="https://img.shields.io/badge/Vite-5.4.10-2F6F4F?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5.4.10" />
  <img src="https://img.shields.io/badge/Runtime_Deps-Zero_External_Libs-1A2620?style=for-the-badge" alt="Zero External Libraries" />
  <img src="https://img.shields.io/badge/Theme-Dark_Forest_Green-121A15?style=for-the-badge" alt="Dark Forest Theme" />
  <img src="https://img.shields.io/badge/Team-PID--6_%C2%B7_FEE--II_(25CSE0203)-D97706?style=for-the-badge" alt="Team PID-6" />
</p>

<p>
  <strong>A responsive, component-driven React 18 SPA for evaluating Computer Science fundamentals across 7 interactive game modes—featuring a zero-library ISO/IEC 18004 QR Ghost Duel engine, deterministic seeded shuffling, a Promise-powered CyberBot AI opponent, Custom Question Studio, Topic Mastery Analytics, and a real-attempts-only Leaderboard.</strong>
</p>

[Overview](#-overview--phase-evolution) · [Architecture](#-system-architecture) · [How It Works](#-how-core-systems-work-under-the-hood) · [Game Modes](#-7-challenge-modes--question-studio) · [Responsive System](#-design-tokens--responsive-breakpoints) · [Storage Schema](#-browser-storage-schema) · [Run Locally](#-quick-start) · [Docs](#-documentation-guides)

</div>

---

## 📌 Overview & Phase Evolution

**Skillify** was built for **Front End Engineering-II (FEE-II / `25CSE0203`)** at **Chitkara University Institute of Engineering & Technology (CUIET)**. Phase 3 completes the evolution from static multi-page HTML/JS into a modular **React 18 + Vite Single-Page Application** with **zero third-party runtime packages** (no QR package, no audio library, no animation framework, no external CSS framework).

| Capability | Phase 2 (Multi-Page Vanilla JS) | Phase 3 (Final React 18 + Vite SPA) |
| :--- | :--- | :--- |
| **App Shell & Routing** | Separate `.html` page reloads (`quiz.html`, `leaderboard.html`, etc.) | Zero-reload React SPA using hash navigation (`#/quiz`, `#/studio`, `#/leaderboard`) + `?c=` deep links |
| **State & Persistence** | Scattered DOM globals and page-level scripts | Unified `SkillifyProvider` Context synchronizing theme, FX, sound, auth, attempts, custom bank, and modals |
| **1v1 Ghost QR Challenge** | Generated only on Results screen after completing a run | **2-tab `GhostChallengePanel`** (instant QR + `SKL-...` generator **and** code joiner) + post-quiz Challenge Modal |
| **Academic Leaderboard** | Contained hardcoded cohort demo rows | **100% Real-Attempts Only** ranked dynamically from completed runs with subject filters and Gold/Silver/Bronze 3D chips |
| **Question Authoring** | Edited question objects inside source files | **Question Studio (`#/studio`)** with live 4-option CRUD forms, subject filters, and JSON export/import |
| **Mobile & Tablet UX** | Wide scrolling tables and `640px` menu breakpoint | Tablet slide drawer (`<= 960px`), sticky quiz HUD & CSS `data-label` card-stacked leaderboard rows (`<= 720px`) |

---

## 🏛 System Architecture

Skillify splits cleanly into four layers: **Bootstrap (`index.html` + `main.jsx`)**, **Global State (`SkillifyContext`)**, **Pure Computation Utilities (`src/utils/`)**, and **View/UI Components (`src/pages/` + `src/components/`)**.

```mermaid
flowchart LR
  Boot["index.html Pre-Paint Theme + main.jsx"] --> Provider["SkillifyProvider (Context + localStorage Sync)"]
  Provider --> Shell["SkillifyShell (Hash Router + ?c= Challenge Parser)"]
  Shell --> Chrome["PageLoader · ParticleCanvas · Navbar · Footer"]
  Shell --> Modals["ChallengeModal (QR SVG) · CertificateModal"]
  Shell --> Pages["Home · QuizArena · QuestionStudio · Leaderboard · About · Contact · Auth"]
  Pages --> Utils["shuffle.js · qrChallenge.js · audioSynth.js · quizEval.js"]
  Pages --> Bank["questionBank.js (5 CSE Modules + 4 Interactive Pools)"]
```

### Key Architectural Decisions

- **Zero-FOUC Theme Bootstrapping (`index.html`):** Before React mounts, an inline pre-paint script reads `localStorage.getItem('skillify_theme')` and sets `dark-theme` directly on `<html>` so Dark Forest Green (`#121A15`) renders on frame 1 without a white flash.
- **Hash Router + Query Deep Linking (`src/App.jsx`):** `SkillifyShell` maintains `activePage` synced bidirectionally with `window.location.hash` (`#/` through `#/register`). On initial load, it inspects `window.location.search` for `?c=` / `?challenge=` tokens or `?mode=` / `?pick=` launch hints, decodes challenge payloads upfront, and routes directly into the quiz guidelines with the opponent's seed locked in.
- **Centralized Reactive Store (`src/context/SkillifyContext.jsx`):** Exposes `useSkillify()` across every page to manage theme/FX/sound preferences, Promise-based auth, capped score history (`30` most recent records), custom questions, inquiry inbox entries (`20` most recent), active modals, and auto-dismissing (`3000ms`) toast notifications.

---

## ⚙ How Core Systems Work Under the Hood

### 1. Deterministic 1v1 Seeded QR Ghost Duels (`qrChallenge.js` + `shuffle.js` + `ChallengeModal.jsx`)

Two classmates can race on the **exact same shuffled question order** without WebSockets, Firebase, or a backend server:

```mermaid
sequenceDiagram
  participant P1 as "Player 1 (Challenger)"
  participant QR as "qrChallenge.js + shuffle.js"
  participant P2 as "Player 2 (Opponent)"

  P1->>QR: "Pick subject, mode & 6-digit seed"
  QR->>QR: "encodeChallenge() -> URL-safe Base64 (?c= / SKL-...)"
  QR->>QR: "buildQrMatrix() -> Reed-Solomon ECC-L SVG QR"
  QR-->>P1: "Display QR Code + Copyable Link / SKL-... Code"
  P1->>P2: "Share Link, SKL-... Code, or Scannable QR"
  P2->>QR: "decodeChallenge(token) extracts { s, m, seed, c, t, tm }"
  QR->>QR: "mulberry32(seed) + shuffleArraySeeded(pool, seed)"
  QR-->>P2: "Exact same question order + Duel HUD target"
```

1. **Challenge Codec (`encodeChallenge` / `decodeChallenge`):**
   - Encodes payload `{ v, s, m, seed, n, c, t, tm, hasScore }` to UTF-8 bytes via `TextEncoder`, then converts to URL-safe Base64 (`+` → `-`, `/` → `_`, stripped `=`).
   - `decodeChallenge` accepts full share URLs (`?c=...` or `?challenge=...`) as well as raw `SKL-...` tokens, parses the JSON, and validates subject (`s`) and `seed`.
2. **Deterministic Seeded PRNG (`mulberry32` + `shuffleArraySeeded`):**
   - Standard unseeded quizzes use `shuffleArray()` (`Math.random()`).
   - Seeded Ghost Duels pass the integer `seed` into `mulberry32(seed)` (`0x6d2b79f5` Weyl increment + `Math.imul` bit-mixing) and drive a **Fisher-Yates reverse loop** (`for i = n - 1 down to 1`), guaranteeing both players draw identical permutations offline.
3. **Pure-JS ISO/IEC 18004 Byte-Mode QR Encoder (`buildQrMatrix`):**
   - **Polynomial Arithmetic:** Initializes `GF(2^8)` exponential (`GF_EXP`) and logarithm (`GF_LOG`) tables using primitive polynomial `0x11d`, then constructs Reed-Solomon generator polynomials (`rsGeneratorPoly`, `rsComputeEC`).
   - **Auto-Capacity Selection:** Automatically selects the smallest QR **Version 1–9 (`21x21` up to `53x53`, ECC-L)** up to `232` total data codewords (`4`-bit Byte mode indicator `0100`, `8`-bit length, payload bits, `<= 4` terminator zeros, `0xec`/`0x11` alternating pad bytes).
   - **Matrix Construction & Optimal Masking:** Places finder patterns, version-specific alignment patterns, timing strips, dark module `(size - 8, 8)`, Version `>= 7` BCH `(18,6)` info (`0x1f25`), zig-zag upward/downward bit streams, and tests all **8 standard mask predicates**, choosing the lowest penalty score.
   - **BCH Format Bits & SVG Output:** Writes `(15,5)` BCH error-corrected format bits (`XOR 0x5412`) placed **MSB-to-LSB** around finders. In `ChallengeModal.jsx`, if the full share URL exceeds `220` characters, `qrPayload` automatically falls back to the shorter `SKL-...` code and renders crisp non-anti-aliased `<rect>` SVG modules (`shapeRendering="crispEdges"`).

---

### 2. StrictMode-Safe Quiz Engine & Promise CyberBot AI (`QuizArenaPage.jsx` + `quizEval.js`)

- **4-Stage State Machine:** Manages `view` transitions cleanly across `'selection'` → `'guidelines'` → `'active'` → `'results'`.
- **Uniform Format Grader (`evaluateQuestionAnswer`):** Evaluates answers across all challenge formats via one consistent switch table:
  - `find_bug` → exact zero-based line index match (`ans === qObj.bugLine`)
  - `code_blank` → whitespace-trimmed, case-insensitive string equality
  - `drag_drop` → ordered array equality (`JSON.stringify(ans) === JSON.stringify(qObj.correctOrder)`)
  - `speed_tf` & MCQ modes → direct option/boolean equality
- **React 18 StrictMode-Pure Timers:** Countdown ticking (`setInterval` every `1000ms`) is strictly separated from expiration side effects (`view`, `timerSeconds`, `currentIndex` effect). Nothing mutates sibling state inside a `setTimerSeconds` updater callback, preventing React StrictMode double-tick bugs or accidental question skips.
- **Promise-Simulated CyberBot AI (`ai_duel`):** On every question turn in `ai_duel`, an async `simulateDelay(delay)` Promise resolves after `1200ms–2400ms`, simulates an independent accuracy roll (`Math.random() < 0.7`), and updates the live split-screen Duel HUD—guarded by a local `cancelled` cleanup flag and `aiAnsweredMapRef` so fast transitions never leak stale bot turns.

---

### 3. Zero-Asset Web Audio API Synthesizer (`src/utils/audioSynth.js`)

Instead of bundling `.mp3` / `.wav` assets, `playSkillifyTone(type, enabled)` lazily creates and resumes a browser `AudioContext`, pairing `OscillatorNode` waveforms with exponential `GainNode` envelopes (`0.0001` → peak → decay):

- `correct`: Rising two-note `triangle` chime (`523.25 Hz` → `659.25 Hz`)
- `wrong`: Descending `sawtooth` cue (`220 Hz` → `175 Hz`)
- `win` / `cert`: Victory `triangle` triad (`523.25 Hz` → `659.25 Hz` → `783.99 Hz`)
- `click`: Short tactile `sine` tap (`440 Hz`, `0.055s`)

---

### 4. Topic Mastery Analytics & Verified Certificates (`TopicAnalytics.jsx` + `CertificateModal.jsx`)

- **Reactive Coaching (`useMemo`):** Aggregates `scoreHistory` to compute total runs, overall average accuracy, personal best, certificate count (`>= 80%`), and color-coded progress bars (`var(--accent)` for `>= 80%`, `#F59E0B` for `50–79%`, `var(--bad)` below `50%`) across all 5 modules, recommending either the next unattempted module or the user's lowest-scoring subject.
- **Verifiable Certificate IDs (`buildCertVerifyId`):** Generates deterministic verification codes formatted `CERT-SKL-2026-<BASE36>` using a DJB2-style hash (`seed = 5381`, `(hash << 5) + hash + charCode`) over `name | subjectKey | scorePct | seedVal`, printable directly via `CertificateModal`.

---

### 5. Real-Attempts-Only 3D Leaderboard (`LeaderboardPage.jsx`)

- **No Synthetic Candidates:** Displays **only** completed user attempts persisted in `skillify_score_history` (showing a direct call-to-action empty state until the user finishes a quiz).
- **Deterministic Tie-Breaking Sort:** Ranks entries by:
  1. Highest accuracy percentage (`scoreNum`)
  2. Highest raw correct count (`correctNum`)
  3. Fastest completion duration (`timeNum`)
  4. Most recent timestamp (`id`)
- **Features:** Subject filter pills, live KPI summary (`Top Score`, `Cohort Average`, `Evaluations`, `Distinction 80%+`), Gold/Silver/Bronze 3D podium chips, and direct **📜 Cert** launch buttons on qualifying runs (`>= 80%`).

---

### 6. Interactive Motion, Boot Sequence & Ambient Canvas

- **`MotionCard.jsx`:** Calculates pointer coordinates relative to `getBoundingClientRect()`, applying dynamic 3D tilt (`perspective(1000px) rotateX(...) rotateY(...) scale3d(1.02, 1.02, 1.02)`) and a live cursor-tracking emerald spotlight (`.card-glow`).
- **`PageLoader.jsx`:** Displays the Skillify terminal boot overlay (`> Loading CS Question Bank...` → `> Syncing CyberBot AI Arena...` → `> Launching Skillify React UI...` → `[READY]`) once per session (`sessionStorage` flag `skillify_booted`) with click-to-skip support.
- **`ParticleCanvas.jsx`:** Runs a full-viewport `requestAnimationFrame` particle network with gentle upward drift, mouse repulsion (`radius: 120`), and automatic `0.35x` opacity dampening whenever `body.in-quiz` is active so active quizzes stay readable.

---

## 🎮 7 Challenge Modes & Question Studio

| Mode Key | Mode Name | Timer / Q | Core Mechanics & Controls |
| :--- | :--- | :---: | :--- |
| `standard` | **🎯 Standard Quiz** | `20s` | Fisher-Yates randomized MCQs (built-in + custom Studio questions) + full post-quiz explanation accordion |
| `ai_duel` | **⚔️ 1v1 vs CyberBot AI** | `20s` | Split-screen Player vs Bot duel HUD powered by Promise delays (`1.2s–2.4s`) |
| `ghost_duel` | **🔗 1v1 Ghost Link (QR)** | `20s` | 2-tab Instant Challenge Link & QR SVG Generator + Friend Code Joiner racing the same seeded questions |
| `speed_tf` | **⚡ True / False Speed** | `5s` | Rapid-fire statements with circular SVG timer + keyboard hotkeys (`T`/`F` or `←`/`→`) |
| `find_bug` | **🐛 Find the Bug** | `20s` | Numbered code inspector where candidates click the exact faulty line |
| `drag_drop` | **🧩 Drag & Drop** | `30s` | Reorder SQL clauses or OS states via pointer drag, button controls, or keyboard arrows |
| `code_blank` | **⌨️ Syntax Fill-in** | `20s` | Direct missing-keyword / function entry evaluated with case-insensitive trim matching |

Plus **🛠️ Custom Question Studio (`#/studio`)**:
- Controlled authoring form targeting any of the **5 core CSE modules** (`Frontend Engineering`, `DBMS`, `Java`, `C Programming`, `Operating Systems`) with 4 options, answer key, and rationale.
- Export custom questions as `skillify-custom-questions.json`, import `.json` question arrays with structural validation, and merge custom MCQs seamlessly into Quiz Arena pools.

---

## 🎨 Design Tokens & Responsive Breakpoints

Skillify defaults to the **Dark Forest Green** palette with instant Light/Dark toggling (`html.dark-theme`), neo-offset card hover borders (`4px 5px 0 var(--ink)`), and stepped breakpoints in [src/styles/skillify.css](src/styles/skillify.css):

| Theme Token | Dark Forest Default (`html.dark-theme`) | Light Slate Theme (`:root`) | Role |
| :--- | :--- | :--- | :--- |
| `--paper` | `#121A15` | `#F1F5F9` | Page canvas & console surface |
| `--panel` | `#1A2620` | `#FFFFFF` | Elevated cards, modals & navbar |
| `--ink` | `#E8EFE9` | `#0F172A` | Primary text & neo-offset borders |
| `--ink-soft` | `#9DB0A1` | `#475569` | Secondary labels & metadata |
| `--accent` | `#43A047` | `#059669` | Primary emerald actions & active states |

| Breakpoint | Responsive Layout Adaptation |
| :--- | :--- |
| `<= 1040px` | Hero preview, Studio editor/bank, and Auth layouts collapse smoothly to single-column grids (`2-col` category cards) |
| `<= 960px` | Navbar switches to full-width animated slide-down drawer (`max-height: 85vh`), steps convert to vertical timeline, KPI pills switch to `2-col` |
| `<= 720px` | Sticky `.quiz-hud` below navbar, stacked Duel HUD, and CSS `data-label` **card-stacked Leaderboard rows** (zero horizontal table overflow) |
| `<= 640px` / `<= 520px` | Compact `60px` navbar, `1-col` category/option grids, and full-width touch buttons (`Hero` & `Quiz Controls`) |

---

## 💾 Browser Storage Schema

Everything runs client-side with zero external databases using structured Web Storage keys managed through [src/context/SkillifyContext.jsx](src/context/SkillifyContext.jsx) and [src/components/PageLoader.jsx](src/components/PageLoader.jsx):

| Storage Key | Scope | Purpose |
| :--- | :--- | :--- |
| `skillify_theme` | `localStorage` | Persists `'dark'` or `'light'` mode across reloads (applied pre-paint in `index.html`) |
| `skillify_fx` | `localStorage` | Persists background `ParticleCanvas` state (`'on'` / `'off'`) |
| `skillify_sound` | `localStorage` | Persists Web Audio feedback cues (`'on'` / `'off'`) |
| `skillify_score_history` | `localStorage` | Stores up to `30` real completed attempts feeding Topic Analytics, Certificates, and Leaderboard |
| `skillify_custom_questions` | `localStorage` | Stores user-authored MCQs created or imported in Question Studio |
| `skillify_users` | `localStorage` | Stores locally registered student profiles (`{ name, email, password }`) |
| `currentUser` | `sessionStorage` / `localStorage` | Holds active authenticated user (session-only unless `Remember me` is checked) |
| `skillify_inquiries` | `localStorage` | Stores up to `20` Contact page inquiries submitted via `submitInquiryWithPromise` |
| `skillify_booted` | `sessionStorage` | Marks session splash complete so `PageLoader` animates once per browser tab |

---

## 📂 Project Directory Structure

```text
Skillify/
├── index.html                        # Vite entry + zero-FOUC Dark Forest theme script
├── package.json                      # React 18.3.1, ReactDOM 18.3.1, Vite 5.4.10
├── vite.config.js                    # Vite build config (base: './', dev server port 3000)
├── .gitignore                        # Excludes build outputs, dependencies & local backups
└── src/
    ├── main.jsx                      # React 18 createRoot mount
    ├── App.jsx                       # Hash router, ?c= deep-link parser & global shell
    ├── styles/
    │   └── skillify.css              # Design tokens, hover motion, boot splash & breakpoints
    ├── context/
    │   └── SkillifyContext.jsx       # Global Context provider (prefs, Promises, CRUD, modals)
    ├── assets/
    │   ├── frontend-badge.svg        # Subject vector emblem for Frontend Engineering
    │   ├── dbms-badge.svg            # Subject vector emblem for DBMS & SQL
    │   ├── java-badge.svg            # Subject vector emblem for Java
    │   ├── cprog-badge.svg           # Subject vector emblem for C Programming
    │   └── os-badge.svg              # Subject vector emblem for Operating Systems
    ├── data/
    │   ├── questionBank.js           # Mode metadata, 5 CSE quiz banks & 4 interactive pools
    │   └── subjectImages.js          # Array of module artwork rendered via .map() <img> tags
    ├── utils/
    │   ├── shuffle.js                # Unseeded Fisher-Yates & mulberry32 seeded PRNG
    │   ├── qrChallenge.js            # Base64URL codec & ISO/IEC 18004 GF(2^8) QR matrix builder
    │   ├── audioSynth.js             # Zero-asset Web Audio API oscillator cue synthesizer
    │   └── quizEval.js               # Answer grader, formatter, DJB2 cert ID & simulateDelay
    ├── components/
    │   ├── Navbar.jsx                # Scroll-aware header, theme/FX/sound toggles & <=960px drawer
    │   ├── Footer.jsx                # Team PID-6 footer & SPA hash links
    │   ├── PageLoader.jsx            # Session-once terminal boot splash with click-to-skip
    │   ├── MotionCard.jsx            # 3D perspective tilt + cursor-tracking radial spotlight
    │   ├── ParticleCanvas.jsx        # 60fps mouse-repelling particle field with in-quiz dimming
    │   ├── GhostChallengePanel.jsx   # Instant SKL-... / QR builder & friend challenge joiner
    │   ├── TopicAnalytics.jsx        # useMemo KPI dashboard, 5-subject bars & study coaching
    │   ├── ChallengeModal.jsx        # Pure React <svg> QR modal + URL/code copy actions
    │   └── CertificateModal.jsx      # Print-ready CERT-SKL-2026 Certificate of Mastery
    └── pages/
        ├── HomePage.jsx              # Hero, interactive MCQ preview card, modes & CSE catalog
        ├── QuizArenaPage.jsx         # StrictMode-safe runner across all 7 modes + Review accordion
        ├── QuestionStudioPage.jsx    # Custom MCQ CRUD editor + JSON export/import
        ├── LeaderboardPage.jsx       # Real-only podium rankings, subject filters & Cert launch
        ├── AboutPage.jsx             # Architecture cards, curriculum modules & Team PID-6 card
        ├── ContactPage.jsx           # Promise-backed validation form & persistent inbox log
        └── AuthPages.jsx             # Promise-based Sign In & Sign Up views with floating chips
```

---

## 🚀 Quick Start

Ensure **Node.js (v18+)** and **npm** are installed, then run inside `Skillify/`:

```powershell
# 1. Install React & Vite dependencies
npm install

# 2. Launch local Vite development server (opens http://localhost:3000)
npm run dev

# 3. Create optimized production bundle in dist/
npm run build

# 4. Preview the production bundle locally
npm run preview
```

> [!TIP]
> `vite.config.js` configures `base: './'` cleanly so the compiled `dist/` bundle works out of the box on root domains, subpaths, or GitHub Pages without broken relative asset URLs.

---

## 📚 Documentation Guides

| Guide | Topics Covered |
| :--- | :--- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contributor rules, adding questions, and onboarding new CSE subject modules |
| [Accessibility Guidelines](docs/ACCESSIBILITY_GUIDELINES.md) | Keyboard, focus, forms, contrast, motion, and accessibility review checklist |
| [Development Setup](docs/DEVELOPMENT_SETUP.md) | Prerequisites, npm scripts, `vite.config.js`, `StrictMode`, and static hosting |
| [Context & Utils API](docs/CONTEXT_AND_UTILS_API.md) | `useSkillify()` hooks/methods and pure utility exports (`shuffle`, `qrChallenge`, `audioSynth`, `quizEval`) |
| [Question Bank & Studio Schema](docs/QUESTION_BANK_AND_STUDIO_SCHEMA.md) | Built-in `QUIZ_DATA` / `INTERACTIVE_DATA` structures and Studio JSON import validation |
| [Question Writing Guide](docs/QUESTION_WRITING_GUIDE.md) | Learning goals, clear answers, useful explanations, and question review checklist |
| [URL Routing & Config](docs/URL_ROUTING_AND_CONFIG.md) | Hash routes (`#/`–`#/register`), `?c=`/`?mode=`/`?pick=` deep links, and zero-`.env` setup |
| [User Workflows](docs/USER_WORKFLOWS.md) | 4-stage Quiz Arena flow, 1v1 Ghost Duels, hotkeys, Leaderboard ranking & certificates |
| [Data Privacy & Storage](docs/DATA_PRIVACY_AND_STORAGE.md) | Payload schemas, `30`/`20` caps, `quizze_*` fallbacks, and local credential notes |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | Fixes for `file://` CORS, port `3000` conflicts, Web Audio, QR limits & JSON imports |
| [Architecture Deep Dive](docs/ARCHITECTURE_DEEP_DIVE.md) | Component hierarchy, `launchIntent` flow, DOM classes, canvas & print CSS internals |

---

## 👥 Project Team (PID-6)

Built for **Front End Engineering-II (`25CSE0203`)** · **Chitkara University Institute of Engineering & Technology (CUIET)**:

- **Rhythm Uppal** *(Team Lead)* — React SPA Architecture, StrictMode Quiz Engine & Fisher-Yates / Mulberry32 Shuffler
- **Heemanshu Singh** — Interactive Challenge Modes (`Find the Bug`, `Drag & Drop`, `Speed T/F`), Pure-JS QR Codec & Dark Forest Theme
- **Pehoo Angrish** — Responsive Grid/Table System, Real-Data 3D Medal Leaderboard, Custom Question Studio & Verified Certificates

