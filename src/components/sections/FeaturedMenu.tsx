import Link from "next/link";
import { ArrowRight, Clock, Utensils } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { prisma } from "@/lib/prisma";

export async function FeaturedMenu() {
  let dbItems: any[] = [];
  try {
    dbItems = await prisma.menuItem.findMany({
      where: { isFeatured: true, isAvailable: true },
      include: {
        category: true,
        images: { where: { isPrimary: true }, take: 1 },
        dietaryTags: true,
      },
      take: 6,
    });
  } catch (error) {
    console.error("Failed to fetch featured menu items:", error);
  }

  const featuredItems = dbItems.map(item => ({
    id: item.id,
    name: item.name,
    category: item.category?.name || "Uncategorized",
    description: item.description || "",
    basePrice: item.basePrice?.toNumber ? item.basePrice.toNumber() : Number(item.basePrice),
    prepTime: item.prepTime,
    spiceLevel: item.spiceLevel,
    dietaryTags: item.dietaryTags,
    image: item.images?.[0]?.secureUrl || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  }));

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Head of Chef Special — 100% Natural & Healthy"
          title="Featured Food Dishes"
          subtitle="Handpicked Sri Lankan Rice & Curry, Kottu, Biryani, Fried Rice, and Seafood Specialties — prepared with natural healthy foods and zero artificial taste items."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {featuredItems.map((item, i) => (
            <div
              key={item.id}
              className="reveal-card bg-white rounded overflow-hidden shadow-luxury border border-gray-100 hover:border-[#E5A800]/40 hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1"
              style={{ animationDelay: `${i * 0.12}s` }}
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
                    {item.dietaryTags.map((tag: any) => (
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

