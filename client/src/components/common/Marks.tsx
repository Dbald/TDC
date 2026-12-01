import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type MarkProps = { className?: string; style?: CSSProperties };

/**
 * Registration marks borrowed from print production. Purely decorative —
 * they carry the press/zine language of the design, so they stay out of the
 * accessibility tree.
 */

export const Crosshair = ({ className, style }: MarkProps) => (
  <svg
    style={style}
    viewBox="0 0 32 32"
    className={cn("h-6 w-6", className)}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="16" cy="16" r="8" />
    <path d="M16 0v10M16 22v10M0 16h10M22 16h10" />
  </svg>
);

export const Plus = ({ className, style }: MarkProps) => (
  <svg
    style={style}
    viewBox="0 0 24 24"
    className={cn("h-4 w-4", className)}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 2v20M2 12h20" />
  </svg>
);

/** Vertical run of square register dots. */
export const Dots = ({
  count = 3,
  className,
  style,
}: MarkProps & { count?: number }) => (
  <div className={cn("flex flex-col gap-1.5", className)} style={style} aria-hidden="true">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="block h-1.5 w-1.5 bg-current" />
    ))}
  </div>
);
