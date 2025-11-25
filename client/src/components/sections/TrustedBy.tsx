import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const logos = [
  {
    name: "AWE",
    src: "https://www.awexr.com/assets/logo-6f6200febc09f5fbaa4e9d7afae1b91514b682298c7450ff133636d55cabf12f.svg",
  },
  {
    name: "Samsung Research America",
    src: "https://logodix.com/logo/66895.png",
  },
  {
    name: "NERSC / LBNL",
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764045075/nersc-footer_logo_ttjvhq.svg",
  },
  {
    name: "OUSD",
    src: "https://resources.finalsite.net/images/f_auto,q_auto/v1704927195/ousdorg/gxhjeavdhcjspl25qzhe/monologo.png",
  },
  {
    name: "Mercedes-Benz Retail Design Competition",
    src: "https://www.mbusa.com/content/dam/mb-nafta/us/Homepage/MB-star_n_2D_3Cweb.svg",
  },
  {
    name: "City of Oakland",
    src: "https://www.oaklandca.gov/files/oc-templates/00000000-0000-0000-0000-000000000000/4783e518-fcf9-4929-bbfd-7896e2ac0b30/v/172/logo-footer.svg",
  },
  // add / change as needed
];

const useResponsiveMarqueeSpeed = () => {
  const [duration, setDuration] = useState(60); // default desktop speed

  useEffect(() => {
    const updateSpeed = () => {
      if (window.innerWidth < 768) {
        setDuration(30);    // faster on mobile
      } else {
        setDuration(60);    // slower on desktop
      }
    };

    updateSpeed();
    window.addEventListener("resize", updateSpeed);

    return () => window.removeEventListener("resize", updateSpeed);
  }, []);

  return duration;
};

const TrustedBy = () => {
  // duplicate the array so the marquee loops seamlessly
  const marqueeLogos = [...logos, ...logos];
  const duration = useResponsiveMarqueeSpeed();

  return (
    <section className="py-10 md:py-14 bg-[#050505]/60 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h3 className="font-mono text-xs md:text-sm tracking-[0.3em] uppercase text-white/50">
              Trusted By
            </h3>
            <span className="text-xs text-white/40">
              Companies · Conferences · Nonprofits · Community Programs · Creative Labs
            </span>
          </div>

          <div className="relative overflow-hidden">
            <motion.div
              className="flex items-center gap-10 md:gap-16"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                repeatType: "loop",
                ease: "linear",
              }}
            >
              {marqueeLogos.map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="flex items-center justify-center h-20 md:h-14 w-20 md:w-24 flex-shrink-0"
                >
                  {/* If you don't have logo files yet, you can temporarily
                      swap this <img> for a text pill */}
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="h-full w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </motion.div>

            {/* subtle gradient fades on edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050505] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
