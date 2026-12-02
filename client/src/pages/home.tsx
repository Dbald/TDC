import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import Reveal from "@/components/common/Reveal";
import StoryCard from "@/components/common/StoryCard";
import { Crosshair, Dots } from "@/components/common/Marks";
import TdcObject from "@/components/common/TdcObject";
import Hero from "@/components/sections/Hero";
import Stories from "@/components/sections/Stories";
import { featuredProjects } from "@/content/projects";
import { featuredCode } from "@/content/code";
import { currentBuilds } from "@/content/building";
import { collaborators, site } from "@/content/site";

/** Poster-type section heading with an optional index link. */
const Masthead = ({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) => (
  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <h2 className="poster text-[clamp(2.2rem,6vw,4rem)] text-ink">{title}</h2>
    {href && linkLabel && (
      <Link
        href={href}
        className="group inline-flex items-center gap-2 pb-1 text-base font-bold text-ink transition-colors hover:text-flag"
      >
        {linkLabel}
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    )}
  </div>
);

const HomePage = () => (
  <>
    <Seo />

    <Hero />
    <Stories />

    {/* Work, immediately after the introduction */}
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
        <Reveal>
          <Masthead title="Selected Work" href="/work" linkLabel="All work" />
        </Reveal>

        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <StoryCard project={project} eager={i < 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Who the work has been done with */}
    <section className="border-y-2 border-ink/15 py-10 md:py-12">
      <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
        <p className="mb-7 font-mono text-xs font-bold uppercase tracking-[0.28em] text-ink/50">
          Selected clients &amp; collaborators
        </p>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 md:gap-x-14">
          {collaborators.map((logo) => (
            <img
              key={logo.name}
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              className="h-7 w-auto object-contain opacity-70 contrast-125 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-9"
            />
          ))}
        </div>
      </div>
    </section>

    {/* How I think */}
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
        <Reveal>
          <Masthead title="The Code" href="/the-code" linkLabel="Read & watch" />
        </Reveal>

        <div className="grid gap-x-7 gap-y-10 md:grid-cols-3">
          {featuredCode.map((entry, i) => (
            <Reveal key={entry.slug} delay={i * 0.05}>
              <article>
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-flag">
                  {entry.kind}
                </p>
                <h3 className="mb-2 text-xl font-bold leading-tight text-ink md:text-2xl">
                  {entry.title}
                </h3>
                <p className="mb-4 leading-relaxed text-ink/70">{entry.summary}</p>
                {entry.links?.[0] && (
                  <a
                    href={entry.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-ink underline decoration-flag decoration-2 underline-offset-4 transition-colors hover:text-flag"
                  >
                    {entry.links[0].label}
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Momentum, honestly labelled */}
    <section className="border-t-2 border-ink/15 py-14 md:py-20">
      <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
        <Reveal>
          <Masthead
            title="Currently Building"
            href="/building"
            linkLabel="See all"
          />
        </Reveal>

        <div className="grid gap-x-7 gap-y-10 md:grid-cols-2">
          {currentBuilds.slice(0, 4).map((build, i) => (
            <Reveal key={build.slug} delay={i * 0.05}>
              <article className="border-t-2 border-ink pt-4">
                {build.concept && (
                  <figure className="relative mb-4">
                    <img
                      src={build.concept.src}
                      alt={build.concept.alt}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                    <figcaption className="absolute left-3 top-3 bg-paper px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
                      Concept art
                    </figcaption>
                  </figure>
                )}
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-flag">
                  {build.stage}
                </p>
                <h3 className="mb-2 text-xl font-bold leading-tight text-ink md:text-2xl">
                  {build.title}
                </h3>
                <p className="leading-relaxed text-ink/70">{build.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Route qualified interest into Devinci Global */}
    <section className="pb-20 pt-6 md:pb-28">
      <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
        <Reveal>
          <div className="relative overflow-hidden bg-deep px-6 py-14 md:px-14 md:py-20">
            <Crosshair className="pointer-events-none absolute right-6 top-6 text-flag" />
            <Dots className="pointer-events-none absolute left-6 top-6 text-flag" />

            <div className="relative mx-auto max-w-3xl text-center">
              {/* Drag to turn it */}
              <TdcObject
                src="/models/tdc.glb"
                label="A 3D TDC monogram in cream with a red-orange edge, slowly turning"
                className="mx-auto -mt-4 mb-2 h-[200px] w-full max-w-[420px] md:h-[260px]"
              />
              <h2 className="poster text-[clamp(2.2rem,6.5vw,4.5rem)] text-paper">
                Have something
                <br />
                to build?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
                WebXR development, interactive 3D, spatial prototypes, immersive
                training, workshops, and consulting — delivered through{" "}
                {site.company}.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/work-with-me"
                  className="inline-flex items-center justify-center bg-flag px-8 py-4 text-base font-bold text-paper transition-colors duration-200 hover:bg-paper hover:text-ink"
                >
                  See services
                </Link>
                <a
                  href={site.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border-2 border-paper/40 px-8 py-4 text-base font-bold text-paper transition-colors duration-200 hover:border-paper hover:bg-paper hover:text-ink"
                >
                  Book a call
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </>
);

export default HomePage;
