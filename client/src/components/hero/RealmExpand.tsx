import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { PopOut, SceneArt } from "./PlateScene";
import { about } from "@/content/site";
import { CLIP_FULL, CLIP_SKEW, prefersRealmVideo, realmBox, videoArtBox } from "./plate";

const EASE = [0.65, 0, 0.35, 1] as const;
const DURATION = 0.95;

/**
 * "Meet Devin": the plate grows out of its place on the page until it fills
 * the screen, its angled edge straightening as it goes. It ends on exactly
 * the frame the realm page starts on, so the route change is invisible.
 */
const RealmExpand = ({ from, onDone }: { from: DOMRect; onDone: () => void }) => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  // End exactly where the next view begins: the video's first frame on
  // landscape screens, the code pull-back's first frame elsewhere
  const end = prefersRealmVideo(!!about.video) ? videoArtBox(vw, vh) : realmBox(vw, vh);
  const transition = { duration: DURATION, ease: EASE };

  return createPortal(
    <>
    <motion.div
      className="fixed z-[70] overflow-hidden bg-deep"
      initial={{ left: from.left, top: from.top, width: from.width, height: from.height, clipPath: CLIP_SKEW }}
      animate={{ left: 0, top: 0, width: vw, height: vh, clipPath: CLIP_FULL }}
      transition={transition}
      onAnimationComplete={onDone}
      aria-hidden="true"
    >
      <motion.div
        className="absolute [container-type:inline-size]"
        initial={{ left: 0, top: 0, width: from.width, height: from.height }}
        animate={{ left: end.left, top: end.top, width: end.width, height: end.height }}
        transition={transition}
      >
        <SceneArt still />
      </motion.div>
    </motion.div>
    {/* Devin's head keeps breaking out of the top of the frame as it grows */}
    <motion.div
      className="fixed z-[71] [container-type:inline-size]"
      initial={{ left: from.left, top: from.top, width: from.width, height: from.height }}
      animate={{ left: end.left, top: end.top, width: end.width, height: end.height }}
      transition={transition}
      aria-hidden="true"
    >
      <PopOut />
    </motion.div>
    </>,
    document.body
  );
};

export default RealmExpand;
