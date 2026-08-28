import type { Service } from "./types";

/**
 * Work With Me — routes qualified opportunities into Devinci Global.
 */
export const services: Service[] = [
  {
    slug: "webxr-development",
    title: "WebXR Development",
    summary:
      "Immersive experiences that run in a browser, on the devices your audience already owns.",
    deliverables: [
      "Production WebXR application",
      "Cross-device support (desktop, mobile, headset)",
      "Performance budget and optimization pass",
      "Source code and handoff documentation",
    ],
    engagement: "4–12 weeks",
  },
  {
    slug: "interactive-3d",
    title: "Interactive 3D Experiences",
    summary:
      "Real-time 3D for product, brand, and story — configurators, environments, and interactive scenes.",
    deliverables: [
      "Interactive 3D build, web-deployable",
      "Asset pipeline and optimized models",
      "Integration with your existing site or stack",
    ],
    engagement: "3–8 weeks",
  },
  {
    slug: "spatial-prototypes",
    title: "Spatial Prototypes",
    summary:
      "Fast, credible prototypes that let a team see and feel an idea before committing budget to it.",
    deliverables: [
      "Working interactive prototype",
      "Documented technical findings and constraints",
      "Recommendation on whether and how to build it for real",
    ],
    engagement: "2–4 weeks",
  },
  {
    slug: "immersive-training",
    title: "Immersive Training",
    summary:
      "Training experiences built around what learners need to be able to do afterward, not around the technology.",
    deliverables: [
      "Immersive training module",
      "Instructor and facilitator materials",
      "Assessment and completion tracking",
    ],
    engagement: "6–12 weeks",
  },
  {
    slug: "workshops",
    title: "Workshops",
    summary:
      "Hands-on sessions that leave a team able to build, not just able to describe.",
    deliverables: [
      "Half-day or multi-day workshop, delivered on-site or remote",
      "Starter repositories and exercises",
      "Recording and materials for the team to keep",
    ],
    engagement: "1–3 days",
  },
  {
    slug: "technical-consulting",
    title: "Technical Consulting",
    summary:
      "Architecture, feasibility, and direction for teams entering spatial computing.",
    deliverables: [
      "Technical assessment and written recommendation",
      "Architecture and tooling guidance",
      "Ongoing advisory as the team builds",
    ],
    engagement: "Ongoing or fixed scope",
  },
  {
    slug: "speaking",
    title: "Speaking & Demonstrations",
    summary:
      "Talks and live demos for conferences, universities, and internal teams.",
    deliverables: [
      "Tailored talk or keynote",
      "Live interactive demonstration",
      "Q&A and post-session materials",
    ],
    engagement: "Single session",
  },
];
