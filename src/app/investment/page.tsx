import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Investment",
  description: "Session collections and heirloom print investment details.",
};

const collections = [
  {
    name: "The Portrait Session",
    detail:
      "A focused hour of cinematic portraiture, one location, and a curated gallery of finished images.",
  },
  {
    name: "The Maternity Story",
    detail:
      "The signature experience — planned wardrobe and light, two settings, and a printed keepsake alongside your gallery.",
  },
  {
    name: "The Heirloom Collection",
    detail:
      "Everything in the Maternity Story, extended — fine-art album, framed prints, and a newborn follow-up session.",
  },
];

export default function InvestmentPage() {
  return (
    <PageShell
      kicker="Investment"
      title={
        <>
          Made to <span className="text-gold-bright italic">outlive</span> the
          moment
        </>
      }
      intro="Collections are being finalized — the outlines below show how sessions are structured. Full pricing arrives here soon."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {collections.map((c, i) => (
          <Reveal key={c.name} delay={i * 120}>
            <div className="flex h-full flex-col border border-line/60 bg-ink-soft/60 p-9 transition-colors duration-500 hover:border-gold-dim/60">
              <p className="font-display text-2xl font-light text-cream italic">
                {c.name}
              </p>
              <div className="gold-rule my-6" />
              <p className="text-sm leading-relaxed font-light text-cream-dim">
                {c.detail}
              </p>
              <p className="kicker mt-8 text-gold-dim">Details coming soon</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-24">
        <ComingSoon note="Full collection pricing and print catalogue are being finalized. Reach out for a current guide." />
      </div>
    </PageShell>
  );
}
