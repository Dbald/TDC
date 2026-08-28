import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Tightens vertical rhythm for sections that sit directly under another. */
  compact?: boolean;
};

/** Consistent vertical rhythm and container width for every band on the site. */
const Section = ({ children, id, className, compact }: SectionProps) => (
  <section
    id={id}
    className={cn(compact ? "py-14 md:py-20" : "py-20 md:py-32", className)}
  >
    <div className="container mx-auto px-4 md:px-6">{children}</div>
  </section>
);

export default Section;
