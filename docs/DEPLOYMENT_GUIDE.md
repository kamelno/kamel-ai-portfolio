# Deployment guide

## Current deployment

- Live: https://kamel-ai-portfolio.vercel.app
- Vercel project: `kamel-ai-portfolio` (team VOID, Hobby plan), Git-connected to `kamelno/kamel-ai-portfolio`, production branch `main`. Every push to `main` deploys to production; other branches get preview URLs.
- Environment variables: none set. The canonical URL comes from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. Add the Resend variables only when you want the form to deliver email.
- Team and per-deployment URLs (`*-void-07ff.vercel.app`) are behind Vercel's default Deployment Protection; the public address is the one above.

## How it was set up

Recommended host: **Vercel, Hobby (free) plan**. It runs Next.js natively, including the `/api/contact` function, and needs no extra configuration in this repository.

## Before publishing (checklist)

- [ ] Personal details in `src/content/profile.ts` are correct (name, title, location, links).
- [ ] `profile.links.email` is either empty or an address you're happy to make public.
- [ ] `public/cv/Kamel-Mohamed-CV.pdf` was regenerated after your last content change (`npm run cv`) and contains no phone number.
- [ ] `npm run check` and `npm run test:e2e` pass.
- [ ] `git status` shows no `.env*` files other than `.env.example`.

## Option A: Vercel dashboard (no CLI)

1. Push this repository to GitHub (`github.com/kamelno/kamel-ai-portfolio`).
2. Sign in at vercel.com with GitHub, then choose **Add New → Project → Import** on the repository.
3. Keep the detected settings: Framework Next.js, Build `next build`, Output `.next`, Install `npm install`.
4. **Environment variables** (Settings → Environment Variables, Production):
   - `NEXT_PUBLIC_SITE_URL`: the final URL, for example `https://kamel-ai-portfolio.vercel.app`. Optional, because the Vercel production domain is used automatically.
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: only if you want the form to deliver mail (see below).
5. Deploy. Every push to `main` redeploys; pull requests get preview URLs.

## Option B: Vercel CLI

```bash
npm i -g vercel
vercel login          # opens the browser; your login, not automated
vercel link
vercel env add RESEND_API_KEY production   # optional
vercel --prod
```

## Making the contact form deliver email (optional)

1. Create a free account at resend.com and an API key with "Sending access".
2. Without a verified domain, Resend's test sender `onboarding@resend.dev` only delivers to the email address you signed up with. Set `CONTACT_TO_EMAIL` to that address.
3. With your own domain, verify it in Resend and set `CONTACT_FROM_EMAIL="Kamel Mohamed <hello@yourdomain>"`.
4. Redeploy, then send yourself a test message from the live site.

Until these are set, the form validates input and replies "The contact form isn't connected yet. Message me on LinkedIn instead." It never pretends to send.

## After deploying

```bash
BASE_URL=https://<your-url> node scripts/check-links.mjs
```

Then:

- Open the live URL on a phone and a laptop.
- Paste the URL into https://www.opengraph.xyz or LinkedIn's Post Inspector to check the preview image.
- Add the URL to GitHub (repository "About" → Website) and to your LinkedIn and Upwork profiles.

## Custom domain (optional, paid)

Buy a domain from any registrar, then add it in Vercel → Project → Domains and set `NEXT_PUBLIC_SITE_URL` to it.
