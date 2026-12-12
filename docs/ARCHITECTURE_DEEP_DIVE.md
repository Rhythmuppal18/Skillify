# Architecture Deep Dive: Component Tree, DOM Hooks & Internals

This guide complements the high-level diagram in [README.md](../README.md) with concrete details on how components, intents, DOM classes, canvas rendering, and print styles coordinate across the codebase.

---

## 1. Component Hierarchy & Intent Handoff

```text
React.StrictMode (src/main.jsx)
└── App (src/App.jsx)
    └── SkillifyProvider (src/context/SkillifyContext.jsx)
        └── SkillifyShell
            ├── PageLoader          (session-once splash overlay)
            ├── ParticleCanvas      (fixed full-viewport <canvas>)
            ├── Navbar              (theme / FX / sound / mobile drawer)
            ├── .app-main           (switches active page component)
            │   ├── HomePage
            │   ├── QuizArenaPage   (+ GhostChallengePanel, TopicAnalytics)
            │   ├── QuestionStudioPage
            │   ├── LeaderboardPage
            │   ├── AboutPage
            │   ├── ContactPage
            │   └── LoginPage / RegisterPage
            ├── Footer
            ├── CertificateModal    (reads certData from context)
            ├── ChallengeModal      (reads challengeData from context)
            └── .toast-msg          (renders toastMsg when non-empty)
```

### How `launchIntent` Bridges Pages & Modals

`SkillifyShell` maintains a `launchIntent` state object passed to `QuizArenaPage`:
- **From URL on mount:** `?c=` / `?challenge=` sets `{ ghostChallenge }`; `?mode=` / `?pick=` sets `{ mode, pickSubject }`.
- **From `HomePage`:** Subject and mode cards call `onLaunchQuiz(...)` with `{ mode }` or `{ mode: 'standard', pickSubject: key }`.
- **From `ChallengeModal` / `GhostChallengePanel`:** `handleAcceptChallenge(rawToken)` decodes the challenge and calls `handleLaunchQuiz({ ghostChallenge: decoded })`.
- `QuizArenaPage` consumes `launchIntent` in a `useEffect`, transitions directly to `'guidelines'` (when `ghostChallenge` or `pickSubject` is set) or `'selection'` (when only `mode` is set), and clears it via `onConsumeIntent()`.

---

## 2. Global DOM Class Coordination

Rather than passing prop flags into every visual layer, Skillify coordinates three global CSS classes:

| Class | Element | Owner | Effect in `skillify.css` / JS |
| :--- | :--- | :--- | :--- |
| `dark-theme` | `<html>` | `index.html` (pre-paint) + `SkillifyContext` | Switches CSS custom properties (`--paper`, `--panel`, `--ink`, etc.) between Light Slate (`:root`) and Dark Forest (`html.dark-theme`). |
| `fx-off` | `<body>` | `SkillifyContext` (`fxEnabled`) | Forces `.bg-canvas { opacity: 0 !important; visibility: hidden; }` while `ParticleCanvas` skips per-frame particle updates/draws. |
| `in-quiz` | `<body>` | `QuizArenaPage` (`view === 'active'`) | Read by `ParticleCanvas` via `document.body.classList.contains('in-quiz')` to attenuate particle dot alpha (`0.35x`) and connecting-line alpha (`0.25x`) during active questions. |

---

## 3. Canvas, Motion & Timer Isolation

- **`ParticleCanvas.jsx`:**
  - Scales particle count dynamically to viewport area, capped at `65` (`Math.min(Math.floor((width * height) / 16000), 65)`).
  - Links neighboring particles within `115px` and repels particles from the cursor within `radius: 120`.
  - Reads `{ fxEnabled, theme }` through `stateRef` inside a single `requestAnimationFrame` loop so toggling theme or FX never tears down and recreates the canvas particle array.
- **`MotionCard.jsx`:**
  - Computes cursor offset relative to `getBoundingClientRect()` to apply up to `±6deg` `rotateX`/`rotateY` tilt at `perspective(1000px)` with `scale3d(1.02, 1.02, 1.02)` and a `400px` radial emerald spotlight (`rgba(16, 185, 129, 0.22)`).
- **`QuizArenaPage.jsx` Timer & Async Safety:**
  - Keeps `setInterval` strictly updating `timerSeconds`; expiration transitions (`next question` or `finishQuiz`) run in a separate `useEffect([view, timerSeconds, ...])` guarded by `isFinishedRef.current`.
  - CyberBot AI turns (`ai_duel`) use a `cancelled` flag inside the `useEffect` cleanup and `aiAnsweredMapRef` to prevent stale Promise resolutions if the user skips questions quickly.

---

## 4. Derived Analytics & Print Media Isolation

- **Memoized derivations (`useMemo`):** Both `TopicAnalytics.jsx` and `LeaderboardPage.jsx` compute KPIs, averages, subject filters, and sorted rankings on the fly from `scoreHistory`. `LeaderboardPage` includes `inferSubjectKey()` as a fallback for legacy entries lacking `subjectKey`.
- **Certificate Print CSS (`src/styles/skillify.css` `@media print`):**
  - Sets `body * { visibility: hidden; }` and restores `visibility: visible` only on `.modal-overlay`, `.modal-content`, and `.certificate-frame *`.
  - Strips modal box-shadow/borders and sets `.modal-close, .modal-actions { display: none !important; }` so `window.print()` produces a clean printable certificate or PDF.
