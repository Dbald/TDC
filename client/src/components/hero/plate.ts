/**
 * Geometry of the hero plate, measured from the design mockup.
 * Everything is expressed relative to the art (1006 × 589) so the same
 * numbers drive the hero, the expand transition and the realm.
 */

export const ART_W = 1006;
export const ART_H = 589;
export const ART_RATIO = ART_W / ART_H;

/** The angled crop: left edge runs from 14.9% in at the top to the bottom corner. */
export const CLIP_SKEW = "polygon(15.4% 0%, 100% 0%, 100% 100%, 0.3% 100%)";
export const CLIP_FULL = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

/** Where the "Meet Devin" chip sits on the art (matches the painted one). */
export const CHIP = { left: "70.68%", top: "84.35%", width: "22.76%", height: "9.01%" };

/** Register-mark positions on the art (centres). */
export const MARKS = {
  plusTop: { left: "17.5%", top: "5.8%" },
  crosshair: { left: "97.2%", top: "9.2%" },
  dots: { left: "96.4%", top: "22%" },
  plusBottom: { left: "97.4%", top: "94.9%" },
};

/** Horizontal centre of Devin's face on the art, as a fraction of its width. */
const FACE_X = 0.56;

/**
 * Where the art sits once the expand fills the screen. Shared by the expand
 * transition and the About pull-back, so the pull-back starts on exactly the
 * frame the expand ends on.
 *
 * Wide screens: the art covers the viewport. Narrow portrait screens: covering
 * would zoom in ~4×, so the art fills the top 60% instead, centred on the face,
 * leaving the lower part for the introduction card.
 */
export function realmBox(vw: number, vh: number) {
  if (vw >= 768 || vw >= vh) {
    const width = Math.max(vw, vh * ART_RATIO);
    const height = width / ART_RATIO;
    return { width, height, left: (vw - width) / 2, top: (vh - height) / 2 };
  }
  const height = vh * 0.6;
  const width = height * ART_RATIO;
  // Centre on the face, but never leave a gap at either side
  const left = Math.min(0, Math.max(vw - width, vw / 2 - FACE_X * width));
  return { width, height, left, top: 0 };
}

/*
 * The moon's orbit, traced along the ring painted in the art: a tilted
 * ellipse around Devin's head. Starts where the moon sits in the art so the
 * layered version begins exactly like the flat one.
 */
// Least-squares fit to points on the ring painted in the hero art (1006 × 589 units)
const ORBIT = { cx: 300.8, cy: 202.3, rx: 708.5, ry: 87.6, tilt: (-11.61 * Math.PI) / 180 };
// Where the moon sits in the art, measured from the clean plate edit
const MOON_HOME = { x: 846, y: 151 };

function orbitPoint(t: number) {
  const { cx, cy, rx, ry, tilt } = ORBIT;
  return {
    x: cx + rx * Math.cos(t) * Math.cos(tilt) - ry * Math.sin(t) * Math.sin(tilt),
    y: cy + rx * Math.cos(t) * Math.sin(tilt) + ry * Math.sin(t) * Math.cos(tilt),
  };
}

function startAngle() {
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < 720; i++) {
    const t = (i / 720) * Math.PI * 2;
    const p = orbitPoint(t);
    const d = (p.x - MOON_HOME.x) ** 2 + (p.y - MOON_HOME.y) ** 2;
    if (d < bestD) [best, bestD] = [t, d];
  }
  return best;
}

/** Keyframes for one full orbit: position in % of the art, and a depth scale. */
export const ORBIT_KEYFRAMES = (() => {
  const t0 = startAngle();
  const steps = 72;
  const left: string[] = [];
  const top: string[] = [];
  const scale: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = t0 + (i / steps) * Math.PI * 2;
    const p = orbitPoint(t);
    left.push(`${(p.x / ART_W) * 100}%`);
    top.push(`${(p.y / ART_H) * 100}%`);
    // Nearer side of the ring (lower arc) reads slightly larger
    scale.push(0.9 + 0.12 * Math.sin(t));
  }
  return { left, top, scale };
})();

/** Moon diameter as a fraction of the art width. */
// The moon in the art is 184px across on the 1455px panel
export const MOON_SIZE = "12.6%";

/** Set just before navigating so About knows it was entered via the expand. */
export const realmEntry = { fromHero: false };

/*
 * The Meet Devin videos are 16:9. Their first frame is the hero art's full
 * width with a strip trimmed top and bottom: it starts 17px down the
 * 1455 × 852 panel and is 818px tall. These fractions map the video back onto
 * the art, so the expand can end exactly where the video begins.
 */
export const VIDEO_ASPECT = 16 / 9;
const VIDEO_ART_TOP = 17 / 852;

/** The box a 16:9 video takes when it covers the viewport. */
export function videoCoverBox(vw: number, vh: number) {
  const width = Math.max(vw, vh * VIDEO_ASPECT);
  const height = width / VIDEO_ASPECT;
  return { width, height, left: (vw - width) / 2, top: (vh - height) / 2 };
}

/** Where the hero art must sit so it lines up with the video's first frame. */
export function videoArtBox(vw: number, vh: number) {
  const v = videoCoverBox(vw, vh);
  const height = v.width / ART_RATIO;
  return { width: v.width, height, left: v.left, top: v.top - VIDEO_ART_TOP * height };
}

/**
 * Whether the video version of Meet Devin plays here: landscape-ish screens
 * only (on a tall phone a 16:9 frame would crop Devin out), and never with
 * reduced motion. Elsewhere the code pull-back runs instead.
 */
export function prefersRealmVideo(hasVideo: boolean) {
  if (!hasVideo || typeof window === "undefined") return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return !reduce && window.innerWidth >= 768 && window.innerWidth / window.innerHeight >= 1.2;
}
