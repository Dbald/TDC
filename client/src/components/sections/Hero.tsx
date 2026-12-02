import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { Crosshair, Dots, Plus } from "@/components/common/Marks";
import PlateScene from "@/components/hero/PlateScene";
import RealmExpand from "@/components/hero/RealmExpand";
import { chipClass } from "@/components/hero/Chip";
import { warmRealmVideo } from "@/components/about/AboutVideo";
import { CHIP, MARKS, realmEntry } from "@/components/hero/plate";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/*
 * Geometry is taken from the design mockup (1536×1024). Sizes use `--u`, one
 * hundredth of the viewport width (capped at 1700px), so the composition
 * scales as one piece, like the mockup itself.
 *
 *   plate      x 31.9% → 100% of the content box
 *   headline   cap top 29px below the plate top
 *   tagline    36px Noto Sans, three lines
 *   red bar    245 × 10px, bottom 12px above the plate bottom
 */

const Hero = () => {
  const [, setLocation] = useLocation();
  const reduce = useReducedMotion();
  const plateRef = useRef<HTMLDivElement>(null);
  const [expandFrom, setExpandFrom] = useState<DOMRect | null>(null);

  const enterRealm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks open a new tab as usual
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const rect = plateRef.current?.getBoundingClientRect();
    if (reduce || !rect) {
      setLocation("/about");
      return;
    }
    document.body.style.overflow = "hidden";
    realmEntry.fromHero = true;
    setExpandFrom(rect);
  };

  const overlay = (
    <>
      {/* Register marks — frame furniture, drawn over the art */}
      <>
          <Plus className="pointer-events-none absolute h-[2.4cqw] w-[2.4cqw] -translate-x-1/2 -translate-y-1/2 text-flag" style={MARKS.plusTop} />
          <Crosshair className="pointer-events-none absolute h-[4cqw] w-[4cqw] -translate-x-1/2 -translate-y-1/2 text-flag" style={MARKS.crosshair} />
          <Dots className="pointer-events-none absolute -translate-x-1/2 text-flag [&>span]:h-[0.9cqw] [&>span]:w-[0.9cqw]" style={MARKS.dots} />
          <Plus className="pointer-events-none absolute h-[2.4cqw] w-[2.4cqw] -translate-x-1/2 -translate-y-1/2 text-flag" style={MARKS.plusBottom} />
      </>

      {/* Sits exactly over the chip painted into the art */}
      <a
        href="/about"
        onClick={enterRealm}
        onPointerEnter={warmRealmVideo}
        onFocus={warmRealmVideo}
        className={cn(
          "absolute text-[2.75cqw] transition-colors duration-200 hover:bg-ink hover:text-paper",
          chipClass
        )}
        style={CHIP}
      >
        Meet Devin
      </a>
    </>
  );

  return (
    <section id="hero" className="pt-[calc(var(--gutter)+64px)] lg:pt-[calc(64px+1.63*var(--u))]">
      <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
        <div className="grid gap-[6vw] lg:grid-cols-[31.9%_68.1%] lg:gap-0">
          {/* Masthead */}
          <motion.div
            // Pushed off the page by the panel's edge when Meet Devin opens
            data-push="side"
            className="relative z-10 flex flex-col justify-between lg:pb-[calc(0.78*var(--u))] lg:pt-[calc(1.89*var(--u))]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="poster w-max whitespace-nowrap text-ink text-[26vw] lg:text-[calc(10.8*var(--u))]">
              The
              <br />
              Devinci
              <br />
              Code
            </h1>

            <div className="mt-[5vw] lg:mt-0">
              <p className="max-w-[12.9em] font-tagline font-semibold leading-[1.1] text-ink text-[5.8vw] lg:text-[calc(2.34*var(--u))]">
                I&rsquo;m {site.person}. I build with emerging tech and teach
                what I learn.
              </p>
              <div className="mt-[4vw] h-[max(5px,calc(0.65*var(--u)))] w-[40vw] bg-flag lg:mt-[calc(1.43*var(--u))] lg:w-[calc(15.95*var(--u))]" />
            </div>
          </motion.div>

          {/* Portrait plate */}
          <motion.div
            ref={plateRef}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: expandFrom ? 0 : 1, y: 0 }}
            transition={{ duration: expandFrom ? 0.01 : 0.7, delay: expandFrom ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <PlateScene overlay={overlay} />
          </motion.div>
        </div>

        {/* Ink rule closing the masthead, 17px below the plate */}
        <div data-push="down" className="mt-[6vw] h-[2px] w-full bg-ink lg:mt-[calc(1.1*var(--u))]" />
      </div>

      {expandFrom && (
        <RealmExpand from={expandFrom} onDone={() => setLocation("/about")} />
      )}
    </section>
  );
};

export default Hero;
