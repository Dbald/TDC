import { Link, useLocation } from "wouter";
import { nav, site, socials } from "@/content/site";

const PaperFooter = () => {
  const [location] = useLocation();
  return (
  <footer className="border-t-2 border-ink bg-paper" {...(location === "/about" ? { inert: "" } : {})}>
    <div className="mx-auto max-w-[1700px] px-[var(--gutter)] py-14">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="The Devinci Code — home">
            <span className="wordmark text-5xl text-ink">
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

      {/* Sign-off, poster-sized */}
      <p className="poster mt-14 select-none whitespace-nowrap text-[clamp(2rem,12.2vw,13.2rem)] leading-[0.8] text-ink" aria-hidden="true">
        The Devinci Code
      </p>

      <div className="mt-8 flex flex-col gap-3 border-t-2 border-ink pt-6 sm:flex-row sm:items-center sm:justify-between">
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
};

export default PaperFooter;
