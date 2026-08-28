import { useMemo, useState } from "react";
import Seo from "@/components/common/Seo";
import Section from "@/components/common/Section";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import ProjectCard from "@/components/common/ProjectCard";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

const ALL = "All";

const WorkPage = () => {
  const [filter, setFilter] = useState<string>(ALL);

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const visible = useMemo(
    () =>
      filter === ALL ? projects : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <>
      <Seo
        title="Work"
        path="/work"
        description="Selected immersive technology work by Devin Baldwin — WebXR, spatial computing, scientific visualization, and interactive 3D."
      />

      <PageHeader
        eyebrow="Work"
        title="Projects, prototypes, and experiments"
        lede="Client work, research collaborations, and self-directed builds across WebXR, spatial computing, and immersive learning."
      />

      <Section compact className="pt-0">
        <Reveal>
          <div
            className="mb-12 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300",
                  filter === category
                    ? "border-[#ffde59] bg-[#ffde59] text-black"
                    : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.04}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
};

export default WorkPage;
