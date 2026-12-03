import { Link } from "wouter";
import { motion } from "framer-motion";
import Seo from "@/components/common/Seo";
import { showWork } from "@/content/site";
import PosterTitle from "@/components/common/PosterTitle";
import { Crosshair, Dots } from "@/components/common/Marks";

/** Off the map: a misprint, in the house style. */
export default function NotFound() {
  return (
    <section className="relative mx-auto flex min-h-[85vh] max-w-[1700px] flex-col justify-center px-[var(--gutter)] pb-16 pt-[110px]">
      <Seo title="Page not found" path="/404" description="This page doesn't exist." />
      <p className="label mb-4 text-flag">Error / Misprint</p>

      {/* The 404, printed twice slightly off register */}
      <div className="relative">
        <motion.span
          className="poster absolute left-0 top-0 text-[clamp(8rem,34vw,26rem)] text-flag/80"
          initial={{ x: 0, y: 0 }}
          animate={{ x: [0, 9, 6], y: [0, -6, -4] }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
          aria-hidden="true"
        >
          404
        </motion.span>
        <PosterTitle as="h1" text="404" className="relative text-[clamp(8rem,34vw,26rem)] text-ink mix-blend-multiply" />
      </div>

      <div className="mt-8 grid gap-6 border-t-[3px] border-ink pt-6 md:grid-cols-2 md:gap-14">
        <p className="font-caption text-3xl font-extrabold leading-tight text-ink md:text-4xl">
          Lost in space. This page doesn't exist, or it moved.
        </p>
        <div className="flex flex-wrap items-start gap-4">
          <Link href="/" className="press border-2 border-ink bg-flag px-7 py-4 font-bold text-paper hover:bg-ink">
            Back to the front page
          </Link>
          <Link href={showWork ? "/work" : "/building"} className="press border-2 border-ink bg-paper px-7 py-4 font-bold text-ink hover:bg-ink hover:text-paper">
            {showWork ? "See the work" : "See what I'm building"}
          </Link>
        </div>
      </div>

      <Crosshair className="pointer-events-none absolute right-[var(--gutter)] top-[110px] h-8 w-8 text-flag" />
      <Dots className="pointer-events-none absolute right-[calc(var(--gutter)+3px)] top-[160px] text-flag" />
    </section>
  );
}
