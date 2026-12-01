import { cn } from "@/lib/utils";

type DuotoneProps = {
  src: string;
  alt: string;
  className?: string;
  /** Applies the angled parallelogram crop from the design. */
  skew?: boolean;
  loading?: "lazy" | "eager";
};

/**
 * Two-ink photo treatment: deep blue shadows, blown-out highlights, and a
 * halftone dot screen over the top. The heavy lifting is in `.duotone`
 * in index.css.
 */
const Duotone = ({ src, alt, className, skew, loading = "lazy" }: DuotoneProps) => (
  <div className={cn("duotone", skew && "skew-frame", className)}>
    <img src={src} alt={alt} loading={loading} />
  </div>
);

export default Duotone;
