import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const slides = [
  {
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764038523/View_recent_photos.jpeg_lnmda0.png",
    alt: "Devin speaking at AWE 2025",
    label: "Panel · WebXR & Immersive Tech"
  },
  {
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1747902191/IMG_7440_gveltg.jpg",
    alt: "Devin leading an immersive workshop",
    label: "Workshop · Immersive UX Design"
  },
  {
    src: "https://res.cloudinary.com/dmcv3bbe0/image/upload/v1764037636/me_teaching_jvzwlb.jpg",
    alt: "Devin helping students",
    label: "Workshop · WebXR for Beginners"
  }
  // add more slides as you get more photos
];

const SLIDE_INTERVAL = 6000; // 6 seconds

const Speaking = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="speaking" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT: TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="font-mono text-[#ffde59] mb-4 tracking-wider">
              Speaking & Workshops
            </h4>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Sharing Knowledge &{" "}
              <span className="gradient-text">Inspiration</span>
            </h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              I bring my expertise in WebXR, immersive technology, and creative
              coding to conferences, educational institutions, and corporate
              events worldwide.
            </p>

            <div className="space-y-6 mb-8">
              <motion.div
                className="bg-white/5 p-6 rounded-lg hover:bg-white/10 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="font-heading text-xl font-bold mb-2">
                  Future of WebXR
                </h3>
                <p className="text-white/70 mb-3">
                  An exploration of emerging trends and technologies in the
                  WebXR space and how they will shape the future of the web.
                </p>
                <span className="text-sm font-mono text-[#00FFFF]">
                  60-90 minutes · Interactive Demo
                </span>
              </motion.div>

              <motion.div
                className="bg-white/5 p-6 rounded-lg hover:bg-white/10 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="font-heading text-xl font-bold mb-2">
                  Immersive UX Design
                </h3>
                <p className="text-white/70 mb-3">
                  Key principles and patterns for designing compelling user
                  experiences in AR, VR, and mixed reality environments.
                </p>
                <span className="text-sm font-mono text-[#39FF14]">
                  Half-day Workshop · Hands-on
                </span>
              </motion.div>

              <motion.div
                className="bg-white/5 p-6 rounded-lg hover:bg-white/10 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3 className="font-heading text-xl font-bold mb-2">
                  WebXR for Beginners
                </h3>
                <p className="text-white/70 mb-3">
                  A practical introduction to WebXR development, covering the
                  fundamentals of creating browser-based AR and VR experiences.
                </p>
                <span className="text-sm font-mono text-[#B026FF]">
                  Full-day Workshop · Coding
                </span>
              </motion.div>
            </div>

            <Button
              onClick={() => scrollToSection("contact")}
              className="inline-flex justify-center items-center bg-[#ffde59] text-black font-heading font-medium px-8 py-6 rounded-md hover:bg-[#ffde59]/90 transition-all duration-300"
            >
              Book Devin for Your Event
            </Button>
          </motion.div>

          {/* RIGHT: SLIDESHOW */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
              {slides.map((slide, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: index === currentSlide ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
                </motion.div>
              ))}
            </div>

            {/* Slide label + dots */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3">
              <div className="inline-flex max-w-max bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <span className="text-xs font-mono uppercase tracking-wide text-white/80">
                  {slides[currentSlide].label}
                </span>
              </div>

              <div className="flex gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? "w-6 bg-[#ffde59]"
                        : "w-2 bg-white/40"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Speaking;
