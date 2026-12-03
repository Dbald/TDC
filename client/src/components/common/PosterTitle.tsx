import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p";
  /** Seconds before the first word rises. */
  delay?: number;
  /** Animate when scrolled into view rather than on mount. */
  inView?: boolean;
};

/**
 * Poster headline whose words rise out of the line, one after another, like
 * type being set. Screen readers get the plain text once.
 */
const PosterTitle = ({ text, className, as = "h1", delay = 0.1, inView }: Props) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      className={cn("poster", className)}
      aria-label={text}
      initial="hidden"
      {...(inView
        ? { whileInView: "shown", viewport: { once: true, margin: "-60px" } }
        : { animate: "shown" })}
    >
      {words.map((word, i) => (
        // The clip box is a touch taller than the 0.75 line height so the
        // stroke on the caps and descender-free baseline never shave off
        <span key={i} className="inline-block overflow-hidden pb-[0.06em] pt-[0.04em] align-top" aria-hidden="true">
          <motion.span
            className="inline-block"
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: "105%", rotate: 4 },
              shown: reduce ? { opacity: 1 } : { y: "0%", rotate: 0 },
            }}
            transition={{ duration: 0.7, delay: delay + i * 0.08, ease: [0.2, 0.9, 0.2, 1] }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
};

export default PosterTitle;
