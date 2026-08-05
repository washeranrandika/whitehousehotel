import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse our gallery of restaurant dining, wedding halls, food, events, and hotel rooms at White House Hotel & Restaurant.",
};

const galleryImages = [
  { id: "1", category: "Wedding", label: "Grand Wedding Hall Entrance" },
  { id: "2", category: "Food", label: "Lobster Platter" },
  { id: "3", category: "Restaurant", label: "Main Dining Area" },
  { id: "4", category: "Wedding", label: "Bridal Stage Setup" },
  { id: "5", category: "Food", label: "Wedding Biryani" },
  { id: "6", category: "Hotel", label: "Deluxe Suite" },
  { id: "7", category: "Events", label: "Corporate Dinner Gala" },
  { id: "8", category: "Food", label: "Seafood Spread" },
  { id: "9", category: "Wedding", label: "Candlelit Dinner Setting" },
  { id: "10", category: "Restaurant", label: "Private Dining Room" },
  { id: "11", category: "Events", label: "Birthday Celebration" },
  { id: "12", category: "Hotel", label: "Hotel Exterior" },
];

const categories = ["All", "Wedding", "Food", "Restaurant", "Hotel", "Events"];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from-charcoal to-[#3d2f20] py-28 text-center">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Visual Stories</p>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-4">Our Gallery</h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto">
          A window into the beauty, elegance, and unforgettable moments at White House
        </p>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={img.id}
                className={`img-zoom rounded-2xl overflow-hidden shadow-luxury group cursor-pointer bg-gradient-to-br from-stone-200 to-stone-300 relative ${
                  i % 7 === 0 ? "col-span-2 row-span-2" : ""
                } ${i % 7 === 0 ? "aspect-square" : "aspect-[4/3]"}`}
              >
                <div className="absolute inset-0 flex items-center justify-center text-stone-500 text-sm text-center px-4">
                  {img.label}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div>
                    <span className="text-gold text-xs font-semibold uppercase tracking-wider block">{img.category}</span>
                    <span className="text-white text-sm">{img.label}</span>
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
