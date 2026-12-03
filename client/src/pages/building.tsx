import { motion } from "framer-motion";
import Seo from "@/components/common/Seo";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import Tag from "@/components/common/Tag";
import { Plus } from "@/components/common/Marks";
import { currentBuilds } from "@/content/building";
import type { BuildStage } from "@/content/types";
import { cn } from "@/lib/utils";

const STAGES: BuildStage[] = ["Exploring", "Prototyping", "Building", "Piloting"];

/** Where a build stands, as four printed blocks that ink in up to its stage. */
const StageMeter = ({ stage }: { stage: BuildStage }) => {
  const reached = STAGES.indexOf(stage);
  return (
    <div>
      <p className="label mb-2 text-ink/50">
        Stage <span className="text-flag">{String(reached + 1).padStart(2, "0")}</span> / 04
      </p>
      <ol className="grid grid-cols-4 gap-1.5" aria-label={`Stage: ${stage}, ${reached + 1} of ${STAGES.length}`}>
        {STAGES.map((s, i) => (
          <li key={s} className="min-w-0">
            <div className="relative h-3 overflow-hidden border-2 border-ink">
              {i <= reached && (
                <motion.span
                  className={cn("absolute inset-0 origin-left", i === reached ? "bg-flag" : "bg-ink")}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.25 + i * 0.18, ease: "easeOut" }}
                />
              )}
            </div>
            <span
              className={cn(
                "mt-1.5 block truncate font-mono text-[10px] font-bold uppercase tracking-[0.08em]",
                i === reached ? "text-flag" : i < reached ? "text-ink" : "text-ink/35"
              )}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

const BuildingPage = () => (
  <>
    <Seo
      title="Currently Building"
      path="/building"
      description="Work in progress — the platforms, experiments, tools, and research Devin Baldwin is actively building."
    />

    <PageHeader
      index="03"
      title="Currently Building"
      statement="Work in progress, labelled honestly."
      lede="These are live. Some are early experiments, some are close to shipping. Each one says where it actually stands."
    />

    <section className="mx-auto max-w-[1700px] space-y-20 px-[var(--gutter)] pb-24 md:space-y-28 md:pb-32">
      {currentBuilds.map((build, i) => (
        <Reveal key={build.slug}>
          <article
            className={cn(
              "grid gap-8 md:grid-cols-2 md:items-center md:gap-14",
              // Alternate sides, like a spread
              i % 2 === 1 && "md:[&>figure]:order-2"
            )}
          >
            {build.concept ? (
              <figure className="group relative overflow-hidden bg-deep shadow-[6px_6px_0_0_#121216]">
                <img
                  src={build.concept.src}
                  alt={build.concept.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform [transition-duration:1200ms] ease-out group-hover:scale-[1.04]"
                />
                <figcaption className="label absolute left-3 top-3 bg-paper px-2 py-1 text-[10px] text-ink">
                  Concept art
                </figcaption>
              </figure>
            ) : (
              <figure className="relative aspect-[4/3] bg-deep" aria-hidden="true">
                <Plus className="absolute right-4 top-4 text-flag" />
              </figure>
            )}

            <div>
              <p className="poster mb-4 text-[clamp(3.5rem,7vw,6rem)] text-flag" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="font-caption text-3xl font-extrabold leading-tight text-ink md:text-4xl">{build.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/75">{build.summary}</p>

              <div className="mt-7 max-w-md">
                <StageMeter stage={build.stage} />
              </div>

              {build.progress && (
                <p className="mt-6 border-l-[3px] border-flag pl-4 leading-relaxed text-ink/70">
                  <span className="label mb-1 block text-ink">Where it stands</span>
                  {build.progress}
                </p>
              )}

              {build.tech && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {build.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              )}

              {build.links && build.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {build.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-ink underline decoration-flag decoration-2 underline-offset-4 hover:text-flag"
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  </>
);

export default BuildingPage;
