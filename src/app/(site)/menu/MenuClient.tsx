"use client";

import { useState } from "react";
import { Search, Filter, Clock, Utensils, Flame } from "lucide-react";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";

export function MenuClient({
  categories,
  menuItems,
}: {
  categories: string[];
  menuItems: any[];
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const filtered = menuItems.filter((item) => {
    const matchCategory = activeCategory === "All" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchFeatured = !featuredOnly || item.isFeatured;
    return matchCategory && matchSearch && matchFeatured;
  });

  return (
    <>
      {/* Hero */}
      <div className="relative py-28 text-center overflow-hidden">
        <img
          src="/images/interior-dining.jpg"
          alt="White House Hotel Dining Room"
          className="absolute inset-0 w-full h-full object-cover filter brightness-75 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F38] via-[#0A1F38]/80 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <p className="text-[#E5A800] uppercase tracking-[0.3em] text-xs mb-4 font-semibold">100% Halal Fine Dining</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-4">Our Food Menu</h1>
          <p className="text-gray-200 text-lg max-w-xl mx-auto">
            Explore our authentic Sri Lankan Rice &amp; Curry, Sizzling Kottu, Biryanis, Fried Rice, and Seafood Specialties.
          </p>
        </div>
      </div>

      <section className="py-16 bg-[#F8FAFC] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          {/* Search + Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search dishes (e.g. Rice & Curry, Kottu, Biryani, Lobster)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-white rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#0056B3] focus:ring-2 focus:ring-[#0056B3]/20 shadow-sm"
              />
            </div>

            <button
              onClick={() => setFeaturedOnly(!featuredOnly)}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border text-sm font-semibold transition-all ${
                featuredOnly
                  ? "bg-[#E5A800] text-[#0A1F38] border-[#E5A800] shadow-gold"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[#0056B3]"
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>Chef&apos;s Specials Only</span>
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? "bg-[#0056B3] text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-[#0056B3] hover:text-[#0056B3]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
              <Utensils className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">No menu items match your search or filter.</p>
              <button
                onClick={() => { setActiveCategory("All"); setSearch(""); setFeaturedOnly(false); }}
                className="mt-4 text-xs font-bold text-[#0056B3] uppercase tracking-wider hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg overflow-hidden shadow-luxury border border-gray-100 hover:border-[#E5A800]/40 hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1"
                >
                  {/* Image Container */}
                  <div className="aspect-[4/3] bg-stone-100 img-zoom relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-[#0A1F38]/90 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-lg shadow-md">
                        {item.category}
                      </span>
                    </div>
                    <span className="absolute bottom-4 right-4 bg-[#E5A800] text-[#0A1F38] text-sm font-bold px-4 py-1 rounded-lg shadow-gold">
                      {formatPrice(item.basePrice)}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#0A1F38] group-hover:text-[#0056B3] transition-colors mb-2">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 flex-wrap">
                        <SpiceBadge level={item.spiceLevel} />
                        {item.dietaryTags?.map((tag: any) => (
                          <Badge key={tag.name} color={tag.color}>
                            {tag.name}
                          </Badge>
                        ))}
                      </div>
                      {item.prepTime && (
                        <div className="flex items-center gap-1 text-gray-400 text-xs font-medium">
                          <Clock className="w-3.5 h-3.5 text-[#E5A800]" />
                          {item.prepTime} mins
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
