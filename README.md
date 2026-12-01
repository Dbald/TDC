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
| `/about` | Professional story, speaking, teaching. |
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
"paper" direction. **The homepage is converted; the other six pages still use
the dark theme.**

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
| `deep` | `#003068` | Duotone shadow ink, inverted panels |

### Type

- **Display** — `font-display` (Anton), used via the `.poster` class: uppercase,
  `leading-[0.9]`, hairline text-stroke. 0.9 is the tightest Anton's cap height
  tolerates before lines collide.
- **Body** — Inter, leaning on 700/800 weights; the design's voice is bold, not light.

### Treatments

- `.duotone` — deep-blue ground with a grayscale image blended `screen` over it,
  so shadows read blue and highlights blow out, like a two-ink print. A halftone
  dot screen is laid over via `::after`.
- `.skew-frame` — the angled parallelogram crop used on the hero plate.
- `.theme-paper::before` — a single fixed SVG grain overlay for the whole page.
- `Marks.tsx` — crosshair, plus and square register marks. Decorative only, so
  they are hidden from assistive tech.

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
