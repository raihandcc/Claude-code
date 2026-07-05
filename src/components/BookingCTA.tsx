import Link from "next/link";
import Reveal from "./Reveal";

/**
 * Closing call-to-action — the aperture motif returns as a slowly turning
 * iris of blades behind the invitation.
 */
export default function BookingCTA() {
  return (
    <section className="relative overflow-hidden border-t border-line/40 bg-black">
      {/* aperture motif */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center opacity-[0.16]"
      >
        <svg
          viewBox="-50 -50 100 100"
          className="aperture-slow-spin h-[150vw] w-[150vw] max-h-[1100px] max-w-[1100px] sm:h-[70vw] sm:w-[70vw]"
        >
          <circle cx="0" cy="0" r="46" fill="none" stroke="#c6a15b" strokeWidth="0.35" />
          <circle cx="0" cy="0" r="30" fill="none" stroke="#c6a15b" strokeWidth="0.2" opacity="0.7" />
          {Array.from({ length: 9 }).map((_, i) => {
            const angle = (i * 360) / 9;
            return (
              <line
                key={i}
                x1="-38"
                y1="12"
                x2="30"
                y2="12"
                stroke="#c6a15b"
                strokeWidth="0.3"
                transform={`rotate(${angle})`}
              />
            );
          })}
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.08),transparent_55%)]"
      />

      <div className="relative mx-auto flex min-h-[70svh] max-w-4xl flex-col items-center justify-center px-6 py-32 text-center">
        <Reveal>
          <p className="kicker">The Next Chapter Is Yours</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="font-display mt-6 text-4xl leading-[1.12] font-light text-cream sm:text-6xl">
            Let&rsquo;s create something
            <br />
            <span className="text-gold-bright italic">beautiful together.</span>
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-7 max-w-lg text-base leading-relaxed font-light text-cream-dim">
            Sessions are intentionally limited each month so every story gets
            the light it deserves. Tell me about yours.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <Link
            href="/contact"
            className="mt-11 inline-block border border-gold/70 px-11 py-4 text-[0.7rem] tracking-[0.32em] text-gold-bright uppercase transition-all duration-500 hover:bg-gold hover:text-ink"
          >
            Book a Session
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
