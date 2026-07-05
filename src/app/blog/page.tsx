import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories, sessions, and notes on light from Where Light Becomes Life.",
};

const upcoming = [
  {
    kicker: "Sessions",
    title: "A winter maternity story in window light",
  },
  {
    kicker: "Craft",
    title: "Why every gallery here begins at golden hour",
  },
  {
    kicker: "Prints",
    title: "Choosing heirloom paper: a love letter to matte",
  },
];

export default function BlogPage() {
  return (
    <PageShell
      kicker="Journal"
      title={
        <>
          Notes on <span className="text-gold-bright italic">light</span>
        </>
      }
      intro="Session stories, printing notes, and the occasional love letter to golden hour. First entries are being written."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {upcoming.map((post, i) => (
          <Reveal key={post.title} delay={i * 120}>
            <article className="flex h-full flex-col justify-between border border-line/60 bg-ink-soft/60 p-9">
              <div>
                <p className="kicker text-gold-dim">{post.kicker}</p>
                <h2 className="font-display mt-4 text-2xl leading-snug font-light text-cream">
                  {post.title}
                </h2>
              </div>
              <p className="kicker mt-10">Coming soon</p>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-24">
        <ComingSoon note="The journal opens with the site's first featured sessions." />
      </div>
    </PageShell>
  );
}
