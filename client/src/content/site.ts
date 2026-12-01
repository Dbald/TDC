import type { Link } from "./types";

/**
 * The hero split into separate images, all the same canvas size as the art
 * (transparent where empty), so the scene can move each part on its own.
 */
export type HeroLayers = {
  /** Space plate with Earth and the orbit ring — no person, no moon. */
  background: string;
  /** The moon on its own, square, transparent around it. */
  moon: string;
  /** Devin cut out, transparent everywhere else. */
  portrait: string;
};

/**
 * Brand hierarchy:
 *   Devin Baldwin   — the creative technologist, educator, and founder
 *   The Devinci Code — this site: living portfolio, media platform, body of thought
 *   Devinci Global   — the company clients hire and partnerships run through
 */
export const site = {
  name: "The Devinci Code",
  person: "Devin Baldwin",
  company: "Devinci Global",
  url: "https://thedevincicode.com",

  /** The homepage headline. Leads with the work, not with the brand. */
  statement: "I build immersive technology and explain what comes next.",

  intro:
    "I'm Devin Baldwin — a creative technologist, WebXR developer, educator, and founder working across spatial computing, AI, interactive media, and immersive learning.",

  brandNote:
    "The Devinci Code is my living portfolio: a collection of projects, experiments, ideas, and lessons from building with emerging technology.",

  description:
    "The living portfolio of Devin Baldwin — creative technologist and WebXR developer working across spatial computing, AI, interactive media, and immersive learning.",

  logo: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1747817993/Final_logo_t7jlt2.png",
  portrait:
    "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1747817807/devpic_wznqnr.jpg",
  portraitAlt:
    "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764046484/IMG_8042_akyok5.jpg",

  /**
   * Homepage hero plate. This is finished artwork — the portrait is in full
   * colour over a duotone space plate — so it renders as-is, with no filter.
   *
   * INTERIM: cut from the design mockup at 1006×589, so it is soft on large
   * and high-density screens. Replace with the original high-resolution file.
   */
  hero: {
    src: "/images/hero-plate.webp",
    alt: "Devin Baldwin, smiling, set against a halftone illustration of Earth with an orbiting moon",
    /**
     * True while the art is the crop cut from the design mockup. That crop has
     * three things painted into it that a clean original won't: the register
     * marks, the "Meet Devin" chip, and a wedge of paper (with the edge of the
     * headline) left of the angled crop. While true, the page keeps that wedge
     * clipped even in the full-screen realm and keeps a live chip over the
     * painted one. Set to false when the original artwork goes in.
     */
    fromMockup: true,
    /**
     * When set, the scene animates each layer independently: the moon orbits
     * the ring, Earth drifts, and the portrait breathes and sways. Until then
     * the flat art moves gently as one piece.
     */
    layers: null as HeroLayers | null,
  },

  email: "hello@thedevincicode.com",
  calendly: "https://calendly.com/itsdevinci/meeting",
} as const;

export const nav: Link[] = [
  { label: "Work", href: "/work" },
  { label: "The Code", href: "/the-code" },
  { label: "Currently Building", href: "/building" },
  { label: "About", href: "/about" },
  { label: "Work With Me", href: "/work-with-me" },
];

export const socials: Link[] = [
  { label: "YouTube", href: "https://www.youtube.com/@thedevincicode" },
  { label: "Instagram", href: "https://www.instagram.com/thedevincicode/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/itsdevinci/" },
  { label: "GitHub", href: "https://github.com/Dbald/" },
];

/** Organizations the work has been done with or for. */
export const collaborators = [
  {
    name: "AWE",
    src: "https://www.awexr.com/assets/logo-6f6200febc09f5fbaa4e9d7afae1b91514b682298c7450ff133636d55cabf12f.svg",
  },
  {
    name: "Samsung Research America",
    src: "https://logodix.com/logo/66895.png",
  },
  {
    name: "NERSC / Lawrence Berkeley National Laboratory",
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764045075/nersc-footer_logo_ttjvhq.svg",
  },
  {
    name: "Oakland Unified School District",
    src: "https://resources.finalsite.net/images/f_auto,q_auto/v1704927195/ousdorg/gxhjeavdhcjspl25qzhe/monologo.png",
  },
  {
    name: "Mercedes-Benz Retail Design Competition",
    src: "https://www.mbusa.com/content/dam/mb-nafta/us/Homepage/MB-star_n_2D_3Cweb.svg",
  },
  {
    name: "City of Oakland",
    src: "https://www.oaklandca.gov/files/oc-templates/00000000-0000-0000-0000-000000000000/4783e518-fcf9-4929-bbfd-7896e2ac0b30/v/172/logo-footer.svg",
  },
];

/** Photos from talks and workshops, shown on the About page. */
export const speakingPhotos = [
  {
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764038523/View_recent_photos.jpeg_lnmda0.png",
    alt: "Devin speaking on a panel at AWE 2025",
    label: "Panel · WebXR & Immersive Tech",
  },
  {
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1747902191/IMG_7440_gveltg.jpg",
    alt: "Devin leading an immersive technology workshop",
    label: "Workshop · Immersive UX Design",
  },
  {
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764037636/me_teaching_jvzwlb.jpg",
    alt: "Devin helping students during a hands-on session",
    label: "Workshop · WebXR for Beginners",
  },
];

/** Talks available to book. */
export const talks = [
  {
    title: "Future of WebXR",
    description:
      "An exploration of emerging trends and technologies in the WebXR space, and how they reshape what the web is for.",
    format: "60–90 minutes · Interactive demo",
  },
  {
    title: "Immersive Learning That Actually Teaches",
    description:
      "What separates immersive education that changes outcomes from immersive education that just looks impressive.",
    format: "45–60 minutes · Case studies",
  },
  {
    title: "Building Spatial Experiences on the Open Web",
    description:
      "A hands-on walkthrough of shipping real WebXR — the constraints, the tooling, and the decisions that matter.",
    format: "Half-day workshop · Hands-on",
  },
];

/**
 * The three story cards directly under the hero, as in the design mockup.
 * "Inside my classroom" and "On stage at AWE" use real photographs of Devin's
 * teaching and AWE panel. "Ocean Explorer" uses interim art from the mockup.
 */
export const stories = [
  {
    title: "Inside my classroom",
    href: "/about",
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764037636/me_teaching_jvzwlb.jpg",
    alt: "Devin helping students during a hands-on session",
  },
  {
    title: "On stage at AWE",
    href: "/about",
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764038523/View_recent_photos.jpeg_lnmda0.png",
    alt: "Devin speaking on a panel at AWE 2025",
  },
  {
    title: "Dive into Ocean Explorer",
    // TODO: confirm what Ocean Explorer is and where this should link
    href: "/work",
    src: "/images/story-ocean.webp",
    alt: "Illustration of a yellow butterflyfish swimming over a coral reef",
  },
];

/**
 * About Devin — shown as a character profile inside the realm at /about.
 * Everything here is real content: no invented stats or ratings.
 */
export const about = {
  class: "Creative technologist",
  guild: "Devinci Global",
  bio: [
    "I work at the intersection of WebXR, spatial computing, AI, immersive education, and interactive media — building experiences that run on the open web, and teaching other people to build them too.",
    "My work spans university coursework, national laboratory research, brand experiences, and self-directed prototypes. The through-line is the same in all of it: take something that only works in a research demo, and make it work for real people on the devices they already own.",
    "Alongside the building, I teach. I speak at conferences, run hands-on workshops, and publish what I learn — because a technology only matters once enough people can actually use it.",
  ],
  /** Drawn from the stack across the projects and the intro. */
  skills: [
    "WebXR",
    "Three.js",
    "React",
    "Spatial computing",
    "Interactive 3D",
    "AI experiments",
    "Immersive learning",
    "Workshops & teaching",
    "Public speaking",
  ],
};
