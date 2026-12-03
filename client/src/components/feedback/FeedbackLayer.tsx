import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { feedback, primeAudio, routeSound, type Sfx } from "@/lib/feedback";

const CLICKABLE = 'a[href], button, [role="tab"], summary, [data-sfx]';

/**
 * Site-wide feedback, so every page gets it without wiring each control:
 *
 * - Clicking anything clickable taps; `data-sfx="select"` (etc.) picks another
 *   sound, `data-sfx="none"` opts out (for controls that play their own).
 *   Links to other pages stay quiet here: the page turn covers them.
 * - A mouse entering something clickable ticks, very softly.
 * - Arriving on a new page plays a page turn.
 */
const FeedbackLayer = () => {
  const [location] = useLocation();
  const first = useRef(true);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      primeAudio();
      const el = (e.target as Element | null)?.closest<HTMLElement>(CLICKABLE);
      if (!el || el.matches(":disabled, [aria-disabled='true']")) return;
      const name = el.dataset.sfx;
      if (name === "none") return;
      if (!name && el instanceof HTMLAnchorElement) {
        const href = el.getAttribute("href") ?? "";
        const internal = href.startsWith("/") && !el.target;
        // Same-page links still tap; page changes get the page turn instead
        if (internal && href !== window.location.pathname) return;
      }
      feedback((name as Sfx) || "tap");
    };

    let current: Element | null = null;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(CLICKABLE) ?? null;
      if (el === current) return;
      current = el;
      if (el && el.dataset.sfxHover !== "none" && !el.matches(":disabled")) feedback("hover");
    };

    const onKey = () => primeAudio();

    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (routeSound.quietNext) {
      routeSound.quietNext = false;
      return;
    }
    feedback("page");
  }, [location]);

  return null;
};

export default FeedbackLayer;
