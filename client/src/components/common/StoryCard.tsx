import { Link } from "wouter";
import type { Project } from "@/content/types";

/**
 * Full-bleed image with a bold caption beneath — the card pattern from the
 * design. No card chrome: the photograph and the caption do the work.
 */
const StoryCard = ({
  project,
  eager,
}: {
  project: Project;
  eager?: boolean;
}) => {
  const cover = project.media?.find((m) => m.type === "image");

  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-deep">
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          /* No photograph yet — a typographic plate in the house palette */
          <div className="flex h-full w-full items-end bg-deep p-5">
            {/* Sized so two-word categories still sit inside the plate */}
            <span className="poster text-[clamp(1.3rem,2.6vw,2rem)] text-paper/35">
              {project.category}
            </span>
          </div>
        )}
      </div>

      <h3 className="mt-4 font-caption text-xl font-extrabold leading-tight text-ink transition-colors duration-200 group-hover:text-flag md:text-2xl">
        {project.title}
      </h3>

      {project.client && (
        <p className="mt-1 text-sm font-medium text-ink/55">{project.client}</p>
      )}
    </Link>
  );
};

export default StoryCard;
