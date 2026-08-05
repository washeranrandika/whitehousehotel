"use client";

import { useState } from "react";
import { Search, Filter, Clock } from "lucide-react";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatPrice } from "@/lib/utils";

const categories = ["All", "Rice", "Seafood", "Chicken", "Beef", "Desserts", "Beverages", "Breakfast", "Wedding Packages"];

const menuItems = [
  { id: "1", name: "Grilled Lobster", category: "Seafood", description: "Fresh lobster grilled with garlic butter and herbs", basePrice: 2800, spiceLevel: "MILD", prepTime: 25, isFeatured: true, dietaryTags: [{ name: "Halal", color: "#10B981" }], image: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=800&q=80" },
  { id: "2", name: "Wedding Biryani", category: "Rice", description: "Aromatic basmati rice with tender chicken and saffron", basePrice: 1200, spiceLevel: "MEDIUM", prepTime: 35, isFeatured: true, dietaryTags: [{ name: "Halal", color: "#10B981" }], image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80" },
  { id: "3", name: "Black Pepper Crab", category: "Seafood", description: "Blue swimmer crab in rich black pepper sauce", basePrice: 3200, spiceLevel: "HOT", prepTime: 30, isFeatured: false, dietaryTags: [{ name: "Halal", color: "#10B981" }], image: "https://images.unsplash.com/photo-1559742811-822863cc4536?auto=format&fit=crop&w=800&q=80" },
  { id: "4", name: "Coconut Fish Curry", category: "Seafood", description: "Traditional Sri Lankan fish curry in coconut milk", basePrice: 950, spiceLevel: "MEDIUM", prepTime: 20, isFeatured: false, dietaryTags: [{ name: "Halal", color: "#10B981" }], image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80" },
  { id: "5", name: "Chicken Kottu", category: "Chicken", description: "Classic Sri Lankan kottu with shredded roti and vegetables", basePrice: 650, spiceLevel: "MILD", prepTime: 15, isFeatured: true, dietaryTags: [{ name: "Halal", color: "#10B981" }], image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80" },
  { id: "6", name: "Mango Cheesecake", category: "Desserts", description: "Velvety mango cheesecake with mango coulis", basePrice: 450, spiceLevel: "NONE", prepTime: 5, isFeatured: false, dietaryTags: [{ name: "Vegetarian", color: "#8B5CF6" }], image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80" },
  { id: "7", name: "Mutton Curry", category: "Beef", description: "Slow-cooked mutton curry with aromatic spices", basePrice: 1100, spiceLevel: "HOT", prepTime: 45, isFeatured: false, dietaryTags: [{ name: "Halal", color: "#10B981" }], image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80" },
  { id: "8", name: "Ceylon Tea", category: "Beverages", description: "Premium Ceylon tea brewed to perfection", basePrice: 180, spiceLevel: "NONE", prepTime: 5, isFeatured: false, dietaryTags: [{ name: "Vegan", color: "#22C55E" }], image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80" },
  { id: "9", name: "Hoppers (Egg)", category: "Breakfast", description: "Crispy Sri Lankan egg hoppers with sambol", basePrice: 280, spiceLevel: "MILD", prepTime: 10, isFeatured: false, dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Vegetarian", color: "#8B5CF6" }], image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80" },
];

export default function MenuPage() {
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4 font-semibold">Fine Dining</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-4">Our Menu</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            A culinary journey through the finest Sri Lankan and international cuisine
          </p>
        </div>
      </div>

      <section className="py-16 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          {/* Search + Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
              />
            </div>
            <button
              onClick={() => setFeaturedOnly(!featuredOnly)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-medium transition-all ${
                featuredOnly
                  ? "border-gold bg-gold text-white"
                  : "border-gray-200 text-gray-600 hover:border-gold"
              }`}
            >
              <Filter className="w-4 h-4" />
              Chef&apos;s Picks Only
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-gold text-white shadow-gold"
                    : "bg-cream text-gray-600 hover:bg-gold/10 hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">No dishes found. Try a different search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-luxury card-hover group"
                >
                  {/* Image */}
                  <div className="aspect-[4/3] bg-stone-100 img-zoom relative overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-stone-400 text-sm">
                        {item.name}
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 px-3 py-1 rounded-full shadow-sm">
                        {item.category}
                      </span>
                      {item.isFeatured && (
                        <span className="bg-gold text-white text-xs font-medium px-3 py-1 rounded-full shadow-sm">
                          Chef&apos;s Pick
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-gold transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-gold font-bold text-sm whitespace-nowrap ml-2">
                        {formatPrice(item.basePrice)}
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2 items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        <SpiceBadge level={item.spiceLevel} />
                        {item.dietaryTags.map((tag) => (
                          <Badge key={tag.name} color={tag.color}>{tag.name}</Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <Clock className="w-3 h-3" />
                        {item.prepTime}m
                      </div>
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
