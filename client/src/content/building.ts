import type { CurrentBuild } from "./types";

/**
 * Currently Building — momentum without pretending unfinished work is done.
 * Every entry states honestly where it actually stands.
 */
export const currentBuilds: CurrentBuild[] = [
  {
    slug: "devinci-code-learning-platform",
    title: "The Devinci Code Learning Platform",
    stage: "Building",
    summary:
      "A platform for teaching WebXR and spatial computing the way I actually teach it — build first, theory in service of the build.",
    tech: ["React", "WebXR", "Three.js"],
  },
  {
    slug: "ai-spatial-experiments",
    title: "AI & Spatial Computing Experiments",
    stage: "Exploring",
    summary:
      "Ongoing experiments at the seam between generative AI and spatial interfaces — asset generation, scene understanding, and what changes when a 3D environment can respond in language.",
    tech: ["AI", "WebXR", "Three.js"],
  },
  {
    slug: "immersive-education-tools",
    title: "Immersive Education Tools",
    stage: "Prototyping",
    summary:
      "Small, sharp tools for educators who want to teach in three dimensions without a headset lab or an engineering team.",
    tech: ["WebXR", "React"],
  },
  {
    slug: "belize-sargassum-research",
    title: "Belize Sargassum Research",
    stage: "Exploring",
    summary:
      "Field research into sargassum accumulation along the Belize coastline, and how satellite and spatial data can make the problem legible.",
    tech: ["Satellite data", "Data visualization"],
  },
];
