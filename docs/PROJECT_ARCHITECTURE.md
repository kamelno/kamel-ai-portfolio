# Project architecture

## Overview

A statically generated Next.js 16 site with one server route. Every page except `/api/contact` is prerendered at build time, so the site is served as static HTML from a CDN.

```
src/
  app/
    layout.tsx               fonts, metadata, theme script (no flash), skip link
    page.tsx                 home: composes sections + JSON-LD Person
    projects/[slug]/page.tsx case studies (static params from content)
    cv/page.tsx              printable CV built from content
    brand/[asset]/page.tsx   social image canvases (noindex, not linked)
    api/contact/route.ts     POST: validate, spam checks, rate limit, Resend
    not-found.tsx            custom 404
    opengraph-image.tsx      generated 1200x630 OG image
    icon.svg, sitemap.ts, robots.ts
    globals.css              design tokens, Tailwind theme mapping
  components/                presentational components (server by default)
    SiteHeader, ThemeToggle, Projects, ContactForm   client components
  content/                   ALL editable text and data
    profile.ts  skills.ts  projects.ts  credentials.ts
  lib/contact.ts             pure validation/spam/rate-limit logic (unit tested)
scripts/
  generate-cv.mjs            prints /cv to public/cv/Kamel-Mohamed-CV.pdf
  capture-media.mjs          real screenshots, videos (MP4 + captions), GIF, brand PNGs
  check-links.mjs            verifies every external link on rendered pages
  perf.mjs                   LCP/CLS/FCP/bytes under throttling
  shot.mjs                   one-off screenshot helper
tests/
  unit/                      Vitest: contact logic, content integrity
  e2e/                       Playwright: navigation, filters, pages, form, headers, axe
```

## Data flow

Content files are typed TypeScript modules. Components import them directly, and the build turns them into static HTML. There is no CMS, database or fetch at runtime. That keeps the site fast and makes every change reviewable in Git.

The contact form works like this:

```
ContactForm (client)
  -> client-side validateContact()        same function as the server
  -> POST /api/contact (JSON)
       size limit 20 KB -> JSON parse -> validateContact (422)
       -> isLikelySpam (honeypot, <3 s fill time, >3 links): fake 200, nothing sent
       -> per-IP rate limit 5/hour (429)
       -> Resend configured? no: 503 "not_configured" (UI points to LinkedIn)
       -> Resend API (10 s timeout), HTML-escaped body, reply_to = visitor
```

## Decisions

| Decision | Why |
|---|---|
| Next.js + TypeScript + Tailwind | Requested stack. Static generation gives a fast CDN-served site with one serverless function. |
| Content in TS files, not a CMS | One owner, few edits. Type-checked content catches mistakes at build time. |
| No animation library | One CSS draw-in sequence on the hero. Framer Motion would add weight for no visible gain. |
| Resend over SMTP | API key only, free tier, no mail server credentials to manage. |
| In-memory rate limiter | Enough for a portfolio. Per-instance on serverless, documented in SECURITY_NOTES. |
| Brand assets as noindex routes | Social images reuse the site's real fonts and tokens, so the identity matches exactly. |
| Status labels on every project | Credibility. Nothing is described as deployed for a client when it isn't. |
