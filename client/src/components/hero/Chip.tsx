import { cn } from "@/lib/utils";
import { CHIP } from "./plate";

/** Paper chip styling shared by the hero button, the realm and the transition. */
export const chipClass =
  "flex items-center justify-center bg-paper font-humanist font-bold text-ink";

/** The "Meet Devin" chip as a static label, positioned on the art. */
export const ChipLabel = ({ className }: { className?: string }) => (
  <span
    className={cn("absolute text-[2.75cqw]", chipClass, className)}
    style={CHIP}
    aria-hidden="true"
  >
    Meet Devin
  </span>
);
