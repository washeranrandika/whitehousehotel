import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const galleryImages = [
  { id: "1", category: "Wedding", label: "Grand Wedding Hall" },
  { id: "2", category: "Food", label: "Lobster Platter" },
  { id: "3", category: "Restaurant", label: "Dining Area" },
  { id: "4", category: "Wedding", label: "Bridal Stage" },
  { id: "5", category: "Food", label: "Biryani Feast" },
  { id: "6", category: "Hotel", label: "Suite Room" },
];

export function GalleryPreview() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Our Gallery"
          title="Moments of Excellence"
          subtitle="A glimpse into the beauty, elegance, and memories created at White House"
        />

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={img.id}
              className={`img-zoom rounded-2xl overflow-hidden shadow-luxury group cursor-pointer bg-gradient-to-br from-stone-200 to-stone-300 relative ${
                i === 0 ? "row-span-2" : ""
              } ${i === 0 ? "aspect-auto min-h-[400px]" : "aspect-[4/3]"}`}
            >
              <div className="absolute inset-0 flex items-center justify-center text-stone-500 text-sm">
                {img.label}
              </div>
              {/* Category label overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-xs font-medium uppercase tracking-wider">
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-white font-medium px-8 py-4 rounded-full transition-all duration-200 hover:gap-3"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
