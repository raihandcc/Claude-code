import Link from "next/link";
import ApertureMark from "./ApertureMark";
import Reveal from "./Reveal";

export default function ComingSoon({
  note = "This page is being composed — like every good frame, it takes a moment.",
}: {
  note?: string;
}) {
  return (
    <Reveal delay={250}>
      <div className="flex flex-col items-start gap-8 border-t border-line/50 pt-14">
        <ApertureMark size={34} openness={0.35} className="text-gold-dim" />
        <p className="max-w-md text-sm leading-relaxed font-light text-cream-dim">
          {note}
        </p>
        <Link
          href="/contact"
          className="kicker group pb-1 transition-colors hover:text-gold-bright"
        >
          In the meantime — say hello
          <span className="mt-1 block h-px w-full origin-left bg-gold-dim/60 transition-transform duration-500 group-hover:scale-x-110" />
        </Link>
      </div>
    </Reveal>
  );
}
