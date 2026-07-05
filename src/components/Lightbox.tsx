"use client";

import { useCallback, useEffect } from "react";
import type { GalleryItem } from "@/lib/gallery";
import { useLenis } from "./SmoothScroll";

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const lenis = useLenis();
  const open = index !== null;
  const item = open ? items[index] : null;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null || items.length < 2) return;
      onNavigate((index + dir + items.length) % items.length);
    },
    [index, items.length, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, step, lenis]);

  if (!open || !item) return null;

  return (
    <div
      className="fade-in fixed inset-0 z-[90] flex items-center justify-center bg-black/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — expanded view`}
      onClick={onClose}
      style={{ animationDuration: "0.35s" }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close fullscreen view"
        className="absolute top-6 right-6 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line text-cream-dim transition-colors hover:border-gold/60 hover:text-gold-bright"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>

      {items.length > 1 && (
        <>
          <NavArrow dir={-1} onClick={() => step(-1)} />
          <NavArrow dir={1} onClick={() => step(1)} />
        </>
      )}

      <figure
        className="flex max-h-[92svh] w-full max-w-6xl flex-col items-center gap-6 px-5 md:flex-row md:justify-center md:gap-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.title}
          className="max-h-[68svh] w-auto max-w-full border border-line/60 object-contain shadow-2xl shadow-black md:max-h-[84svh] md:max-w-[70%]"
        />
        <figcaption className="shrink-0 text-center md:max-w-56 md:text-left">
          <p className="kicker mb-3">{item.category}</p>
          <p className="font-display text-3xl font-light text-cream italic">
            {item.title}
          </p>
          <p className="mt-3 text-sm leading-relaxed font-light text-cream-dim">
            {item.caption}
          </p>
          <div className="gold-rule my-5" />
          <p className="exif">{item.exif}</p>
        </figcaption>
      </figure>
    </div>
  );
}

function NavArrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir === 1 ? "Next image" : "Previous image"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line text-cream-dim transition-colors hover:border-gold/60 hover:text-gold-bright sm:flex ${
        dir === 1 ? "right-5" : "left-5"
      }`}
    >
      <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
        <path
          d={dir === 1 ? "M0 6h14M10 1l5 5-5 5" : "M16 6H2M6 1L1 6l5 5"}
          stroke="currentColor"
          strokeWidth="1.3"
          fill="none"
        />
      </svg>
    </button>
  );
}
