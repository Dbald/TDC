import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { about } from "@/content/site";
import { prefersRealmVideo } from "@/components/hero/plate";

type Props = {
  /** Arrived through "Meet Devin": play the transition first. */
  fromHero: boolean;
};

/**
 * About on landscape screens. Arriving through Meet Devin, the transition
 * video plays from the hero art (the frame the push ends on) to Devin
 * floating full length; then it dissolves into the world, where the character
 * select loads him in. Arriving any other way, the world simply fades in.
 *
 * The real art sits over the video's first frame and fades once the video is
 * moving: the video starts a touch softer and warmer than the art.
 */
const AboutVideo = ({ fromHero }: Props) => {
  const v = about.video!;
  const [phase, setPhase] = useState<"transition" | "done">(fromHero ? "transition" : "done");
  const [playing, setPlaying] = useState(false);
  const done = () => setPhase("done");

  // Safety net: if the transition never gets going, move on
  useEffect(() => {
    if (phase !== "transition") return;
    const t = window.setTimeout(done, 9000);
    return () => window.clearTimeout(t);
  }, [phase]);

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ backgroundColor: about.world.color }}>
      <motion.img
        src={about.world.plate}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ opacity: fromHero ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        draggable={false}
      />

      {fromHero && (
        <motion.video
          className="absolute inset-0 h-full w-full object-cover"
          src={v.transition}
          muted
          autoPlay
          playsInline
          preload="auto"
          onPlaying={() => setPlaying(true)}
          onEnded={done}
          onError={done}
          animate={{ opacity: phase === "transition" ? 1 : 0 }}
          // A slow dissolve: photo-Devin fades as the character loads in
          transition={{ duration: 0.7 }}
          aria-hidden="true"
        />
      )}

      {fromHero && (
        <motion.img
          src={v.startPoster}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 1 }}
          animate={{ opacity: playing || phase === "done" ? 0 : 1 }}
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
