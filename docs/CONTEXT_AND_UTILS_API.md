# Internal Context & Utility Modules API Reference

Skillify has no external backend REST API; all application state and domain logic run on the client through `SkillifyContext` and pure ES module utilities under `src/utils/` and `src/data/`.

---

## 1. Global State Context (`src/context/SkillifyContext.jsx`)

Wrap the application root with `<SkillifyProvider>` and read state/actions anywhere below it via `useSkillify()`.

```jsx
import { SkillifyProvider, useSkillify } from '../context/SkillifyContext.jsx';
```

> Calling `useSkillify()` outside `<SkillifyProvider>` throws `Error('useSkillify must be used inside SkillifyProvider')`.

### Preferences & Audio

| Property / Method | Type | Description |
| :--- | :--- | :--- |
| `theme` | `'dark' \| 'light'` | Active UI theme; defaults to `'dark'` (`html.dark-theme`). |
| `toggleTheme()` | `() => void` | Toggles `theme` between `'dark'` and `'light'` and persists to `skillify_theme`. |
| `fxEnabled` | `boolean` | Controls `ParticleCanvas` rendering and `body.fx-off` class. |
| `toggleFx()` | `() => void` | Toggles `fxEnabled` and persists `'on'`/`'off'` to `skillify_fx`. |
| `soundEnabled` | `boolean` | Controls Web Audio synthesizer output (`skillify_sound`). |
| `toggleSound()` | `() => void` | Toggles `soundEnabled`; plays a `'click'` cue when enabled. |
| `playTone(type)` | `(type?: string) => void` | Delegates to `playSkillifyTone(type, soundEnabled)`. |

### Authentication & Identity

| Property / Method | Type | Description |
| :--- | :--- | :--- |
| `currentUser` | `{ name, email, password } \| null` | Active signed-in user loaded from `sessionStorage` or `localStorage`. |
| `activeDisplayName` | `string` | `currentUser.name \|\| currentUser.email`, falling back to `'Guest Candidate'`. |
| `loginWithPromise(email, password, rememberMe = false)` | `Promise<User>` | Resolves after `550ms` via `simulateDelay` if email (case-insensitive) and password match `skillify_users` (with `quizze_users` fallback); otherwise rejects with `Error('Invalid email or password.')`. Stores session in `localStorage` when `rememberMe` is `true`, otherwise `sessionStorage`. |
| `registerWithPromise(name, email, password)` | `Promise<User>` | Resolves after `550ms`; rejects with `Error('An account with this email already exists.')` on duplicate email. Persists user to `skillify_users` and `localStorage.currentUser`. |
| `logout()` | `() => void` | Removes `currentUser` from both `sessionStorage` and `localStorage` and sets `currentUser` to `null`. |

### Persistent Collections (CRUD)

| Property / Method | Type | Description |
| :--- | :--- | :--- |
| `scoreHistory` | `Array<ScoreRecord>` | Up to `30` most recent completed quiz records (`skillify_score_history`). |
| `addScoreRecord(record)` | `(record) => void` | Prepends `record` and caps history at `30` items. |
| `clearScoreHistory()` | `() => void` | Clears `skillify_score_history` (and legacy `quizze_score_history`) and shows toast `'Score history cleared.'`. |
| `customQuestions` | `Array<CustomQuestion>` | User-authored MCQs from Question Studio (`skillify_custom_questions`). |
| `addCustomQuestion(qObj)` | `(qObj) => void` | Prepends `{ ...qObj, id: Date.now() }` and shows a confirmation toast. |
| `deleteCustomQuestion(id)` | `(id: number) => void` | Removes the matching custom question by `id`. |
| `importCustomQuestionsList(imported)` | `(items: Array) => void` | Stamps each imported item with `id: Date.now() + idx` and prepends to `customQuestions`. |
| `clearCustomQuestions()` | `() => void` | Removes `skillify_custom_questions` and resets state to `[]`. |
| `inquiries` | `Array<Inquiry>` | Up to `20` most recent Contact page submissions (`skillify_inquiries`). |
| `submitInquiryWithPromise(entry)` | `Promise<Inquiry>` | Resolves after `500ms`; stamps `id` and `timestamp`, caps at `20` entries, and plays `'correct'` tone. |
| `deleteInquiry(id)` | `(id: number) => void` | Deletes a single inquiry by `id`. |
| `clearInquiries()` | `() => void` | Clears `skillify_inquiries` and resets state to `[]`. |

### Modals & Notifications

| Property / Method | Type | Description |
| :--- | :--- | :--- |
| `certData` / `setCertData` | `object \| null` | Controls `CertificateModal` visibility and certificate payload. |
| `challengeData` / `setChallengeData` | `object \| null` | Controls `ChallengeModal` visibility and Ghost Duel payload. |
| `toastMsg` | `string` | Active toast text rendered by `SkillifyShell` (`''` when hidden). |
| `showToast(msg)` | `(msg: string) => void` | Displays a toast message that auto-clears after `3000ms`. |

---

## 2. Shuffling & Seeded PRNG (`src/utils/shuffle.js`)

- **`shuffleArray(array)`**
  - Returns a new Fisher-Yates shuffled copy using `Math.random()`. Returns `[]` if input is not an array.
- **`mulberry32(seed)`**
  - Returns a deterministic `() => number` PRNG function yielding values in `[0, 1)` from a 32-bit unsigned integer seed.
- **`shuffleArraySeeded(array, seed)`**
  - Returns a new Fisher-Yates shuffled copy driven by `mulberry32(Number(seed) || 1)`. Used by `QuizArenaPage` so both players in a 1v1 Ghost Duel receive identical question ordering.

---

## 3. Challenge Codec & QR Matrix Builder (`src/utils/qrChallenge.js`)

- **`encodeChallenge(payload)`**
  - Serializes `payload` to JSON, UTF-8 encodes via `TextEncoder`, and returns a URL-safe Base64 string (`+` → `-`, `/` → `_`, trailing `=` stripped).
- **`decodeChallenge(token)`**
  - Accepts a full URL containing `?c=` or `?challenge=`, a `SKL-...` code, or a raw Base64URL token.
  - Returns the parsed payload object if valid and both `obj.s` and `obj.seed` are truthy; otherwise returns `null`.
- **`buildQrMatrix(text)`**
  - Encodes `text` in ISO/IEC 18004 Byte Mode (`0100`) at Error Correction Level `L`, automatically picking the smallest QR Version `1` (`21x21`) through `9` (`53x53`, up to `232` total data codewords).
  - Returns an array of `Int8Array` rows (`1` = dark module, `0` = light module).
  - Throws `Error('Payload exceeds QR capacity')` if the UTF-8 byte stream plus 12-bit header exceeds Version 9 capacity.

---

## 4. Web Audio Synthesizer (`src/utils/audioSynth.js`)

- **`playSkillifyTone(type = 'click', enabled = true)`**
  - Returns early if `enabled` is `false` or `AudioContext` is unsupported.
  - Lazily constructs/resumes a module-scoped `AudioContext` and schedules oscillator notes with exponential gain envelopes:
    - `'correct'`: two-note `triangle` chime (`523.25 Hz` → `659.25 Hz`)
    - `'wrong'`: descending `sawtooth` cue (`220 Hz` → `175 Hz`)
    - `'cert'` / `'win'`: three-note `triangle` triad (`523.25 Hz` → `659.25 Hz` → `783.99 Hz`)
    - `'click'` (or any other value): short `sine` tap (`440 Hz`, `0.055s`)

---

## 5. Quiz Evaluation & Certificate Helpers (`src/utils/quizEval.js`)

- **`evaluateQuestionAnswer(qObj, ans, mode)`** → `boolean`
  - Grades `find_bug` (`ans === qObj.bugLine`), `code_blank` (trimmed case-insensitive match against `qObj.targetAnswer`), `drag_drop` (`JSON.stringify(ans) === JSON.stringify(qObj.correctOrder)`), and `speed_tf` / MCQ modes (`ans === qObj.answer`).
- **`formatAnswerComparison(qObj, userChoice, mode)`** → `{ userLabel, correctLabel }`
  - Formats human-readable labels for the post-quiz Review Accordion (note: `drag_drop` renders a dedicated sequence diff in `QuizArenaPage` instead of calling this helper).
- **`buildCertVerifyId(name, subjectKey, scorePct, seedVal)`** → `string`
  - Computes a deterministic DJB2-style hash (`seed = 5381`) over `` `${name}|${subjectKey}|${scorePct}|${seedVal || 2026}` `` and returns `CERT-SKL-2026-<6-char-BASE36>`.
- **`simulateDelay(ms)`** → `Promise<void>`
  - Promise wrapper over `setTimeout(resolve, ms)`, used by `SkillifyContext` auth/inbox helpers and CyberBot AI turns.

---

## 6. Subject Asset Registry (`src/data/subjectImages.js`)

- **`SUBJECT_IMAGES`**: Ordered array of `{ key, image, alt }` for `frontend`, `dbms`, `java`, `cprog`, and `os`.
- **`SUBJECT_IMAGE_MAP`**: `Object.fromEntries(...)` lookup map keyed by subject key (`SUBJECT_IMAGE_MAP[key]`).
