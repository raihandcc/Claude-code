"use client";

import Link from "next/link";
import { useEffect } from "react";
import { navLinks, site } from "@/data/site";
import { useLenis } from "./SmoothScroll";

const BLADES = 6;

/**
 * Fullscreen menu that closes over the page like camera aperture blades:
 * six vertical panels scale in from alternating edges, then the links rise.
 */
export default function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const lenis = useLenis();

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    return () => lenis?.start();
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "menu-open" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      {/* aperture blade panels */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: BLADES }).map((_, i) => (
          <div
            key={i}
            className="menu-blade h-full flex-1 bg-ink-soft"
            style={{
              transformOrigin: i % 2 === 0 ? "top" : "bottom",
              transitionDelay: open
                ? `${i * 45}ms`
                : `${(BLADES - i) * 30}ms`,
              borderRight:
                i < BLADES - 1 ? "1px solid rgba(42, 37, 28, 0.55)" : undefined,
            }}
          />
        ))}
      </div>

      {/* content */}
      <div className="relative flex h-full flex-col justify-between px-6 pt-28 pb-10 sm:px-14">
        <nav aria-label="Main navigation">
          <ul className="space-y-1 sm:space-y-2">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className="menu-link-row"
                style={{ transitionDelay: open ? `${260 + i * 55}ms` : "0ms" }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-baseline gap-5"
                >
                  <span className="exif w-8 text-gold-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-4xl font-light text-cream transition-colors duration-300 group-hover:text-gold-bright group-hover:italic sm:text-6xl">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="menu-link-row flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
          style={{ transitionDelay: open ? "700ms" : "0ms" }}
        >
          <p className="kicker">{site.tagline}</p>
          <a
            href={`mailto:${site.email}`}
            className="exif transition-colors hover:text-gold-bright"
          >
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
