import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { feedback } from "@/lib/feedback";
import SoundToggle from "@/components/feedback/SoundToggle";
import { nav } from "@/content/site";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location === href || location.startsWith(`${href}/`);

  const toggleMenu = () => {
    feedback(isMenuOpen ? "close" : "open");
    setIsMenuOpen((o) => !o);
  };

  // Masthead geometry from the mockup: 28px gutters, red rule at 64px,
  // inset to the gutters rather than running edge to edge.
  return (
    <header
      // About covers the page; keep keyboard and screen readers out of what's underneath
      {...(location === "/about" ? { inert: "" } : {})}
      className={cn(
        "fixed top-0 z-50 w-full transition-colors duration-300",
        scrolled ? "bg-paper/95 backdrop-blur-sm" : "bg-paper"
      )}
    >
      <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
        <div className="flex h-[61px] items-center justify-between gap-6">
          <Link href="/" aria-label="The Devinci Code — home" className="transition-transform duration-150 active:scale-95">
            <span className="wordmark text-[36px] text-ink lg:text-[clamp(36px,calc(3.06*var(--u)),52px)]">
              TDC
            </span>
          </Link>

          <div className="flex items-center gap-2 lg:gap-[calc(2.4*var(--u))]">
            <nav className="hidden items-center lg:flex lg:gap-[calc(3.2*var(--u))]">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative font-humanist font-bold transition-colors duration-200 lg:text-[clamp(17px,calc(1.75*var(--u)),30px)]",
                    isActive(item.href) ? "text-flag" : "text-ink hover:text-flag"
                  )}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                  {/* A flag underline that draws in on hover, and stays on the current page */}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-flag transition-transform duration-300 ease-out",
                      isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>

            <SoundToggle />

            <button
              onClick={toggleMenu}
              data-sfx="none"
              className="inline-flex h-10 w-10 items-center justify-center text-ink transition-transform duration-150 active:scale-90 lg:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {/* The red rule that anchors the masthead */}
        <div className="h-[3px] w-full bg-flag" />
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            className="overflow-hidden bg-paper lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto flex flex-col px-[var(--gutter)] pb-6 pt-2">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.045, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "poster block border-b-2 border-ink/15 py-4 text-[2.6rem] transition-colors",
                      isActive(item.href) ? "text-flag" : "text-ink active:text-flag"
                    )}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
