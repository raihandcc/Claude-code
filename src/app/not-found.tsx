import Link from "next/link";
import ApertureMark from "@/components/ApertureMark";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <ApertureMark size={44} openness={0.12} className="text-gold-dim" />
      <p className="kicker mt-8">Frame Not Found</p>
      <h1 className="font-display mt-4 text-5xl font-light text-cream sm:text-6xl">
        Out of <span className="text-gold-bright italic">focus</span>
      </h1>
      <p className="mt-5 max-w-sm text-sm leading-relaxed font-light text-cream-dim">
        The page you were looking for isn&rsquo;t in this gallery. Let&rsquo;s
        bring you back into the light.
      </p>
      <Link
        href="/"
        className="mt-10 inline-block border border-gold/70 px-9 py-3.5 text-[0.7rem] tracking-[0.32em] text-gold-bright uppercase transition-all duration-500 hover:bg-gold hover:text-ink"
      >
        Back Home
      </Link>
    </div>
  );
}
