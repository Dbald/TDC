import type { Project } from "./types";

/**
 * The portfolio.
 *
 * Summaries below describe what each project IS. The detail fields
 * (challenge / role / built / results / media) are intentionally left for
 * Devin to fill from first-hand knowledge — the project page renders only
 * the fields that are present, so an entry is never half-empty on screen.
 * See CONTENT-TODO.md for exactly what each entry still needs.
 */
export const projects: Project[] = [
  {
    slug: "asu-immersive-learning",
    title: "WebXR & Immersive Learning",
    client: "Arizona State University",
    year: "2024–2025",
    category: "Immersive Learning",
    featured: true,
    summary:
      "WebXR coursework and immersive learning experiences built for university students, delivered in the browser so no headset is required to participate.",
    tech: ["WebXR", "Three.js", "React", "JavaScript"],
  },
  {
    slug: "mercedes-benz-retail",
    title: "Mercedes-Benz Retail Experience",
    client: "Mercedes-Benz Retail Design Competition",
    year: "2024",
    category: "Brand Experience",
    featured: true,
    summary:
      "An immersive retail concept designed for the Mercedes-Benz Retail Design Competition, reimagining how a customer encounters a vehicle in a spatial environment.",
    tech: ["WebXR", "Three.js", "Blender"],
  },
  {
    slug: "lbnl-scientific-visualization",
    title: "Scientific Visualization",
    client: "Lawrence Berkeley National Laboratory (NERSC)",
    year: "2024–2025",
    category: "Scientific Visualization",
    featured: true,
    summary:
      "Interactive visualization work with NERSC at Lawrence Berkeley National Laboratory, making large scientific datasets explorable in three dimensions.",
    tech: ["WebXR", "Three.js", "Data visualization"],
  },
  {
    slug: "samsung-immersive-commerce",
    title: "Immersive Commerce",
    client: "Samsung Research America",
    year: "2024",
    category: "Immersive Commerce",
    featured: true,
    summary:
      "Immersive commerce prototyping with Samsung Research America, exploring how spatial interfaces change the way people browse and buy.",
    tech: ["WebXR", "Spatial UI", "Three.js"],
  },
  {
    slug: "mit-reality-hack",
    title: "MIT Reality Hack",
    year: "2025",
    category: "Prototype",
    featured: true,
    summary:
      "An XR prototype built on-site at MIT Reality Hack, designed and shipped end to end under hackathon time constraints.",
    tech: ["XR", "Unity or WebXR — confirm", "Rapid prototyping"],
  },
  {
    slug: "satviewer",
    title: "SatViewer",
    year: "2025",
    category: "Scientific Visualization",
    featured: true,
    summary:
      "A browser-based tool for viewing satellite data in an interactive 3D environment.",
    tech: ["WebXR", "Three.js", "React"],
  },
  {
    slug: "nomikai",
    title: "Nomikai",
    year: "2024",
    category: "Prototype",
    summary:
      "A social immersive experience exploring shared presence and gathering in virtual space.",
    tech: ["WebXR", "Multiplayer", "Three.js"],
  },
  {
    slug: "xr-slides",
    title: "XR Slides",
    year: "2024",
    category: "Tool",
    summary:
      "A presentation tool built for spatial computing — slides that live in three dimensions instead of on a flat screen.",
    tech: ["WebXR", "Three.js", "React"],
  },
  {
    slug: "galaga-room",
    title: "Galaga Room",
    year: "2024",
    category: "Game",
    summary:
      "An arcade game reinterpreted as a room-scale immersive experience.",
    tech: ["WebXR", "Three.js", "Game design"],
  },
  {
    slug: "xr-snake",
    title: "XR Snake",
    year: "2024",
    category: "Game",
    summary:
      "The classic Snake mechanic rebuilt for spatial input, played in the space around you.",
    tech: ["WebXR", "Three.js", "Game design"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
