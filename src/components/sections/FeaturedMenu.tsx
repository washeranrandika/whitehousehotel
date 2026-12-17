import Link from "next/link";
import Image from "@/components/ui/SmartImage";
import { ArrowRight, Clock, Utensils, Sparkles } from "lucide-react";
import { Prisma } from "@prisma/client";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { LinkButton } from "@/components/ui/LinkButton";

type MenuItemWithRelations = Prisma.MenuItemGetPayload<{
  include: {
    category: true;
    images: true;
    dietaryTags: true;
  };
}>;

function isKnownImageSource(src: string) {
  return (
    src.startsWith("/") ||
    src.includes("res.cloudinary.com") ||
    src.includes("images.unsplash.com")
  );
}

interface FeaturedDish {
  id: string;
  name: string;
  category: string;
  description: string;
  basePrice: number;
  prepTime: number | null;
  spiceLevel: string;
  dietaryTags: { name: string }[];
  image: string;
}

const fallbackDishes: FeaturedDish[] = [
  {
    id: "fallback-2",
    name: "Cast-Iron Garlic Butter Prawns",
    category: "Coastal Seafood",
    description:
      "Plump coastal prawns pan-seared in cast iron with roasted garlic, cultured butter, flat-leaf parsley, and charred lemon.",
    basePrice: 1800,
    prepTime: 18,
    spiceLevel: "MILD",
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/garlic_butter_prawns_1785926162414.png",
  },
  {
    id: "fallback-5",
    name: "Saffron Chicken Dum Biryani",
    category: "Heritage Rice",
    description:
      "Slow-braised spiced chicken layered with aged saffron basmati, crisp caramelised shallots, fresh mint chutney, and cooling raita.",
    basePrice: 1600,
    prepTime: 25,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/chicken_biryani_1785926200420.png",
  },
  {
    id: "fallback-1",
    name: "Sri Lankan Lagoon Seafood Fried Rice",
    category: "Wok & Rice",
    description:
      "Fragrant wok-tossed basmati rice with lagoon prawns, tender calamari, crisp curry leaves, and whole roasted spices.",
    basePrice: 1500,
    prepTime: 20,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "Halal" }],
    image: "/images/food/seafood_fried_rice_1785926143125.png",
  },
  {
    id: "fallback-6",
    name: "Earthenware Roasted Beef Curry",
    category: "Clay-Pot Classics",
    description:
      "Slow-simmered dark roasted Ceylon spice beef curry cooked in clay pots with aromatic pandan, ginger, and curry leaves.",
    basePrice: 1400,
    prepTime: 30,
    spiceLevel: "HOT",
    dietaryTags: [{ name: "Halal" }],
    image: "/images/food/beef_curry_1785926171528.png",
  },
  {
    id: "fallback-3",
    name: "Wok-Glazed Devilled Chicken",
    category: "Island Signatures",
    description:
      "Crisp chicken tossed over high flame with sweet bell peppers, caramelised red onions, green chillies, and pure spice glaze.",
    basePrice: 1200,
    prepTime: 20,
    spiceLevel: "HOT",
    dietaryTags: [{ name: "Halal" }],
    image: "/images/food/devilled_chicken_1785926153812.png",
  },
  {
    id: "fallback-4",
    name: "Lacy Egg Hoppers & Lunu Miris",
    category: "Morning & High Tea",
    description:
      "Crisp fermented rice-flour bowl hoppers cooked to order and served warm with freshly stone-ground red chilli sambol.",
    basePrice: 400,
    prepTime: 12,
    spiceLevel: "MEDIUM",
    dietaryTags: [{ name: "Halal" }],
    image: "/images/food/hoppers_1785926180683.png",
  },
];

export async function FeaturedMenu() {
  let dbItems: MenuItemWithRelations[] = [];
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

  const mappedItems: FeaturedDish[] = dbItems.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category?.name || "Chef's Selection",
    description: item.description || "",
    basePrice: item.basePrice?.toNumber ? item.basePrice.toNumber() : Number(item.basePrice),
    prepTime: item.prepTime,
    spiceLevel: item.spiceLevel,
    dietaryTags: item.dietaryTags || [],
    image:
      item.images?.[0]?.secureUrl ||
      "/images/food/garlic_butter_prawns_1785926162414.png",
  }));

  const featuredItems = mappedItems.length>= 4 ? mappedItems : fallbackDishes;
  const spotlightDishes = featuredItems.slice(0, 2);
  const ledgerDishes = featuredItems.slice(2, 6);

  return (
    <section className="py-12 sm:py-20 lg:py-32 short:py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 border-b border-tertiary/10">
          <div className="max-w-2xl">
            <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
              03 · From the Pass · 100% Natural &amp; Halal
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-primary tracking-[-0.015em] leading-[1.03]">
              Crafted Daily,{" "}
              <span className="italic text-primary">Free of Artifice.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-tertiary text-sm font-normal max-w-sm lg:text-right leading-relaxed">
              Every sauce, spice roast, and coastal plate is cooked fresh to order
              without artificial flavour enhancers.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary hover:text-primary transition-colors group"
           >
              <span>Explore Full 200+ Dish Menu</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        
        <div className="mobile-rail grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 mt-7 sm:mt-12">
          {spotlightDishes.map((dish, idx) => (
            <article
              key={dish.id}
              className="reveal-card group bg-secondary rounded-2xl overflow-hidden border border-tertiary/8 shadow-lg hover:shadow-lg transition-all duration-500 flex flex-col"
              style={{ animationDelay: `${idx * 0.1}s` }}
           >
              <Link
                href="/menu"
                className="block relative aspect-[16/10] overflow-hidden bg-secondary"
             >
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized={!isKnownImageSource(dish.image)}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-primary/80 backdrop-blur-md text-secondary text-xs uppercase tracking-[0.2em] font-semibold px-3.5 py-1.5 rounded-none">
                  <Sparkles className="w-3 h-3 text-secondary" />
                  <span>Chef&apos;s Signature</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-secondary/95 backdrop-blur-md text-primary font-semibold text-sm tabular-nums px-4 py-1.5 rounded-none shadow-md">
                  {formatPrice(dish.basePrice)}
                </div>
              </Link>

              <div className="p-4 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-primary font-semibold mb-2">
                    <span>{dish.category}</span>
                    {dish.prepTime && (
                      <span className="inline-flex items-center gap-1 text-tertiary font-normal">
                        <Clock className="w-3 h-3 text-primary" />
                        {dish.prepTime} min
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-3xl font-normal text-primary group-hover:text-primary transition-colors mb-2.5">
                    {dish.name}
                  </h3>
                  <p className="text-tertiary text-sm leading-relaxed font-normal mb-5">
                    {dish.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-tertiary/8">
                  <div className="flex items-center gap-2 flex-wrap">
                    <SpiceBadge level={dish.spiceLevel} />
                    {dish.dietaryTags.map((tag) => (
                      <Badge key={tag.name}>
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                  <Link
                    href="/menu"
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-primary group-hover:text-primary inline-flex items-center gap-1.5"
                 >
                    <span>Order / View</span>
                    <ArrowRight className="w-3 h-3 text-primary" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        
        {ledgerDishes.length> 0 && (
          <div className="mt-6 sm:mt-10 bg-secondary rounded-2xl border border-tertiary/8 p-4 sm:p-10">
            <div className="flex items-center justify-between pb-3.5 sm:pb-5 mb-4 sm:mb-7 border-b border-tertiary/10">
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-primary">
                Selected House Classics · À La Carte
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-tertiary hidden sm:inline">
                Dine-In · Garden Lawn · Takeaway
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 sm:gap-x-10 gap-y-5 sm:gap-y-8">
              {ledgerDishes.map((item) => (
                <Link
                  key={item.id}
                  href="/menu"
                  className="group flex items-start gap-4 sm:gap-5"
               >
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-tertiary/10 bg-secondary">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      unoptimized={!isKnownImageSource(item.image)}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-serif text-2xl font-normal text-primary group-hover:text-primary transition-colors leading-tight truncate">
                        {item.name}
                      </h4>
                      <span className="text-sm font-semibold text-primary tabular-nums shrink-0">
                        {formatPrice(item.basePrice)}
                      </span>
                    </div>

                    <p className="text-xs uppercase tracking-[0.18em] text-primary font-medium mt-0.5 mb-1.5">
                      {item.category}
                      {item.prepTime ? ` · ${item.prepTime} min` : ""}
                    </p>

                    <p className="text-xs sm:text-sm text-tertiary font-normal leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs uppercase tracking-[0.18em] text-tertiary">
            Breakfast · Rice &amp; Curry · Coastal Seafood · Biryanis · Artisanal Desserts
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <LinkButton
              variant="outline"
              size="md"
              href="/contact?type=Table%20Reservation#booking-form"
              className="gap-2.5"
           >
              <span>Book a Dining Table</span>
            </LinkButton>
            <LinkButton
              variant="primary"
              size="md"
              href="/menu"
              className="gap-2.5 px-7 group"
           >
              <Utensils className="w-3.5 h-3.5 text-secondary" />
              <span>Full Digital Menu</span>
              <ArrowRight className="w-4 h-4 text-secondary transition-transform group-hover:translate-x-1" />
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
