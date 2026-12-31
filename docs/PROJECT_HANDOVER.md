# Project handover

## State on 31 December 2026

| Item | Status |
|---|---|
| Website (all sections, 3 case studies, CV page, 404, SEO, OG image, dark mode) | **Done and tested locally** |
| Tests: 17 unit, 44 end-to-end including accessibility | **Passing** |
| Screenshots, 3 videos (MP4 with captions), GIF, social and Upwork images | **Captured from the real site** |
| Documentation (9 documents) | **Done** |
| LinkedIn and Upwork content | **Prepared, awaiting your approval** (nothing posted) |
| Public GitHub repository | **Published:** https://github.com/kamelno/kamel-ai-portfolio (media in release `media-2026-12-31`) |
| Vercel deployment | **Blocked:** needs your Vercel login (free Hobby plan) |
| Contact form email delivery | **Blocked:** needs a Resend API key and your chosen inbox |
| Public email on the site | **Waiting for you to pick one** (none published) |
| Profile photo | **Waiting for a real photo** (none used; no AI-generated face) |
| Prompt Engineering certificate | **Not shown:** not found on disk; send the certificate or its verification link |

## Where things live

| You want to change… | Edit |
|---|---|
| Bio, headline, links, availability | `src/content/profile.ts` |
| Projects and case studies | `src/content/projects.ts` |
| Skills | `src/content/skills.ts` |
| Education, certificates, activities | `src/content/credentials.ts` |
| CV PDF | regenerate with `npm run cv` (see CONTENT_UPDATE_GUIDE) |
| Colors and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Contact email delivery | environment variables (DEPLOYMENT_GUIDE) |
| Images | `public/` (real captures only) |

Step-by-step instructions for each: [CONTENT_UPDATE_GUIDE.md](CONTENT_UPDATE_GUIDE.md).

## Next steps, in order

1. On GitHub, upload `portfolio-media/social-media-assets/github-social.png` under Settings → General → Social preview (no API exists for this).
2. **Deploy on Vercel:** sign in with GitHub, import the repository, deploy (about 3 minutes, DEPLOYMENT_GUIDE Option A).
3. Put the live URL into the LinkedIn and Upwork packages (`[YOUR LIVE URL]`), then publish them yourself or ask for help field by field.
4. Optional: create a Resend key so the contact form delivers to your inbox.
5. Send a professional photo and any additional certificates with verification links.
6. Re-run Lighthouse in Chrome DevTools on the live URL.

## Known limitations

- The contact rate limit is per serverless instance (see SECURITY_NOTES).
- The Lead qualifier and Energy optimizer test counts come from their READMEs; only the Restaurant suite (116 passed) was re-run during this build.
- The NEXORA demo URL (`nexora-whatsapp-ai-demo.vercel.app`) returns HTTP 500, so the site links only to its source. Fix that deployment, then add `demoUrl` in `projects.ts`.
- The AI Path Finder source is not on GitHub yet; the site says so. Publishing it (with your team's agreement) would let it link to the code.
- Lighthouse could not run in this environment; core web vitals were measured with `scripts/perf.mjs` instead.
