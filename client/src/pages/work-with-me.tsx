import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus as PlusIcon } from "lucide-react";
import Seo from "@/components/common/Seo";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import ContactForm from "@/components/common/ContactForm";
import { Crosshair, Dots } from "@/components/common/Marks";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { feedback } from "@/lib/feedback";
import { cn } from "@/lib/utils";

const WorkWithMePage = () => {
  // One service open at a time; the first starts open so the list reads as expandable
  // A link like /work-with-me#workshops opens that service instead
  const [open, setOpen] = useState<string | null>(() => {
    const fromHash = window.location.hash.slice(1);
    return services.some((s) => s.slug === fromHash) ? fromHash : (services[0]?.slug ?? null);
  });

  useEffect(() => {
    const slug = window.location.hash.slice(1);
    if (!services.some((s) => s.slug === slug)) return;
    // After the header has settled, bring that row up under the masthead
    const t = window.setTimeout(() => {
      // offsetTop ignores the rows' fade-in offset, which would land 24px short
      let y = 0;
      for (let n = document.getElementById(slug); n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
      window.scrollTo({ top: y - 84, behavior: "smooth" });
    }, 450);
    return () => window.clearTimeout(t);
  }, []);

  const toggle = (slug: string) => {
    feedback(open === slug ? "close" : "open");
    setOpen((o) => (o === slug ? null : slug));
  };

  return (
    <>
      <Seo
        title="Work With Me"
        path="/work-with-me"
        description="WebXR development, interactive 3D, spatial prototypes, immersive training, workshops, consulting, and speaking — delivered through Devinci Global."
      />

      <PageHeader
        index="05"
        title="Work With Me"
        statement="What I can build for you."
        lede={`Client work and partnerships are delivered through ${site.company}. Here's what an engagement usually looks like.`}
      />

      {/* Services: a numbered index; each row opens to show what you get */}
      <section className="mx-auto max-w-[1700px] px-[var(--gutter)] pb-20 md:pb-28">
        <ul className="border-b-[3px] border-ink">
          {services.map((service, i) => {
            const isOpen = open === service.slug;
            const panelId = `service-${service.slug}`;
            return (
              <Reveal key={service.slug} delay={Math.min(i, 6) * 0.04}>
                <li id={service.slug} className="border-t-[3px] border-ink">
                  <button
                    type="button"
                    onClick={() => toggle(service.slug)}
                    data-sfx="none"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-5 text-left md:gap-8 md:py-7"
                  >
                    <span className="poster w-[2.2ch] text-[clamp(2.2rem,4.5vw,4rem)] text-flag" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-caption text-2xl font-extrabold leading-tight text-ink transition-colors group-hover:text-flag md:text-[clamp(1.8rem,2.8vw,2.8rem)]">
                        {service.title}
                      </span>
                      <span className="mt-1 hidden text-lg text-ink/65 md:block">{service.summary}</span>
                    </span>
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center border-2 border-ink transition-[transform,background-color,color] duration-300 group-active:scale-90 md:h-14 md:w-14",
                        isOpen ? "bg-ink text-paper" : "group-hover:bg-flag group-hover:text-paper"
                      )}
                      aria-hidden="true"
                    >
                      <PlusIcon className={cn("h-6 w-6 transition-transform duration-300", isOpen && "rotate-45")} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        {/* Indented under the title: an invisible number keeps the column */}
                        <div className="grid grid-cols-[auto_1fr] gap-4 md:gap-8">
                        <span className="poster invisible w-[2.2ch] text-[clamp(2.2rem,4.5vw,4rem)]" aria-hidden="true">00</span>
                        <div className="grid gap-6 pb-8 md:grid-cols-2">
                          <p className="text-lg leading-relaxed text-ink/75 md:hidden">{service.summary}</p>
                          <div>
                            <h3 className="label mb-3 text-ink/50">What you get</h3>
                            <ul className="space-y-2.5">
                              {service.deliverables.map((item, k) => (
                                <motion.li
                                  key={item}
                                  className="flex gap-3 leading-relaxed text-ink/85"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.12 + k * 0.05 }}
                                >
                                  <span className="mt-[0.55em] h-2 w-2 shrink-0 bg-flag" aria-hidden="true" />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                          {service.engagement && (
                            <div>
                              <h3 className="label mb-3 text-ink/50">Typical engagement</h3>
                              <p className="poster text-[2.6rem] text-ink">{service.engagement}</p>
                            </div>
                          )}
                        </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* Get in touch: the deep-blue panel, with the form printed on paper inside it */}
      <section id="contact" className="mx-auto max-w-[1700px] px-[var(--gutter)] pb-20 md:pb-28">
        <div className="relative grid gap-10 overflow-hidden bg-deep px-6 py-12 md:px-12 md:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Crosshair className="pointer-events-none absolute right-6 top-6 text-flag" />
          <Dots className="pointer-events-none absolute left-6 top-6 text-flag" />

          <Reveal className="relative pt-6">
            <p className="label mb-4 text-flag">Get in touch</p>
            <h2 className="poster text-[clamp(2.6rem,6vw,5rem)] text-paper">Tell me what you're building</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/75">
              The more specific you can be about the outcome you need, the faster I can tell you whether I'm the right
              person for it.
            </p>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="press press-light mt-9 inline-flex items-center gap-3 bg-flag px-7 py-4 text-lg font-bold text-paper hover:bg-paper hover:text-ink"
            >
              Book a call <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <p className="mt-4 text-sm text-paper/55">Straight to my calendar.</p>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="bg-paper p-6 shadow-[8px_8px_0_0_#f1401c] md:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default WorkWithMePage;
