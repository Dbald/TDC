import { Link, useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import Reveal from "@/components/common/Reveal";
import Tag from "@/components/common/Tag";
import PosterTitle from "@/components/common/PosterTitle";
import { Crosshair, Dots, Plus } from "@/components/common/Marks";
import NotFound from "@/pages/not-found";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

/** A titled block: flag label over a heavy ink rule. */
const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="border-t-[3px] border-ink pt-4">
    <h2 className="label mb-4 text-flag">{title}</h2>
    {children}
  </div>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-lg leading-relaxed text-ink/80">
        <span className="mt-[0.6em] h-2 w-2 shrink-0 bg-flag" aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
);

const ProjectPage = () => {
  const [, params] = useRoute("/work/:slug");
  const project = params?.slug ? getProject(params.slug) : undefined;

  if (!project) return <NotFound />;

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const cover = project.media?.find((m) => m.type === "image");
  const gallery = project.media?.filter((m) => m !== cover) ?? [];

  // Until the narrative fields are filled in there is nothing for the main
  // column to hold, so the page drops to a single column instead of leaving a void.
  const hasDetail = Boolean(
    project.challenge || project.role || project.built?.length || project.experience || project.results?.length
  );

  return (
    <>
      <Seo title={project.title} path={`/work/${project.slug}`} description={project.summary} />

      <header className="mx-auto max-w-[1700px] px-[var(--gutter)] pt-[96px] md:pt-[124px]">
        <Link
          href="/work"
          className="group label mb-8 inline-flex items-center gap-2 text-ink/60 transition-colors hover:text-flag"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          All work
        </Link>

        <motion.p
          className="label mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-flag"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span>{project.category}</span>
          <span className="text-ink/35" aria-hidden="true">/</span>
          <span className="text-ink/60">{project.year}</span>
          {project.client && (
            <>
              <span className="text-ink/35" aria-hidden="true">/</span>
              <span className="text-ink/60">{project.client}</span>
            </>
          )}
        </motion.p>

        <PosterTitle text={project.title} className="max-w-[16ch] text-[clamp(2.8rem,8.5vw,8rem)] text-ink" />

        <motion.div
          className="mt-8 grid gap-6 border-t-[3px] border-ink pt-6 md:grid-cols-[1.4fr_1fr] md:gap-14"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <p className="font-caption text-[1.5rem] font-extrabold leading-[1.15] text-ink md:text-[clamp(1.6rem,2.2vw,2.2rem)]">
            {project.summary}
          </p>
          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap content-start gap-4 md:justify-end">
              {project.links.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "press inline-flex items-center gap-2 border-2 border-ink px-5 py-3 font-bold " +
                    (i === 0 ? "bg-flag text-paper hover:bg-ink" : "bg-paper text-ink hover:bg-ink hover:text-paper")
                  }
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </header>

      {/* Cover: the photograph, or a printed plate until there is one */}
      <motion.div
        className="mx-auto mt-12 max-w-[1700px] px-[var(--gutter)] md:mt-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <figure className="relative overflow-hidden bg-deep">
          {cover ? (
            <img src={cover.src} alt={cover.alt} className="aspect-[16/9] w-full object-cover md:aspect-[21/9]" />
          ) : (
            <div className="relative flex aspect-[16/9] items-end p-6 md:aspect-[21/9] md:p-10">
              <span
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage: "radial-gradient(#f8e0c8 1.2px, transparent 1.4px)",
                  backgroundSize: "11px 11px",
                  maskImage: "radial-gradient(ellipse at 80% 20%, #000, transparent 70%)",
                  WebkitMaskImage: "radial-gradient(ellipse at 80% 20%, #000, transparent 70%)",
                }}
                aria-hidden="true"
              />
              <Crosshair className="absolute right-6 top-6 h-8 w-8 text-flag md:right-10 md:top-10" />
              <Dots className="absolute left-6 top-6 text-flag md:left-10 md:top-10" />
              <span className="poster relative text-[clamp(2.6rem,9vw,9rem)] text-paper/30" aria-hidden="true">
                {project.category}
              </span>
            </div>
          )}
          {cover?.caption && (
            <figcaption className="label bg-ink px-5 py-3 text-paper/80">{cover.caption}</figcaption>
          )}
        </figure>
      </motion.div>

      <section className="mx-auto max-w-[1700px] px-[var(--gutter)] py-16 md:py-24">
        <div className={hasDetail ? "grid gap-14 lg:grid-cols-[2fr_1fr] lg:gap-20" : "grid gap-14 md:grid-cols-2"}>
          {hasDetail && (
            <div className="space-y-14">
              {project.challenge && (
                <Reveal>
                  <Block title="The challenge">
                    <p className="text-lg leading-relaxed text-ink/80 md:text-xl">{project.challenge}</p>
                  </Block>
                </Reveal>
              )}
              {project.role && (
                <Reveal>
                  <Block title="My role">
                    <p className="text-lg leading-relaxed text-ink/80 md:text-xl">{project.role}</p>
                  </Block>
                </Reveal>
              )}
              {project.built && project.built.length > 0 && (
                <Reveal>
                  <Block title="What I built">
                    <Bullets items={project.built} />
                  </Block>
                </Reveal>
              )}
              {project.experience && (
                <Reveal>
                  <Block title="The experience">
                    <p className="text-lg leading-relaxed text-ink/80 md:text-xl">{project.experience}</p>
                  </Block>
                </Reveal>
              )}
              {project.results && project.results.length > 0 && (
                <Reveal>
                  <Block title="Results & impact">
                    <Bullets items={project.results} />
                  </Block>
                </Reveal>
              )}
            </div>
          )}

          <aside
            className={
              hasDetail
                ? "space-y-10 self-start lg:sticky lg:top-[96px]"
                : "grid gap-10 md:col-span-2 md:grid-cols-2 md:items-start md:gap-14"
            }
          >
            {project.tech && project.tech.length > 0 && (
              <Reveal>
                <Block title="Technology">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </Block>
              </Reveal>
            )}

            <Reveal>
              <div className="relative bg-deep p-7 text-paper">
                <Plus className="absolute right-4 top-4 text-flag" />
                <p className="font-caption text-2xl font-extrabold leading-tight">Interested in work like this?</p>
                <Link
                  href="/work-with-me"
                  className="press press-light mt-6 inline-flex items-center gap-2 bg-flag px-6 py-3 font-bold text-paper hover:bg-paper hover:text-ink"
                >
                  Work with me <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-5 text-sm text-paper/60">Engagements run through {site.company}.</p>
              </div>
            </Reveal>
          </aside>
        </div>

        {gallery.length > 0 && (
          <div className="mt-16 grid gap-7 md:grid-cols-2">
            {gallery.map((item, i) => (
              <Reveal key={item.src} delay={i * 0.05}>
                <figure>
                  <img src={item.src} alt={item.alt} loading="lazy" className="w-full object-cover" />
                  {item.caption && <figcaption className="mt-2 text-sm text-ink/60">{item.caption}</figcaption>}
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Keep the visitor moving through the portfolio */}
      <Link
        href={`/work/${next.slug}`}
        className="group block border-t-[3px] border-ink bg-paper transition-colors duration-300 hover:bg-ink"
      >
        <div className="mx-auto flex max-w-[1700px] items-end justify-between gap-6 px-[var(--gutter)] py-12 md:py-16">
          <div>
            <p className="label mb-4 text-flag">Next project</p>
            <p className="poster text-[clamp(2.4rem,7vw,6.5rem)] text-ink transition-colors duration-300 group-hover:text-paper">
              {next.title}
            </p>
          </div>
          <ArrowRight
            className="mb-2 h-10 w-10 shrink-0 text-ink transition-all duration-300 group-hover:translate-x-2 group-hover:text-flag md:h-16 md:w-16"
            aria-hidden="true"
          />
        </div>
      </Link>
    </>
  );
};

export default ProjectPage;
