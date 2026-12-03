import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowUpRight, X } from "lucide-react";
import Seo from "@/components/common/Seo";
import AboutWorld from "@/components/about/AboutWorld";
import AboutVideo from "@/components/about/AboutVideo";
import CharacterSelect, { selectArea } from "@/components/about/CharacterSelect";
import { chipClass } from "@/components/hero/Chip";
import { prefersRealmVideo, realmEntry } from "@/components/hero/plate";
import { cn } from "@/lib/utils";
import { about, collaborators, site, socials, speakingPhotos, talks } from "@/content/site";
import { featuredProjects } from "@/content/projects";

const TABS = [
  { id: "bio", label: "Bio" },
  { id: "skills", label: "Skills" },
  { id: "quests", label: "Quests" },
  { id: "allies", label: "Allies" },
  { id: "talks", label: "Talks" },
] as const;

/** One stat row in the profile header: label on the left, value on the right. */
const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-1.5">
    <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink/50">{label}</dt>
    <dd className="text-right font-semibold">{value}</dd>
  </div>
);

/**
 * About — the realm. "Meet Devin" on the homepage flies into the hero picture
 * and lands here; the profile panel sits beside Devin like a character sheet.
 */
const AboutPage = () => {
  const [, setLocation] = useLocation();
  const [fromHero] = useState(() => {
    const value = realmEntry.fromHero;
    realmEntry.fromHero = false;
    return value;
  });

  // Leave the way the visitor came in, or home if they landed here directly
  const leave = () => {
    if (window.history.length > 1) window.history.back();
    else setLocation("/");
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Decided once per visit, so a resize mid-transition can't swap renderers
  const [useVideo] = useState(() => prefersRealmVideo(!!about.video));

  // The profile arrives as the arrival settles: near the end of the 4s video,
  // or once the code pull-back has mostly finished
  const delay = fromHero ? (useVideo ? 3.1 : 1.55) : 0.45;
  // The character loads in as the photo of Devin hands over to it
  const spawn = fromHero ? (useVideo ? 3.75 : 2.1) : 0.35;

  const [area, setArea] = useState(() => selectArea(window.innerWidth, window.innerHeight));
  useEffect(() => {
    const onResize = () => setArea(selectArea(window.innerWidth, window.innerHeight));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="fixed inset-0 z-[60]">
      <Seo title="About" path="/about" description={site.intro} />

      <motion.div
        initial={{ opacity: fromHero ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {useVideo ? <AboutVideo fromHero={fromHero} /> : <AboutWorld fromHero={fromHero} />}
      </motion.div>

      <CharacterSelect area={area} delay={spawn} />

      {/* Way back out */}
      <motion.div
        className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[var(--gutter)] pt-[var(--gutter)]"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        // The way out shows early, even while the pull-back is still playing
        transition={{ duration: 0.5, delay: fromHero ? 0.5 : 0.45 }}
      >
        <Link href="/" aria-label="The Devinci Code — home" className={cn(chipClass, "px-4 py-2")}>
          <span className="wordmark text-3xl">TDC</span>
        </Link>
        <button
          onClick={leave}
          className={cn(chipClass, "gap-2 px-5 py-3 text-base transition-colors hover:bg-ink hover:text-paper")}
        >
          Close <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </motion.div>

      {/* Character profile */}
      <motion.section
        aria-label="About Devin"
        className="absolute bottom-[var(--gutter)] left-[var(--gutter)] right-[var(--gutter)] flex max-h-[56dvh] max-w-[560px] flex-col bg-paper text-ink shadow-[8px_8px_0_0_#121216] md:top-[calc(var(--gutter)+76px)] md:max-h-none"
        initial={{ opacity: 0, x: -28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: delay + 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="shrink-0 px-5 pt-5 md:px-8 md:pt-8">
          <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-flag">
            Character profile
          </p>
          <h1 className="poster text-[clamp(2.2rem,6vw,4.4rem)]">{site.person}</h1>
          {/* Phones: one compact line. Wider screens: the full stat rows. */}
          <p className="mt-2 text-sm font-semibold text-ink/70 md:hidden">
            {about.class} · {about.guild}
          </p>
          <dl className="mt-4 hidden text-base md:block">
            <Stat label="Class" value={about.class} />
            <Stat label="Guild" value={about.guild} />
          </dl>
        </div>

        <Tabs.Root defaultValue="bio" className="flex min-h-0 flex-1 flex-col">
          <Tabs.List
            aria-label="Profile sections"
            className="mt-3 flex shrink-0 gap-1 overflow-x-auto border-b-2 border-ink px-5 md:mt-4 md:px-8"
          >
            {TABS.map((t) => (
              <Tabs.Trigger
                key={t.id}
                value={t.id}
                className="shrink-0 px-2.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55 transition-colors hover:text-ink data-[state=active]:bg-ink data-[state=active]:text-paper md:text-xs"
              >
                {t.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 md:px-8 md:py-6">
            <Tabs.Content value="bio" className="space-y-4 leading-relaxed text-ink/85 focus:outline-none">
              <p className="text-base font-semibold leading-snug text-ink md:text-lg">{site.intro}</p>
              {about.bio.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <div className="border-2 border-ink p-4 text-sm">
                <h2 className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-flag">
                  How this fits together
                </h2>
                <p><strong>{site.person}</strong> — the creative technologist, educator, and founder.</p>
                <p><strong>{site.name}</strong> — this site: living portfolio, media platform, body of thought.</p>
                <p><strong>{site.company}</strong> — the company clients hire and partnerships run through.</p>
              </div>
            </Tabs.Content>

            <Tabs.Content value="skills" className="focus:outline-none">
              <ul className="flex flex-wrap gap-2">
                {about.skills.map((s) => (
                  <li key={s} className="border-2 border-ink px-3 py-1.5 font-semibold">
                    {s}
                  </li>
                ))}
              </ul>
            </Tabs.Content>

            <Tabs.Content value="quests" className="focus:outline-none">
              <ul className="divide-y divide-ink/15">
                {featuredProjects.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}`} className="group flex items-start justify-between gap-3 py-3">
                      <span>
                        <span className="block font-caption font-extrabold group-hover:text-flag">{p.title}</span>
                        {p.client && <span className="text-sm text-ink/60">{p.client}</span>}
                      </span>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/40 group-hover:text-flag" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/work" className="mt-3 inline-block font-bold underline decoration-flag decoration-2 underline-offset-4">
                Full quest log
              </Link>
            </Tabs.Content>

            <Tabs.Content value="allies" className="focus:outline-none">
              <ul className="space-y-2">
                {collaborators.map((c) => (
                  <li key={c.name} className="flex items-center gap-3 font-semibold">
                    <span className="h-2 w-2 shrink-0 bg-flag" aria-hidden="true" />
                    {c.name}
                  </li>
                ))}
              </ul>
            </Tabs.Content>

            <Tabs.Content value="talks" className="space-y-5 focus:outline-none">
              <ul className="space-y-4">
                {talks.map((t) => (
                  <li key={t.title}>
                    <h3 className="font-caption font-extrabold">{t.title}</h3>
                    <p className="text-sm text-ink/75">{t.description}</p>
                    <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-flag">{t.format}</p>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-3 gap-2">
                {speakingPhotos.map((ph) => (
                  <img key={ph.src} src={ph.src} alt={ph.alt} loading="lazy" className="aspect-square w-full bg-deep object-cover" />
                ))}
              </div>
            </Tabs.Content>
          </div>
        </Tabs.Root>

        <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-ink px-5 py-3 md:px-8 md:py-4">
          <Link href="/work-with-me" className="bg-flag px-4 py-2 font-bold text-paper transition-colors hover:bg-ink md:px-5 md:py-2.5">
            Work with me
          </Link>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold md:text-sm">
            {socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-flag">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutPage;
