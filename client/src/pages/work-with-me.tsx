import Seo from "@/components/common/Seo";
import Section from "@/components/common/Section";
import Reveal from "@/components/common/Reveal";
import PageHeader from "@/components/common/PageHeader";
import ContactForm from "@/components/common/ContactForm";
import { services } from "@/content/services";
import { site } from "@/content/site";

const WorkWithMePage = () => (
  <>
    <Seo
      title="Work With Me"
      path="/work-with-me"
      description="WebXR development, interactive 3D, spatial prototypes, immersive training, workshops, consulting, and speaking — delivered through Devinci Global."
    />

    <PageHeader
      eyebrow="Work With Me"
      title="What I can build for you"
      lede={`Client work and partnerships are delivered through ${site.company}. Here's what an engagement usually looks like.`}
    />

    <Section compact className="pt-0">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.04}>
            <article className="surface h-full p-7 flex flex-col">
              <h2 className="font-heading text-xl font-bold mb-3">
                {service.title}
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                {service.summary}
              </p>

              <h3 className="font-mono text-xs uppercase tracking-wider text-white/40 mb-3">
                What you get
              </h3>
              <ul className="flex-1 space-y-2 mb-6">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-white/65 leading-relaxed">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ffde59]" />
                    {item}
                  </li>
                ))}
              </ul>

              {service.engagement && (
                <p className="border-t border-white/10 pt-4 font-mono text-xs text-[#00FFFF]">
                  Typical engagement · {service.engagement}
                </p>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section className="border-t border-white/10">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <Reveal>
          <p className="eyebrow mb-4">Get in touch</p>
          <h2 className="display text-3xl md:text-4xl mb-6">
            Tell me what you're building
          </h2>
          <p className="lede mb-8">
            The more specific you can be about the outcome you need, the faster I
            can tell you whether I'm the right person for it.
          </p>

          <div className="space-y-4">
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-interactive flex items-center justify-between p-5 group"
            >
              <span>
                <span className="block font-heading font-semibold">
                  Book a call
                </span>
                <span className="text-sm text-white/50">
                  Straight to my calendar
                </span>
              </span>
              <span className="text-[#ffde59] transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="surface p-7 md:p-9">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  </>
);

export default WorkWithMePage;
