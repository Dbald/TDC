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

- [ ] **Hero art, original file.** The hero currently uses the plate cut out of
      the design mockup (`public/images/hero-plate.webp`, 1006 × 589). It
      matches the mockup but is soft on large and high-density screens, and it
      has the register marks and the "Meet Devin" chip painted in. Send the
      original high-resolution artwork, ideally without the chip and marks;
      then set `site.hero.fromMockup` to `false`.
- [ ] **Hero layers, for the motion.** For the moon to orbit and the portrait
      to move on its own, the art needs splitting into three same-size images
      in `site.hero.layers`: the space plate (no person, no moon), the moon on
      its own, and the portrait cut out. Once they exist, re-trace the moon's
      orbit in `plate.ts` against the real ring.
- [ ] **"Dive into Ocean Explorer".** The third story card uses the mockup's
      fish illustration and links to `/work` as a placeholder. Confirm what
      Ocean Explorer is, where it should link, and the image to use.
- [ ] **Story card photography.** "Inside my classroom" and "On stage at AWE"
      use your real teaching and AWE photos rather than the mockup's generated
      ones, because they're presented as documentation. Swap in your new
      images if you prefer them.
- [ ] **Self-host the collaborator logos.** `collaborators` in `site.ts`
      hotlinks logos from `awexr.com`, `logodix.com`, `mbusa.com` and
      `oaklandca.gov`. That's fragile and leaks a referrer to those domains on
      every page view. Commit copies under `public/logos/` instead.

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
