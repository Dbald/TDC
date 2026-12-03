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

**Hidden for now.** `showWork = false` in `site.ts` takes Work out of the
menus, the footer and About's Quests tab; `homeSections` hides Selected Work
and the logo row on the homepage. The pages still exist at their URLs. When the
projects are ready, set `showWork` and `homeSections.selectedWork` to `true`.

**Photos matter most.** No project has an image yet, so every Work card and
project page shows a blue halftone plate with its category. The first `image`
in `media` becomes the card photo and the project page's cover, so one strong
image per project changes the Work page more than anything else here.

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

Done: the hero uses your original artwork, with the moon orbiting on its own
layer; Meet Devin pushes the page aside and dissolves into a generated world,
where you load in as an illustrated character you can switch between four
outfits.

- [ ] **Character names.** The four Devins are called The Founder, The
      Builder, The Teacher and The Speaker (`about.devins` in `site.ts`).
      Rename them freely.

- [ ] **Concept art captions.** Each Currently Building entry now shows
      generated concept art, labelled as such. Swap any for a real screenshot
      once that project has one.
- [ ] **The three cards under the hero** (`stories` in `site.ts`). Classroom
      opens Workshops on Work With Me, AWE plays your talk short in place,
      Ocean Explorer opens oceanexp.netlify.app. Still to do: a real Ocean
      Explorer screenshot for its card (it uses the mockup's fish art), and
      rename "On stage at AWE" if that short isn't from AWE.
- [ ] **Self-host the collaborator logos.** `collaborators` in `site.ts`
      hotlinks logos from `awexr.com`, `logodix.com`, `mbusa.com` and
      `oaklandca.gov`. That's fragile and leaks a referrer to those domains on
      every page view. Commit copies under `public/logos/` instead.

## 7. One decision for you: the old Three.js hero canvas

`client/src/components/canvas/HeroCanvas.tsx` — the particle field behind the
old dark hero — is still unreferenced. Three.js itself is back in use (for the
3D TDC mark), but lazy-loaded, so it no longer weighs on the main bundle.

- [ ] Decide: delete `HeroCanvas.tsx` and `client/src/assets/city.glb`
      (21 MB, never rendered), or bring the canvas back somewhere.
