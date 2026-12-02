import { useEffect, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { site } from "@/content/site";
import { ART_RATIO, CLIP_SKEW, MOON_SIZE, ORBIT_KEYFRAMES } from "./plate";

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

/**
 * The slow breathing scale, as one shared value: the panel art and the
 * pop-out portrait both read it, so they stay registered pixel for pixel.
 * Still (the expand snapshot) holds at exactly 1.
 */
function useBreath(still: boolean, reduce: boolean) {
  const scale = useMotionValue(still ? 1 : 1.02);
  useEffect(() => {
    if (still || reduce) {
      scale.set(still ? 1 : 1.02);
      return;
    }
    const controls = animate(scale, [1.02, 1.036], {
      duration: 7,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [still, reduce, scale]);
  return scale;
}

const loop = (duration: number) => ({
  duration,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
});

/** Breathing pivots near the base of the portrait, so the head moves most. */
const BREATH_ORIGIN = "55% 100%";

type ArtProps = {
  still?: boolean;
  /** Shared motion from the parent, so sibling layers move as one. */
  motionValues?: { x: MotionValue<string>; y: MotionValue<string>; scale: MotionValue<number> };
};

/** The panel art, in art coordinates (fills its box). */
export function SceneArt({ still, motionValues }: ArtProps) {
  const reduce = useReducedMotion() || !!still;
  const own = useOwnMotion(!!still);
  const mv = motionValues ?? own;
  const layers = site.hero.layers;

  const { px, py } = usePointerParallax(!reduce && !!layers);
  const bgX = useDepth(px, 0.7);
  const bgY = useDepth(py, 0.7);
  const moonX = useDepth(px, 1.2);
  const moonY = useDepth(py, 1.2);
  const figX = useDepth(px, -1.4);
  const figY = useDepth(py, -0.8);

  if (!layers) {
    return (
      <motion.div className="absolute inset-0" style={{ x: mv.x, y: mv.y }}>
        <motion.img
          src={site.hero.src}
          alt={site.hero.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ scale: mv.scale, transformOrigin: BREATH_ORIGIN }}
          fetchPriority="high"
          draggable={false}
        />
      </motion.div>
    );
  }

  return (
    <div className="absolute inset-0" role="img" aria-label={site.hero.alt}>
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
      <motion.div className="absolute inset-0" style={{ x: moonX, y: moonY }}>
        <motion.img
          src={layers.moon}
          alt=""
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ width: MOON_SIZE }}
          initial={{ left: ORBIT_KEYFRAMES.left[0], top: ORBIT_KEYFRAMES.top[0] }}
          animate={reduce ? undefined : { left: ORBIT_KEYFRAMES.left, top: ORBIT_KEYFRAMES.top, scale: ORBIT_KEYFRAMES.scale }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          draggable={false}
        />
      </motion.div>
      <motion.div className="absolute inset-0" style={{ x: figX, y: figY }}>
        <motion.img
          src={layers.portrait}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transformOrigin: "50% 100%" }}
          animate={reduce ? undefined : { scale: [1, 1.013], rotate: [-0.35, 0.35], y: ["0%", "-0.5%"] }}
          transition={{ scale: loop(4.6), rotate: loop(9.5), y: loop(6.8) }}
          draggable={false}
        />
      </motion.div>
    </div>
  );
}

/** Pointer parallax + breathing for one scene, shared by its layers. */
function useOwnMotion(still: boolean) {
  const reduce = useReducedMotion() || still;
  const { px, py } = usePointerParallax(!reduce);
  const x = useDepth(px, 0.5);
  const y = useDepth(py, 0.5);
  const scale = useBreath(still, !!useReducedMotion());
  return { x, y, scale };
}

/** Where the full-original cutout sits, in % of the panel box. */
const FRAME = site.hero.portraitFrame;
export const POPOUT_STYLE = {
  left: `${FRAME.left * 100}%`,
  top: `${FRAME.top * 100}%`,
  width: `${FRAME.width * 100}%`,
  height: `${FRAME.height * 100}%`,
};

/**
 * Devin on his own layer above the panel: registered exactly over the
 * portrait in the art, clipped at the panel's bottom edge only, so his head
 * rises out through the top of the frame.
 */
export function PopOut({ motionValues }: { motionValues?: ArtProps["motionValues"] }) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      // Unbounded above and to the sides; cut at the panel's bottom edge
      style={{ clipPath: "polygon(-50% -50%, 150% -50%, 150% 100%, -50% 100%)" }}
      aria-hidden="true"
    >
      <motion.div className="absolute inset-0" style={motionValues ? { x: motionValues.x, y: motionValues.y } : undefined}>
        <motion.div
          className="absolute inset-0"
          style={motionValues ? { scale: motionValues.scale, transformOrigin: BREATH_ORIGIN } : undefined}
        >
          <img src={site.hero.portrait} alt="" className="absolute max-w-none" style={POPOUT_STYLE} draggable={false} />
        </motion.div>
      </motion.div>
    </div>
  );
}

type PlateSceneProps = {
  /** Chip and register marks, positioned on the panel. */
  overlay?: ReactNode;
};

/**
 * The hero scene on the homepage: the angled panel, Devin breaking out of its
 * top edge, and the chip and marks above both.
 */
const PlateScene = ({ overlay }: PlateSceneProps) => {
  const mv = useOwnMotion(false);
  const layered = !!site.hero.layers;

  return (
    <div className="relative w-full [container-type:inline-size]" style={{ aspectRatio: `${ART_RATIO}` }}>
      <div className="absolute inset-0 overflow-hidden bg-deep" style={{ clipPath: CLIP_SKEW }}>
        <SceneArt motionValues={mv} />
      </div>
      {!layered && <PopOut motionValues={mv} />}
      {overlay}
    </div>
  );
};

export default PlateScene;
