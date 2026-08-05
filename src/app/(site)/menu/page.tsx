"use client";

import { useState } from "react";
import { Search, Filter, Clock, Utensils, Flame } from "lucide-react";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatPrice } from "@/lib/utils";

const categories = [
  "All",
  "Rice & Curry",
  "Kottu Roti",
  "Fried Rice & Biryani",
  "Seafood Special",
  "Breakfast & Hoppers",
  "Desserts & Beverages",
];

const menuItems = [
  // ─── RICE & CURRY VARIATIONS ───
  {
    id: "rc-1",
    name: "White House Royal Rice & Curry Feast",
    category: "Rice & Curry",
    description: "Steaming red & white basmati served with 6 authentic village curries, fried fish/chicken, papadum, coconut sambol & fried chili",
    basePrice: 950,
    spiceLevel: "MEDIUM",
    prepTime: 15,
    isFeatured: true,
    dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Chef's Special", color: "#E5A800" }],
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rc-2",
    name: "Village Chicken Rice & Curry",
    category: "Rice & Curry",
    description: "Sri Lankan spicy chicken curry accompanied by dhal fry, pol sambol, gotukola mallum & fried eggplant pahi",
    basePrice: 850,
    spiceLevel: "HOT",
    prepTime: 15,
    isFeatured: true,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rc-3",
    name: "Sri Lankan Black Beef Rice & Curry",
    category: "Rice & Curry",
    description: "Slow-cooked dark roasted beef curry served with traditional vegetable curries, fried chili & crispy papadum",
    basePrice: 980,
    spiceLevel: "HOT",
    prepTime: 20,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rc-4",
    name: "Yellow Coconut Fish Rice & Curry",
    category: "Rice & Curry",
    description: "Fresh ocean fish simmered in coconut milk & goraka curry sauce served with organic rice & country sides",
    basePrice: 900,
    spiceLevel: "MEDIUM",
    prepTime: 15,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rc-5",
    name: "Authentic Polos (Jackfruit) Veg Rice & Curry",
    category: "Rice & Curry",
    description: "Tender baby jackfruit (Polos) curry cooked in clay pot, yellow dhal, fried pumpkin & fresh coconut sambol",
    basePrice: 650,
    spiceLevel: "MEDIUM",
    prepTime: 15,
    isFeatured: false,
    dietaryTags: [{ name: "Vegetarian", color: "#8B5CF6" }, { name: "Vegan", color: "#22C55E" }],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  },

  // ─── KOTTU VARIATIONS ───
  {
    id: "kt-1",
    name: "Cheese & Roast Chicken Kottu",
    category: "Kottu Roti",
    description: "Signature shredded godamba roti chopped with roast chicken, melted cheddar cheese, eggs & spicy chicken gravy",
    basePrice: 1150,
    spiceLevel: "MEDIUM",
    prepTime: 20,
    isFeatured: true,
    dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Bestseller", color: "#E5A800" }],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kt-2",
    name: "Special Mixed Seafood Kottu",
    category: "Kottu Roti",
    description: "Chopped godamba roti wok-fried with fresh prawns, cuttlefish, fish, eggs, leeks & Sri Lankan curry reduction",
    basePrice: 1350,
    spiceLevel: "HOT",
    prepTime: 20,
    isFeatured: true,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1559742811-822863cc4536?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kt-3",
    name: "Devilled Beef Kottu",
    category: "Kottu Roti",
    description: "Sizzling chopped roti stir-fried with tender devilled beef, capsicum, onions & rich spiced curry sauce",
    basePrice: 1100,
    spiceLevel: "HOT",
    prepTime: 20,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kt-4",
    name: "Dolphin Chicken Kottu (Cubed Roti)",
    category: "Kottu Roti",
    description: "Crispy cubed roti pieces tossed with juicy chicken, eggs, melted butter & creamy house curry sauce",
    basePrice: 1200,
    spiceLevel: "MEDIUM",
    prepTime: 20,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kt-5",
    name: "Classic Street Egg & Veggie Kottu",
    category: "Kottu Roti",
    description: "Street-style chopped roti with fried eggs, fresh carrots, leeks, onions & spicy vegetable gravy",
    basePrice: 650,
    spiceLevel: "MILD",
    prepTime: 15,
    isFeatured: false,
    dietaryTags: [{ name: "Vegetarian", color: "#8B5CF6" }],
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
  },

  // ─── FRIED RICE & BIRYANI VARIATIONS ───
  {
    id: "fr-1",
    name: "White House Mixed Special Fried Rice",
    category: "Fried Rice & Biryani",
    description: "Wok-fried long-grain basmati rice loaded with chicken, prawns, cuttlefish, eggs & garden vegetables served with chili paste",
    basePrice: 1400,
    spiceLevel: "MEDIUM",
    prepTime: 20,
    isFeatured: true,
    dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Chef's Special", color: "#E5A800" }],
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fr-2",
    name: "Royal Hyderabadi Chicken Biryani",
    category: "Fried Rice & Biryani",
    description: "Fragrant saffron basmati rice dum-cooked with tender marinated chicken, boiled egg, mint raita & malay pickle",
    basePrice: 1250,
    spiceLevel: "MEDIUM",
    prepTime: 25,
    isFeatured: true,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fr-3",
    name: "Indonesian Nasi Goreng",
    category: "Fried Rice & Biryani",
    description: "Spicy wok-fried rice served with grilled chicken satay skewers, sunny-side egg, prawn crackers & sambal blecan",
    basePrice: 1300,
    spiceLevel: "HOT",
    prepTime: 20,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fr-4",
    name: "Seafood Garlic Butter Fried Rice",
    category: "Fried Rice & Biryani",
    description: "Golden fried basmati rice tossed with garlic butter, prawns, cuttlefish, spring onions & soy reduction",
    basePrice: 1350,
    spiceLevel: "MILD",
    prepTime: 20,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fr-5",
    name: "Egg & Vegetable Fried Rice",
    category: "Fried Rice & Biryani",
    description: "Classic Chinese-style wok fried rice with scrambled eggs, sweet corn, green peas & scallions",
    basePrice: 750,
    spiceLevel: "MILD",
    prepTime: 15,
    isFeatured: false,
    dietaryTags: [{ name: "Vegetarian", color: "#8B5CF6" }],
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
  },

  // ─── SEAFOOD SPECIAL ───
  {
    id: "sf-1",
    name: "Grilled Garlic Butter Jumbo Lobster",
    category: "Seafood Special",
    description: "Fresh ocean lobster grilled with garlic herb butter, served with crispy french fries & fresh garden salad",
    basePrice: 3400,
    spiceLevel: "MILD",
    prepTime: 25,
    isFeatured: true,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sf-2",
    name: "Hot Garlic Black Pepper Crab",
    category: "Seafood Special",
    description: "Fresh lagoon swimmer crab drenched in rich black pepper garlic reduction and aromatic spices",
    basePrice: 3200,
    spiceLevel: "HOT",
    prepTime: 30,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1559742811-822863cc4536?auto=format&fit=crop&w=800&q=80",
  },

  // ─── BREAKFAST & HOPPERS ───
  {
    id: "bk-1",
    name: "Egg Hopper Platter with Katta Sambol",
    category: "Breakfast & Hoppers",
    description: "Crispy Sri Lankan egg hoppers served with spicy katta sambol, lunu miris & coconut milk dip",
    basePrice: 350,
    spiceLevel: "MEDIUM",
    prepTime: 10,
    isFeatured: false,
    dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Vegetarian", color: "#8B5CF6" }],
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
  },

  // ─── DESSERTS & BEVERAGES ───
  {
    id: "ds-1",
    name: "Velvety Mango Cheesecake",
    category: "Desserts & Beverages",
    description: "Creamy mango cheesecake with natural mango coulis and white chocolate shavings",
    basePrice: 450,
    spiceLevel: "NONE",
    prepTime: 5,
    isFeatured: false,
    dietaryTags: [{ name: "Vegetarian", color: "#8B5CF6" }],
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "bv-1",
    name: "Premium Ceylon Pure Black Tea",
    category: "Desserts & Beverages",
    description: "Authentic single-origin Ceylon tea brewed to perfection",
    basePrice: 180,
    spiceLevel: "NONE",
    prepTime: 5,
    isFeatured: false,
    dietaryTags: [{ name: "Vegan", color: "#22C55E" }],
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
  },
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
                        {item.dietaryTags.map((tag) => (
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
