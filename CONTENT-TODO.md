# Content still needed

The new site structure is complete and live-ready. What follows is the content
only you can supply — I deliberately did **not** invent challenges, roles,
metrics, or results for real client work, because those become claims that
prospective clients and partners read as fact.

Every field below is optional in code. Pages render only what exists, so the
site looks intentional today and gets deeper as you fill these in. Nothing here
blocks a deploy.

## 1. Project detail — `client/src/content/projects.ts`

Each project currently has a title, client, year, category, summary, and tech.
The narrative fields are empty. Until a project has at least one of them, its
detail page shows the summary and tech only (the layout collapses to suit).

For each project add:

| Field | What it is |
| --- | --- |
| `challenge` | The problem the work had to solve. |
| `role` | What you personally owned. |
| `built` | What you actually built (string array). |
| `experience` | What the finished thing feels like to use. |
| `results` | Outcomes, adoption, awards, measured impact (string array). |
| `media` | Images or video — `{ type, src, alt, caption? }`. |
| `links` | Live demo, repo, write-up. |

Projects awaiting detail:

- [ ] `asu-immersive-learning` — ASU WebXR & immersive learning
- [ ] `mercedes-benz-retail` — Mercedes-Benz retail experience
- [ ] `lbnl-scientific-visualization` — Lawrence Berkeley National Laboratory
- [ ] `samsung-immersive-commerce` — Samsung immersive commerce
- [ ] `mit-reality-hack` — MIT Reality Hack
- [ ] `satviewer` — SatViewer
- [ ] `nomikai` — Nomikai
- [ ] `xr-slides` — XR Slides
- [ ] `galaga-room` — Galaga Room
- [ ] `xr-snake` — XR Snake

**Also confirm:** every `summary` and `tech` array. I wrote these from the
project names and your brief, so they describe each project plausibly but were
not verified against the real work. The `mit-reality-hack` entry has a tech tag
reading `"Unity or WebXR — confirm"` that must be corrected before launch.

Add imagery wherever you can. A project with a real cover image is dramatically
stronger than the typographic fallback card.

## 2. The Code — `client/src/content/code.ts`

Currently holds the three short-form videos carried over from the old Reels
section. Still to add:

- [ ] **Beyond Reality episodes** — one entry per episode, `kind: "Episode"`,
      `series: "Beyond Reality"`
- [ ] Tutorials (`kind: "Tutorial"`)
- [ ] Technology explainers (`kind: "Explainer"`)
- [ ] Articles (`kind: "Article"`)
- [ ] Interviews (`kind: "Interview"`)
- [ ] Industry analysis and lessons from building (`kind: "Field Note"`)

Entries group automatically by `kind`, in declaration order.

## 3. Currently Building — `client/src/content/building.ts`

Four entries are in. Each supports an optional `progress` field — one honest
sentence on where it actually stands ("three modules drafted, none published
yet"). That field is what makes this section credible rather than aspirational.

- [ ] Add `progress` to each of the four entries
- [ ] Confirm each `stage` (`Exploring` / `Prototyping` / `Building` / `Piloting`)
- [ ] Add any Devinci Global developments you want public

## 4. About — `client/src/pages/about.tsx`

The three bio paragraphs are written from your brief and are accurate in
substance but generic in specifics. Worth replacing with your own account, and
adding:

- [ ] Experience and teaching history
- [ ] Awards and recognition
- [ ] Any credentials that matter to a hiring decision

The old site claimed "over a decade of experience" — I did not carry that
forward, since I could not verify it. Add it back if it's accurate.

## 5. Site-wide — `client/src/content/site.ts`

- [ ] `email` is set to `hello@thedevincicode.com` — change if that's not real.
      (The contact form posts to `/api/contact`, which mails
      `itsdevincicode@gmail.com` server-side; that is separate and already works.)
- [ ] `url` is set to `https://thedevincicode.com` — correct it if the canonical
      domain differs. This drives canonical tags and OG URLs.
- [ ] Talk titles in `talks` — two of the three are new suggestions, not talks
      you have confirmed giving.

## 6. Artwork for the paper redesign

The homepage now runs the print/zine design. Three asset gaps are worth knowing
about — none of them block the page, but each limits how close it gets to the
mockup.

- [ ] **Hero collage.** The mockup's hero is a cut-out portrait composited over a
      space scene. The site applies a CSS duotone + halftone treatment to
      `site.portrait`, which reproduces the *ink* convincingly but cannot
      reproduce the *collage* — it will show whatever background the source
      photo has. To match the mockup, produce a flattened collage image
      (cut-out + space plate) and point `site.portrait` at it; the duotone
      treatment will then sit over it correctly.
- [ ] **Story card photography.** The mockup's card row is photo-led ("Inside my
      classroom", "On stage at AWE", "Dive into Ocean Explorer"). Projects
      without a `media` image fall back to a typographic plate in the house
      palette — correct, but far weaker. Adding one strong image per featured
      project is the single biggest visual upgrade available.
- [ ] **Self-host the collaborator logos.** `collaborators` in `site.ts`
      currently hotlinks logos straight from `awexr.com`, `logodix.com`,
      `mbusa.com` and `oaklandca.gov`. Hotlinking third-party assets is fragile
      (they can move, change, or block it) and leaks a referrer to those
      domains on every page view. Download them, commit them under
      `public/logos/`, and point the entries at the local copies.

## 7. One decision for you: the Three.js hero canvas

`client/src/components/canvas/HeroCanvas.tsx` — the particle field behind the
old dark hero — is **no longer referenced by anything**. The paper design puts
a duotone portrait plate where it used to sit.

Dropping it tree-shook Three.js out of the bundle entirely: client JS went from
**1,082 kB to 617 kB** (gzip 315 kB → 198 kB). The file is still in the repo and
`three` / `@types/three` are still in `package.json`, so nothing is lost.

- [ ] Decide: bring the canvas back somewhere (it would re-add ~465 kB), or
      delete `HeroCanvas.tsx`, `client/src/assets/city.glb` and the `three`
      dependencies and keep the smaller bundle.
