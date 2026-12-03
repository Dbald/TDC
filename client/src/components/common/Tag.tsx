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
      "inline-flex items-center border-2 border-ink/80 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink",
      className
    )}
  >
    {children}
  </span>
);

export default Tag;
