# Design system

## Idea

The work is automation: messages enter, get checked and classified, and are routed somewhere useful. The identity borrows from engineering schematics: cool blueprint paper, navy ink, one cobalt "signal" color for the active path. The hero's routing diagram is the single expressive element; everything else stays quiet.

## Color tokens (`src/app/globals.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#eef1f4` | `#0d1524` | Page background |
| `surface` | `#f8fafb` | `#121c2f` | Cards, form, case-study bands |
| `ink` | `#14213d` | `#e4e9f1` | Text, primary buttons, strong rules |
| `muted` | `#4b5872` | `#9aa6bc` | Secondary text (6.3:1 on paper) |
| `rule` | `#cbd3de` | `#26344d` | Hairlines, borders, blueprint grid |
| `signal` | `#2c46d6` | `#8ea2ff` | Links, active route, focus ring |
| `ok` / `ok-soft` | `#0a6550` / `#d7efe7` | `#4cc9a0` / `#12362d` | "Built and tested" status |
| `warn` / `warn-soft` | `#7d4f00` / `#f6ead2` | `#e0a84a` / `#3a2c12` | "In development" status |

Every text/background pair meets WCAG AA (checked with axe in both themes).

Use them as Tailwind classes: `bg-paper`, `text-muted`, `border-rule`, `text-signal`, and so on.

## Typography

- **Schibsted Grotesk** for everything: display, headings, body. It's a grotesk with editorial character, readable at 15–19px and tight at display sizes.
- **JetBrains Mono** only for literal sequence numbers in architecture diagrams and the 404 code.
- Scale: hero name `clamp(2.4rem, 5.8vw, 4.6rem)`, tracking −0.04em; H2 36px, −0.02em; body 17–17.5px with line-height 1.7; small text 13–15px.
- Line length stays at 40rem or less for prose.

## Layout

- Container `max-w-6xl` (1152px) with 20/32px gutters.
- Sections use a 12-column grid: a heading column on the left (4 columns, sticky on desktop) and content on the right (8 columns). Projects and Contact break this pattern on purpose because they need width.
- Vertical rhythm: sections are `py-16` on mobile and `py-24` from md, separated by a single `border-rule` line.

## Components (`src/components/ui.tsx` and siblings)

| Component | Notes |
|---|---|
| `Section` | Standard two-column section with an h2 and optional lead |
| `StatusBadge` | Four project statuses, color-coded by meaning |
| `LevelTag` | Skill levels: Built with (solid ink), Working knowledge (outlined), Learning (dashed) |
| `TechList` | Outlined technology chips |
| `ArchitectureFlow` | Numbered pipeline steps; numbering is used because the steps are a real sequence |
| `RoutingSchematic` | Hero SVG; draws once on load, static under `prefers-reduced-motion` |
| `buttonStyles` | `primary` (ink, turns signal on hover), `secondary` (outlined), `ghost` |
| `Monogram` | "K" built from a node and two routed branches; also the favicon |

## Motion

One orchestrated moment: the hero schematic draws its path and lights nodes in sequence (about 2 seconds). Other motion only responds to the user: hover colors, the menu opening, form states. `prefers-reduced-motion` disables all of it.

## Reusing the identity

Brand canvases live at `/brand/<asset>`: LinkedIn banner 1584×396, LinkedIn post 1200×627, GitHub social 1280×640, Upwork thumbnails 1000×750, square showcases 1080×1080. Run `node scripts/capture-media.mjs brand` to re-export them after changing content.
