import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PosterTitle from "./PosterTitle";

/** Poster-type section heading with an optional index link. */
const Masthead = ({
  title,
  href,
  linkLabel,
  className,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) => (
  <div className={className ?? "mb-10 flex flex-wrap items-end justify-between gap-4"}>
    <PosterTitle as="h2" inView delay={0} text={title} className="text-[clamp(2.2rem,6vw,4rem)] text-ink" />
    {href && linkLabel && (
      <Link
        href={href}
        className="group inline-flex items-center gap-2 pb-1 text-base font-bold text-ink transition-colors hover:text-flag"
      >
        {linkLabel}
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    )}
  </div>
);

export default Masthead;
