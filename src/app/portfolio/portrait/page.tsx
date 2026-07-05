import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import GalleryGrid from "@/components/GalleryGrid";
import { itemsByCategory } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Portrait Portfolio",
  description:
    "Quiet, honest portraiture — one face, one light, one moment held still.",
};

export default function PortraitPage() {
  return (
    <PageShell
      kicker="Portfolio — Portrait"
      title={
        <>
          One face, <span className="text-gold-bright italic">one light</span>
        </>
      }
      intro="Portraits made slowly, in cinematic shadow and warm gold — honest above all."
    >
      <GalleryGrid items={itemsByCategory("portrait")} float={false} />
    </PageShell>
  );
}
