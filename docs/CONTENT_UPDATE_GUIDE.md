# Content update guide

Everything visitors read is in `src/content/`. Edit a file, run `npm run dev`, check the page, then commit. TypeScript flags a missing or misspelled field before the site builds.

## Biography, title, links: `src/content/profile.ts`

| Field | Shown in |
|---|---|
| `name`, `shortName`, `title`, `location` | Hero, header, footer, metadata, CV |
| `headline`, `intro` | Hero paragraphs |
| `about` (array of paragraphs) | About section |
| `facts` | The term and detail list beside About |
| `links.github / linkedin / upwork` | Hero, contact, footer, JSON-LD |
| `links.email` | Contact list and CV, **only when not empty** |
| `cvPath` | "Download CV" buttons; set to `null` to hide them |
| `opportunities` | "Open to" section |

## Projects: `src/content/projects.ts`

Copy an existing object and fill every field:

- `slug`: URL-safe id, used in `/projects/<slug>`.
- `category`: one of `AI agents`, `Automation`, `ML and optimization`, `Foundations` (these drive the filter buttons).
- `status`: `Built and tested locally`, `Working MVP`, `In development` or `Academic project`. Keep it honest.
- `problem`, `solution`, `features`, `architecture` (ordered steps), `technologies`, `signals` (verifiable facts such as test counts), `limitations`.
- `repoUrl` and `demoUrl`. Only add `demoUrl` after you've opened it and checked that it works.
- `featured: true` shows the large card on the home page; `detailPage: true` generates a case study page.
- `screenshot`: put a real capture in `public/projects/` and set `src`, `alt`, `width` and `height` to its real pixel size.

The test `tests/unit/content.test.ts` fails if a screenshot file is missing, a link isn't https, or placeholder words like "lorem" or "TBD" appear.

## Skills: `src/content/skills.ts`

Each skill has a `level` and an `evidence` line saying where it shows up:

- `Built with`: used in a public project with running code or tests.
- `Working knowledge`: coursework or smaller projects.
- `Learning`: currently studying.

When you finish a project using a new tool, add it with the project as evidence, or move an existing skill up a level.

## Certificates, education, activities: `src/content/credentials.ts`

Add a certificate:

```ts
{
  name: "Exact certificate title",
  issuer: "Organization",
  platform: "Coursera",            // optional
  date: "March 2027",
  verifyUrl: "https://...",        // optional but strongly recommended
},
```

Update `education[0].status` (for example "Third year") at the start of each academic year.

## CV

The CV at `/cv` is generated from the same content files. After any change:

```bash
npm run build && npx next start -p 3100
BASE_URL=http://localhost:3100 npm run cv     # writes public/cv/Kamel-Mohamed-CV.pdf
```

Commit the new PDF. To use a hand-made CV instead, replace the PDF at the same path.

## Photo

The hero shows `public/kamel-mohamed-portrait-chest.png`: a 440×440 chest-up transparent PNG, cropped at native resolution (no scaling) from the full-figure master `portfolio-media/social-media-assets/kamel-portrait-cutout-full.png`. The master was cut out of the original photo with the local BiRefNet-portrait model (rembg), with no retouching and no metadata. `HeroPortrait.tsx` places the crop on a navy disc with a faint teal glow and clips the chest along the disc's curve. To replace it, export a new transparent PNG and update `profile.photo` in `src/content/profile.ts` (`src`, `width`, `height` as real pixel size, `alt`). Set `photo` to `null` to hide it. Next.js serves resized WebP versions with transparency automatically.

## Contact email

Set `profile.links.email` for a public mailto link. To have the form deliver to an inbox, set the environment variables in DEPLOYMENT_GUIDE.md. Neither requires code changes.

## Images and social assets

After content changes, re-export them:

```bash
BASE_URL=http://localhost:3100 node scripts/capture-media.mjs brand     # social + Upwork PNGs
BASE_URL=http://localhost:3100 node scripts/capture-media.mjs screens   # site screenshots
```
