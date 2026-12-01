import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import Tag from "./Tag";

/** Card used on the homepage and the Work index. */
const ProjectCard = ({ project }: { project: Project }) => {
  const cover = project.media?.find((m) => m.type === "image");

  return (
    <Link
      href={`/work/${project.slug}`}
      className="surface-interactive group flex flex-col overflow-hidden"
    >
      {cover ? (
        <div className="aspect-[16/10] overflow-hidden bg-white/5">
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      ) : (
        /*
         * Typographic cover for entries without imagery. Shows the category
         * rather than the title, which already appears directly below.
         */
        <div className="aspect-[16/10] flex items-end bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-transparent p-6">
          <span className="font-heading text-2xl md:text-3xl font-bold text-white/15 leading-tight">
            {project.category}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3 font-mono text-xs text-white/50">
          <span className="text-[#00FFFF]">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <h3 className="font-heading text-xl md:text-2xl font-bold mb-2 flex items-start gap-2">
          <span className="group-hover:text-[#ffde59] transition-colors duration-300">
            {project.title}
          </span>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover:text-[#ffde59] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </h3>

        {project.client && (
          <p className="mb-3 text-sm text-white/50">{project.client}</p>
        )}

        <p className="mb-5 flex-1 text-white/70 leading-relaxed">
          {project.summary}
        </p>

        {project.tech && (
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProjectCard;
