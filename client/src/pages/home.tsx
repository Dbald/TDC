import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/common/Seo";
import Section from "@/components/common/Section";
import Reveal from "@/components/common/Reveal";
import ProjectCard from "@/components/common/ProjectCard";
import Tag from "@/components/common/Tag";
import Hero from "@/components/sections/Hero";
import Collaborators from "@/components/sections/Collaborators";
import { featuredProjects } from "@/content/projects";
import { featuredCode } from "@/content/code";
import { currentBuilds } from "@/content/building";
import { site } from "@/content/site";

/** Section heading with an optional "see all" link, used across the homepage. */
const SectionHead = ({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) => (
  <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="display text-3xl md:text-5xl">{title}</h2>
    </div>
    {href && linkLabel && (
      <Link
        href={href}
        className="group inline-flex items-center gap-2 font-heading text-white/70 transition-colors hover:text-[#ffde59] shrink-0"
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

    {/* Work comes immediately after the introduction — nothing between them */}
    <Section id="selected-work">
      <Reveal>
        <SectionHead
          eyebrow="Selected Work"
          title="What I've built"
          href="/work"
          linkLabel="All work"
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.05}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>

    <Collaborators />

    {/* How I think */}
    <Section id="the-code">
      <Reveal>
        <SectionHead
          eyebrow="The Code"
          title="How I think about it"
          href="/the-code"
          linkLabel="Read & watch"
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {featuredCode.map((entry, i) => (
          <Reveal key={entry.slug} delay={i * 0.05}>
            <article className="surface-interactive h-full p-6">
              <p className="font-mono text-xs text-[#00FFFF] mb-3">
                {entry.kind}
              </p>
              <h3 className="font-heading text-xl font-bold mb-3">
                {entry.title}
              </h3>
              <p className="text-white/70 leading-relaxed mb-5">
                {entry.summary}
              </p>
              {entry.links?.[0] && (
                <a
                  href={entry.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-[#ffde59] hover:underline"
                >
                  {entry.links[0].label} →
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>

    {/* Momentum, honestly labelled */}
    <Section id="building" className="bg-[#050505]/60 border-y border-white/10">
      <Reveal>
        <SectionHead
          eyebrow="Currently Building"
          title="What I'm exploring now"
          href="/building"
          linkLabel="See all"
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {currentBuilds.slice(0, 4).map((build, i) => (
          <Reveal key={build.slug} delay={i * 0.05}>
            <article className="surface h-full p-6">
              <div className="mb-3 flex items-center gap-3">
                <Tag className="border-[#00FFFF]/30 text-[#00FFFF]">
                  {build.stage}
                </Tag>
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">
                {build.title}
              </h3>
              <p className="text-white/70 leading-relaxed">{build.summary}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>

    {/* Route qualified interest into Devinci Global */}
    <Section>
      <Reveal>
        <div className="surface mx-auto max-w-3xl p-10 md:p-14 text-center">
          <p className="eyebrow mb-5">Work With Me</p>
          <h2 className="display text-3xl md:text-5xl mb-6">
            Have something to build?
          </h2>
          <p className="lede mx-auto mb-9 max-w-xl">
            WebXR development, interactive 3D, spatial prototypes, immersive
            training, workshops, and consulting — delivered through{" "}
            {site.company}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/work-with-me"
              className="inline-flex items-center justify-center rounded-lg bg-[#ffde59] px-7 py-3.5 font-heading font-semibold text-black transition-colors duration-300 hover:bg-[#ffe98a]"
            >
              See services
            </Link>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-white/25 px-7 py-3.5 font-heading font-semibold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/5"
            >
              Book a call
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  </>
);

export default HomePage;
