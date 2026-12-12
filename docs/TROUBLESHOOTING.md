# Troubleshooting & FAQ

Common issues when running, authoring content for, or testing **Skillify**, along with their root causes in the codebase.

---

## 1. Blank Page / CORS Error When Opening `index.html`

- **Symptom:** Opening `index.html` or `dist/index.html` via `file://...` renders an empty page with console errors about blocked module scripts.
- **Cause:** `index.html` loads `/src/main.jsx` (and Vite builds `<script type="module">`), which browsers block over `file://` due to ES module CORS rules.
- **Fix:** Always serve the app over HTTP using `npm run dev` (source) or `npm run preview` (compiled `dist/`).

---

## 2. Port `3000` Is Already in Use

- **Symptom:** `npm run dev` fails or binds another port because port `3000` is occupied.
- **Cause:** `vite.config.js` configures `server: { port: 3000, open: true }`.
- **Fix:** Stop the process using port `3000`, or launch Vite on an alternate port without editing `vite.config.js`:
  ```bash
  npx vite --port 3001
  ```

---

## 3. Sound Effects Do Not Play

- **Symptom:** Clicking quiz options or finishing a quiz produces no audio feedback.
- **Cause:**
  1. Sound is muted in the navbar (`🔇` / `localStorage.skillify_sound === 'off'`).
  2. Browser autoplay policies suspend `AudioContext` until the user performs an interactive gesture, or browser privacy settings restrict Web Audio (`audioSynth.js` catches errors silently).
- **Fix:** Confirm the navbar sound toggle shows `🔊`, check system/tab mute state, and interact with the page (clicking the sound toggle or an option resumes `AudioContext`).

---

## 4. QR Code Falls Back to `SKL-...` or Shows Capacity Error

- **Symptom:** `ChallengeModal` renders a QR code encoding `SKL-...` instead of a clickable URL, or displays:
  `Payload exceeds QR limit — use Copy Link or Challenge Code below.`
- **Cause:**
  - `ChallengeModal.jsx` automatically switches `qrPayload` from `encoded.url` to `encoded.code` whenever `encoded.url.length > 220`.
  - `buildQrMatrix()` in `src/utils/qrChallenge.js` supports **QR Versions 1–9 (ECC-L)** up to `232` total data codewords (including Byte-mode header, length, terminator, and padding). A long domain/subpath or long payload can exceed Version 9 capacity.
- **Fix:** Use **Copy Link** or **Copy Code** in `ChallengeModal` and paste the `SKL-...` code into **Quiz Arena → 1v1 Ghost Link → Accept Friend's Code**.

---

## 5. Custom Question Studio JSON Import Imports Nothing or Fails

- **Symptom:** Importing a `.json` file shows `"Invalid JSON format. Expected an array of Skillify questions."` or adds `0` questions.
- **Cause:** `QuestionStudioPage.jsx` validates imported files strictly:
  - Root JSON value must be an array (`Array.isArray(parsed)`).
  - Every imported item must include a valid `subject` matching `QUIZ_DATA` (`frontend`, `dbms`, `java`, `cprog`, `os`), a non-empty `q` string, and an `options` array of exact length `4`.
- **Fix:** Compare your JSON file against the valid example in [Question Bank & Studio Schema](./QUESTION_BANK_AND_STUDIO_SCHEMA.md).

---

## 6. `"Invalid challenge link or SKL-... code."` Toast

- **Symptom:** Pasting a challenge link or opening `?c=...` fails to load a Ghost Duel.
- **Cause:** `decodeChallenge()` in `src/utils/qrChallenge.js` returns `null` if Base64URL decoding fails, JSON parsing fails, `obj.seed` is missing, or `QUIZ_DATA[obj.s]` does not exist.
- **Fix:** Re-copy the full `?c=...` URL or complete `SKL-...` token without truncating trailing characters.

---

## 7. Terminal Boot Splash (`PageLoader`) Does Not Appear on Refresh

- **Symptom:** Refreshing the page jumps straight to the UI instead of replaying `> Loading CS Question Bank...`.
- **Cause:** `PageLoader.jsx` caches `'1'` in `sessionStorage.getItem('skillify_booted')` after completing or skipping so repeat navigation stays snappy.
- **Fix:** Open a new browser tab or delete `skillify_booted` under **DevTools → Application → Session Storage** and reload.

---

## 8. Leaderboard Is Empty or Missing Older Attempts

- **Symptom:** `#/leaderboard` shows `"No Real Quiz Attempts Recorded Yet"`, or old runs disappeared.
- **Cause:**
  - Skillify stores attempts strictly from real completed quizzes in `localStorage.skillify_score_history` (no synthetic demo entries).
  - `addScoreRecord()` caps history to the **`30` most recent records**.
  - Private/Incognito tabs and different origins (`localhost:3000` vs `localhost:4173` on `vite preview`) have isolated `localStorage`.
- **Fix:** Finish at least one quiz on the same origin to populate the Leaderboard and Topic Analytics.
