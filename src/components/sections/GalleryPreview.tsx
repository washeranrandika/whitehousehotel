"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp, ScaleFadeIn } from "@/components/ui/AnimatedSection";

const galleryImages = [
  { id: "1", category: "Hotel Exterior", label: "White House Premises", src: "/images/exterior-building.jpg" },
  { id: "2", category: "Event & Catering", label: "Buffet Banquet Hall", src: "/images/buffet-hall.jpg" },
  { id: "3", category: "Dining Area", label: "Main Event Hall Entrance", src: "/images/interior-dining.jpg" },
  { id: "4", category: "Outdoor Garden", label: "Garden Dining & Patio", src: "/images/outdoor-patio.jpg" },
  { id: "5", category: "Entrance & Brand", label: "Official Hotel Signboard", src: "/images/logo-signboard.jpg" },
];

export function GalleryPreview() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Our Gallery"
            title="Moments of Excellence"
            subtitle="A glimpse into the beauty, elegance, and memories created at White House"
          />
        </FadeUp>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
          {galleryImages.map((img, i) => (
            <ScaleFadeIn key={img.id} delay={i * 0.08} className={i === 0 ? "row-span-2" : ""}>
              <div
                className={`img-zoom rounded overflow-hidden shadow-luxury group cursor-pointer bg-stone-200 relative ${
                  i === 0 ? "min-h-[400px] h-full" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                  <span className="text-gold text-xs font-semibold uppercase tracking-wider block">
                    {img.category}
                  </span>
                  <span className="text-white text-sm font-medium">{img.label}</span>
                </div>
              </div>
            </ScaleFadeIn>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-white font-medium px-8 py-4 rounded-lg transition-all duration-200 hover:gap-3"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
