import Seo from "@/components/common/Seo";
import Section from "@/components/common/Section";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import ShortsCarousel from "@/components/sections/Reels";
import { codeByKind, codeEntries } from "@/content/code";
import { site } from "@/content/site";

const TheCodePage = () => {
  const groups = codeByKind();
  const hasEmbeds = codeEntries.some((e) => e.media?.type === "embed");

  return (
    <>
      <Seo
        title="The Code"
        path="/the-code"
        description="Episodes, tutorials, explainers, and field notes from building with emerging technology — by Devin Baldwin."
      />

      <PageHeader
        eyebrow="The Code"
        title="How I think about emerging technology"
        lede="Episodes, tutorials, explainers, interviews, and field notes — what I learn from building, written down while it's still fresh."
      />

      {hasEmbeds && <ShortsCarousel />}

      {groups.map(([kind, entries]) => (
        <Section key={kind} compact>
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-[#ffde59] mb-8">
              {kind}
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry, i) => (
              <Reveal key={entry.slug} delay={i * 0.05}>
                <article className="surface-interactive h-full p-6 flex flex-col">
                  {(entry.series || entry.date) && (
                    <p className="font-mono text-xs text-white/45 mb-3">
                      {[entry.series, entry.date].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <h3 className="font-heading text-xl font-bold mb-3">
                    {entry.title}
                  </h3>
                  <p className="flex-1 text-white/70 leading-relaxed mb-5">
                    {entry.summary}
                  </p>
                  {entry.links && entry.links.length > 0 && (
                    <div className="flex flex-wrap gap-4">
                      {entry.links.map((link) => (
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
                </article>
              </Reveal>
            ))}
          </div>
        </Section>
      ))}

      <Section compact className="border-t border-white/10">
        <Reveal>
          <p className="lede max-w-2xl">
            New work goes out on{" "}
            <a
              href="https://www.youtube.com/@thedevincicode"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ffde59] hover:underline"
            >
              YouTube
            </a>{" "}
            and{" "}
            <a
              href="https://www.instagram.com/thedevincicode/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ffde59] hover:underline"
            >
              Instagram
            </a>{" "}
            first. {site.name} is where it all collects.
          </p>
        </Reveal>
      </Section>
    </>
  );
};

export default TheCodePage;
