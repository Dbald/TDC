import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { about, site } from "@/content/site";
import { realmBox } from "@/components/hero/plate";

function useViewport() {
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return vp;
}

type Props = {
  /** Arrived through "Meet Devin": start on the frame the push ended on. */
  fromHero: boolean;
};

/**
 * The world Devin's characters stand in.
 *
 * Arriving through Meet Devin, the hero art sits exactly where the push left
 * it (`realmBox`) and dissolves, pushing in slightly, to reveal the world; the
 * character select loads in as it clears. Arriving any other way, the world
 * fades in.
 */
const AboutWorld = ({ fromHero }: Props) => {
  const reduce = useReducedMotion();
  const { w: vw } = useViewport();
  const [box] = useState(() => realmBox(window.innerWidth, window.innerHeight));
  const [handoff, setHandoff] = useState(fromHero);
  const fr = site.hero.portraitFrame;

  const loop = (duration: number) => ({ duration, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const });

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ backgroundColor: about.world.color }}>
      {/* The world: one plate, drifting very slowly so the scene never sits dead still */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: fromHero ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        aria-hidden="true"
      >
        <motion.img
          src={about.world.plate}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          // Phones: keep Earth (lower left of the plate) in view
          style={{ objectPosition: vw >= 768 ? "50% 50%" : "22% 70%" }}
          initial={{ scale: 1.04 }}
          animate={reduce ? undefined : { scale: [1.04, 1.09], x: ["0%", "-1.2%"] }}
          transition={loop(30)}
          draggable={false}
        />
      </motion.div>

      {/* The frame the push ended on, with Devin's pop-out, dissolving away */}
      {handoff && (
        <motion.div
          className="pointer-events-none absolute"
          style={{ left: box.left, top: box.top, width: box.width, height: box.height, transformOrigin: "50% 40%" }}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.4, 0, 0.2, 1] }}
          onAnimationComplete={() => setHandoff(false)}
          aria-hidden="true"
        >
          <img src={site.hero.src} alt="" className="absolute inset-0 h-full w-full max-w-none" draggable={false} />
          <img
            src={site.hero.portrait}
            alt=""
            className="absolute max-w-none"
            style={{
              left: `${fr.left * 100}%`,
              top: `${fr.top * 100}%`,
              width: `${fr.width * 100}%`,
              height: `${fr.height * 100}%`,
            }}
            draggable={false}
          />
        </motion.div>
      )}
    </div>
  );
};

export default AboutWorld;
