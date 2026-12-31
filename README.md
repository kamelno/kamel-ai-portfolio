# Kamel Mohamed Kamel: AI Automation Engineer portfolio

Personal portfolio for Kamel Mohamed Kamel, AI Engineering student at Galala University (Suez, Egypt).
It presents his automation projects with honest status labels, architecture diagrams and links to the code.

**Live site: [kamel-ai-portfolio.vercel.app](https://kamel-ai-portfolio.vercel.app)**  ·  [CV (PDF)](https://kamel-ai-portfolio.vercel.app/cv/Kamel-Mohamed-CV.pdf)  ·  [Screen recordings](https://github.com/kamelno/kamel-ai-portfolio/releases/tag/media-2026-12-31)

[![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-000?logo=vercel)](https://kamel-ai-portfolio.vercel.app)

![Home page](portfolio-media/screenshots/desktop/home-hero-light-1440.png)

## What's inside

- **Home page**: hero with the lead-qualifier routing diagram, About, Skills (each skill names the project that proves it), filterable Projects, Education and certificates, availability, Contact.
- **Case studies** at `/projects/<slug>` for the three strongest projects: problem, solution, architecture in data-flow order, features, evidence, known limits.
- **Printable CV** at `/cv`, generated from the same content files and exported to `public/cv/Kamel-Mohamed-CV.pdf`.
- **Contact form** with validation, honeypot, timing check and rate limiting. It delivers through Resend when configured and says so plainly when it isn't.
- Light and dark themes, custom 404, SEO metadata, Open Graph image, sitemap, robots, JSON-LD, security headers.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · lucide-react · Vitest · Playwright · axe-core.
No database and no client-side analytics. The only server code is the contact endpoint.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Checks

```bash
npm run check        # lint + typecheck + unit tests + production build
npm run test:e2e     # Playwright: desktop + mobile, includes accessibility (axe)
```

## Editing content

All text lives in `src/content/`. You don't need to touch components to update the biography, projects, skills or certificates.
See [docs/CONTENT_UPDATE_GUIDE.md](docs/CONTENT_UPDATE_GUIDE.md).

## Documentation

| Document | Purpose |
|---|---|
| [PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md) | Structure, data flow, decisions |
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Color, type, spacing, components |
| [SETUP_GUIDE.md](docs/SETUP_GUIDE.md) | Local setup and scripts |
| [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) | Vercel deployment and contact email |
| [CONTENT_UPDATE_GUIDE.md](docs/CONTENT_UPDATE_GUIDE.md) | Updating bio, projects, skills, CV, images |
| [TESTING_REPORT.md](docs/TESTING_REPORT.md) | What was tested and the results |
| [SECURITY_NOTES.md](docs/SECURITY_NOTES.md) | Headers, secrets, privacy choices |
| [PROJECT_HANDOVER.md](docs/PROJECT_HANDOVER.md) | Status, open items, next steps |

## License

Code: MIT. Written content, CV and images: © Kamel Mohamed Kamel, all rights reserved.
