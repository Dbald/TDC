import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import HeroCanvas from "@/components/canvas/HeroCanvas";
import { site } from "@/content/site";

const Hero = () => (
  <section
    id="hero"
    className="min-h-screen flex items-center pt-24 relative overflow-hidden"
  >
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <HeroCanvas />
    </div>

    {/* Keeps the headline legible over whatever the canvas is doing */}
    <div
      className="absolute inset-0 z-[1] bg-gradient-to-b from-black/70 via-black/40 to-black"
      aria-hidden="true"
    />

    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <motion.div
        className="max-w-4xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow mb-6">
          Creative Technologist · WebXR · Spatial Computing
        </p>

        {/* The site's core claim, stated before anything else */}
        <h1 className="display text-4xl sm:text-5xl md:text-7xl mb-8">
          I build immersive technology
          <br className="hidden sm:block" />{" "}
          <span className="gradient-text">and explain what comes next.</span>
        </h1>

        <p className="text-lg md:text-2xl text-white/85 mb-6 leading-relaxed max-w-3xl">
          {site.intro}
        </p>

        <p className="text-base md:text-lg text-white/55 mb-10 leading-relaxed max-w-2xl">
          {site.brandNote}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/work"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#ffde59] px-7 py-3.5 font-heading font-semibold text-black transition-all duration-300 hover:bg-[#ffe98a]"
          >
            See the work
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/work-with-me"
            className="inline-flex items-center justify-center rounded-lg border border-white/25 px-7 py-3.5 font-heading font-semibold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/5"
          >
            Work with me
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
