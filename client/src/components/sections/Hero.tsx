import { Link } from "wouter";
import { motion } from "framer-motion";
import Duotone from "@/components/common/Duotone";
import { Crosshair, Dots, Plus } from "@/components/common/Marks";
import { site } from "@/content/site";

const Hero = () => (
  <section id="hero" className="pt-24 md:pt-28">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        {/* Masthead */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="poster text-ink text-[clamp(3.4rem,12vw,8.25rem)]">
            The
            <br />
            Devinci
            <br />
            Code
          </h1>

          <p className="mt-7 max-w-md text-xl font-bold leading-snug text-ink md:text-2xl">
            I&rsquo;m {site.person}. I build with emerging tech and teach what I
            learn.
          </p>

          {/* Short red rule, as in the design */}
          <div className="mt-7 h-[5px] w-44 bg-flag" />
        </motion.div>

        {/* Portrait plate */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <Duotone
            src={site.portrait}
            alt={`${site.person}, creative technologist`}
            skew
            loading="eager"
            className="aspect-[4/3] w-full"
          />

          {/* Register marks, pinned inside the plate */}
          <Plus className="pointer-events-none absolute left-[11%] top-5 text-flag" />
          <Crosshair className="pointer-events-none absolute right-6 top-5 text-flag" />
          <Dots className="pointer-events-none absolute right-7 top-20 text-flag" />
          <Plus className="pointer-events-none absolute bottom-6 right-6 text-flag" />

          <Link
            href="/about"
            className="absolute bottom-6 right-16 bg-paper px-6 py-3 text-base font-bold text-ink transition-colors duration-200 hover:bg-ink hover:text-paper md:bottom-8 md:right-20"
          >
            Meet Devin
          </Link>
        </motion.div>
      </div>
    </div>

    <div className="container mx-auto mt-12 px-4 md:mt-16 md:px-6">
      <div className="h-px w-full bg-ink/25" />
    </div>
  </section>
);

export default Hero;
