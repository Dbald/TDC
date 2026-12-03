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

  /**
   * Homepage hero plate. This is finished artwork — the portrait is in full
   * colour over a duotone space plate — so it renders as-is, with no filter.
   *
   * INTERIM: cut from the design mockup at 1006×589, so it is soft on large
   * and high-density screens. Replace with the original high-resolution file.
   */
  /**
   * Homepage hero plate: the final artwork, framed to match the design mockup
   * (the central 89% of the original, cut at 1455 × 852 — no upscaling).
   * Finished art — a full-colour portrait over a duotone space plate — so it
   * renders as-is, with no filter.
   */
  hero: {
    src: "/images/hero-plate.webp",
    alt: "Devin Baldwin, smiling, set against a halftone illustration of Earth with an orbiting moon",
    /**
     * When set, the homepage scene animates each layer independently: the
     * moon orbits the painted ring and the background drifts, with Devin on
     * the pop-out layer above. Set to null for the flat, breathing art.
     */
    layers: {
      // Higgsfield edit of the art with Devin and the moon removed, mapped
      // back onto the panel's 1455 × 852 canvas
      background: "/images/hero-background.webp",
      moon: "/images/world-moon.webp",
    } as HeroLayers | null,
    /**
     * Devin cut out of the *full* original artwork (1635 × 962), which has
     * more head above the panel's top edge than the panel itself shows. It
     * sits on its own layer so the head breaks out of the frame, as in the
     * mockup; also used for the pull-back into About.
     */
    portrait: "/images/hero-portrait.webp",
    /** Where that full original sits relative to the panel art, as fractions of the panel. */
    portraitFrame: { left: -139 / 1455, top: -36 / 852, width: 1635 / 1455, height: 962 / 852 },
    /**
     * Devin's face in the hero art, as fractions of the art: centre x, ear-line
     * y, and ear-to-ear width. Measured from the cutout's silhouette; the
     * pull-back uses it to land the full-body face exactly on this one.
     */
    face: { x: 0.5107, y: 0.3345, w: 0.2859 },
  },

  email: "hello@thedevincicode.com",
  calendly: "https://calendly.com/itsdevinci/meeting",
} as const;

/**
 * The Work section (the Work page, project pages, About's Quests tab) is
 * hidden until the projects are updated with screenshots. The pages still
 * exist at their URLs; nothing on the site links to them while this is false.
 */
export const showWork = false;

const allNav: Link[] = [
  { label: "Work", href: "/work" },
  { label: "The Code", href: "/the-code" },
  { label: "Currently Building", href: "/building" },
  { label: "About", href: "/about" },
  { label: "Work With Me", href: "/work-with-me" },
];

export const nav = allNav.filter((item) => showWork || item.href !== "/work");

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
/**
 * Homepage sections that are ready to be seen. Flip one to true when its
 * content is: Selected Work once the projects have screenshots, the logo
 * row once each logo links to the work done together.
 */
export const homeSections = {
  selectedWork: false,
  collaborators: false,
};

/**
 * The three photographs under the hero: Teach, Speak, Build. Each goes to an
 * exact spot. `href` is a page (a #hash opens that spot), `video` plays a
 * YouTube video in place, `external` opens another site in a new tab.
 */
export type Story = {
  title: string;
  src: string;
  alt: string;
  href?: string;
  video?: string;
  external?: boolean;
};

export const stories: Story[] = [
  {
    title: "Inside my classroom",
    // Opens Work With Me on the Workshops service
    href: "/work-with-me#workshops",
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764037636/me_teaching_jvzwlb.jpg",
    alt: "Devin helping students during a hands-on session",
  },
  {
    title: "On stage at AWE",
    video: "https://www.youtube.com/shorts/WJCSvQzYHF0",
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764038523/View_recent_photos.jpeg_lnmda0.png",
    alt: "Devin speaking on a panel at AWE 2025",
  },
  {
    title: "Dive into Ocean Explorer",
    href: "https://oceanexp.netlify.app",
    external: true,
    src: "/images/story-ocean.webp",
    alt: "Illustration of a yellow butterflyfish swimming over a coral reef",
  },
];

/**
 * About Devin — shown as a character profile inside the realm at /about.
 * Everything here is real content: no invented stats or ratings.
 */
export const about = {
  /** The space Devin's characters stand in. */
  world: {
    color: "#05326b",
    /** The space Devin floats in (Higgsfield, in the hero art's print style). */
    plate: "/images/about-world.webp",
  },
  /**
   * "Switch Devins": the character select on About. Illustrated (Higgsfield,
   * from Devin's photos), one per outfit; the first is the one that loads in.
   */
  devins: [
    {
      id: "founder",
      name: "The Founder",
      src: "/images/devins/founder.webp",
      alt: "Illustrated Devin in a grey henley, black pleated wide trousers and black loafers",
    },
    {
      id: "builder",
      name: "The Builder",
      src: "/images/devins/builder.webp",
      alt: "Illustrated Devin in a forest-green sweater over a black shirt, black wide-leg jeans, white sneakers and a crossbody bag",
    },
    {
      id: "teacher",
      name: "The Teacher",
      src: "/images/devins/teacher.webp",
      alt: "Illustrated Devin in a brown hoodie, beige cargo pants and white sneakers",
    },
    {
      id: "speaker",
      name: "The Speaker",
      src: "/images/devins/speaker.webp",
      alt: "Illustrated Devin in a burgundy sweater, grey pinstripe pleated trousers and black tassel loafers",
    },
  ],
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
