import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { stories, type Story } from "@/content/site";
import { feedback } from "@/lib/feedback";
import { youtubeEmbed, youtubeId } from "@/lib/youtube";
import { Crosshair } from "@/components/common/Marks";

/** What clicking does, said on the photo: a printed chip in the corner. */
const Cue = ({ story }: { story: Story }) => {
  const [icon, label] = story.video
    ? [<Play key="i" className="h-3.5 w-3.5 fill-current" />, "Watch"]
    : story.external
      ? [<ArrowUpRight key="i" className="h-3.5 w-3.5" />, "Visit"]
      : [<ArrowRight key="i" className="h-3.5 w-3.5" />, story.href?.includes("#workshops") ? "Workshops" : "Open"];
  return (
    <span className="label absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-paper px-2 py-1 text-[10px] text-ink transition-colors duration-200 group-hover:bg-flag group-hover:text-paper">
      {label} {icon}
    </span>
  );
};

/** The photo and caption, shared by every kind of story. */
const Face = ({ story, inButton }: { story: Story; inButton?: boolean }) => {
  // Buttons can't hold headings; the video card's title is a span styled the same
  const Title = inButton ? "span" : "h2";
  return (
  <>
    <div className="relative aspect-[483/221] overflow-hidden bg-deep">
      <img
        src={story.src}
        alt={story.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform [transition-duration:900ms] ease-out group-hover:scale-[1.04]"
      />
      {story.video && (
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-flag text-paper shadow-[3px_3px_0_0_#121216] transition-transform duration-200 group-hover:scale-110 group-active:scale-95 md:h-[calc(4*var(--u))] md:w-[calc(4*var(--u))]">
            <Play className="ml-0.5 h-1/2 w-1/2 fill-current" />
          </span>
        </span>
      )}
      <Cue story={story} />
    </div>
    <Title className="block mt-[2.5vw] font-caption text-[6vw] font-extrabold leading-tight text-ink transition-colors duration-200 group-hover:text-flag md:mt-[calc(0.8*var(--u))] md:text-[calc(2.15*var(--u))]">
      {story.title}
    </Title>
  </>
  );
};

/** A story that plays a video: opens a printed 9:16 player over the page. */
const VideoStory = ({ story }: { story: Story }) => {
  const [open, setOpen] = useState(false);
  const id = youtubeId(story.video!);

  const onOpenChange = (next: boolean) => {
    feedback(next ? "play" : "close");
    setOpen(next);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button type="button" data-sfx="none" className="group block w-full text-left">
          <Face story={story} inButton />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            className="fixed inset-0 z-[80] bg-deep/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        </Dialog.Overlay>
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[81] w-[min(92vw,calc(86dvh*9/16))] -translate-x-1/2 -translate-y-1/2 focus:outline-none"
          aria-describedby={undefined}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -2, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <Dialog.Title className="poster text-[clamp(1.6rem,4vw,2.4rem)] text-paper">{story.title}</Dialog.Title>
              <Dialog.Close
                data-sfx="none"
                className="flex h-11 w-11 shrink-0 items-center justify-center bg-paper text-ink transition-transform duration-150 hover:bg-flag hover:text-paper active:scale-90"
                aria-label="Close video"
              >
                <X className="h-5 w-5" />
              </Dialog.Close>
            </div>
            <div className="relative aspect-[9/16] w-full bg-ink shadow-[8px_8px_0_0_#f1401c]">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={youtubeEmbed(id)}
                title={story.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            <Crosshair className="pointer-events-none absolute -right-10 top-1/2 hidden h-7 w-7 text-flag md:block" />
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const StoryLink = ({ story, children }: { story: Story; children: ReactNode }) =>
  story.external ? (
    <a href={story.href} target="_blank" rel="noopener noreferrer" className="group block">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={story.href ?? "/"} className="group block">
      {children}
    </Link>
  );

/** The three captioned photographs under the hero, as in the design: Teach, Speak, Build. */
const Stories = () => (
  <section aria-label="Stories">
    <div className="mx-auto max-w-[1700px] px-[var(--gutter)] pt-[5vw] lg:pt-[calc(1.37*var(--u))]">
      <div className="grid gap-[6vw] md:grid-cols-3 md:gap-[calc(1.8*var(--u))]">
        {stories.map((story) =>
          story.video ? (
            <VideoStory key={story.title} story={story} />
          ) : (
            <StoryLink key={story.title} story={story}>
              <Face story={story} />
            </StoryLink>
          )
        )}
      </div>
    </div>
  </section>
);

export default Stories;
