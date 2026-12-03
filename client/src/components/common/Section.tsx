import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Tightens vertical rhythm for sections that sit directly under another. */
  compact?: boolean;
};

/** Consistent vertical rhythm and width for every band on the site. */
const Section = ({ children, id, className, compact }: SectionProps) => (
  <section id={id} className={cn(compact ? "py-14 md:py-20" : "py-20 md:py-28", className)}>
    <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">{children}</div>
  </section>
);

export default Section;
