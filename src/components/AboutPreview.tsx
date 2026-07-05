import Link from "next/link";
import Reveal from "./Reveal";

export default function AboutPreview() {
  return (
    <section className="relative border-y border-line/40 bg-ink-soft/50">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 py-28 sm:px-10 md:grid-cols-2 lg:gap-24">
        <Reveal className="relative">
          <div className="relative mx-auto max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-3 translate-x-4 translate-y-4 border border-gold-dim/40"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about.jpg"
              alt="Portrait of the photographer"
              loading="lazy"
              className="relative aspect-[4/5] w-full border border-line/60 object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="kicker">Behind the Lens</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display mt-4 text-4xl leading-tight font-light text-cream sm:text-5xl">
              Light is a language.
              <br />
              <span className="text-gold-bright italic">I learned to listen.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-7 space-y-5 text-[0.95rem] leading-relaxed font-light text-cream-dim">
              <p>
                I photograph the season of waiting — the quiet weeks before a
                name is spoken aloud, the hands resting where a heartbeat
                already lives. Every session is built like a small film:
                composed light, unhurried direction, and room for the honest
                moment to arrive on its own.
              </p>
              <p>
                My work lives in warm golds and deep shadows because that is
                how memory feels — not bright and loud, but glowing and
                certain. If you are carrying a new life, or simply want to be
                seen clearly, I would love to meet you in the light.
              </p>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <Link
              href="/about"
              className="kicker group mt-9 inline-block pb-1 transition-colors hover:text-gold-bright"
            >
              More about me
              <span className="mt-1 block h-px w-full origin-left bg-gold-dim/60 transition-transform duration-500 group-hover:scale-x-110" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
