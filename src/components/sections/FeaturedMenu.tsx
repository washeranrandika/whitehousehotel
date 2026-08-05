import Link from "next/link";
import { ArrowRight, Clock, Flame } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";

// Placeholder featured items — replaced by DB data in production
const featuredItems = [
  {
    id: "1",
    name: "Grilled Lobster",
    category: "Seafood",
    description: "Fresh lobster grilled to perfection with garlic butter and herbs",
    basePrice: 2800,
    prepTime: 25,
    spiceLevel: "MILD",
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    name: "Wedding Biryani",
    category: "Rice",
    description: "Aromatic basmati rice with tender chicken, saffron and whole spices",
    basePrice: 1200,
    prepTime: 35,
    spiceLevel: "MEDIUM",
    dietaryTags: [
      { name: "Halal", color: "#10B981" },
    ],
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    name: "Black Pepper Crab",
    category: "Seafood",
    description: "Sri Lankan blue swimmer crab in rich black pepper sauce",
    basePrice: 3200,
    prepTime: 30,
    spiceLevel: "HOT",
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1559742811-822863cc4536?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    name: "Coconut Fish Curry",
    category: "Seafood",
    description: "Traditional Sri Lankan fish curry simmered in coconut milk",
    basePrice: 950,
    prepTime: 20,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    name: "Chicken Kottu",
    category: "Chicken",
    description: "Classic Sri Lankan street-style kottu with shredded roti and vegetables",
    basePrice: 650,
    prepTime: 15,
    spiceLevel: "MILD",
    dietaryTags: [{ name: "Halal", color: "#10B981" }],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "6",
    name: "Mango Cheesecake",
    category: "Desserts",
    description: "Velvety mango cheesecake with a buttery biscuit base and mango coulis",
    basePrice: 450,
    prepTime: 5,
    spiceLevel: "NONE",
    dietaryTags: [{ name: "Vegetarian", color: "#8B5CF6" }],
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
  },
];

export function FeaturedMenu() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Chef's Selection"
          title="Featured Dishes"
          subtitle="Handpicked favourites that showcase the very best of our kitchen's craft"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-luxury border border-gray-100 hover:border-gold/40 hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] bg-stone-100 img-zoom relative overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-stone-400 text-sm">
                    {item.name}
                  </div>
                )}
                {/* Category & Chef Pick badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-[#0F2942]/90 backdrop-blur-md text-white text-[11px] font-semibold px-3.5 py-1 rounded-full shadow-md">
                    {item.category}
                  </span>
                </div>
                {/* Floating Price Tag */}
                <span className="absolute bottom-4 right-4 bg-gold text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-gold">
                  {formatPrice(item.basePrice)}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0F2942] group-hover:text-gold transition-colors mb-2">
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
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      {item.prepTime} mins
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-charcoal hover:bg-black text-white font-medium px-8 py-4 rounded-full transition-all duration-200 hover:gap-3"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
