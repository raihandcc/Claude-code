import Link from "next/link";
import { navLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-line/60 bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-medium tracking-[0.22em] uppercase text-cream">
              Where Light
              <br />
              Becomes Life
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-dim">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:justify-self-center">
            <p className="kicker mb-5">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-dim transition-colors duration-300 hover:text-gold-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:justify-self-end">
            <p className="kicker mb-5">Get in Touch</p>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-cream-dim transition-colors duration-300 hover:text-gold-bright"
            >
              {site.email}
            </a>
            <p className="mt-2">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-cream-dim transition-colors duration-300 hover:text-gold-bright"
              >
                Instagram
              </a>
            </p>
          </div>
        </div>

        <div className="gold-rule mt-14" />
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs tracking-[0.14em] text-cream-dim/70 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="uppercase">Photographed in warm light, always.</p>
        </div>
      </div>
    </footer>
  );
}
