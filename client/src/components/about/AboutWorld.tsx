import { useEffect, useMemo, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { about, site } from "@/content/site";
import { ART_RATIO, realmBox } from "@/components/hero/plate";

type Rect = { left: number; top: number; width: number; height: number };

function useViewport() {
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return vp;
}

/** Where Devin finally floats: clear of the profile panel on wide screens, above it on phones. */
function figureRect(vw: number, vh: number): Rect {
  const aspect = about.figure.aspect;
  if (vw >= 768) {
    const panelRight = Math.min(vw * 0.5, 28 + 560 + 24);
    const height = vh * 0.86;
    const width = height * aspect;
    const cx = panelRight + (vw - panelRight) / 2;
    return { width, height, left: cx - width / 2, top: (vh - height) / 2 + vh * 0.02 };
  }
  const height = vh * 0.38;
  const width = height * aspect;
  return { width, height, left: vw / 2 - width / 2, top: vh * 0.045 };
}

/** Opacity ramp over part of the progress range. */
const useRamp = (p: MotionValue<number>, from: number, to: number, a: number, b: number) =>
  useTransform(p, [from, to], [a, b], { clamp: true });

/** Soft edges on all four sides (two gradients, intersected). */
const FEATHER =
  "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent), " +
  "linear-gradient(to bottom, transparent, #000 10%, #000 85%, transparent)";

type Props = {
  /** Arrived through "Meet Devin": play the pull-back from the close-up. */
  fromHero: boolean;
};

/**
 * The world Devin floats in, and the pull-back that leads into it.
 *
 * The pull-back runs on one progress value. At 0 the full-body figure is
 * scaled so its face sits exactly on the close-up's face, at the same size; as
 * progress rises the figure shrinks toward its floating position and the
 * close-up shrinks with it, face locked to face, while cross-fading out. It
 * reads as one person and a camera pulling back.
 */
const AboutWorld = ({ fromHero }: Props) => {
  const reduce = useReducedMotion();
  const { w: vw, h: vh } = useViewport();
  const playPullBack = fromHero && !reduce;
  const p = useMotionValue(playPullBack ? 0 : 1);

  useEffect(() => {
    if (!playPullBack) return;
    const controls = animate(p, 1, { duration: 2.1, delay: 0.15, ease: [0.5, 0, 0.15, 1] });
    return () => controls.stop();
  }, [playPullBack, p]);

  const geo = useMemo(() => {
    const hf = site.hero.face;
    const ff = about.figure.face;
    const box = realmBox(vw, vh); // where the expand left the hero art
    const face0 = { x: box.left + hf.x * box.width, y: box.top + hf.y * box.height };
    const fig0W = (hf.w * box.width) / ff.w;
    const end = figureRect(vw, vh);
    const face1 = { x: end.left + ff.x * end.width, y: end.top + ff.y * end.height };

    // Ring around the floating figure, tilted like the one in the art
    // Ring around the floating figure, sized to the open space on its right so
    // it stays on screen there and runs on behind the panel to the left
    const cx = end.left + end.width / 2;
    const ring = {
      cx,
      cy: end.top + end.height * 0.3,
      rx: Math.min((vw - cx) * 0.9, end.height * 0.78),
      tilt: -11,
    };
    const ry = ring.rx * 0.2;

    // Moon orbit along the ring
    const steps = 72;
    // Start on the visible upper-right of the ring
    const t0 = -1.0;
    const left: number[] = [];
    const top: number[] = [];
    const scale: number[] = [];
    const tr = (ring.tilt * Math.PI) / 180;
    for (let i = 0; i <= steps; i++) {
      const t = t0 + (i / steps) * Math.PI * 2;
      const x = ring.rx * Math.cos(t);
      const y = ry * Math.sin(t);
      left.push(ring.cx + x * Math.cos(tr) - y * Math.sin(tr));
      top.push(ring.cy + x * Math.sin(tr) + y * Math.cos(tr));
      scale.push(0.88 + 0.14 * Math.sin(t));
    }

    // Wide screens: the horizon sits bottom-right, under the floating figure.
    // The image is mirrored there so its cut edge (the art's frame) lies
    // against the screen edge and the planet's soft limb faces the panel.
    const earth: Rect & { mirror: boolean } =
      vw >= 768
        ? (() => {
            const width = Math.max(vw * 0.66, 760);
            const height = width / about.world.earthAspect;
            return { left: vw - width, top: vh - height * 0.92, width, height, mirror: true };
          })()
        : (() => {
            const width = vw * 1.6;
            const height = width / about.world.earthAspect;
            return { left: -vw * 0.3, top: end.top + end.height * 0.62, width, height, mirror: false };
          })();

    return { fig0W, face0, face1, end, ring: { ...ring, ry }, orbit: { left, top, scale }, moonSize: end.height * 0.12, earth };
  }, [vw, vh]);

  // Figure width zooms on a log scale (reads as a dolly); the face travels with it
  const figW = useTransform(p, (v) => geo.fig0W * Math.pow(geo.end.width / geo.fig0W, v));
  const faceX = useTransform(p, (v) => geo.face0.x + (geo.face1.x - geo.face0.x) * v);
  const faceY = useTransform(p, (v) => geo.face0.y + (geo.face1.y - geo.face0.y) * v);

  const ff = about.figure.face;
  const hf = site.hero.face;
  const figLeft = useTransform([faceX, figW], ([x, w]: number[]) => x - ff.x * w);
  const figTop = useTransform([faceY, figW], ([y, w]: number[]) => y - (ff.y * w) / about.figure.aspect);
  const figH = useTransform(figW, (w) => w / about.figure.aspect);

  // The close-up (whole art, then the cut-out portrait) locked to the same face
  const artW = useTransform(figW, (w) => (ff.w * w) / hf.w);
  const artH = useTransform(artW, (w) => w / ART_RATIO);
  const artLeft = useTransform([faceX, artW], ([x, w]: number[]) => x - hf.x * w);
  const artTop = useTransform([faceY, artW], ([y, w]: number[]) => y - (hf.y * w) / ART_RATIO);

  // The art (with its own Earth) clears quickly so the two Earths barely
  // overlap; the figure is solid before the close-up's lower edge shows
  // The portrait cutout covers the full original, offset from the panel art
  const fr = site.hero.portraitFrame;
  const popW = useTransform(artW, (w) => w * fr.width);
  const popH = useTransform(artH, (h) => h * fr.height);
  const popLeft = useTransform([artLeft, artW], ([l, w]: number[]) => l + fr.left * w);
  const popTop = useTransform([artTop, artH], ([tp, h]: number[]) => tp + fr.top * h);

  const artOpacity = useRamp(p, 0, 0.12, 1, 0);
  const portraitOpacity = useRamp(p, 0.1, 0.4, 1, 0);
  const figOpacity = useRamp(p, 0.04, 0.24, 0, 1);
  const worldOpacity = useRamp(p, 0.08, 0.35, 0, 1);

  const float = reduce
    ? undefined
    : { y: ["0%", "-1.8%"], rotate: [-1.1, 1.3], x: ["0%", "0.8%"] };
  const loop = (duration: number) => ({ duration, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const });

  return (
    <div className="world-ground fixed inset-0 overflow-hidden" style={{ backgroundColor: about.world.color }}>
      {/* Space: Earth's horizon, the ring and the orbiting moon */}
      <motion.div className="absolute inset-0" style={{ opacity: worldOpacity }} aria-hidden="true">
        <motion.img
          src={about.world.earth}
          alt=""
          className="absolute max-w-none"
          style={{
            left: geo.earth.left, top: geo.earth.top, width: geo.earth.width, height: geo.earth.height,
            scaleX: geo.earth.mirror ? -1 : 1,
            // The crop's top edge is open sky: fade it so no rectangle shows
            maskImage: "linear-gradient(to bottom, transparent, #000 38%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 38%)",
          }}
          animate={reduce ? undefined : { x: [0, -12] }}
          transition={loop(26)}
          draggable={false}
        />

        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <g transform={`rotate(${geo.ring.tilt} ${geo.ring.cx} ${geo.ring.cy})`}>
            {/* A band of halftone dots, as in the art: a wide sparse row and a tight one */}
            <motion.ellipse
              cx={geo.ring.cx}
              cy={geo.ring.cy}
              rx={geo.ring.rx}
              ry={geo.ring.ry}
              fill="none"
              stroke="#f3e3c8"
              strokeOpacity={0.55}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray="0.1 9"
              animate={reduce ? undefined : { strokeDashoffset: [0, -180] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <motion.ellipse
              cx={geo.ring.cx}
              cy={geo.ring.cy}
              rx={geo.ring.rx * 0.97}
              ry={geo.ring.ry * 0.9}
              fill="none"
              stroke="#f3e3c8"
              strokeOpacity={0.8}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeDasharray="0.1 5"
              animate={reduce ? undefined : { strokeDashoffset: [0, -120] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
          </g>
        </svg>

        <motion.img
          src={about.world.moon}
          alt=""
          className="absolute max-w-none -translate-x-1/2 -translate-y-1/2"
          style={{ width: geo.moonSize, height: geo.moonSize }}
          initial={{ left: geo.orbit.left[0], top: geo.orbit.top[0] }}
          animate={reduce ? undefined : { left: geo.orbit.left, top: geo.orbit.top, scale: geo.orbit.scale }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          draggable={false}
        />
      </motion.div>

      {/* Devin, full length, floating */}
      <motion.div
        className="absolute"
        style={{ left: figLeft, top: figTop, width: figW, height: figH, opacity: figOpacity }}
      >
        <motion.img
          src={about.figure.src}
          alt={about.figure.alt}
          className="h-full w-full select-none"
          style={{ transformOrigin: "50% 45%" }}
          animate={float}
          transition={{ y: loop(3.4), rotate: loop(5.2), x: loop(4.3) }}
          draggable={false}
        />
      </motion.div>

      {/* The close-up it pulls back from: the full art, with the cut-out portrait above it */}
      {playPullBack && (
        <>
          <motion.img
            src={site.hero.src}
            alt=""
            aria-hidden="true"
            className="absolute max-w-none"
            // Feather all four edges so the shrinking rectangle never shows
            style={{
              left: artLeft, top: artTop, width: artW, height: artH, opacity: artOpacity,
              maskImage: FEATHER, WebkitMaskImage: FEATHER,
              maskComposite: "intersect", WebkitMaskComposite: "source-in",
            }}
            draggable={false}
          />
          <motion.img
            src={site.hero.portrait}
            alt=""
            aria-hidden="true"
            className="absolute max-w-none"
            // The cutout is of the full original, which extends past the panel;
            // its lower edge dissolves into the full-body figure underneath
            style={{
              left: popLeft, top: popTop, width: popW, height: popH, opacity: portraitOpacity,
              maskImage: "linear-gradient(to bottom, #000 58%, transparent 90%)",
              WebkitMaskImage: "linear-gradient(to bottom, #000 58%, transparent 90%)",
            }}
            draggable={false}
          />
        </>
      )}
    </div>
  );
};

export default AboutWorld;
