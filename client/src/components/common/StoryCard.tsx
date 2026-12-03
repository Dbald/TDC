import { Link } from "wouter";
import type { Project } from "@/content/types";

/**
 * Full-bleed image with a bold caption beneath — the card pattern from the
 * design. No card chrome: the photograph and the caption do the work.
 */
const StoryCard = ({
  project,
  eager,
  detailed,
}: {
  project: Project;
  eager?: boolean;
  /** Work index: category and year above the title, summary below. */
  detailed?: boolean;
}) => {
  const cover = project.media?.find((m) => m.type === "image");

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-deep transition-shadow duration-300 group-hover:shadow-[6px_6px_0_0_#f1401c]">
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          /* No photograph yet — a typographic plate in the house palette */
          <div className="relative flex h-full w-full items-end bg-deep p-5">
            {/* Halftone dots, drifting a little on hover */}
            <span
              className="absolute inset-0 opacity-25 transition-transform [transition-duration:1200ms] ease-out group-hover:translate-x-3 group-hover:-translate-y-2"
              style={{
                backgroundImage: "radial-gradient(#f8e0c8 1.1px, transparent 1.3px)",
                backgroundSize: "9px 9px",
                maskImage: "linear-gradient(135deg, #000, transparent 70%)",
                WebkitMaskImage: "linear-gradient(135deg, #000, transparent 70%)",
              }}
              aria-hidden="true"
            />
            {/* Sized so two-word categories still sit inside the plate */}
            <span className="poster text-[clamp(1.3rem,2.6vw,2rem)] text-paper/35">
              {project.category}
            </span>
          </div>
        )}
      </div>

      {detailed && (
        <p className="label mt-4 text-[11px] text-flag">
          {project.category} <span className="text-ink/35">·</span> {project.year}
        </p>
      )}
      <h3 className={`${detailed ? "mt-1.5" : "mt-4"} font-caption text-xl font-extrabold leading-tight text-ink transition-colors duration-200 group-hover:text-flag md:text-2xl`}>
        {project.title}
      </h3>

      {project.client && (
        <p className="mt-1 text-sm font-medium text-ink/55">{project.client}</p>
      )}

      {detailed && <p className="mt-3 leading-relaxed text-ink/70">{project.summary}</p>}
    </Link>
  );
};

export default StoryCard;
