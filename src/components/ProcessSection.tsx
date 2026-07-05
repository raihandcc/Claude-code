import { processSteps } from "@/data/site";
import Reveal from "./Reveal";

export default function ProcessSection() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-28 sm:px-10 sm:py-36">
      <Reveal>
        <p className="kicker text-center">The Experience</p>
        <h2 className="font-display mx-auto mt-4 max-w-2xl text-center text-4xl leading-tight font-light text-cream sm:text-5xl">
          Four movements,
          <span className="text-gold-bright italic"> one story</span>
        </h2>
      </Reveal>

      <ol className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <Reveal key={step.number} delay={i * 130} as="li">
            <div className="group relative">
              <p className="font-display text-6xl font-light text-gold-dim/60 transition-colors duration-500 group-hover:text-gold">
                {step.number}
              </p>
              <div className="gold-rule my-6 origin-left" />
              <h3 className="font-display text-2xl font-normal tracking-[0.12em] text-cream uppercase">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed font-light text-cream-dim">
                {step.copy}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
