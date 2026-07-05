"use client";

import { useRef, useState } from "react";
import type { GalleryItem } from "@/lib/gallery";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

/**
 * Floating editorial gallery: staggered offsets, tilt-on-hover, a camera
 * focus-ring cursor, and click-to-expand fullscreen with EXIF captions.
 */
export default function GalleryGrid({
  items,
  float = true,
}: {
  items: GalleryItem[];
  float?: boolean;
}) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const moveRing = (e: React.MouseEvent) => {
    const ring = ringRef.current;
    if (!ring) return;
    ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  };

  const setRing = (on: boolean) => {
    const ring = ringRef.current;
    if (ring) ring.style.opacity = on ? "1" : "0";
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={moveRing}
      onMouseEnter={() => setRing(true)}
      onMouseLeave={() => setRing(false)}
      className="cursor-none-fine relative"
    >
      {/* camera focus-ring cursor */}
      <div ref={ringRef} className="focus-ring-cursor" aria-hidden="true">
        <svg viewBox="0 0 84 84" width="84" height="84">
          <circle
            cx="42"
            cy="42"
            r="30"
            fill="none"
            stroke="#e6c88a"
            strokeWidth="1"
            opacity="0.85"
          />
          {/* AF corner brackets */}
          {[
            "M10 22V10h12",
            "M62 10h12v12",
            "M74 62v12H62",
            "M22 74H10V62",
          ].map((d) => (
            <path key={d} d={d} stroke="#e6c88a" strokeWidth="1.4" fill="none" opacity="0.6" />
          ))}
          <circle cx="42" cy="42" r="1.6" fill="#e6c88a" />
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
        {items.map((item, i) => (
          <Reveal
            key={item.id}
            delay={(i % 3) * 120}
            className={
              float
                ? i % 3 === 1
                  ? "lg:translate-y-14"
                  : i % 3 === 2
                    ? "lg:translate-y-7"
                    : ""
                : ""
            }
          >
            <TiltCard item={item} onExpand={() => setExpanded(i)} />
          </Reveal>
        ))}
      </div>

      <Lightbox
        items={items}
        index={expanded}
        onClose={() => setExpanded(null)}
        onNavigate={setExpanded}
      />
    </div>
  );
}

function TiltCard({
  item,
  onExpand,
}: {
  item: GalleryItem;
  onExpand: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 7}deg) rotateX(${(0.5 - py) * 7}deg) scale(1.015)`;
    card.style.setProperty("--glare-x", `${px * 100}%`);
    card.style.setProperty("--glare-y", `${py * 100}%`);
  };

  const onLeave = () => {
    const card = cardRef.current;
    if (card) card.style.transform = "";
  };

  return (
    <figure className="group">
      <button
        ref={cardRef}
        type="button"
        onClick={onExpand}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        aria-label={`Expand ${item.title}`}
        className="tilt-card relative block w-full cursor-pointer overflow-hidden border border-line/50 bg-ink-soft shadow-xl shadow-black/40"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="tilt-glare" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </button>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-display text-xl font-light text-cream italic">
            {item.title}
          </p>
          <p className="kicker mt-1 text-[0.6rem] text-gold-dim">
            {item.category}
          </p>
        </div>
        <p className="exif shrink-0">{item.exif}</p>
      </figcaption>
    </figure>
  );
}
