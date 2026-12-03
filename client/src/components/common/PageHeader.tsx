import { motion } from "framer-motion";
import { Crosshair, Dots, Plus } from "./Marks";
import PosterTitle from "./PosterTitle";

type PageHeaderProps = {
  /** Issue number, as in a zine: "01". */
  index: string;
  /** Poster-sized page name. */
  title: string;
  /** The page's one-line promise, set large. */
  statement: string;
  lede?: string;
};

/**
 * The opening block of every interior page, in the homepage's print language:
 * an issue number, a poster title setting itself, a heavy ink rule, then the
 * statement and lede side by side. Register marks sit in the margins.
 */
const PageHeader = ({ index, title, statement, lede }: PageHeaderProps) => (
  <header className="relative mx-auto max-w-[1700px] px-[var(--gutter)] pt-[104px] md:pt-[136px]">
    <motion.p
      className="label mb-5 flex items-center gap-3 text-flag"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <span>No. {index}</span>
      <motion.span
        className="block h-[2px] w-12 origin-left bg-flag"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        aria-hidden="true"
      />
      <span className="text-ink/55">The Devinci Code</span>
    </motion.p>

    <PosterTitle text={title} className="text-[clamp(3.6rem,12.5vw,11.5rem)] text-ink" />

    {/* The rule prints across, then the copy settles under it */}
    <motion.div
      className="mt-7 h-[3px] w-full origin-left bg-ink md:mt-9"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.8, delay: 0.35, ease: [0.7, 0, 0.2, 1] }}
      aria-hidden="true"
    />
    <motion.div
      className="grid gap-5 pb-12 pt-6 md:grid-cols-2 md:gap-14 md:pb-16"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <p className="font-caption text-[1.65rem] font-extrabold leading-[1.08] text-ink md:text-[clamp(1.8rem,2.6vw,2.6rem)]">
        {statement}
      </p>
      {lede && <p className="text-lg leading-relaxed text-ink/70 md:pt-1.5 md:text-xl">{lede}</p>}
    </motion.div>

    <Crosshair className="pointer-events-none absolute right-[var(--gutter)] top-[100px] hidden h-8 w-8 text-flag sm:block md:top-[132px]" />
    <Dots className="pointer-events-none absolute right-[calc(var(--gutter)+3px)] top-[152px] hidden text-flag sm:flex md:top-[184px]" />
    <Plus className="pointer-events-none absolute bottom-6 right-[var(--gutter)] hidden text-flag md:block" />
  </header>
);

export default PageHeader;
