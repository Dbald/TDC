import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { about } from "@/content/site";
import { prefersRealmVideo } from "@/components/hero/plate";

type Props = {
  /** Arrived through "Meet Devin": play the transition first. */
  fromHero: boolean;
};

/**
 * About on landscape screens: Devin floating in the world, as video.
 *
 * Arriving through Meet Devin, the transition video plays from the hero art
 * (the frame the expand ends on) to Devin floating full length. The idle loop
 * sits underneath, loaded and paused on that same frame, and takes over when
 * the transition ends, so the hand-off has no visible cut. Arriving any other
 * way, the idle loop simply fades in.
 *
 * If a video can't play (autoplay blocked, slow network), the posters carry
 * the scene: the transition gives up after a few seconds and hands over.
 */
const AboutVideo = ({ fromHero }: Props) => {
  const v = about.video!;
  const idleRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<"transition" | "idle">(fromHero ? "transition" : "idle");
  // The video's first frame is a touch softer and warmer than the art, so the
  // real art (the frame the expand ended on) sits on top and fades out once
  // the video is actually moving
  const [playing, setPlaying] = useState(false);
  // The transition stays mounted while it fades out over the idle loop
  const [transitionGone, setTransitionGone] = useState(!fromHero);

  // Start the idle loop the moment it takes over
  useEffect(() => {
    if (phase !== "idle") return;
    idleRef.current?.play().catch(() => {
      /* poster remains: the scene still reads, just without motion */
    });
  }, [phase]);

  const toIdle = () => setPhase("idle");

  // Safety net: if the transition hasn't started playing soon, move on
  useEffect(() => {
    if (phase !== "transition") return;
    const t = window.setTimeout(toIdle, 9000);
    return () => window.clearTimeout(t);
  }, [phase]);

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ backgroundColor: about.world.color }}>
      <motion.video
        ref={idleRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={v.idle}
        poster={v.endPoster}
        muted
        loop
        playsInline
        preload="auto"
        initial={{ opacity: fromHero ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        aria-label={about.figure.alt}
      />

      {!transitionGone && (
        <motion.video
          className="absolute inset-0 h-full w-full object-cover"
          src={v.transition}
          muted
          autoPlay
          playsInline
          preload="auto"
          onPlaying={() => setPlaying(true)}
          onEnded={toIdle}
          onError={toIdle}
          animate={{ opacity: phase === "transition" ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          onAnimationComplete={() => phase === "idle" && setTransitionGone(true)}
          aria-hidden="true"
        />
      )}

      {fromHero && (
        <motion.img
          src={v.startPoster}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 1 }}
          animate={{ opacity: playing || phase === "idle" ? 0 : 1 }}
          transition={{ duration: 0.35 }}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default AboutVideo;

/** Start fetching the transition early (e.g. on hover over Meet Devin). */
export function warmRealmVideo() {
  const v = about.video;
  // Only where the video will actually play: never spend a phone's data on it
  if (!v || typeof document === "undefined" || !prefersRealmVideo(true)) return;
  if (document.querySelector(`link[data-warm="${v.transition}"]`)) return;
  for (const href of [v.startPoster, v.transition]) {
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = href;
    link.dataset.warm = v.transition;
    document.head.appendChild(link);
  }
}
