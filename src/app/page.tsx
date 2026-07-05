import CinematicIntro from "@/components/CinematicIntro";
import FeaturedGallery from "@/components/FeaturedGallery";
import AboutPreview from "@/components/AboutPreview";
import ProcessSection from "@/components/ProcessSection";
import BookingCTA from "@/components/BookingCTA";
import { resolveIntroMedia } from "@/lib/media";

export default function HomePage() {
  const media = resolveIntroMedia();

  return (
    <>
      <CinematicIntro
        segments={media.segments}
        mobileSegments={media.mobileSegments}
        poster={media.poster}
        heroImage="/images/hero.jpg"
      />
      <FeaturedGallery />
      <AboutPreview />
      <ProcessSection />
      <BookingCTA />
    </>
  );
}
