import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import Seo from "@/components/common/Seo";
import PageHeader from "@/components/common/PageHeader";
import StoryCard from "@/components/common/StoryCard";
import { projects } from "@/content/projects";
import { feedback } from "@/lib/feedback";
import { cn } from "@/lib/utils";

const ALL = "All";

const WorkPage = () => {
  const [filter, setFilter] = useState<string>(ALL);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [[ALL, projects.length] as const, ...Array.from(counts.entries())];
  }, []);

  const visible = useMemo(
    () => (filter === ALL ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const choose = (category: string) => {
    if (category === filter) return;
    feedback("select");
    setFilter(category);
  };

  return (
    <>
      <Seo
        title="Work"
        path="/work"
        description="Selected immersive technology work by Devin Baldwin — WebXR, spatial computing, scientific visualization, and interactive 3D."
      />

      <PageHeader
        index="01"
        title="Work"
        statement="Projects, prototypes, and experiments."
        lede="Client work, research collaborations, and self-directed builds across WebXR, spatial computing, and immersive learning."
      />

      <section className="mx-auto max-w-[1700px] px-[var(--gutter)] pb-24 md:pb-32">
        {/* Filters: printed chips; the active one is inked in */}
        <div className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-3 md:mb-14">
          <span className="label mr-2 text-ink/50">Filter</span>
          <LayoutGroup id="work-filter">
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2.5">
              {categories.map(([category, count]) => {
                const active = filter === category;
                return (
                  <button
                    key={category}
                    onClick={() => choose(category)}
                    data-sfx="none"
                    aria-pressed={active}
                    className={cn(
                      "relative border-2 border-ink px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] transition-[transform,color] duration-150 active:scale-95",
                      active ? "text-paper" : "text-ink hover:text-flag"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-ink"
                        className="absolute inset-0 bg-ink"
                        transition={{ type: "spring", stiffness: 520, damping: 38 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative">
                      {category}
                      <sup className={cn("ml-1 text-[9px]", active ? "text-flag" : "text-ink/45")}>{count}</sup>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
          <span className="label ml-auto hidden text-ink/50 md:block" aria-live="polite">
            {visible.length} {visible.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <motion.div layout className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 28, rotate: -1.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <StoryCard project={project} eager={i < 3} detailed />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </>
  );
};

export default WorkPage;
