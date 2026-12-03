import { Link } from "wouter";
import { stories } from "@/content/site";

/** The three captioned photographs under the hero, as in the design. */
const Stories = () => (
  <section aria-label="Stories">
    <div className="mx-auto max-w-[1700px] px-[var(--gutter)] pt-[5vw] lg:pt-[calc(1.37*var(--u))]">
      <div className="grid gap-[6vw] md:grid-cols-3 md:gap-[calc(1.8*var(--u))]">
        {stories.map((story) => (
          <Link key={story.title} href={story.href} className="group block">
            <div className="aspect-[483/221] overflow-hidden bg-deep">
              <img
                src={story.src}
                alt={story.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
            <h2 className="mt-[2.5vw] font-caption font-extrabold leading-tight text-ink transition-colors duration-200 group-hover:text-flag text-[6vw] md:mt-[calc(0.8*var(--u))] md:text-[calc(2.15*var(--u))]">
              {story.title}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Stories;
