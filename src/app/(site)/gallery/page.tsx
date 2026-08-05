import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse our gallery of restaurant dining, wedding halls, food, events, and hotel rooms at White House Hotel & Restaurant.",
};

const galleryImages = [
  { id: "1", category: "Hotel Premises", label: "White House Hotel Exterior Mansion", src: "/images/exterior-building.jpg" },
  { id: "2", category: "Buffet & Catering", label: "Luxury Buffet Chafing Dishes & Banquet Setup", src: "/images/buffet-hall.jpg" },
  { id: "3", category: "Dining Entrance", label: "Glass Door Entrance to Main Event Hall", src: "/images/interior-dining.jpg" },
  { id: "4", category: "Garden & Lawn", label: "Patio Dining & Red Umbrella Garden Seating", src: "/images/outdoor-patio.jpg" },
  { id: "5", category: "Signboard & Logo", label: "Official White House Hotel Signboard", src: "/images/logo-signboard.jpg" },
  { id: "6", category: "Hotel Premises", label: "Balcony & Columns Architectural View", src: "/images/exterior-building.jpg" },
  { id: "7", category: "Event Hall", label: "Banquet Hall & Table Setup", src: "/images/buffet-hall.jpg" },
  { id: "8", category: "Outdoor Garden", label: "Lawn & Patio Dining Area", src: "/images/outdoor-patio.jpg" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F2942] via-[#1E3A8A] to-[#0A192F] py-28 text-center">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Visual Stories</p>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-4">Our Gallery</h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto">
          A window into the beauty, elegance, and unforgettable moments at White House
        </p>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.map((img) => (
              <div
                key={img.id}
                className="img-zoom rounded-2xl overflow-hidden shadow-luxury group cursor-pointer bg-stone-100 relative aspect-[4/3]"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div>
                    <span className="text-gold text-xs font-semibold uppercase tracking-wider block">{img.category}</span>
                    <span className="text-white text-sm font-medium">{img.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
