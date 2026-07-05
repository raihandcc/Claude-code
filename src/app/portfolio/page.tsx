import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import GalleryGrid from "@/components/GalleryGrid";
import Reveal from "@/components/Reveal";
import { categories } from "@/data/site";
import { featuredItems, itemsByCategory } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected maternity and portrait photography in warm, cinematic light.",
};

export default function PortfolioPage() {
  return (
    <PageShell
      kicker="Portfolio"
      title={
        <>
          Selected <span className="text-gold-bright italic">work</span>
        </>
      }
      intro="Two bodies of work, one language of light. Choose a collection, or wander the highlights below."
    >
      <div className="grid gap-8 sm:grid-cols-2">
        {categories.map((cat, i) => {
          const cover = itemsByCategory(cat.slug)[0];
          return (
            <Reveal key={cat.slug} delay={i * 120}>
              <Link
                href={`/portfolio/${cat.slug}`}
                className="group relative block overflow-hidden border border-line/50"
              >
                {cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cover.image}
                    alt={`${cat.label} collection cover`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
                  />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <span className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4">
                  <span>
                    <span className="font-display block text-3xl font-light text-cream italic">
                      {cat.label}
                    </span>
                    <span className="mt-2 block max-w-xs text-xs leading-relaxed font-light text-cream-dim">
                      {cat.description}
                    </span>
                  </span>
                  <span className="kicker shrink-0 text-gold-bright opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    Enter →
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-28">
        <Reveal>
          <p className="kicker mb-12">Highlights</p>
        </Reveal>
        <GalleryGrid items={featuredItems()} />
      </div>
    </PageShell>
  );
}
