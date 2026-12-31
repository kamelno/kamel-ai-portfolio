# Setup guide

## Requirements

- Node.js 20.9 or newer (built and tested with Node 24.15, npm 11.12)
- Git
- For media capture only: Playwright Chromium (`npx playwright install chromium`) and FFmpeg (`python -m pip install imageio-ffmpeg`, or set `FFMPEG` to an ffmpeg executable)

## Install and run

```bash
git clone <repo-url> kamel-ai-portfolio
cd kamel-ai-portfolio
npm install
cp .env.example .env.local   # optional: only needed for the contact form
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (static pages + contact function) |
| `npm start` | Serve the production build on port 3000 (`-p` to change) |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm test` | Vitest unit tests |
| `npm run test:e2e` | Playwright on desktop + mobile Chromium; starts `next start -p 3100` if needed |
| `npm run check` | lint + typecheck + unit tests + build |
| `npm run cv` | Regenerate the CV PDF from `/cv` (needs a running server; set `BASE_URL`) |

Media and audits (server running, for example `npx next start -p 3100`):

```bash
BASE_URL=http://localhost:3100 node scripts/capture-media.mjs all     # or screens | brand | videos
BASE_URL=http://localhost:3100 node scripts/check-links.mjs
BASE_URL=http://localhost:3100 node scripts/perf.mjs
```

`DEMO_URL=http://127.0.0.1:5055/` adds a live segment of the Restaurant assistant to the project video, if that project runs locally in demo mode.

## Troubleshooting

- **Styles missing:** `next.config.ts` must keep the `turbopack.rules` entry for `@tailwindcss/turbopack`. This project has no PostCSS config.
- **A new file in `public/` returns 404 in `next start`:** restart the server. It lists public files at startup.
- **Lighthouse fails with `spawn UNKNOWN` on Windows:** run it from Chrome DevTools instead, or use `scripts/perf.mjs`.
