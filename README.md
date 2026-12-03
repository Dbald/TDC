# The Devinci Code

The living portfolio of **Devin Baldwin** — creative technologist, WebXR
developer, educator, and founder.

## Brand hierarchy

| | |
| --- | --- |
| **Devin Baldwin** | The creative technologist, educator, and founder. |
| **The Devinci Code** | This site — living portfolio, media platform, and body of thought. |
| **Devinci Global** | The company through which clients hire and partnerships are executed. |

The site leads with Devin and the work; Devinci Global is the business behind
it, surfaced at the point where someone wants to hire.

## Site structure

| Route | Purpose |
| --- | --- |
| `/` | Statement, introduction, then selected work immediately. |
| `/work` | The portfolio, filterable by category. |
| `/work/:slug` | Project detail — challenge, role, what was built, tech, results. |
| `/the-code` | Thought leadership: episodes, tutorials, explainers, field notes. |
| `/building` | Work in progress, with each item's real stage stated. |
| `/about` | The realm: Devin in the hero scene, with a character-profile panel — story, skills, projects, collaborators, talks. |
| `/work-with-me` | Services and contact — routes into Devinci Global. |

## Editing content

**All site copy lives in `client/src/content/` as typed data — you should rarely
need to touch a component to update the site.**

| File | Holds |
| --- | --- |
| `site.ts` | Name, statement, intro, nav, socials, collaborator logos, talks. |
| `projects.ts` | The portfolio. |
| `code.ts` | The Code entries. |
| `building.ts` | Currently Building entries. |
| `services.ts` | Work With Me offerings. |
| `types.ts` | The shape of all of the above. |

Detail fields are optional throughout. Pages render only the fields that are
present, so an entry can ship as a strong summary and gain depth later without
ever showing an empty section.

See **[CONTENT-TODO.md](./CONTENT-TODO.md)** for what still needs your input.

## Design system — the paper direction

Every page is printed on the same "paper": the print-inspired direction from
the mockup. The shadcn/ui tokens in `client/src/index.css` are set to the same
palette, so selects, dialogs and toasts match too.

Shared pieces, so new pages come out in the house style:

- `PageHeader`: issue number ("No. 01"), a poster title that sets itself word
  by word (`PosterTitle`), a heavy ink rule, then the statement and lede.
- `Masthead`: poster section headings, with an optional index link.
- `StoryCard`: photo (or a halftone plate until there is one) with a caption;
  `detailed` adds category, year and summary.
- `Tag`, `Section`, `Reveal`, and the register marks in `Marks.tsx`.
- `.press` / `.press-light`: printed buttons on a hard shadow that press flat
  into the page when clicked. `.label`: the small mono label.

### Sound and haptics

`client/src/lib/feedback.ts` synthesizes every sound with the Web Audio API
(no audio files), and vibrates phones that support it. The speaker in the
header (and on About) turns both off; the choice is saved per browser.

- `FeedbackLayer` handles the whole site: anything clickable taps, a mouse
  entering it ticks softly, and changing page plays a page turn.
- On any element, `data-sfx="select"` (or another sound name) picks the
  sound, and `data-sfx="none"` opts out for controls that play their own.
- Animations play their own: the Meet Devin push (a whoosh, and a thud as each
  edge lands), the character loading in and switching, filters, tabs, the
  service list opening, play on a short, and the contact form's sent/failed.
- Nothing plays until the visitor has clicked or pressed a key (a browser
  rule), and nothing vibrates before they've touched the page.

### Tokens

Sampled directly from the design mockup, defined as Tailwind colors and as CSS
variables under `.theme-paper` in `client/src/index.css`:

| Token | Value | Role |
| --- | --- | --- |
| `paper` | `#F8E0C8` | Page ground |
| `ink` | `#121216` | Body and display type |
| `flag` | `#F1401C` | Rules, marks, primary action |
| `deep` | `#003068` | Plate ground, inverted panels |

`--u` (1% of the viewport, capped at a 1700px viewport) and `--gutter` drive
the hero's geometry, so the masthead scales as one piece like the mockup.

### Type

Each face was matched against crops of the mockup, not picked by eye:

| Role | Face | Notes |
| --- | --- | --- |
| Headline (`.poster`) | Archivo Black | Narrowed to 70% on the width axis, plus a 0.03em stroke for weight. In the mockup "DEVINCI" runs 4.9× its cap height; this lands on it. |
| Wordmark (`.wordmark`) | Archivo Black italic | Expanded to 112% |
| Nav, body | Fira Sans | |
| Hero tagline | Noto Sans 600 | Fira is ~13% too narrow for the mockup's line length |
| Story captions | Montserrat 800 | Wider and rounder than Fira, as in the mockup |

### The hero scene and the About world

`client/src/components/hero/`:

- `plate.ts` — every measurement taken from the art: the angled crop, chip and
  register-mark positions, the moon's orbit (a least-squares fit to the ring
  painted in the art), and the boxes the expand ends on — `realmBox` for the
  code path, `videoArtBox` to land exactly on the video's first frame.
- `PlateScene.tsx` — the homepage panel, in layers: a clean background (the
  art with Devin and the moon removed) drifting slowly, the moon orbiting
  along the painted ring, and Devin on his own pop-out layer above, breathing
  and swaying, his head breaking out through the top of the frame.
- `RealmExpand.tsx` — "Meet Devin": Devin pushes the page out of his way. The
  panel's angled left edge shoves the paper column off the left and
  straightens; he dips and the bottom edge drives everything below off the
  bottom; he springs up and the top edge drives the header off the top. Page
  elements move with the edge that touches them (`data-push` marks them), and
  the world grows only as much as the opening frame needs, so no gap shows.
  It ends exactly on the frame About starts on. Where the layout stacks
  (phones), the headline sits above the panel and goes up with the header.

About (`client/src/pages/about.tsx`) is the world (`components/about/AboutWorld.tsx`):
one space plate, drifting slowly. Arriving through Meet Devin, it starts on the
exact frame the push ended on (`realmBox` in `hero/plate.ts`) and that frame
dissolves into the world.

The world holds the **character select** (`components/about/CharacterSelect.tsx`):
"switch Devins", one illustrated Devin per outfit (`about.devins` in
`site.ts`, images in `public/images/devins/`). Arrows, swipe or ←/→ switch
between them (←/→ are left alone inside the profile tabs); the figure tilts
with the pointer. To add an outfit, drop a transparent, trimmed webp in that
folder and add an entry.

### Images

All cutouts were made locally (`@imgly/background-removal-node`, run outside
the repo), then cleaned up: translucent patches inside the figure filled,
stray fragments removed.

| File | What |
| --- | --- |
| `hero-plate.webp` | The original art, framed as in the mockup (central 89%) |
| `hero-portrait.webp` | Devin cut out of the full original, for the pop-out |
| `hero-background.webp` | The hero art with Devin and the moon removed (Higgsfield edit), on the panel's canvas |
| `world-moon.webp` | The moon, lifted from the art, for the orbit layer |
| `about-world.webp` | The space Devin floats in on About (Higgsfield) |
| `devins/*.webp` | Illustrated Devins for the character select (Higgsfield, from Devin's outfit photos) |
| `story-ocean.webp` | Interim art for the Ocean Explorer card |
| `building/*.webp` | Concept art for Currently Building (Higgsfield), always captioned "Concept art" |
| `../models/tdc.glb` | The 3D TDC mark (Higgsfield image → mesh, 9.3k triangles; textures shrunk to 1024px webp, 7.1 MB → 691 KB) |

### The 3D TDC mark

`client/src/components/common/TdcObject.tsx` renders `public/models/tdc.glb`
in the homepage's "Have something to build?" panel. Three.js is imported only
when the panel nears the viewport, so it is a separate chunk that most
visitors never download until they scroll there. It turns slowly, can be
dragged, holds still under reduced motion, pauses off-screen, and disposes
everything on unmount. The mesh was generated from a single front view, so
its back is the generator's guess.

## Tech stack

- **Frontend** — React 18, TypeScript, Vite, Tailwind, shadcn/ui, wouter,
  framer-motion, Three.js
- **Backend** — Express, Drizzle ORM, PostgreSQL (Neon serverless), nodemailer
- **Shared** — `shared/schema.ts` holds the Drizzle tables and Zod schemas used
  by both sides

## Running locally

```bash
npm install
cp .env.example .env    # then fill in real values
npm run dev             # server + client concurrently
```

| Script | Does |
| --- | --- |
| `npm run dev` | Express API and Vite dev server together. |
| `npm run check` | TypeScript, no emit. |
| `npm run build:web` | Production client build. |
| `npm run build:server` | Bundle the server to `dist/`. |
| `npm start` | Run the production server. |
| `npm run db:push` | Push the Drizzle schema. |

## Environment

Copy `.env.example` to `.env`. **Never commit `.env`** — it is gitignored.

| Variable | Used for |
| --- | --- |
| `API_ORIGIN` | Origin used to build newsletter confirmation links. |
| `APP_ORIGIN` | Front-end origin, for CORS and post-confirm redirects. |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Outbound mail for the contact form and newsletter. |
| `DATABASE_URL` | Postgres connection (see `drizzle.config.ts`). |

## Notes

- **Hero city model** — `client/src/components/canvas/HeroCanvas.tsx` can load a
  `city.glb`, but it is disabled (`ENABLE_CITY_MODEL = false`). The asset is
  ~21 MB and was never added to the scene. To use it: compress the model, put it
  at `public/models/city.glb`, flip the flag, and uncomment `scene.add(loaded)`.
- **Client routing** — deep links rely on SPA fallback, handled by
  `public/_redirects` on static hosts and by the catch-all in `server/vite.ts`.
- **Static files** live in the repo-root `public/`. `vite.config.ts` sets
  `publicDir` explicitly: Vite's root is `client/`, so without it the root
  `public/` (including `_redirects`) was silently left out of every build.
