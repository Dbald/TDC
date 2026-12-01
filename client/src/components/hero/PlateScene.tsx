import { useEffect, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { site } from "@/content/site";
import { ART_RATIO, CLIP_SKEW, MOON_SIZE, ORBIT_KEYFRAMES, realmBox } from "./plate";

/** Pointer position across the window, eased, in the range -1..1. */
function usePointerParallax(enabled: boolean) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 40, damping: 18, mass: 0.6 });
  const py = useSpring(my, { stiffness: 40, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!enabled || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, mx, my]);

  return { px, py };
}

/** Shift a layer by `depth` percent of its own size as the pointer moves. */
function useDepth(v: MotionValue<number>, depth: number) {
  return useTransform(v, (n) => `${n * depth}%`);
}

const loop = (duration: number) => ({
  duration,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
});

/** The art itself, in art coordinates. `overlay` is positioned on the art. */
export function SceneArt({ overlay, still }: { overlay?: ReactNode; still?: boolean }) {
  const reduce = useReducedMotion() || still;
  const { px, py } = usePointerParallax(!reduce);
  const layers = site.hero.layers;

  // Depths for the flat art and for each layer
  const flatX = useDepth(px, 0.5);
  const flatY = useDepth(py, 0.5);
  const bgX = useDepth(px, 0.7);
  const bgY = useDepth(py, 0.7);
  const moonX = useDepth(px, 1.2);
  const moonY = useDepth(py, 1.2);
  const figX = useDepth(px, -1.4);
  const figY = useDepth(py, -0.8);

  if (!layers) {
    // Flat interim art: the whole plate breathes slowly as one piece, overlay
    // included, so the live chip stays exactly over the painted one.
    return (
      <motion.div className="absolute inset-0" style={{ x: flatX, y: flatY }}>
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: "55% 100%" }}
          initial={{ scale: 1.02 }}
          animate={reduce ? { scale: 1.02 } : { scale: [1.02, 1.036] }}
          transition={reduce ? { duration: 0 } : loop(7)}
        >
          <img
            src={site.hero.src}
            alt={site.hero.alt}
            className="absolute inset-0 h-full w-full object-cover"
            // The mockup crop carries a paper wedge left of the angled edge;
            // keep it clipped even when the frame itself straightens out
            style={site.hero.fromMockup ? { clipPath: CLIP_SKEW } : undefined}
            fetchPriority="high"
            draggable={false}
          />
          {overlay}
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="absolute inset-0" role="img" aria-label={site.hero.alt}>
      {/* Space plate — Earth drifts in a slow rotation */}
      <motion.div className="absolute inset-0" style={{ x: bgX, y: bgY }}>
        <motion.img
          src={layers.background}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transformOrigin: "15% 90%", scale: 1.06 }}
          animate={reduce ? undefined : { rotate: [-1.4, 1.4] }}
          transition={loop(28)}
          draggable={false}
        />
      </motion.div>

      {/* Moon on its orbit — passes behind the portrait */}
      <motion.div className="absolute inset-0" style={{ x: moonX, y: moonY }}>
        <motion.img
          src={layers.moon}
          alt=""
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ width: MOON_SIZE }}
          initial={{ left: ORBIT_KEYFRAMES.left[0], top: ORBIT_KEYFRAMES.top[0] }}
          animate={
            reduce
              ? undefined
              : { left: ORBIT_KEYFRAMES.left, top: ORBIT_KEYFRAMES.top, scale: ORBIT_KEYFRAMES.scale }
          }
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          draggable={false}
        />
      </motion.div>

      {/* Devin — breathing, a slow sway, and a little lift, on offset rhythms */}
      <motion.div className="absolute inset-0" style={{ x: figX, y: figY }}>
        <motion.img
          src={layers.portrait}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transformOrigin: "50% 100%" }}
          animate={
            reduce
              ? undefined
              : { scale: [1, 1.013], rotate: [-0.35, 0.35], y: ["0%", "-0.5%"] }
          }
          transition={{ scale: loop(4.6), rotate: loop(9.5), y: loop(6.8) }}
          draggable={false}
        />
      </motion.div>

      {overlay}
    </div>
  );
}

type PlateSceneProps = {
  variant: "inline" | "realm";
  overlay?: ReactNode;
  /** Render without motion (used for the snapshot during the expand). */
  still?: boolean;
};

/**
 * The hero scene. `inline` is the angled plate on the homepage; `realm` is
 * the same scene covering the viewport after "Meet Devin".
 */
const PlateScene = ({ variant, overlay, still }: PlateSceneProps) => {
  if (variant === "inline") {
    return (
      <div
        className="relative w-full overflow-hidden bg-deep [container-type:inline-size]"
        style={{ aspectRatio: `${ART_RATIO}`, clipPath: CLIP_SKEW }}
      >
        <SceneArt overlay={overlay} still={still} />
      </div>
    );
  }

  return <RealmStage overlay={overlay} still={still} />;
};

/** The realm: the art placed by `realmBox`, kept in step with the viewport. */
function RealmStage({ overlay, still }: { overlay?: ReactNode; still?: boolean }) {
  const [box, setBox] = useState(() => realmBox(window.innerWidth, window.innerHeight));

  useEffect(() => {
    const onResize = () => setBox(realmBox(window.innerWidth, window.innerHeight));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden bg-deep">
      <div className="absolute [container-type:inline-size]" style={box}>
        <SceneArt overlay={overlay} still={still} />
      </div>
    </div>
  );
}

export default PlateScene;
