import type { CodeEntry } from "./types";

/**
 * The Code — thought leadership, teaching, and field notes.
 *
 * The three short-form entries below carry over verbatim from the previous
 * site's Reels section. Beyond Reality episodes, longer tutorials, articles,
 * and interviews still need to be added — see CONTENT-TODO.md.
 */
export const codeEntries: CodeEntry[] = [
  {
    slug: "3d-scan-example",
    title: "3D Scan Example",
    kind: "Field Note",
    featured: true,
    summary:
      "Utilized a 3D scan and custom extruded mesh assets to construct a scene of my skateboarding model within Blender.",
    media: {
      type: "embed",
      src: "https://youtube.com/shorts/1PgZzw5a-gM",
      alt: "Short film showing a 3D scanned skateboarding model composed in Blender",
    },
    links: [
      { label: "Watch on YouTube", href: "https://youtube.com/shorts/1PgZzw5a-gM" },
      { label: "Watch on Instagram", href: "https://www.instagram.com/p/DPh6zqokdPf/" },
    ],
  },
  {
    slug: "storylab-teaser",
    title: "StoryLab Teaser",
    kind: "Field Note",
    featured: true,
    summary:
      "Designed and rendered a living room environment using Blender for modeling and Meshy AI for asset generation.",
    media: {
      type: "embed",
      src: "https://youtube.com/shorts/PnzuI_uHgxk",
      alt: "Rendered living room environment created in Blender with AI-generated assets",
    },
    links: [
      { label: "Watch on YouTube", href: "https://youtube.com/shorts/PnzuI_uHgxk" },
      { label: "Watch on Instagram", href: "https://www.instagram.com/reel/DO885bOj5gO/" },
    ],
  },
  {
    slug: "tyler-content",
    title: "Tyler Content",
    kind: "Field Note",
    featured: true,
    summary:
      "When Tyler, The Creator released his new album, I felt inspired to create some original content in response.",
    media: {
      type: "embed",
      src: "https://youtube.com/shorts/zV2imiUDXdI",
      alt: "Original visual content created in response to a Tyler, The Creator album",
    },
    links: [
      { label: "Watch on YouTube", href: "https://youtube.com/shorts/zV2imiUDXdI" },
      { label: "Watch on Instagram", href: "https://www.instagram.com/p/DMgvO1VPVsC/" },
    ],
  },
];

export const featuredCode = codeEntries.filter((e) => e.featured);

/** Groups entries by kind, preserving the order entries are declared in. */
export function codeByKind() {
  const groups = new Map<CodeEntry["kind"], CodeEntry[]>();
  for (const entry of codeEntries) {
    const bucket = groups.get(entry.kind);
    if (bucket) bucket.push(entry);
    else groups.set(entry.kind, [entry]);
  }
  return [...groups.entries()];
}
