import Link from "next/link";
import { ArrowRight, Clock, Utensils } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";

const featuredItems = [
  {
    id: "rc-1",
    name: "White House Royal Rice & Curry Feast",
    category: "Rice & Curry",
    description: "Steaming red & white basmati with 6 village curries, fried fish/chicken, papadum & coconut sambol",
    basePrice: 950,
    prepTime: 15,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Special", color: "#E5A800" }],
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kt-1",
    name: "Cheese & Roast Chicken Kottu",
    category: "Kottu Roti",
    description: "Signature shredded roti chopped with roast chicken, melted cheese, eggs & spicy gravy",
    basePrice: 1150,
    prepTime: 20,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Bestseller", color: "#E5A800" }],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fr-1",
    name: "White House Special Fried Rice",
    category: "Fried Rice & Biryani",
    description: "Wok-fried basmati rice loaded with chicken, prawns, cuttlefish, eggs & chili paste",
    basePrice: 1400,
    prepTime: 20,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "Halal", color: "#10B981" }, { name: "Chef's Special", color: "#E5A800" }],
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fr-2",
    name: "Royal Hyderabadi Chicken Biryani",
    category: "Fried Rice & Biryani",
    description: "Fragrant saffron basmati rice dum-cooked with tender chicken, egg & mint raita",
    basePrice: 1250,
    prepTime: 25,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kt-2",
    name: "Special Mixed Seafood Kottu",
    category: "Kottu Roti",
    description: "Chopped godamba roti wok-fried with fresh prawns, cuttlefish, fish & curry reduction",
    basePrice: 1350,
    prepTime: 20,
    spiceLevel: "HOT",
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1559742811-822863cc4536?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sf-1",
    name: "Grilled Garlic Jumbo Lobster",
    category: "Seafood Special",
    description: "Fresh ocean lobster grilled with garlic herb butter, french fries & garden salad",
    basePrice: 3400,
    prepTime: 25,
    spiceLevel: "MILD",
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=800&q=80",
  },
];

export function FeaturedMenu() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="100% Halal Chef's Selection"
          title="Featured Food Dishes"
          subtitle="Handpicked Sri Lankan Rice & Curry, Kottu, Biryani, Fried Rice, and Seafood Specialties"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded overflow-hidden shadow-luxury border border-gray-100 hover:border-[#E5A800]/40 hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] bg-stone-100 img-zoom relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-[#0A1F38]/90 backdrop-blur-md text-white text-[11px] font-semibold px-3.5 py-1 rounded shadow-md">
                    {item.category}
                  </span>
                </div>
                <span className="absolute bottom-4 right-4 bg-[#E5A800] text-[#0A1F38] text-sm font-bold px-4 py-1.5 rounded shadow-gold">
                  {formatPrice(item.basePrice)}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0A1F38] group-hover:text-[#0056B3] transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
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

        {/* View Full Menu CTA */}
        <div className="text-center mt-14">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-[#0056B3] hover:bg-[#003875] text-white text-sm font-bold uppercase tracking-wider px-8 py-4 rounded transition-all shadow-md hover:gap-3"
          >
            <Utensils className="w-4 h-4 text-[#E5A800]" />
            <span>Explore Full Food Menu</span>
            <ArrowRight className="w-4 h-4 text-[#E5A800]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
