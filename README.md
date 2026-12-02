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

The site is mid-rollout from the previous dark/neon theme to a print-inspired
"paper" direction. **The homepage and About are converted; the other pages
still use the dark theme.**

Which routes get which theme is controlled in one place:
`client/src/hooks/use-theme-route.ts`. Add a route to `PAPER_ROUTES` as it is
converted. `Header` and `Footer` read that hook and render the matching
variant, so the site stays coherent while the rollout is in progress.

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

- `plate.ts` — every measurement taken from the mockup: the angled crop, chip
  and register-mark positions, the moon's orbit, and `realmBox`, where the art
  lands when it fills the screen.
- `PlateScene.tsx` — the homepage panel. The art breathes slowly; Devin sits
  on a separate layer (`PopOut`), cut out of the full original and registered
  over the art, clipped only at the panel's bottom edge so his head breaks
  out through the top. With `site.hero.layers` set, the moon orbits and Earth
  drifts too.
- `RealmExpand.tsx` — "Meet Devin": the panel grows to fill the screen, its
  angled edge straightening, with the pop-out layer riding along.

`client/src/components/about/AboutWorld.tsx` — About. When arriving through
Meet Devin, the camera pulls back: the full-body figure is scaled so its face
sits exactly on the close-up's face, then both shrink together while
cross-fading, so it reads as one person and a camera pulling away. Devin then
floats in space with a ring and an orbiting moon, beside the character-profile
panel. The face positions (`site.hero.face`, `about.figure.face`) were
measured from the cutouts' silhouettes. All motion stops under
`prefers-reduced-motion`.

### Images

All cutouts were made locally (`@imgly/background-removal-node`, run outside
the repo), then cleaned up: translucent patches inside the figure filled,
stray fragments removed.

| File | What |
| --- | --- |
| `hero-plate.webp` | The original art, framed as in the mockup (central 89%) |
| `hero-portrait.webp` | Devin cut out of the full original, for the pop-out |
| `devin-fullbody.webp` | Devin cut out of the studio photo, for About |
| `world-earth.webp`, `world-moon.webp` | Earth's horizon and the moon, lifted from the art |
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
