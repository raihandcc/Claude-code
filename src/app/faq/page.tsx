import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Common questions about maternity and portrait sessions, timing, and prints.",
};

const faqs = [
  {
    q: "When should I book my maternity session?",
    a: "The sweet spot is 28–34 weeks — the bump is beautifully present and you're still comfortable moving between poses. Booking a month or two ahead guarantees your week.",
  },
  {
    q: "What should I wear?",
    a: "Once you book, you'll receive a wardrobe guide and access to the studio's client closet. Soft, flowing fabrics in warm neutrals photograph best in the golden style this studio is known for.",
  },
  {
    q: "How long until I see my images?",
    a: "A short preview arrives within 48 hours. The complete, hand-finished gallery is delivered within three weeks, with prints and albums to follow.",
  },
  {
    q: "Can family join the session?",
    a: "Always. Partners and children are welcome in every collection — the quiet in-between moments with them are often the frames you'll treasure most.",
  },
];

export default function FAQPage() {
  return (
    <PageShell
      kicker="FAQ"
      title={
        <>
          Asked, <span className="text-gold-bright italic">answered</span>
        </>
      }
      intro="The questions every session begins with. Yours is welcome too."
    >
      <dl className="max-w-3xl divide-y divide-line/50 border-y border-line/50">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 90}>
            <div className="py-9">
              <dt className="font-display text-2xl font-light text-cream">
                {f.q}
              </dt>
              <dd className="mt-4 text-sm leading-relaxed font-light text-cream-dim">
                {f.a}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
      <div className="mt-24">
        <ComingSoon note="More answers are being added. If yours isn't here yet, it deserves a personal reply anyway." />
      </div>
    </PageShell>
  );
}
