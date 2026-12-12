# Local Development, Build & Deployment Setup

This guide covers setting up **Skillify** locally on macOS, Linux, or Windows, understanding Vite's build configuration, and serving the production bundle.

---

## Prerequisites

- **Node.js**: v18 or newer
- **npm**: bundled with Node.js (uses `package-lock.json` for deterministic installs)
- **Git**: for cloning and version control
- **Modern browser**: ES2020+ module support, Web Storage (`localStorage` / `sessionStorage`), and optional Web Audio API (`AudioContext`)

> **Network note:** `index.html` links Google Fonts (`JetBrains Mono` and `Work Sans`). All application code, SVG badges, QR generation, and audio synthesis run 100% locally with zero runtime npm packages (`react` and `react-dom` only).

---

## Installation

Clone the repository and install development and React dependencies:

```bash
git clone https://github.com/Rhythmuppal18/Skillify.git
cd Skillify
npm ci
```

On Windows, the equivalent commands in PowerShell are:

```powershell
git clone https://github.com/Rhythmuppal18/Skillify.git
Set-Location .\Skillify
npm ci
npm run dev
```

The development server opens the app in your default browser at `http://localhost:3000`.

Use `npm ci` for a clean install from `package-lock.json`; it replaces the existing `node_modules` folder and does not update the lockfile. Use `npm install` when intentionally adding or updating dependencies so the lockfile can be updated.

Dependencies declared in `package.json`:

| Package | Type | Version |
| :--- | :--- | :--- |
| `react` | Runtime | `^18.3.1` |
| `react-dom` | Runtime | `^18.3.1` |
| `vite` | Dev | `^5.4.10` |
| `@vitejs/plugin-react` | Dev | `^4.3.2` |

---

## NPM Scripts

All scripts are defined in `package.json`:

| Command | Underlying Tool | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Starts the local HMR dev server at `http://localhost:3000` and opens the browser automatically (`server.open: true` in `vite.config.js`). |
| `npm run build` | `vite build` | Bundles the React app and SVG assets into `dist/` with relative asset paths (`base: './'`). |
| `npm run preview` | `vite preview` | Serves the compiled `dist/` directory locally over HTTP for production verification. |

---

## Vite Configuration (`vite.config.js`)

`vite.config.js` configures three options:

- `plugins: [react()]` — Enables JSX transformation and React Fast Refresh.
- `base: './'` — Emits relative asset URLs in `dist/index.html`, allowing deployment at a root domain or a repository subpath (such as GitHub Pages `/Skillify/`) without rewriting paths.
- `server: { port: 3000, open: true }` — Pins the local development port to `3000` and opens the default browser on startup.

> **Important:** Always preview the app via `npm run dev` or `npm run preview` (an HTTP server). Opening `index.html` or `dist/index.html` directly via `file://` will block `<script type="module">` execution due to browser CORS policy.

---

## Development Behavior (`React.StrictMode`)

`src/main.jsx` renders `<App />` inside `<React.StrictMode>`. During `npm run dev` (development mode only), React intentionally double-invokes component bodies, state initializers, and `useEffect` setup/cleanup cycles to catch impure side effects.

- Do not mistake double console logs or effect setup/teardown cycles in dev for production bugs.
- Production builds (`npm run build` / `npm run preview`) run effects once as normal.

---

## Static Hosting & Deployment

Because Skillify is a client-side SPA using hash routing (`#/`, `#/quiz`, `#/studio`, etc.) and `base: './'`:

1. Run `npm run build` to generate `dist/`.
2. Deploy the contents of `dist/` to any static host (GitHub Pages, Netlify, Vercel static site, Nginx, or Apache).
3. **No server-side fallback rewrites** (e.g., `404.html` → `index.html`) are needed for hash routes, because the browser resolves paths after `#` on the client.

---

## Ignored Local Files (`.gitignore`)

`.gitignore` excludes:
- Build & tooling artifacts: `node_modules/`, `dist/`, `.vite/`, `*.local`, `.DS_Store`
- Legacy Phase 2 static HTML/CSS/JS filenames (`quiz.html`, `leaderboard.html`, `style.css`, `quiz.js`, `api.js`, etc.) if kept locally for reference.

---

## Next Steps

- Review [URL Routing & Configuration](./URL_ROUTING_AND_CONFIG.md) for deep-link parameters (`?c=`, `?mode=`, `?pick=`).
- Check [Troubleshooting](./TROUBLESHOOTING.md) if port `3000` is occupied or local storage behaves unexpectedly.
