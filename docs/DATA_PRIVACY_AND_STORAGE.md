# Browser Storage Payloads, Caps, Migration & Privacy

While [README.md](../README.md) summarizes Skillify's 9 Web Storage keys, this guide documents the exact JSON payload structures, collection retention caps, legacy key fallbacks, and client-side privacy behavior implemented in `src/context/SkillifyContext.jsx`, `index.html`, `QuizArenaPage.jsx`, and `PageLoader.jsx`.

---

## Payload Schemas & Retention Caps

### 1. Score History (`skillify_score_history`)

- **Scope:** `localStorage`
- **Cap:** Maximum **`30` most recent records** (`[record, ...prev].slice(0, 30)` in `addScoreRecord`). Older records beyond 30 are dropped automatically.
- **Record shape** (written by `QuizArenaPage.finishQuiz`):

```json
{
  "id": 1765516200000,
  "subjectKey": "frontend",
  "subject": "Frontend Engineering",
  "mode": "standard",
  "scorePct": 90,
  "correct": 9,
  "total": 10,
  "timeSec": 42,
  "seed": 482193,
  "userName": "Guest Candidate",
  "verifyId": "CERT-SKL-2026-1A2B3C",
  "timestamp": "12/12/2026 10:30 AM"
}
```

### 2. Custom Questions (`skillify_custom_questions`)

- **Scope:** `localStorage`
- **Cap:** Uncapped (bounded by browser `localStorage` quota)
- **Item shape:** `{ id, subject, q, options, answer, explanation }`

### 3. Inquiries Inbox (`skillify_inquiries`)

- **Scope:** `localStorage`
- **Cap:** Maximum **`20` most recent entries** (`[stamped, ...prev].slice(0, 20)` in `submitInquiryWithPromise`).
- **Item shape:** `{ id, name, email, subject, message, timestamp }`

### 4. Local User Accounts & Session (`skillify_users` & `currentUser`)

- **Registered users (`skillify_users`):** `localStorage` array of `{ name, email, password }` objects.
- **Active session (`currentUser`):**
  - Read order on startup: `sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser')`.
  - **Sign In (`loginWithPromise`):** Writes to `localStorage` when **Remember me** is checked, or `sessionStorage` when unchecked.
  - **Sign Up (`registerWithPromise`):** Appends the new user to `skillify_users` and writes `currentUser` to `localStorage`.
  - **Logout (`logout`):** Removes `currentUser` from both `sessionStorage` and `localStorage`.

### 5. Boot Splash Flag (`skillify_booted`)

- **Scope:** `sessionStorage`
- **Value:** `'1'` once `PageLoader` finishes (`~2300ms`) or is clicked to skip, preventing the boot overlay from replaying on subsequent refreshes in the same browser tab.

---

## Legacy `quizze_*` Read Fallbacks

To preserve continuity with earlier project builds, `index.html` and `SkillifyContext.jsx` fall back to legacy `quizze_*` keys when the corresponding `skillify_*` key is absent:

| Current Key | Legacy Fallback Read | Write / Clear Behavior |
| :--- | :--- | :--- |
| `skillify_theme` | `quizze_theme` | Writes only to `skillify_theme`. |
| `skillify_fx` | `quizze_fx` | Writes only to `skillify_fx`. |
| `skillify_score_history` | `quizze_score_history` | Writes to `skillify_score_history`; `clearScoreHistory()` removes **both** keys. |
| `skillify_users` | `quizze_users` | Reads `skillify_users` first, else `quizze_users`; registration writes to `skillify_users`. |

---

## Privacy & Security Considerations

- **Zero external transmission of user data:** Quiz attempts, custom questions, user profiles, and contact inquiries never leave the browser.
- **Browser- and origin-specific storage:** Web Storage is isolated by browser profile and origin (scheme, hostname, and port). For example, `http://localhost:3000` and `http://localhost:4173` have separate data, as do private browsing sessions and other browsers. Data does not sync automatically between them.
- **Local demonstration authentication:** `skillify_users` and `currentUser` store `{ name, email, password }` as plain JSON in Web Storage with no backend hashing or token server. **Do not reuse personal or production passwords** when creating a local Skillify profile.
- **Resilient JSON parsing:** `safeReadJson()` wraps `JSON.parse` in `try/catch` so malformed manual edits in DevTools fall back cleanly instead of crashing the React tree.
- **Resetting all local data:** Use the in-app **Clear History**, **Clear** (Studio), and **Clear Inbox** (Contact) buttons, or clear site storage for the origin in your browser DevTools.
