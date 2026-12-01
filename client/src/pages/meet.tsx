import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Seo from "@/components/common/Seo";
import PlateScene from "@/components/hero/PlateScene";
import { ChipLabel, chipClass } from "@/components/hero/Chip";
import { realmEntry } from "@/components/hero/plate";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * The realm: the hero scene opened up to fill the screen. Reached through the
 * "Meet Devin" expand on the homepage, or directly at /meet.
 */
const MeetPage = () => {
  const [, setLocation] = useLocation();
  // Read once: whether we arrived through the expand (no fade needed then)
  const [fromHero] = useState(() => {
    const value = realmEntry.fromHero;
    realmEntry.fromHero = false;
    return value;
  });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLocation("/");
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [setLocation]);

  const cardDelay = fromHero ? 0.1 : 0.45;

  return (
    <div className="fixed inset-0 z-[60]">
      <Seo
        title="Meet Devin"
        path="/meet"
        description={site.intro}
      />

      <motion.div
        initial={{ opacity: fromHero ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* The chip only needs to be here to cover the one painted into the mockup crop */}
        <PlateScene variant="realm" overlay={site.hero.fromMockup ? <ChipLabel /> : undefined} />
      </motion.div>

      {/* Way back out */}
      <motion.div
        className="absolute inset-x-0 top-0 flex items-center justify-between px-[var(--gutter)] pt-[var(--gutter)]"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: cardDelay }}
      >
        <Link href="/" aria-label="The Devinci Code — home" className={cn(chipClass, "px-4 py-2")}>
          <span className="wordmark text-3xl">TDC</span>
        </Link>
        <Link
          href="/"
          className={cn(chipClass, "gap-2 px-5 py-3 text-base transition-colors hover:bg-ink hover:text-paper")}
        >
          Close <X className="h-4 w-4" aria-hidden="true" />
        </Link>
      </motion.div>

      {/* Devin, introduced from inside the scene */}
      <motion.section
        className="absolute bottom-[var(--gutter)] left-[var(--gutter)] right-[var(--gutter)] max-w-[560px] bg-paper p-6 text-ink md:p-9"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: cardDelay + 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-flag md:text-xs">
          <span>Creative technologist</span>
          <span>WebXR</span>
          <span>Educator</span>
        </p>
        <h1 className="poster text-[clamp(2.8rem,8vw,5rem)]">{site.person}</h1>
        <p className="mt-4 text-base font-medium leading-relaxed text-ink/80 md:text-lg">
          {site.intro}
        </p>
        <div className="mt-6 h-[6px] w-28 bg-flag" />
        <nav className="mt-6 flex flex-wrap gap-3" aria-label="Continue">
          <Link
            href="/about"
            className="bg-flag px-5 py-3 font-bold text-paper transition-colors hover:bg-ink"
          >
            My story
          </Link>
          <Link
            href="/work"
            className="border-2 border-ink px-5 py-[10px] font-bold transition-colors hover:bg-ink hover:text-paper"
          >
            The work
          </Link>
          <Link
            href="/work-with-me"
            className="border-2 border-ink px-5 py-[10px] font-bold transition-colors hover:bg-ink hover:text-paper"
          >
            Work with me
          </Link>
        </nav>
      </motion.section>
    </div>
  );
};

export default MeetPage;
