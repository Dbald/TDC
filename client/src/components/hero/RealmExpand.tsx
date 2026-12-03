import { useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { animate, cubicBezier, motion, useMotionValue } from "framer-motion";
import { PopOut, SceneArt } from "./PlateScene";
import { site } from "@/content/site";
import { realmBox } from "./plate";
import { feedback, feedbackAt, routeSound } from "@/lib/feedback";

/*
 * "Meet Devin" — Devin pushes the page out of his way.
 *
 *   1. side  the panel's angled left edge shoves the paper column (THE
 *            DEVINCI CODE, the tagline) off the left of the screen, and
 *            straightens as it goes; Devin leans into it
 *   2. down  he dips, and the bottom edge drives everything below the panel
 *            down off the screen
 *   3. up    he springs up, and the top edge drives the header off the top
 *
 * Each piece of the page moves with the edge that touches it, so it reads as
 * being pushed rather than covered. The panel ends on exactly the frame the
 * About page starts on, so the route change is invisible.
 */

const DURATION = 2.0;
const PHASE = { side: [0, 0.42], down: [0.36, 0.7], up: [0.64, 1] } as const;
const push = cubicBezier(0.6, -0.12, 0.2, 1); // a small wind-up, then a shove
const settle = cubicBezier(0.45, 0, 0.25, 1);

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const sub = (p: number, [a, b]: readonly [number, number]) => clamp01((p - a) / (b - a));
const bump = (t: number) => Math.sin(Math.PI * t); // 0 → 1 → 0 across a phase
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** The angled crop, flattened by `k` (1 = as on the page, 0 = square). */
const skew = (k: number) => `polygon(${15.4 * k}% 0%, 100% 0%, 100% 100%, ${0.3 * k}% 100%)`;

type Pushed = { el: HTMLElement; dir: "left" | "down" | "up" };

/** Everything the panel pushes out of the way, with the direction it goes. */
function collectPushed(from: DOMRect): Pushed[] {
  const out: Pushed[] = [];
  const header = document.querySelector<HTMLElement>("header");
  if (header) out.push({ el: header, dir: "up" });
  for (const el of document.querySelectorAll<HTMLElement>("[data-push]")) {
    const kind = el.dataset.push;
    if (kind === "down") out.push({ el, dir: "down" });
    else if (kind === "side") {
      // Beside the panel on wide screens; above it when the layout stacks
      out.push({ el, dir: el.getBoundingClientRect().bottom <= from.top + 4 ? "up" : "left" });
    }
  }
  for (const el of document.querySelectorAll<HTMLElement>("#hero ~ *, footer")) out.push({ el, dir: "down" });
  return out;
}

const RealmExpand = ({ from, onDone }: { from: DOMRect; onDone: () => void }) => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  // End exactly where About begins
  const end = useMemo(() => realmBox(vw, vh), [vw, vh]);

  // Frame (the visible window onto Devin's world), in viewport px
  const fL = useMotionValue(from.left);
  const fT = useMotionValue(from.top);
  const fW = useMotionValue(from.width);
  const fH = useMotionValue(from.height);
  const clip = useMotionValue(skew(1));
  // Art, relative to the frame; and the pop-out layer, in viewport px
  const aL = useMotionValue(0);
  const aT = useMotionValue(0);
  const aW = useMotionValue(from.width);
  const aH = useMotionValue(from.height);
  const pL = useMotionValue(from.left);
  const pT = useMotionValue(from.top);
  const popClip = useMotionValue("none");
  // Devin's own push
  const lean = useMotionValue(0);
  const nudgeX = useMotionValue("0%");
  const nudgeY = useMotionValue("0%");

  useEffect(() => {
    const pushed = collectPushed(from);

    // Sound: one long push, and a thud as each edge lands
    feedback("whoosh");
    routeSound.quietNext = true; // About brings its own arrival sound
    const cancelThuds = [PHASE.side, PHASE.down, PHASE.up].map(([, end]) =>
      feedbackAt("thud", end * DURATION - 0.04)
    );
    const F = { l: from.left, t: from.top, r: from.right, b: from.bottom };

    const controls = animate(0, 1, {
      duration: DURATION,
      ease: "linear",
      onUpdate: (p) => {
        const s = push(sub(p, PHASE.side));
        const d = push(sub(p, PHASE.down));
        const u = push(sub(p, PHASE.up));

        // The four edges, each driven by its own phase
        const L = lerp(F.l, 0, s);
        const R = lerp(F.r, vw, s);
        const B = lerp(F.b, vh, d);
        const T = lerp(F.t, 0, u);
        fL.set(L);
        fT.set(T);
        fW.set(R - L);
        fH.set(B - T);
        clip.set(skew(1 - s));

        // The world grows only as the frame opens (see the cover step below),
        // easing onto the final framing over the second half
        const g = settle(sub(p, [0.5, 1]));
        let artL = lerp(F.l, end.left, g);
        let artT = lerp(F.t, end.top, g);
        let artW = lerp(from.width, end.width, g);
        let artH = lerp(from.height, end.height, g);
        // Wherever the edges have got ahead of it: grow the world (around
        // Devin's face) only as much as the frame's size needs, never past the
        // final framing, then slide it so it fills the frame. On a tall phone
        // the final framing deliberately doesn't fill the screen; there it
        // stays pinned to the top, as the About page starts.
        const fx = site.hero.face.x;
        const fy = site.hero.face.y;
        const ax = artL + fx * artW;
        const ay = artT + fy * artH;
        const k = Math.min(
          Math.max(1, (R - L) / artW, (B - T) / artH),
          Math.max(1, end.width / artW)
        );
        artW *= k;
        artH *= k;
        artL = Math.min(L, Math.max(R - artW, ax - fx * artW));
        artT = Math.min(T, Math.max(B - artH, ay - fy * artH));
        aL.set(artL - L);
        aT.set(artT - T);
        aW.set(artW);
        aH.set(artH);
        pL.set(artL);
        pT.set(artT);
        // Devin may rise above the frame, but never shows below or beside it
        popClip.set(`inset(0px ${vw - R}px ${vh - B}px ${L}px)`);

        // His body: lean into the side push, dip for the down push, spring up
        const bs = bump(sub(p, PHASE.side));
        const bd = bump(sub(p, PHASE.down));
        const bu = bump(sub(p, PHASE.up));
        lean.set(-3.5 * bs);
        nudgeX.set(`${-1.6 * bs}%`);
        nudgeY.set(`${2.6 * bd - 3.4 * bu}%`);

        // The page, pushed by the edges that touch it
        for (const { el, dir } of pushed) {
          el.style.transform =
            dir === "left"
              ? `translate3d(${L - F.l}px,0,0) rotate(${-2 * s}deg)`
              : dir === "down"
                ? `translate3d(0,${B - F.b}px,0)`
                : `translate3d(0,${T - F.t}px,0)`;
        }
      },
      onComplete: onDone,
    });

    return () => {
      controls.stop();
      cancelThuds.forEach((c) => c());
      // The header and footer outlive the homepage: put them back
      for (const { el } of pushed) el.style.transform = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(
    <>
      <motion.div
        className="fixed z-[70] overflow-hidden bg-deep"
        style={{ left: fL, top: fT, width: fW, height: fH, clipPath: clip }}
        aria-hidden="true"
      >
        <motion.div
          className="absolute [container-type:inline-size]"
          style={{ left: aL, top: aT, width: aW, height: aH }}
        >
          <SceneArt still />
        </motion.div>
      </motion.div>

      {/* Devin on his own layer, doing the pushing */}
      <motion.div className="fixed inset-0 z-[71]" style={{ clipPath: popClip }} aria-hidden="true">
        <motion.div
          className="absolute [container-type:inline-size]"
          style={{ left: pL, top: pT, width: aW, height: aH }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ rotate: lean, x: nudgeX, y: nudgeY, transformOrigin: "55% 100%" }}
          >
            <PopOut />
          </motion.div>
        </motion.div>
      </motion.div>
    </>,
    document.body
  );
};

export default RealmExpand;
