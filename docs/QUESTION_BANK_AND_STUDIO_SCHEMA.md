# Question Bank & Custom Question Studio Schema

This reference documents every data structure in `src/data/questionBank.js` as well as the JSON import/export schema used by **Custom Question Studio** (`src/pages/QuestionStudioPage.jsx`).

---

## Valid Subject Keys (`QUIZ_DATA`)

All built-in and custom questions target one of the five keys defined in `QUIZ_DATA`:

| Subject Key | Title | Short Tag | Built-in MCQs | `find_bug` | `drag_drop` | `code_blank` | `speed_tf` |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `frontend` | Frontend Engineering | `FRONTEND` | 10 | 3 | 1 | 1 | 2 |
| `dbms` | DBMS & SQL | `DBMS` | 10 | 2 | 1 | 1 | 2 |
| `java` | Java Programming | `JAVA` | 10 | 2 | 1 | 1 | 2 |
| `cprog` | C Programming | `C-PROG` | 10 | 2 | 1 | 1 | 2 |
| `os` | Operating Systems | `OS` | 10 | 1 | 1 | 1 | 2 |

> **Total built-in items:** 50 standard MCQs + 30 interactive mode items across 5 subjects.

---

## 1. Standard MCQ Schema (`QUIZ_DATA.<subject>.questions`)

Used by `standard`, `ai_duel`, and `ghost_duel` (when `baseChallengeMode` is `standard`):

```json
{
  "q": "Which JavaScript keyword creates a block-scoped variable that cannot be reassigned?",
  "options": ["var", "let", "const", "static"],
  "answer": 2,
  "explanation": "const declares block-scoped variables whose value binding cannot be re-assigned after initialization."
}
```

| Field | Type | Required | Notes |
| :--- | :--- | :---: | :--- |
| `q` | `string` | Yes | Question prompt text. |
| `options` | `string[4]` | Yes | Exactly 4 answer choices (`A`, `B`, `C`, `D`). |
| `answer` | `number` | Yes | Zero-based index (`0` to `3`) of the correct option. |
| `explanation` | `string` | Yes | Rationale displayed in the post-quiz Review Accordion. |

---

## 2. Custom Question Studio JSON Schema (`skillify-custom-questions.json`)

Question Studio saves custom MCQs to `localStorage` (`skillify_custom_questions`), merges them automatically into `QuizArenaPage.getPool()` for `standard`, `ai_duel`, and `ghost_duel` (`standard`), and exports them as `skillify-custom-questions.json`.

### Example Valid Import File

```json
[
  {
    "subject": "dbms",
    "q": "Which normal form eliminates transitive dependencies of non-prime attributes on a candidate key?",
    "options": ["1NF", "2NF", "3NF", "UNF"],
    "answer": 2,
    "explanation": "Third Normal Form (3NF) removes transitive functional dependencies on candidate keys."
  },
  {
    "subject": "os",
    "q": "Which page replacement algorithm replaces the page that will not be used for the longest time in the future?",
    "options": ["FIFO", "LRU", "Optimal (Belady)", "Clock"],
    "answer": 2,
    "explanation": "Optimal page replacement achieves the lowest page-fault rate theoretically."
  }
]
```

### Import Validation Rules (`QuestionStudioPage.jsx`)

When importing a `.json` file via **⬆ Import JSON**:
1. The parsed root JSON value **must be an `Array`** (otherwise a toast error is shown).
2. Each entry is accepted only if it satisfies all of:
   - `item.subject` exists and matches a key in `QUIZ_DATA` (`frontend`, `dbms`, `java`, `cprog`, `os`).
   - `item.q` is truthy.
   - `Array.isArray(item.options)` and `item.options.length === 4`.
3. `answer` should be an integer `0`–`3` matching the correct option index (`0` if omitted in form defaults).
4. `explanation` is optional on import; `QuizArenaPage` defaults missing explanations to `"Added via Custom Question Studio."`.
5. `importCustomQuestionsList` assigns a fresh numeric `id` (`Date.now() + idx`) to each imported item, so any existing `id` in the file is safely overwritten.

---

## 3. Interactive Mode Schemas (`INTERACTIVE_DATA`)

Interactive pools live in `INTERACTIVE_DATA.<mode>.<subjectKey>` inside `src/data/questionBank.js`.

### `find_bug` (20s / Q)

```js
{
  q: 'Locate the invalid SQL filtering clause in this grouped query:',
  codeLines: [
    'SELECT department_id, COUNT(*) AS emp_count',
    'FROM employees',
    'WHERE COUNT(*) > 5 // Bug: aggregate filter in WHERE',
    'GROUP BY department_id;'
  ],
  bugLine: 2, // Zero-based index into codeLines (Line 3 in 1-based UI)
  explanation: 'Line 3 uses WHERE with an aggregate function COUNT(*).'
}
```

### `drag_drop` (30s / Q)

```js
{
  q: 'Drag the SQL query clauses into the correct execution & logical syntax order:',
  items: ['WHERE age > 18', 'GROUP BY department', 'SELECT department, COUNT(*)', 'HAVING COUNT(*) > 5', 'FROM employees'],
  correctOrder: ['SELECT department, COUNT(*)', 'FROM employees', 'WHERE age > 18', 'GROUP BY department', 'HAVING COUNT(*) > 5'],
  explanation: 'Standard ANSI SQL syntax requires: SELECT -> FROM -> WHERE -> GROUP BY -> HAVING.'
}
```

> **Evaluation note:** `evaluateQuestionAnswer` compares `JSON.stringify(ans) === JSON.stringify(qObj.correctOrder)`. Every string in `items` must match the exact strings in `correctOrder`.

### `code_blank` (20s / Q)

```js
{
  q: 'Fill in the missing ES6 DOM method to attach a click listener:',
  snippet: "const btn = document.querySelector('#btn');\nbtn.________('click', handleClick);",
  targetAnswer: 'addEventListener',
  explanation: 'addEventListener registers an event handler function on the target element.'
}
```

> **Blank marker:** `QuizArenaPage` splits `snippet` on **exactly 8 underscores** (`'________'`) to render the inline `<input>`. Evaluation trims whitespace and compares case-insensitively (`String(ans).trim().toLowerCase() === qObj.targetAnswer.toLowerCase()`).

### `speed_tf` (5s / Q)

```js
{
  q: 'True or False: HTML5 localStorage data persists across browser tab closures.',
  answer: true, // boolean true or false
  explanation: 'True! localStorage data has no expiration time.'
}
```
