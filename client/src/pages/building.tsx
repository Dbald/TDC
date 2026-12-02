import Seo from "@/components/common/Seo";
import Section from "@/components/common/Section";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import Tag from "@/components/common/Tag";
import { currentBuilds } from "@/content/building";

const BuildingPage = () => (
  <>
    <Seo
      title="Currently Building"
      path="/building"
      description="Work in progress — the platforms, experiments, tools, and research Devin Baldwin is actively building."
    />

    <PageHeader
      eyebrow="Currently Building"
      title="Work in progress, labelled honestly"
      lede="These are live. Some are early experiments, some are close to shipping — each one says where it actually stands."
    />

    <Section compact className="pt-0">
      <div className="space-y-4">
        {currentBuilds.map((build, i) => (
          <Reveal key={build.slug} delay={i * 0.05}>
            <article
              className={
                build.concept
                  ? "surface overflow-hidden md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                  : "surface overflow-hidden"
              }
            >
              {build.concept && (
                <figure className="relative">
                  <img
                    src={build.concept.src}
                    alt={build.concept.alt}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                  <figcaption className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                    Concept art
                  </figcaption>
                </figure>
              )}
              <div className="p-7 md:p-9">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <h2 className="font-heading text-2xl font-bold mb-3">
                    {build.title}
                  </h2>
                  <p className="text-white/70 leading-relaxed mb-4">
                    {build.summary}
                  </p>
                  {build.progress && (
                    <p className="text-sm text-white/50 leading-relaxed">
                      <span className="font-mono uppercase tracking-wider text-white/40">
                        Where it stands:{" "}
                      </span>
                      {build.progress}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
                  <Tag className="border-[#00FFFF]/40 text-[#00FFFF]">
                    {build.stage}
                  </Tag>
                  {build.tech && (
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      {build.tech.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {build.links && build.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5">
                  {build.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-[#ffde59] hover:underline"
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
      </div>
    </Section>
  </>
);

export default BuildingPage;
