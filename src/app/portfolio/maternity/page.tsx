import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import GalleryGrid from "@/components/GalleryGrid";
import { itemsByCategory } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Maternity Portfolio",
  description:
    "Cinematic maternity photography — the season of waiting, held in warm light.",
};

export default function MaternityPage() {
  return (
    <PageShell
      kicker="Portfolio — Maternity"
      title={
        <>
          The season of <span className="text-gold-bright italic">waiting</span>
        </>
      }
      intro="Golden light, quiet rooms, and the extraordinary ordinary weeks before a name is spoken aloud."
    >
      <GalleryGrid items={itemsByCategory("maternity")} float={false} />
    </PageShell>
  );
}
