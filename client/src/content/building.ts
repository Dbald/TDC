import type { CurrentBuild } from "./types";

/**
 * Currently Building — momentum without pretending unfinished work is done.
 * Every entry states honestly where it actually stands.
 */
export const currentBuilds: CurrentBuild[] = [
  {
    slug: "devinci-code-learning-platform",
    concept: { src: "/images/building/learning-platform.webp", alt: "Concept art: a laptop showing a 3D wireframe scene beside lesson cards, with a cube, sphere and torus rising out of the screen" },
    title: "The Devinci Code Learning Platform",
    stage: "Building",
    summary:
      "A platform for teaching WebXR and spatial computing the way I actually teach it — build first, theory in service of the build.",
    tech: ["React", "WebXR", "Three.js"],
  },
  {
    slug: "ai-spatial-experiments",
    concept: { src: "/images/building/ai-spatial.webp", alt: "Concept art: a wireframe room whose furniture assembles from particles, linked to a node network and a speech bubble" },
    title: "AI & Spatial Computing Experiments",
    stage: "Exploring",
    summary:
      "Ongoing experiments at the seam between generative AI and spatial interfaces — asset generation, scene understanding, and what changes when a 3D environment can respond in language.",
    tech: ["AI", "WebXR", "Three.js"],
  },
  {
    slug: "immersive-education-tools",
    concept: { src: "/images/building/education-tools.webp", alt: "Concept art: a classroom desk with a tablet projecting the solar system and a molecule model into the air" },
    title: "Immersive Education Tools",
    stage: "Prototyping",
    summary:
      "Small, sharp tools for educators who want to teach in three dimensions without a headset lab or an engineering team.",
    tech: ["WebXR", "React"],
  },
  {
    slug: "belize-sargassum-research",
    concept: { src: "/images/building/sargassum.webp", alt: "Concept art: a top-down view of a Caribbean coastline with drifting sargassum mats under a survey grid" },
    title: "Belize Sargassum Research",
    stage: "Exploring",
    summary:
      "Field research into sargassum accumulation along the Belize coastline, and how satellite and spatial data can make the problem legible.",
    tech: ["Satellite data", "Data visualization"],
  },
];
