import type { Metadata } from "next";
import { buildPageMetadata, SITE_NAME } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceFeatures } from "@/components/sections/ExperienceFeatures";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FeaturedMenu } from "@/components/sections/FeaturedMenu";
import { WeddingShowcase } from "@/components/sections/WeddingShowcase";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { LatestBlogs } from "@/components/sections/LatestBlogs";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_NAME,
  absoluteTitle: "White House Hotel & Family Restaurant | Dining & Weddings",
  description:
    "Experience 100% natural Halal Sri Lankan dining with zero artificial enhancers, garden tables, boutique suites, and a 250-guest wedding ballroom.",
  path: "/",
  ogTitle: "White House Hotel & Family Restaurant | Dining, Stays & Weddings",
  ogDescription:
    "100% natural Halal Sri Lankan dining, sunlit boutique suites, and a 250-guest grand wedding ballroom.",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExperienceFeatures />
      <AboutPreview />
      <FeaturedMenu />
      <WeddingShowcase />
      <GalleryPreview />
      <Testimonials />
      <LatestBlogs />
    </>
  );
}
