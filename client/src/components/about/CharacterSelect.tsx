import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { about } from "@/content/site";
import { cn } from "@/lib/utils";
import { feedback } from "@/lib/feedback";

export type Area = { left: number; top: number; width: number; height: number };

/** The stage to the right of the profile panel (wide screens) or above it (phones). */
export function selectArea(vw: number, vh: number): Area {
  if (vw >= 768) {
    const panelRight = Math.min(vw * 0.5, 28 + 560 + 24);
    const top = vh * 0.07;
    return { left: panelRight, top, width: vw - panelRight, height: vh - top - 20 };
  }
  // Phones: between the top controls and the profile panel (max 56dvh tall)
  const top = vh * 0.035;
  return { left: 0, top, width: vw, height: vh * 0.44 - 16 - top - 6 };
}

const BAR = 64; // height of the selector bar under the figure

type Props = {
  area: Area;
  /** Seconds before the first Devin loads in. */
  delay: number;
};

/**
 * "Switch Devins": a character select. The visitor flips between illustrated
 * Devins in different outfits with the arrows, a swipe, or ← / →. The first
 * one loads in with a scan-line reveal, like a game spawning a character.
 */
const CharacterSelect = ({ area, delay }: Props) => {
  const devins = about.devins;
  const reduce = !!useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [ready, setReady] = useState(delay <= 0);

  useEffect(() => {
    if (delay <= 0) return;
    const t = window.setTimeout(() => setReady(true), delay * 1000);
    return () => window.clearTimeout(t);
  }, [delay]);

  // Have every look in memory so a switch never waits on the network
  useEffect(() => {
    for (const d of devins) {
      const img = new Image();
      img.src = d.src;
    }
  }, [devins]);

  // He loads in with a scan and a little "ready" chime
  useEffect(() => {
    if (ready) feedback("spawn");
  }, [ready]);

  const go = useCallback(
    (step: number) => {
      feedback("swap");
      setDir(step);
      setIndex((i) => (i + step + devins.length) % devins.length);
    },
    [devins.length]
  );

  // ← / → anywhere on the page, except where arrows already mean something
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const t = e.target as HTMLElement | null;
      if (t?.closest('[role="tablist"], input, textarea, select, [contenteditable="true"]')) return;
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Swipe on the figure
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
  };

  // A little tilt toward the pointer, so the card feels like an object
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), { stiffness: 60, damping: 14 });
  const rotX = useSpring(useTransform(my, [-1, 1], [4, -4]), { stiffness: 60, damping: 14 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  const current = devins[index];
  const figH = area.height - BAR;

  return (
    <section
      aria-label="Choose a Devin"
      className="absolute"
      style={{ left: area.left, top: area.top, width: area.width, height: area.height }}
    >
      {/* The figure */}
      <div
        className="absolute inset-x-0 top-0 touch-pan-y select-none [perspective:1200px]"
        style={{ height: figH }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {ready && (
          <motion.div
            className="relative h-full w-full"
            style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
            // The first load: a scan line sweeps up and reveals him
            initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 0.75, ease: [0.3, 0, 0.2, 1] }}
          >
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.img
                key={current.id}
                src={current.src}
                alt={current.alt}
                draggable={false}
                custom={dir}
                className="absolute inset-0 m-auto h-full w-full object-contain object-bottom"
                variants={{
                  enter: (d: number) => ({ x: `${d * 18}%`, opacity: 0, scale: 0.94, filter: "blur(8px)" }),
                  center: { x: "0%", opacity: 1, scale: 1, filter: "blur(0px)" },
                  exit: (d: number) => ({ x: `${d * -18}%`, opacity: 0, scale: 0.94, filter: "blur(8px)" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={reduce ? { duration: 0 } : { duration: 0.38, ease: [0.3, 0, 0.2, 1] }}
              />
            </AnimatePresence>

            {/* Gentle float, as if weightless */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[30%] bottom-0 h-3 rounded-[50%] bg-black/35 blur-md"
              animate={reduce ? undefined : { scaleX: [1, 0.86], opacity: [0.55, 0.35] }}
              transition={{ duration: 3.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            />
          </motion.div>
        )}

        {ready && !reduce && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[18%] h-[3px] bg-paper shadow-[0_0_18px_4px_rgba(248,224,200,0.7)]"
            initial={{ bottom: "0%", opacity: 1 }}
            animate={{ bottom: "100%", opacity: [1, 1, 0] }}
            transition={{ duration: 0.75, ease: [0.3, 0, 0.2, 1] }}
          />
        )}
      </div>

      {/* The selector bar */}
      <motion.div
        className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3"
        style={{ height: BAR }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
        transition={{ duration: 0.5, delay: ready ? 0.45 : 0 }}
      >
        <button
          data-sfx="none"
          onClick={() => go(-1)}
          aria-label="Previous look"
          className="flex h-11 w-11 shrink-0 items-center justify-center bg-paper text-ink transition-colors hover:bg-flag hover:text-paper"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="min-w-0 bg-paper px-4 py-1.5 text-center text-ink md:min-w-[260px]">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-flag">
            Select character · {index + 1}/{devins.length}
          </p>
          <p className="poster truncate text-[22px] md:text-[26px]" aria-live="polite">
            {current.name}
          </p>
        </div>

        <button
          data-sfx="none"
          onClick={() => go(1)}
          aria-label="Next look"
          className="flex h-11 w-11 shrink-0 items-center justify-center bg-paper text-ink transition-colors hover:bg-flag hover:text-paper"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </motion.div>

      {/* Which one is showing */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-3 flex justify-center gap-1.5" aria-hidden="true">
        {devins.map((d, i) => (
          <span key={d.id} className={cn("h-1 w-5 transition-colors", i === index ? "bg-flag" : "bg-paper/40")} />
        ))}
      </div>
    </section>
  );
};

export default CharacterSelect;
