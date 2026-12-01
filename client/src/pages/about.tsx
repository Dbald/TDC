import { Link } from "wouter";
import Seo from "@/components/common/Seo";
import Section from "@/components/common/Section";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import { site, socials, speakingPhotos, talks } from "@/content/site";

const AboutPage = () => (
  <>
    <Seo
      title="About"
      path="/about"
      description="Devin Baldwin — creative technologist, WebXR developer, educator, and founder working across spatial computing, AI, and immersive learning."
    />

    <PageHeader
      eyebrow="About Devin"
      title="Creative technologist, educator, founder"
      lede={site.intro}
    />

    <Section compact className="pt-0">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <Reveal>
          <img
            src={site.portrait}
            alt="Devin Baldwin"
            className="w-full rounded-xl border border-white/10 object-cover"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-6 text-lg text-white/75 leading-relaxed">
            <p>
              I work at the intersection of WebXR, spatial computing, AI,
              immersive education, and interactive media — building experiences
              that run on the open web, and teaching other people to build them
              too.
            </p>
            <p>
              My work spans university coursework, national laboratory research,
              brand experiences, and self-directed prototypes. The through-line
              is the same in all of it: take something that only works in a
              research demo, and make it work for real people on the devices they
              already own.
            </p>
            <p>
              Alongside the building, I teach. I speak at conferences, run
              hands-on workshops, and publish what I learn — because a technology
              only matters once enough people can actually use it.
            </p>

            {/* The brand hierarchy, stated where people look for it */}
            <div className="surface p-6 !mt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#ffde59] mb-4">
                How this fits together
              </h2>
              <dl className="space-y-3 text-base">
                <div>
                  <dt className="inline font-semibold text-white">
                    {site.person}
                  </dt>
                  <dd className="inline text-white/60">
                    {" "}
                    — the creative technologist, educator, and founder.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">
                    {site.name}
                  </dt>
                  <dd className="inline text-white/60">
                    {" "}
                    — this site: my living portfolio, media platform, and body of
                    thought.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">
                    {site.company}
                  </dt>
                  <dd className="inline text-white/60">
                    {" "}
                    — the company through which clients hire me and partnerships
                    are executed.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>

    <Section compact className="border-t border-white/10">
      <Reveal>
        <p className="eyebrow mb-4">Speaking &amp; Teaching</p>
        <h2 className="display text-3xl md:text-5xl mb-6">
          Talks and workshops
        </h2>
        <p className="lede max-w-2xl mb-12">
          I bring WebXR, immersive technology, and creative coding to
          conferences, universities, and internal teams.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3 mb-14">
        {talks.map((talk, i) => (
          <Reveal key={talk.title} delay={i * 0.05}>
            <article className="surface h-full p-6">
              <h3 className="font-heading text-xl font-bold mb-3">
                {talk.title}
              </h3>
              <p className="text-white/70 leading-relaxed mb-4">
                {talk.description}
              </p>
              <p className="font-mono text-sm text-[#00FFFF]">{talk.format}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {speakingPhotos.map((photo, i) => (
          <Reveal key={photo.src} delay={i * 0.05}>
            <figure className="overflow-hidden rounded-xl border border-white/10">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="bg-white/[0.03] px-5 py-3 font-mono text-xs text-white/50">
                {photo.label}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section compact className="border-t border-white/10">
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="display text-2xl md:text-3xl mb-3">
              Want to work together?
            </h2>
            <p className="text-white/60">
              Engagements run through {site.company}.
            </p>
          </div>
          <Link
            href="/work-with-me"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#ffde59] px-7 py-3.5 font-heading font-semibold text-black transition-colors duration-300 hover:bg-[#ffe98a]"
          >
            Work with me
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-6">
          {socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-white/50 transition-colors hover:text-[#ffde59]"
            >
              {social.label} →
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  </>
);

export default AboutPage;
