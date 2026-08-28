import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import Section from "@/components/common/Section";
import Reveal from "@/components/common/Reveal";
import Tag from "@/components/common/Tag";
import NotFound from "@/pages/not-found";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

/** A titled prose block, rendered only when it has content. */
const Block = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div>
    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ffde59] mb-4">
      {title}
    </h2>
    {children}
  </div>
);

const ProjectPage = () => {
  const [, params] = useRoute("/work/:slug");
  const project = params?.slug ? getProject(params.slug) : undefined;

  if (!project) return <NotFound />;

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  // Until the narrative fields are filled in there is nothing for the main
  // column to hold, so the page drops to a single column instead of leaving a void.
  const hasDetail = Boolean(
    project.challenge ||
      project.role ||
      project.built?.length ||
      project.experience ||
      project.results?.length
  );

  return (
    <>
      <Seo
        title={project.title}
        path={`/work/${project.slug}`}
        description={project.summary}
      />

      <header className="pt-32 md:pt-40 pb-12">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <Link
              href="/work"
              className="group mb-10 inline-flex items-center gap-2 font-mono text-sm text-white/50 transition-colors hover:text-white"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              All work
            </Link>

            <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-sm text-white/50">
              <span className="text-[#00FFFF]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              {project.client && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.client}</span>
                </>
              )}
            </div>

            <h1 className="display text-4xl md:text-6xl mb-6 max-w-4xl">
              {project.title}
            </h1>

            <p className="lede max-w-3xl">{project.summary}</p>

            {project.links && project.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 font-heading text-sm transition-all duration-300 hover:border-[#ffde59] hover:text-[#ffde59]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </header>

      {project.media && project.media.length > 0 && (
        <Section compact className="pt-0">
          <div className="grid gap-6 md:grid-cols-2">
            {project.media.map((item, i) => (
              <Reveal
                key={item.src}
                delay={i * 0.05}
                className={i === 0 ? "md:col-span-2" : undefined}
              >
                <figure className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                  {item.caption && (
                    <figcaption className="bg-white/[0.03] px-5 py-3 text-sm text-white/50">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section compact className="pt-0">
        <div
          className={
            hasDetail
              ? "grid gap-14 lg:grid-cols-[2fr_1fr]"
              : "grid gap-14 md:grid-cols-2 lg:max-w-3xl"
          }
        >
          <div className="space-y-12 empty:hidden">
            {project.challenge && (
              <Reveal>
                <Block title="The challenge">
                  <p className="text-lg text-white/75 leading-relaxed">
                    {project.challenge}
                  </p>
                </Block>
              </Reveal>
            )}

            {project.role && (
              <Reveal>
                <Block title="My role">
                  <p className="text-lg text-white/75 leading-relaxed">
                    {project.role}
                  </p>
                </Block>
              </Reveal>
            )}

            {project.built && project.built.length > 0 && (
              <Reveal>
                <Block title="What I built">
                  <ul className="space-y-3">
                    {project.built.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-lg text-white/75 leading-relaxed"
                      >
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#ffde59]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Block>
              </Reveal>
            )}

            {project.experience && (
              <Reveal>
                <Block title="The experience">
                  <p className="text-lg text-white/75 leading-relaxed">
                    {project.experience}
                  </p>
                </Block>
              </Reveal>
            )}

            {project.results && project.results.length > 0 && (
              <Reveal>
                <Block title="Results & impact">
                  <ul className="space-y-3">
                    {project.results.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-lg text-white/75 leading-relaxed"
                      >
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#00FFFF]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Block>
              </Reveal>
            )}
          </div>

          <aside className="space-y-10 self-start">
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
              <div className="surface p-6">
                <p className="mb-4 text-white/70 leading-relaxed">
                  Interested in work like this?
                </p>
                <Link
                  href="/work-with-me"
                  className="font-heading font-semibold text-[#ffde59] hover:underline"
                >
                  Work with me →
                </Link>
                <p className="mt-4 text-xs text-white/40">
                  Engagements run through {site.company}.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </Section>

      {/* Keep the visitor moving through the portfolio */}
      <Section compact className="border-t border-white/10">
        <Link href={`/work/${next.slug}`} className="group block">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40 mb-3">
            Next project
          </p>
          <h2 className="display text-2xl md:text-4xl transition-colors group-hover:text-[#ffde59]">
            {next.title}
          </h2>
        </Link>
      </Section>
    </>
  );
};

export default ProjectPage;
