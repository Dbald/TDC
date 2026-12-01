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

### The hero scene and the realm

`client/src/components/hero/` holds the hero plate:

- `plate.ts` — every measurement taken from the mockup (plate crop, chip
  position, register marks, the moon's orbit) plus `realmBox`, which places the
  art full-screen.
- `PlateScene.tsx` — renders the art inline (angled) or as the realm
  (full-screen). With flat art the plate breathes slowly as one piece; with
  `site.hero.layers` set, the moon orbits the ring, Earth drifts and the
  portrait breathes and sways, each on its own rhythm, with pointer parallax.
  All motion stops under `prefers-reduced-motion`.
- `RealmExpand.tsx` — the "Meet Devin" transition: the plate grows from its
  place on the page to fill the screen, its angled edge straightening, and
  ends on exactly the realm's first frame.

**About is the realm.** "Meet Devin" flies into the hero picture and lands on
`/about`: the scene fills the screen and a character-profile panel sits beside
Devin (Bio, Skills, Quests, Allies, Achievements — all real content from
`site.ts` and `projects.ts`). Visiting About from the nav fades straight in.
Escape or Close goes back where the visitor came from.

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
