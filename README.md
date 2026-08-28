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
