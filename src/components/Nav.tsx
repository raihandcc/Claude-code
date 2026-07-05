"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ApertureMark from "./ApertureMark";
import MenuOverlay from "./MenuOverlay";
import { site } from "@/data/site";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled && !menuOpen
            ? "bg-gradient-to-b from-black/70 to-transparent backdrop-blur-[2px]"
            : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          <Link
            href="/"
            className="group relative z-[62] flex items-center gap-3 text-cream"
            aria-label={`${site.name} — home`}
          >
            <ApertureMark
              size={26}
              openness={0.55}
              className="text-gold transition-transform duration-700 group-hover:rotate-45"
            />
            <span className="font-display hidden text-[1.05rem] font-medium tracking-[0.24em] uppercase sm:inline">
              Where Light Becomes Life
            </span>
            <span className="font-display text-[1.05rem] font-medium tracking-[0.24em] uppercase sm:hidden">
              WLBL
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="kicker relative z-[62] hidden transition-colors duration-300 hover:text-gold-bright md:inline"
            >
              Book a Session
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative z-[62] flex h-11 w-11 items-center justify-center rounded-full border border-line/80 bg-ink/40 text-cream backdrop-blur-sm transition-all duration-500 hover:border-gold/60 hover:text-gold-bright"
            >
              <ApertureMark
                size={22}
                openness={menuOpen ? 0.05 : 0.6}
                className={`transition-transform duration-700 ${menuOpen ? "rotate-[135deg]" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
