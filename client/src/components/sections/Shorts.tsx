import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Crosshair } from "@/components/common/Marks";
import { feedback } from "@/lib/feedback";
import type { CodeEntry } from "@/content/types";

/** A YouTube ID from a shorts, watch or embed URL, or a bare ID. */
function toId(input: string) {
  const s = input.trim();
  const m = s.match(/(?:v=|\/shorts\/|\/embed\/)([A-Za-z0-9_-]{6,})/) || s.match(/^([A-Za-z0-9_-]{6,})$/);
  return m ? m[1] : s;
}

/**
 * One short, as a printed 9:16 card. Nothing from YouTube loads until the
 * visitor presses play (the thumbnail aside): then the player swaps in,
 * with sound, since the press counts as permission.
 */
const Short = ({ entry, index }: { entry: CodeEntry; index: number }) => {
  const id = toId(entry.media!.src);
  const [playing, setPlaying] = useState(false);
  const [thumbOk, setThumbOk] = useState(true);

  const play = () => {
    feedback("play");
    setPlaying(true);
  };

  return (
    <motion.article
      className="w-[78vw] max-w-[380px] shrink-0 snap-center md:w-auto md:max-w-none"
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-deep shadow-[6px_6px_0_0_#121216]">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${id}`}
            title={entry.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={play}
            data-sfx="none"
            className="group absolute inset-0 block h-full w-full text-left"
            aria-label={`Play “${entry.title}”`}
          >
            {thumbOk && (
              <img
                // hqdefault letterboxes a vertical video in 4:3; covering a 9:16
                // box crops back to exactly the video
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                onError={() => setThumbOk(false)}
                className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-700 group-hover:scale-[1.07]"
              />
            )}
            {/* Print the thumbnail in the house blue, until hover brings the colour back */}
            <span className="absolute inset-0 bg-deep mix-blend-color transition-opacity duration-500 group-hover:opacity-0" aria-hidden="true" />
            <span className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-transparent" aria-hidden="true" />
            <Crosshair className="absolute right-4 top-4 text-flag" />
            <span className="label absolute left-4 top-4 bg-paper px-2 py-1 text-[10px] text-ink">
              {entry.kind}
            </span>
            <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-flag text-paper shadow-[4px_4px_0_0_#121216] transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </span>
            </span>
            <span className="poster absolute bottom-4 left-4 right-4 text-[2.4rem] leading-[0.85] text-paper">
              {entry.title}
            </span>
          </button>
        )}
      </div>

      <p className="mt-5 leading-relaxed text-ink/75">{entry.summary}</p>
      {entry.links && entry.links.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {entry.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-ink underline decoration-flag decoration-2 underline-offset-4 transition-colors hover:text-flag"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </motion.article>
  );
};

/** The short-form row: a snap-scrolling strip on phones, three across on desktop. */
const Shorts = ({ entries }: { entries: CodeEntry[] }) => (
  <div className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
    {entries.map((entry, i) => (
      <Short key={entry.slug} entry={entry} index={i} />
    ))}
  </div>
);

export default Shorts;
