# GitHub publishing plan

Status: **published 31 Dec 2026** at https://github.com/kamelno/kamel-ai-portfolio, with media release `media-2026-12-31`. Remaining manual step: upload the social preview image.

Account: `kamelno` (the `gh` CLI is authenticated locally).

## Planned repository

- Name: `kamel-ai-portfolio`
- Visibility: public
- Description: "Portfolio of Kamel Mohamed Kamel, AI Automation Engineer. Next.js, TypeScript, Tailwind; case studies of n8n, FastAPI and LLM projects."
- Topics: `portfolio`, `nextjs`, `typescript`, `tailwindcss`, `ai-automation`
- Social preview: `github-social.png` (Settings → General → Social preview, uploaded by hand)

## What gets pushed

Source, tests, scripts, docs, publishing copy, screenshots (≈18 MB), brand PNGs, the CV PDF (no phone number) and `.env.example`.

## What stays out

`.env*` files, `node_modules`, `.next`, MP4/GIF media (git-ignored; proposed for a GitHub Release `media-2026-12-31` instead, about 34 MB in total).

## Commands that were run

```bash
gh repo create kamelno/kamel-ai-portfolio --public --source . --remote origin \
  --description "Portfolio of Kamel Mohamed Kamel, AI Automation Engineer. Next.js, TypeScript, Tailwind; case studies of n8n, FastAPI and LLM projects."
git push -u origin main
gh repo edit kamelno/kamel-ai-portfolio --add-topic portfolio,nextjs,typescript,tailwindcss,ai-automation
gh release create media-2026-12-31 portfolio-media/videos/*/*.mp4 portfolio-media/gifs/*.gif --title "Portfolio media" --notes "Screen recordings of the portfolio site"
```
