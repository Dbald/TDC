import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { collaborators } from "@/content/site";

const useMarqueeDuration = () => {
  const [duration, setDuration] = useState(60);

  useEffect(() => {
    const update = () => setDuration(window.innerWidth < 768 ? 30 : 60);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return duration;
};

/** Proof of who the work has been done with. */
const Collaborators = () => {
  // Doubled so the marquee can loop without a visible seam
  const marquee = [...collaborators, ...collaborators];
  const duration = useMarqueeDuration();

  return (
    <section className="py-14 md:py-20 border-y border-white/10 bg-[#050505]/60">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-white/40 text-center mb-10">
          Selected clients &amp; collaborators
        </h2>
      </div>

      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <motion.div
          className="flex w-max items-center gap-14 md:gap-20"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration, ease: "linear", repeat: Infinity }}
        >
          {marquee.map((logo, i) => (
            <img
              key={`${logo.name}-${i}`}
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              className="h-7 md:h-9 w-auto object-contain opacity-50 grayscale transition duration-300 hover:opacity-90 hover:grayscale-0"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Collaborators;
