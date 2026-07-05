import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "About",
  description: "The photographer behind Where Light Becomes Life.",
};

export default function AboutPage() {
  return (
    <PageShell
      kicker="About"
      title={
        <>
          Behind the <span className="text-gold-bright italic">lens</span>
        </>
      }
      intro="Light is a language. I learned to listen."
    >
      <div className="grid items-start gap-14 md:grid-cols-2 lg:gap-24">
        <Reveal>
          <div className="relative max-w-md">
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
        <div className="space-y-5 text-[0.95rem] leading-relaxed font-light text-cream-dim">
          <Reveal>
            <p>
              I came to photography the way most people come to the things
              that change them — sideways, and a little late. A borrowed
              camera, a winter window, and a single frame of my mother
              laughing in low sun. Nothing about that photograph was
              technically right. Everything about it was true.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <p>
              Years later, that is still the standard: true first, beautiful
              second — though I have learned the two usually arrive together
              when the light is warm and nobody is performing. I photograph
              maternity and portraits exclusively, because both are about the
              same thing: a person standing at the edge of who they are
              becoming.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p>
              When I am not photographing, I am printing — I believe the
              images that matter should live on paper, in your hands, on your
              walls, and one day in the hands of the person you were waiting
              for.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="mt-24">
        <ComingSoon note="The full story — studio, philosophy, and the printed-heirloom process — is being composed for this page." />
      </div>
    </PageShell>
  );
}
