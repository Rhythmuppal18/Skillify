# Contributing to Skillify

Thank you for contributing to **Skillify**, a client-side React 18 + Vite Computer Science evaluation platform built by Team PID-6 (`FEE-II / 25CSE0203`).

This guide covers contributor conventions, architectural boundaries, and how to extend the curriculum safely.

---

## Core Project Principles

Before modifying code or content, keep these invariants in mind:

1. **Zero external runtime dependencies**: `package.json` intentionally ships only `react` and `react-dom` at runtime. Core features—QR matrix generation (`src/utils/qrChallenge.js`), Web Audio synthesis (`src/utils/audioSynth.js`), seeded shuffling (`src/utils/shuffle.js`), and 3D tilt cards (`src/components/MotionCard.jsx`)—are implemented in pure JavaScript and CSS.
2. **React 18 `StrictMode` compatibility**: `src/main.jsx` wraps `<App />` in `<React.StrictMode>`. Never trigger sibling state updates or side effects inside `setState` updater callbacks, and always return cleanup functions from `useEffect` timers or async Promise effects.
3. **100% client-side execution**: All persistence uses `localStorage` and `sessionStorage` via `src/context/SkillifyContext.jsx`. Do not assume a backend API server exists.
4. **Preserve storage & deep-link compatibility**: Keep existing storage keys (`skillify_*` and legacy `quizze_*` read fallbacks) and `?c=` / `SKL-...` challenge payload fields intact so saved user data and shared links keep working.

---

## Contribution Workflow

1. Sync your local `main` branch with `origin/main` before starting work.
2. Create a short, descriptive branch from `main`, using a prefix that matches the work (for example, `docs/question-writing-guide` or `fix/quiz-timer`).
3. Keep each change focused on a single concern (one feature, bug fix, question batch, or documentation update per commit).
4. Follow the repository's existing Conventional Commit prefixes (`feat:`, `fix:`, `docs:`, `style:`, `chore:`). Examples:
   - `docs: clarify contribution workflow`
   - `fix: handle empty quiz sessions`
   - `feat: add networking question module`
5. Before opening a pull request, summarize the purpose and user-visible impact, link any related issue, and list the checks you ran. Include screenshots for UI changes when they help reviewers.
6. Verify your changes locally with `npm run dev` and `npm run build` before committing or pushing. For documentation-only changes, review the rendered Markdown and confirm links are valid.

---

## Adding a New Question to an Existing Subject

Built-in questions live in `src/data/questionBank.js`:

- Standard MCQs (`standard`, `ai_duel`, and `ghost_duel` defaults) are stored under `QUIZ_DATA.<subjectKey>.questions`.
- Interactive mode pools live under `INTERACTIVE_DATA`:
  - `INTERACTIVE_DATA.find_bug.<subjectKey>`
  - `INTERACTIVE_DATA.drag_drop.<subjectKey>`
  - `INTERACTIVE_DATA.code_blank.<subjectKey>`
  - `INTERACTIVE_DATA.speed_tf.<subjectKey>`

Existing subject keys are `frontend`, `dbms`, `java`, `cprog`, and `os`. See [docs/QUESTION_BANK_AND_STUDIO_SCHEMA.md](./docs/QUESTION_BANK_AND_STUDIO_SCHEMA.md) for exact field names and validation rules.

---

## Adding a New CS Subject Module

To introduce a brand-new subject module cleanly across the entire app:

1. **Create a subject badge SVG** in `src/assets/` (for example, `src/assets/networks-badge.svg`) matching the compact emblem style of `frontend-badge.svg` through `os-badge.svg`.
2. **Register the badge in `src/data/subjectImages.js`**:
   - Import the SVG and append `{ key, image, alt }` to `SUBJECT_IMAGES`.
   - `HomePage`, `QuizArenaPage`, and `AboutPage` iterate over `SUBJECT_IMAGES` and `SUBJECT_IMAGE_MAP` to render module cards automatically.
3. **Add the subject definition in `src/data/questionBank.js`**:
   - Add a matching `<key>` entry under `QUIZ_DATA` with `title`, `shortTag`, `desc`, `color` (CSS color or token), and a `questions` array.
   - Add `<key>` entries under `INTERACTIVE_DATA.find_bug`, `INTERACTIVE_DATA.drag_drop`, `INTERACTIVE_DATA.code_blank`, and `INTERACTIVE_DATA.speed_tf` so every mode chip in Quiz Arena has a non-empty pool for the new subject.
4. **Verify Leaderboard & Analytics integration**:
   - `TopicAnalytics` and `LeaderboardPage` read `QUIZ_DATA` keys dynamically (`Object.keys(QUIZ_DATA)` and `record.subjectKey`).
   - `QuizArenaPage` writes `subjectKey` on every score record so new subjects appear automatically in filter pills and analytics bars.

---

## Pre-Commit Verification Checklist

Before finalizing a pull request or commit:

- [ ] `npm run build` completes without errors or missing asset warnings.
- [ ] Tested in both Dark Forest (`html.dark-theme`) and Light Slate themes.
- [ ] Tested responsive layout at desktop (`> 1040px`), tablet (`<= 960px` drawer), and mobile (`<= 720px` stacked HUD & Leaderboard cards).
- [ ] Verified no unintended edits to unrelated source files (`git status` and `git diff`).

---

## Related Guides

- [Local Development & Build Setup](./docs/DEVELOPMENT_SETUP.md)
- [Question Bank & Studio JSON Schema](./docs/QUESTION_BANK_AND_STUDIO_SCHEMA.md)
- [Question Writing Guide](./docs/QUESTION_WRITING_GUIDE.md)
- [Accessibility Guidelines](./docs/ACCESSIBILITY_GUIDELINES.md)
- [Architecture Deep Dive](./docs/ARCHITECTURE_DEEP_DIVE.md)
