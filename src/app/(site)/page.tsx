import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceFeatures } from "@/components/sections/ExperienceFeatures";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FeaturedMenu } from "@/components/sections/FeaturedMenu";
import { WeddingShowcase } from "@/components/sections/WeddingShowcase";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { LatestBlogs } from "@/components/sections/LatestBlogs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: {
    absolute:
      "White House Hotel & Family Restaurant | 100% Natural Halal Dining, Stays & 250-Guest Weddings",
  },
  description:
    "Experience 100% natural Halal Sri Lankan dining with zero artificial enhancers, sunlit garden tables, a 250-guest wedding ballroom, and tranquil boutique suites at White House Hotel & Family Restaurant.",
};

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
