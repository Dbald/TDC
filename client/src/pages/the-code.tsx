import Seo from "@/components/common/Seo";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import Masthead from "@/components/common/Masthead";
import { Crosshair, Dots } from "@/components/common/Marks";
import Shorts from "@/components/sections/Shorts";
import { codeByKind, codeEntries } from "@/content/code";
import { site, socials } from "@/content/site";

const TheCodePage = () => {
  const shorts = codeEntries.filter((e) => e.media?.type === "embed");
  // Everything else, grouped by kind (episodes, tutorials, articles...)
  const groups = codeByKind()
    .map(([kind, entries]) => [kind, entries.filter((e) => e.media?.type !== "embed")] as const)
    .filter(([, entries]) => entries.length > 0);
  const channels = socials.filter((s) => s.label === "YouTube" || s.label === "Instagram");

  return (
    <>
      <Seo
        title="The Code"
        path="/the-code"
        description="Episodes, tutorials, explainers, and field notes from building with emerging technology — by Devin Baldwin."
      />

      <PageHeader
        index="02"
        title="The Code"
        statement="How I think about emerging technology."
        lede="Episodes, tutorials, explainers, interviews, and field notes: what I learn from building, written down while it's still fresh."
      />

      {shorts.length > 0 && (
        <section className="mx-auto max-w-[1700px] px-[var(--gutter)] pb-16 md:pb-24">
          <Masthead title="Short form" />
          <Shorts entries={shorts} />
        </section>
      )}

      {groups.map(([kind, entries]) => (
        <section key={kind} className="mx-auto max-w-[1700px] px-[var(--gutter)] pb-16 md:pb-24">
          <Masthead title={`${kind}s`} />
          <div className="grid gap-x-7 gap-y-10 md:grid-cols-3">
            {entries.map((entry, i) => (
              <Reveal key={entry.slug} delay={i * 0.05}>
                <article className="border-t-[3px] border-ink pt-4">
                  {(entry.series || entry.date) && (
                    <p className="label mb-2 text-flag">{[entry.series, entry.date].filter(Boolean).join(" · ")}</p>
                  )}
                  <h3 className="mb-2 font-caption text-2xl font-extrabold leading-tight text-ink">{entry.title}</h3>
                  <p className="mb-4 leading-relaxed text-ink/70">{entry.summary}</p>
                  {entry.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mr-5 text-sm font-bold text-ink underline decoration-flag decoration-2 underline-offset-4 hover:text-flag"
                    >
                      {link.label}
                    </a>
                  ))}
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      {/* Where new work goes out first */}
      <section className="mx-auto max-w-[1700px] px-[var(--gutter)] pb-20 md:pb-28">
        <Reveal>
          <div className="relative overflow-hidden bg-deep px-6 py-12 md:flex md:items-end md:justify-between md:gap-10 md:px-14 md:py-16">
            <Crosshair className="pointer-events-none absolute right-6 top-6 text-flag" />
            <Dots className="pointer-events-none absolute left-6 top-6 text-flag" />
            <div className="relative max-w-2xl pt-4">
              <h2 className="poster text-[clamp(2.2rem,6vw,4.5rem)] text-paper">New work goes out here first</h2>
              <p className="mt-5 text-lg leading-relaxed text-paper/75">
                Short films, experiments and breakdowns land on YouTube and Instagram first. {site.name} is where it
                all collects.
              </p>
            </div>
            <div className="relative mt-8 flex flex-col gap-4 sm:flex-row md:mt-0 md:shrink-0">
              {channels.map((c, i) => (
                <a
                  key={c.href}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "press press-light inline-flex items-center justify-center px-7 py-4 font-bold hover:bg-paper hover:text-ink " +
                    (i === 0 ? "bg-flag text-paper" : "border-2 border-paper bg-deep text-paper")
                  }
                >
                  {c.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
};

export default TheCodePage;
