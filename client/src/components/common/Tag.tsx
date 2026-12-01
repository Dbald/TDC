import { cn } from "@/lib/utils";

/** Small mono chip used for tech stacks, categories, and build stages. */
const Tag = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/70",
      className
    )}
  >
    {children}
  </span>
);

export default Tag;
