"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";
import "swiper/swiper-bundle.css";

type ShortItem = {
  url: string;               // shorts/watch URL or plain ID
  title?: string;            // short title
  caption?: string;          // 1–2 sentence description
  primary?: { label: string; href: string };  // e.g., “Watch on YouTube”
  secondary?: { label: string; href: string }; // e.g., “Project” / “Portfolio”
};

const ITEMS: ShortItem[] = [
  {
    url: "https://youtube.com/shorts/1PgZzw5a-gM",
    title: "3D Scan Example",
    caption: "Utilized a 3D scan and custom extruded mesh assets to construct a scene of my skateboarding model within Blender.",
    primary: { label: "Watch on YouTube", href: "https://youtube.com/shorts/1PgZzw5a-gM" },
    secondary: { label: "Watch on Instagram", href: "https://www.instagram.com/p/DPh6zqokdPf/" },
  },
  {
    url: "https://youtube.com/shorts/PnzuI_uHgxk",
    title: "Reels: StoryLab Teaser",
    caption: "Designed and rendered a living room environment using Blender for modeling and Meshy AI for asset generation.",
    primary: { label: "Watch on YouTube", href: "https://youtube.com/shorts/PnzuI_uHgxk" },
    secondary: { label: "Watch on Instagram", href: "https://www.instagram.com/reel/DO885bOj5gO/" },
  },
  {
    url: "https://youtube.com/shorts/zV2imiUDXdI",
    title: "Tyler Content",
    caption: "When Tyler, The Creator released his new album, I felt inspired to create some original content in response.",
    primary: { label: "Watch on YouTube", href: "https://youtube.com/shorts/zV2imiUDXdI" },
    secondary: { label: "Watch on Instagram", href: "https://www.instagram.com/p/DMgvO1VPVsC/" },
  },
];

/** Extract a YouTube ID from shorts/watch/embed/ID */
function toId(input: string): string {
  const s = input.trim();
  const m =
    s.match(/(?:v=|\/shorts\/|\/embed\/)([A-Za-z0-9_-]{6,})/) ||
    s.match(/^([A-Za-z0-9_-]{6,})$/);
  return m ? m[1] : s;
}

function buildEmbedUrl(id: string, origin?: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    rel: "0",
    modestbranding: "1",
    loop: "1",
    playlist: id,            // required for loop to work
    playsinline: "1",
    iv_load_policy: "3",
    fs: "0",
    enablejsapi: "1",
    origin: origin || "https://localhost",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

function ytCmd(frame: HTMLIFrameElement | null, cmd: "playVideo" | "pauseVideo") {
  if (!frame?.contentWindow) return;
  frame.contentWindow.postMessage(
    JSON.stringify({ event: "command", func: cmd, args: [] }),
    "*"
  );
}

export default function ShortsCarouselTDCWithCaptions() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const swiperRef = useRef<any>(null);
  const framesRef = useRef<HTMLIFrameElement[]>([]);
  const [hintVisible, setHintVisible] = useState(true);

  const ids = useMemo(() => ITEMS.map(i => toId(i.url)), []);
  const originRef = useRef("https://localhost");
  useEffect(() => { try { originRef.current = window.location.origin; } catch {} }, []);

  // Pause videos when the whole carousel is off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      const active = entries.some(e => e.isIntersecting);
      framesRef.current.forEach(f => active ? ytCmd(f, "playVideo") : ytCmd(f, "pauseVideo"));
      const s = swiperRef.current?.swiper;
      if (s) s.allowTouchMove = active; // UX nicety
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Hide swipe hint after a moment
  useEffect(() => {
    const t = window.setTimeout(() => setHintVisible(false), 3500);
    return () => clearTimeout(t);
  }, []);

  function handleSlideChange(swiper: any) {
    setHintVisible(false);
    framesRef.current.forEach((f, idx) => ytCmd(f, idx === swiper.realIndex ? "playVideo" : "pauseVideo"));
  }

  return (
    <section
      id="reels"
      className="relative py-16 sm:py-20 px-4 text-white overflow-hidden"
      aria-label="YouTube Shorts — The Devinci Code"
    >
      {/* Cosmic background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(600px 300px at 50% -10%, rgba(155,135,245,0.18), transparent)," +
            "radial-gradient(900px 500px at 120% 120%, rgba(0,181,255,0.10), transparent)," +
            "linear-gradient(180deg, #0a0a0a, #000)",
        }}
      />

      <h2 className="relative z-[1] text-2xl sm:text-3xl font-extrabold text-center tracking-wide mb-8">
        Featured Reels
      </h2>

      <div ref={containerRef} className="relative z-[1]">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Keyboard]} // no Autoplay module
          loop
          centeredSlides
          slidesPerView={1}
          spaceBetween={22}
          grabCursor
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          navigation
          onSlideChange={handleSlideChange}
          onAfterInit={(swiper) => handleSlideChange(swiper)} // play first slide
          className="pb-16"
        >
          {ids.map((id, i) => {
            const meta = ITEMS[i];
            return (
              <SwiperSlide key={id} className="flex flex-col items-center">
                {/* Video card */}
                <div className="group relative w-[min(460px,92vw)] aspect-[9/16] rounded-2xl overflow-hidden bg-[#0d0d0d] shadow-[0_10px_30px_rgba(0,0,0,0.55)] ring-1 ring-white/5">
                  {/* subtle inner glow on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ boxShadow: "inset 0 0 140px rgba(155,135,245,0.22)" }}
                    aria-hidden
                  />
                  <iframe
                    ref={(el) => { framesRef.current[i] = el as HTMLIFrameElement; }}
                    className="w-full h-full"
                    src={buildEmbedUrl(id, originRef.current)}
                    title={meta.title ? `${meta.title} — Short ${i + 1}` : `Short ${i + 1}`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen={false}
                    loading="lazy"
                  />
                  {/* Mobile overlay (glass) */}
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:hidden">
                    <div className="backdrop-blur-md bg-white/10 border border-white/10 rounded-xl p-3 flex flex-col gap-2">
                      {meta.title && <h3 className="text-sm font-semibold line-clamp-1">{meta.title}</h3>}
                      {meta.caption && (
                        <p className="text-[13px] text-white/80 line-clamp-2">{meta.caption}</p>
                      )}
                      <div className="flex items-center gap-2">
                        {meta.primary && (
                          <a
                            href={meta.primary.href}
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition focus:outline-none focus:ring-2 focus:ring-purple-400"
                          >
                            <ExternalIcon />
                            {meta.primary.label}
                          </a>
                        )}
                        {meta.secondary && (
                          <a
                            href={meta.secondary.href}
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 hover:border-white/40 transition focus:outline-none focus:ring-2 focus:ring-cyan-400"
                          >
                            <LinkIcon />
                            {meta.secondary.label}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Bottom gradient for readability */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent sm:hidden" />
                </div>

                {/* Desktop/Tablet caption panel under the card */}
                <div className="hidden sm:block w-[min(560px,96vw)] -mt-4">
                  <div className="mx-auto backdrop-blur-md bg-white/8 border border-white/10 rounded-2xl p-4 flex flex-col gap-2">
                    {meta.title && <h3 className="text-base font-semibold">{meta.title}</h3>}
                    {meta.caption && <p className="text-sm text-white/80">{meta.caption}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {meta.primary && (
                        <a
                          href={meta.primary.href}
                          target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition focus:outline-none focus:ring-2 focus:ring-purple-400"
                        >
                          <ExternalIcon />
                          {meta.primary.label}
                        </a>
                      )}
                      {meta.secondary && (
                        <a
                          href={meta.secondary.href}
                          target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 hover:border-white/40 transition focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        >
                          <LinkIcon />
                          {meta.secondary.label}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Swipe hint (mobile) */}
        {hintVisible && (
          <div className="absolute inset-x-0 -bottom-1 z-[2] flex items-center justify-center sm:hidden pointer-events-none">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/70">
              <span className="animate-pulse">Swipe</span>
              <svg className="w-5 h-5 animate-[bounce_1.4s_infinite]" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M8 5l8 7-8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* Tiny inline icons to avoid extra deps */
function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M14 3h7v7m0-7L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M21 21H5a2 2 0 0 1-2-2V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
function LinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M10 14L21 3M8 16a5 5 0 0 1-7 0 5 5 0 0 1 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
