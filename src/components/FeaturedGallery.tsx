import Link from "next/link";
import { featuredItems } from "@/lib/gallery";
import GalleryGrid from "./GalleryGrid";
import Reveal from "./Reveal";

export default function FeaturedGallery() {
  return (
    <section className="relative mx-auto max-w-[1600px] px-6 py-28 sm:px-10 sm:py-36" id="portfolio">
      <Reveal>
        <p className="kicker">Featured Work</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display max-w-xl text-4xl leading-tight font-light text-cream sm:text-6xl">
            Moments, held in <span className="text-gold-bright italic">gold</span>
          </h2>
          <Link
            href="/portfolio"
            className="kicker group pb-1 transition-colors hover:text-gold-bright"
          >
            View full portfolio
            <span className="mt-1 block h-px w-full origin-left bg-gold-dim/60 transition-transform duration-500 group-hover:scale-x-110" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-16 lg:mt-24">
        <GalleryGrid items={featuredItems()} />
      </div>
    </section>
  );
}
