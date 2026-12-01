import { Link } from "wouter";
import TDCLogo from "@/components/TDCLogo";
import { nav, site, socials } from "@/content/site";
import { useIsPaper } from "@/hooks/use-theme-route";

const PaperFooter = () => (
  <footer className="border-t-2 border-ink bg-paper">
    <div className="container mx-auto px-4 py-14 md:px-6">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="The Devinci Code — home">
            <span className="font-display text-4xl italic tracking-tight text-ink">
              TDC
            </span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-ink/70">
            {site.brandNote}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/50">
            Client work and partnerships are delivered through{" "}
            <span className="font-semibold text-ink/70">{site.company}</span>.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/45">
            Explore
          </h2>
          <ul className="space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-semibold text-ink/75 transition-colors hover:text-flag"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink/45">
            Elsewhere
          </h2>
          <ul className="space-y-2.5">
            {socials.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink/75 transition-colors hover:text-flag"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-3 border-t border-ink/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/50">
          © {new Date().getFullYear()} {site.person}. All rights reserved.
        </p>
        <p className="font-mono text-xs text-ink/40">
          Built with WebXR, React, and too much coffee.
        </p>
      </div>
    </div>
  </footer>
);

const DarkFooter = () => (
  <footer className="border-t border-white/10 bg-[#050505]">
    <div className="container mx-auto px-4 md:px-6 py-16">
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
        {/* Brand hierarchy, stated plainly */}
        <div>
          <Link href="/" aria-label="The Devinci Code — home">
            <TDCLogo className="h-10 mb-6" />
          </Link>
          <p className="text-white/60 leading-relaxed max-w-sm mb-4">
            {site.brandNote}
          </p>
          <p className="text-sm text-white/40 leading-relaxed max-w-sm">
            Client work and partnerships are delivered through{" "}
            <span className="text-white/60">{site.company}</span>.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/40 mb-5">
            Explore
          </h2>
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/70 hover:text-[#ffde59] transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/40 mb-5">
            Elsewhere
          </h2>
          <ul className="space-y-3">
            {socials.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-[#ffde59] transition-colors duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <p className="text-sm text-white/40">
          © {new Date().getFullYear()} {site.person}. All rights reserved.
        </p>
        <p className="font-mono text-xs text-white/30">
          Built with WebXR, React, and too much coffee.
        </p>
      </div>
    </div>
  </footer>
);

const Footer = () => (useIsPaper() ? <PaperFooter /> : <DarkFooter />);

export default Footer;
