import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import TDCLogo from "@/components/TDCLogo";
import { nav } from "@/content/site";
import { useIsPaper } from "@/hooks/use-theme-route";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const paper = useIsPaper();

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
    href === "/" ? location === "/" : location.startsWith(href);

  if (paper) {
    // Masthead geometry from the mockup: 28px gutters, red rule at 64px,
    // inset to the gutters rather than running edge to edge.
    return (
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-colors duration-300",
          scrolled ? "bg-paper/95 backdrop-blur-sm" : "bg-paper"
        )}
      >
        <div className="mx-auto max-w-[1700px] px-[var(--gutter)]">
          <div className="flex h-[61px] items-center justify-between gap-6">
            <Link href="/" aria-label="The Devinci Code — home">
              <span className="wordmark text-[36px] text-ink lg:text-[clamp(36px,calc(3.06*var(--u)),52px)]">
                TDC
              </span>
            </Link>

            <nav className="hidden items-center lg:flex lg:gap-[calc(3.2*var(--u))]">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "font-humanist font-bold transition-colors duration-200 lg:text-[clamp(17px,calc(1.75*var(--u)),30px)]",
                    isActive(item.href) ? "text-flag" : "text-ink hover:text-flag"
                  )}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              onClick={() => setIsMenuOpen((o) => !o)}
              className="text-ink lg:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>

          {/* The red rule that anchors the masthead */}
          <div className="h-[3px] w-full bg-flag" />
        </div>

        {isMenuOpen && (
          <nav className="bg-paper lg:hidden">
            <div className="mx-auto flex flex-col px-[var(--gutter)] py-3">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "border-b border-ink/15 py-3.5 font-humanist text-xl font-bold transition-colors",
                    isActive(item.href) ? "text-flag" : "text-ink hover:text-flag"
                  )}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    );
  }

  // Dark theme — routes not yet converted to the paper design
  return (
    <header
      className={cn(
        "fixed w-full top-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-black/90 backdrop-blur-md border-white/10"
          : "bg-black/40 backdrop-blur-sm border-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center" aria-label="The Devinci Code — home">
            <TDCLogo className="h-8 md:h-10" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-heading text-sm transition-colors duration-300",
                  isActive(item.href) ? "text-[#ffde59]" : "text-white/70 hover:text-white"
                )}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsMenuOpen((o) => !o)}
            className="lg:hidden text-white"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="lg:hidden border-t border-white/10 bg-black/95 backdrop-blur-md">
          <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-heading text-lg py-3 border-b border-white/5 transition-colors",
                  isActive(item.href) ? "text-[#ffde59]" : "text-white/80 hover:text-white"
                )}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
