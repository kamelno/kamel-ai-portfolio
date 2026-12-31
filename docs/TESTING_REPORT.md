# Testing report

Date: 31 December 2026. Environment: Windows 11 Pro, Node 24.15.0, npm 11.12.1, Playwright Chromium 1260, Next.js 16.5.3 production build (`next start`).

Every result below came from a command that actually ran in this session.

## Summary

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass, 0 problems |
| Type check | `npm run typecheck` | Pass |
| Unit tests | `npm test` | **17/17 passed** (contact validation, spam rules, rate limiter, HTML escaping, content integrity) |
| Production build | `npm run build` | Pass, 0 warnings; 18 routes prerendered + 1 function |
| End-to-end, desktop and mobile | `npm run test:e2e` | **44 passed**, 2 skipped by design (desktop-only nav test on mobile and vice versa) |
| Accessibility (axe, WCAG 2.1 A/AA) | part of e2e | 0 violations on 5 pages × light/dark × desktop/mobile |
| Internal links and assets | e2e | All 200 (`/`, `/cv`, case studies, CV PDF, sitemap, robots, OG image, icon) |
| External links | `node scripts/check-links.mjs` | 11 links: 9 return 200; LinkedIn (999) and Upwork (403) block bots and were checked manually (see below) |
| Responsive overflow | Playwright scan | No horizontal overflow at 320, 360, 390, 768, 1024, 1440 and 1920 px on 4 page types |
| Console errors | e2e | None on home and all case studies |
| Security headers | e2e | CSP, nosniff, frame-ancestors present; X-Powered-By removed |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| Secret scan | regex scan of all files | None found |
| Personal-data scan | grep for phone and private email | None in the repository or the CV PDF |

## End-to-end coverage (`tests/e2e/`)

- All six home sections render; no console errors.
- Desktop nav jumps to sections. The mobile menu opens, navigates and closes.
- The project filter narrows and restores the list.
- Three case studies return 200, show the architecture and link to the right GitHub repository.
- The custom 404 returns HTTP 404.
- Contact form: client validation messages and focus on the first invalid field. A real submission without email configured shows the honest "not connected" alert linking to LinkedIn.
- Contact API: 422 on invalid fields, 400 on malformed JSON.
- The theme toggle switches and persists across reloads.
- **Regression:** opening a case study from mid-page lands at the top (see bug 1).

## Bugs found and fixed during testing

1. **Case study opened mid-page after client navigation.** Next.js 16 no longer overrides `scroll-behavior: smooth`. Fixed with `data-scroll-behavior="smooth"` on `<html>`; a regression test was added.
2. **Status badge contrast 4.38:1** (axe). Darkened the `ok` and `warn` tokens to 5.8:1 and 5.9:1.
3. **Tailwind not compiling:** the scaffolded Turbopack loader rule was lost. It was restored in `next.config.ts`.
4. **Hero name wrapped to three lines at 1440px**, and a no-wrap fix overflowed at 320px. Now one line from 640px up and wrapping below.
5. **Canonical/OG URLs pointed to localhost** when unset. They now fall back to Vercel's production URL.

## Performance (`node scripts/perf.mjs`, production build, local server)

| Profile | Page | FCP | LCP | CLS | Transferred |
|---|---|---|---|---|---|
| Mobile, 4× CPU, 1.6 Mbps, 150 ms latency | `/` | 1.10 s | 1.10 s | 0 | 288 KB |
| Mobile, throttled | case study | 0.90 s | 0.90 s | 0 | 286 KB |
| Desktop, unthrottled | `/` | 0.12 s | 0.12 s | 0 | 288 KB |

Local-server numbers exclude real CDN latency. Measure again on the deployed URL.

## Manual verification

- **Upwork link:** opened in a browser. It shows "Kamel M., AI Automation Developer | n8n, Python & FastAPI | WhatsApp & CRM Bots", Suez, Egypt.
- **LinkedIn link:** LinkedIn shows its sign-in wall to logged-out visitors, so automated checks cannot confirm it. The first address supplied (`/in/kamel-mohamed-2a50a13a3`) turned out to be dead; on 31 Dec 2026 the owner confirmed `/in/kamel-mohamed-ai`, which matches the website field on his GitHub profile.
- **Coursera certificate** `coursera.org/verify/6DHPA5PZRGS5`: HTTP 200.
- **Restaurant assistant** (source project, cloned fresh): `pytest -q` gave **116 passed**, matching the claim on the site. It ran locally in demo mode for the screenshot and video.

## Not run, and why

- **Lighthouse:** `lighthouse@12` failed to launch Chrome (`spawn UNKNOWN`) from both Git Bash and PowerShell in this environment. `scripts/perf.mjs` measures the core metrics instead. Run Lighthouse from Chrome DevTools against the deployed URL.
- **Real email delivery:** no Resend key is configured (by design, until the owner creates one). The 503 path is tested; the success path is unit-tested only up to the provider call.
- **Firefox and Safari engines:** only Chromium was installed. The site uses standard CSS and HTML and no browser-specific APIs.
- **Lead qualifier (103) and energy optimizer (8) test counts** come from those repositories' READMEs and were not re-run here.

## Production verification (https://kamel-ai-portfolio.vercel.app)

Run after the first Vercel deployment on 31 December 2026, against the live URL (`BASE_URL=https://kamel-ai-portfolio.vercel.app npx playwright test`).

| Check | Result |
|---|---|
| Playwright suite (desktop + mobile, includes axe) | **44 passed**, 2 skipped by design |
| External links (`scripts/check-links.mjs`) | 11 links, 0 failed (LinkedIn and Upwork bot-blocked as expected) |
| Assets | CV PDF, project screenshot (original and `/_next/image` optimized), OG image and icon all 200 |
| HTTPS | Valid; `http://` returns 308 to `https://`; HSTS set |
| Security headers | CSP, X-Frame-Options DENY, nosniff present on the live response |
| SEO | Canonical, `og:url`, `og:image`, sitemap and robots all use `https://kamel-ai-portfolio.vercel.app` |
| Performance (`scripts/perf.mjs`, from Egypt to the Vercel edge) | Throttled mobile LCP 1.13 s (home), 1.36 s (case study); desktop LCP 0.44 s; CLS 0; ≈282 KB |
| Console errors | None (home and case studies) |
