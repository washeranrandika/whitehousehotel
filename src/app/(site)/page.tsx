import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceFeatures } from "@/components/sections/ExperienceFeatures";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FeaturedMenu } from "@/components/sections/FeaturedMenu";
import { WeddingShowcase } from "@/components/sections/WeddingShowcase";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { LatestBlogs } from "@/components/sections/LatestBlogs";
import { Testimonials } from "@/components/sections/Testimonials";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "White House Hotel & Restaurant | Premium Dining & Wedding Venue",
  description:
    "Experience luxury dining, elegant wedding halls, and premium hotel accommodation at White House Hotel & Restaurant — Sri Lanka's premier celebration destination.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExperienceFeatures />
      <AboutPreview />
      <FeaturedMenu />
      <WeddingShowcase />
      <ServicesOverview />
      <LatestBlogs />
      <Testimonials />
      <GalleryPreview />
      {/* <ContactCTA /> */}
    </>
  );
}
