/**
 * Content types for The Devinci Code.
 *
 * Everything a visitor reads lives in `client/src/content/*` as plain data.
 * Detail fields are optional on purpose: a project renders whatever it has,
 * so an entry can go live as a strong summary and gain depth over time
 * without ever showing an empty section or placeholder text.
 */

export type Link = {
  label: string;
  href: string;
};

export type Media = {
  type: "image" | "video" | "embed";
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectCategory =
  | "Immersive Learning"
  | "Brand Experience"
  | "Scientific Visualization"
  | "Immersive Commerce"
  | "Prototype"
  | "Tool"
  | "Game";

export type Project = {
  slug: string;
  title: string;
  /** Client, lab, or venue the work was done for/at. Omit for self-directed work. */
  client?: string;
  year: string;
  category: ProjectCategory;
  /** One sentence, shown on cards and at the top of the detail page. */
  summary: string;
  /** Surfaced on the homepage. Keep this list short and strong. */
  featured?: boolean;
  /** The problem the work had to solve. */
  challenge?: string;
  /** What Devin personally owned. */
  role?: string;
  /** What was actually built. Rendered as a list. */
  built?: string[];
  tech?: string[];
  /** What it feels like to use the finished thing. */
  experience?: string;
  /** Outcomes, adoption, awards, measured impact. Rendered as a list. */
  results?: string[];
  media?: Media[];
  links?: Link[];
};

export type CodeEntryKind =
  | "Episode"
  | "Tutorial"
  | "Article"
  | "Explainer"
  | "Interview"
  | "Field Note";

export type CodeEntry = {
  slug: string;
  title: string;
  kind: CodeEntryKind;
  /** Display date, e.g. "2025" or "March 2025". */
  date?: string;
  summary: string;
  /** Series this belongs to, e.g. "Beyond Reality". */
  series?: string;
  featured?: boolean;
  media?: Media;
  links?: Link[];
};

export type BuildStage = "Exploring" | "Prototyping" | "Building" | "Piloting";

export type CurrentBuild = {
  slug: string;
  title: string;
  stage: BuildStage;
  summary: string;
  /** Honest statement of where it actually stands right now. */
  progress?: string;
  /**
   * Concept art for the idea. Always shown labelled as concept art, so it is
   * never mistaken for a screenshot of something that already exists.
   */
  concept?: { src: string; alt: string };
  tech?: string[];
  links?: Link[];
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  /** Concrete deliverables, so a buyer knows what they receive. */
  deliverables: string[];
  /** Typical engagement shape, e.g. "4–8 weeks". */
  engagement?: string;
};
