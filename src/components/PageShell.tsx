import Reveal from "./Reveal";

/**
 * Shared shell for interior pages: kicker + serif title header on matte
 * black, then optional content. Keeps every future page visually consistent.
 */
export default function PageShell({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1400px] px-6 pt-40 pb-28 sm:px-10">
      <header className="max-w-3xl">
        <Reveal>
          <p className="kicker">{kicker}</p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="font-display mt-5 text-5xl leading-[1.05] font-light text-cream sm:text-7xl">
            {title}
          </h1>
        </Reveal>
        {intro && (
          <Reveal delay={200}>
            <p className="mt-7 max-w-xl text-base leading-relaxed font-light text-cream-dim">
              {intro}
            </p>
          </Reveal>
        )}
      </header>
      {children && <div className="mt-20">{children}</div>}
    </div>
  );
}
