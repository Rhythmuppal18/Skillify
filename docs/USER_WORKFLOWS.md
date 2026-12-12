# End-to-End User & Gameplay Workflows

This guide walks through how Skillify's interactive features behave from a user and QA perspective across all pages.

---

## 1. Quiz Arena 4-Stage Lifecycle (`#/quiz`)

`QuizArenaPage` progresses through four views: `selection` → `guidelines` → `active` → `results`.

1. **Subject & Mode Selection (`selection`)**
   - Pick a mode chip (`standard`, `ai_duel`, `ghost_duel`, `speed_tf`, `find_bug`, `drag_drop`, `code_blank`) or jump directly to `#/studio`.
   - Use the keyword search bar to filter subjects by `title` or `desc`.
   - Custom Question Studio additions appear in card counts (`+<n> CUSTOM`) for MCQ-based modes (`standard`, `ai_duel`, `ghost_duel`).
   - Scroll below the subject grid to inspect **Topic Skill Analytics** (`TopicAnalytics`) and recent attempts.
2. **Pre-Quiz Guidelines (`guidelines`)**
   - Confirms per-question timer (`20s` default, `5s` for `speed_tf`, `30s` for `drag_drop`), pool count, randomization (`Fisher-Yates Randomized` or `Seeded Fair Match #<seed>`), and the `80%` Certificate threshold.
3. **Active Quiz Runner (`active`)**
   - Adds `body.in-quiz` to dim background particles and compact the layout.
   - The HUD timer turns amber (`warning`) at `<= 10s` and red (`danger`) at `<= 5s`.
   - When the timer reaches `0`, the arena automatically advances to the next question or finishes on the final question.
   - **Mode-specific controls:**
     - **True / False Speed (`speed_tf`):** Click `T`/`F` buttons or press `T` / `ArrowLeft` (True) and `F` / `ArrowRight` (False).
     - **Find the Bug (`find_bug`):** Click the faulty numbered code line (`Selected Line <n>` toast confirms selection).
     - **Drag & Drop (`drag_drop`):** Single-screen challenge—reorder items by dragging, focusing an item and pressing `ArrowUp` / `ArrowDown`, clicking `▲` / `▼`, or clicking `🔄 Reset Order`, then click **Submit Drag & Drop Sequence →**.
     - **Syntax Fill-in (`code_blank`):** Type the missing keyword/function directly into the inline input (`________` placeholder).
     - **1v1 vs CyberBot AI (`ai_duel`):** Split-screen HUD tracks your score alongside CyberBot AI, which resolves each turn via a `1200ms–2400ms` Promise delay (`70%` simulated accuracy roll).
4. **Results & Review (`results`)**
   - Saves the completed attempt via `addScoreRecord()`.
   - Shows the Duel Winner/Draw banner (`ai_duel` / `ghost_duel`) or percentage badge.
   - Provides **Retake with Shuffled Questions** (new seed), **Challenge Friend (QR & Link)**, **Choose Another Subject**, **Claim Certificate of Excellence** (`>= 80%`), and the **Detailed Answer Review & Explanations** accordion.

---

## 2. 1v1 Seeded Ghost Challenge Workflow

There are two ways to start a Ghost Duel (`GhostChallengePanel` + `ChallengeModal`):

- **Option A — Instant Challenge Before Playing:**
  1. Select the **🔗 1v1 Ghost Link** mode chip in Quiz Arena.
  2. On the **🔗 Create Challenge Link & QR Now** tab, pick a subject and one of the 5 playable modes (`standard`, `speed_tf`, `find_bug`, `drag_drop`, `code_blank`), then click **🔗 Generate QR & Code**.
  3. `ChallengeModal` generates a 6-digit seed (`100000`–`999999`) with `hasScore: false` ("Fresh Seeded Race").
- **Option B — Lock In Your Score After Playing:**
  1. Complete any quiz and click **🔗 Challenge Friend (QR & Link)** on the Results screen.
  2. `ChallengeModal` encodes your `currentSeed`, subject, mode, `correctCount`, `totalQ`, and `totalTimeSeconds` (`hasScore: true`).

**How a classmate joins:**
- Scan the rendered SVG QR code (`encoded.url` if `<= 220` characters, otherwise `SKL-...`), open the shared `?c=...` URL, or paste either the URL or `SKL-...` code into **⚔️ Accept Friend's Code** (or click **🧪 Test Challenge in Arena** inside the modal).
- **Ghost Duel victory rules:** Higher `correctCount` wins; on a tied score, strictly faster completion time (`totalTimeSeconds`) wins (`SPEED VICTORY`); equal score and time result in a `DEAD HEAT`.

---

## 3. Certificates & Leaderboard (`#/leaderboard`)

- **Real-attempts-only standings:** `LeaderboardPage` reads exclusively from `scoreHistory` (`localStorage.skillify_score_history`). Until at least one quiz is completed, an empty state prompts the user to launch Quiz Arena.
- **Deterministic ranking order:**
  1. Higher `scorePct` (`scoreNum`)
  2. Higher raw `correct` count (`correctNum`)
  3. Faster completion duration (`timeNum`, when both entries have non-zero duration)
  4. More recent attempt (`id`)
- **Certificate printing:** Any run with `scorePct >= 80` displays a **📜 Cert** button on the Leaderboard (and **📜 View Certificate** in Topic Analytics). Opening `CertificateModal` and clicking **🖨️ Print / Download PDF** triggers `window.print()`, where `@media print` CSS isolates `.certificate-frame` cleanly for PDF export or paper printing.

---

## 4. Custom Question Studio & Contact Inbox

- **Question Studio (`#/studio`):** Create 4-option MCQs targeting any of the 5 CSE subjects, filter saved items by subject tag, export `skillify-custom-questions.json`, import `.json` question arrays, or clear the custom bank.
- **Contact (`#/contact`):** Validates `name`, email format, `subject`, and `message`, then saves entries asynchronously (`500ms` delay) to the **Your Sent Inquiries** inbox below the form with individual **Delete** and **Clear Inbox** actions.

## 5. Registration, Sign-In & Session

- **Register (`#/register`):** Creates a local demo profile and signs the user in.
- **Sign in (`#/login`):** Selecting **Remember me** keeps the active session in browser storage across visits; leaving it unchecked keeps the session in the current tab session.
- **Sign out:** Clears the active session but does not remove the registered profile or quiz history.
- Authentication and profile data are stored in the browser, not a server. See [Data Privacy & Storage](./DATA_PRIVACY_AND_STORAGE.md) before using personal credentials.
