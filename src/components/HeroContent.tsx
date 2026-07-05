"use client";

import Link from "next/link";

/**
 * Hero copy + CTAs. `progress` (0-1) drives the staggered rise-in so the
 * intro dissolve can animate it; pass 1 with `animateIn` for the static hero.
 */
export default function HeroContent({
  progress = 1,
  animateIn = false,
}: {
  progress?: number;
  animateIn?: boolean;
}) {
  const style = (offset: number): React.CSSProperties => {
    if (animateIn) return {};
    const local = Math.min(1, Math.max(0, (progress - offset) / (1 - offset)));
    return {
      opacity: local,
      transform: `translateY(${(1 - local) * 26}px)`,
    };
  };

  const anim = (delay: number) =>
    animateIn ? { animation: `fade-in 1.4s ${delay}ms ease both` } : {};

  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
      <p className="kicker mb-6" style={{ ...style(0), ...anim(200) }}>
        Maternity &amp; Portrait Photography
      </p>
      <h1
        className="font-display max-w-5xl text-5xl leading-[1.05] font-light text-cream sm:text-7xl lg:text-8xl"
        style={{ ...style(0.05), ...anim(350) }}
      >
        Where Light
        <br />
        <span className="text-gold-bright italic">Becomes Life</span>
      </h1>
      <p
        className="mt-7 max-w-xl text-base leading-relaxed font-light text-cream-dim sm:text-lg"
        style={{ ...style(0.15), ...anim(550) }}
      >
        Cinematic maternity and portrait photography for the moments that
        become memories.
      </p>
      <div
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        style={{ ...style(0.3), ...anim(750) }}
      >
        <Link
          href="/portfolio"
          className="group relative border border-gold/70 px-9 py-3.5 text-[0.7rem] font-normal tracking-[0.32em] text-gold-bright uppercase transition-all duration-500 hover:bg-gold hover:text-ink"
        >
          View Portfolio
        </Link>
        <Link
          href="/contact"
          className="px-9 py-3.5 text-[0.7rem] font-normal tracking-[0.32em] text-cream-dim uppercase transition-colors duration-500 hover:text-cream"
        >
          Book a Session
          <span className="mt-1 block h-px w-full origin-left scale-x-50 bg-cream-dim/50 transition-transform duration-500 group-hover:scale-x-100" />
        </Link>
      </div>
    </div>
  );
}
