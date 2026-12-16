import type { Metadata } from "next";
import { buildPageMetadata, SITE_NAME } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { VisitInfoBar } from "@/components/sections/VisitInfoBar";
import { ExperienceFeatures } from "@/components/sections/ExperienceFeatures";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FeaturedMenu } from "@/components/sections/FeaturedMenu";
import { WeddingShowcase } from "@/components/sections/WeddingShowcase";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { LatestBlogs } from "@/components/sections/LatestBlogs";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_NAME,
  absoluteTitle: "White House Hotel & Family Restaurant | Walasmulla",
  description:
    "100% natural Halal Sri Lankan dining, sunlit garden tables, boutique suites, and a 250-guest wedding ballroom on Hakmana Road, Nathuwala, Walasmulla.",
  path: "/",
  ogTitle: "White House Hotel & Family Restaurant | Walasmulla, Sri Lanka",
  ogDescription:
    "100% natural Halal Sri Lankan dining, sunlit boutique suites, and a 250-guest grand wedding ballroom on Hakmana Road, Nathuwala, Walasmulla.",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VisitInfoBar />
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
