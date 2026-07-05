import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProcessSection from "@/components/ProcessSection";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "The Experience",
  description:
    "What a session with Where Light Becomes Life feels like, from first hello to heirloom prints.",
};

export default function ExperiencePage() {
  return (
    <PageShell
      kicker="The Experience"
      title={
        <>
          Slow, warm, <span className="text-gold-bright italic">unhurried</span>
        </>
      }
      intro="A session here is designed like a short film — planned light, gentle direction, and room for the honest moment to arrive."
    >
      <ProcessSection />
      <ComingSoon note="A full walk-through of the session experience — timelines, wardrobe guidance, and what to expect on the day — is on its way." />
    </PageShell>
  );
}
