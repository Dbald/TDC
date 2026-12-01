import { Link } from "wouter";
import TDCLogo from "@/components/TDCLogo";
import { nav, site, socials } from "@/content/site";

const Footer = () => (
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

export default Footer;
