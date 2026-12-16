import type { Metadata } from "next";
import { Prisma, MenuCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";
import { MenuClient, type MenuDish } from "./MenuClient";

export const metadata: Metadata = buildPageMetadata({
  title: "100% Halal Menu & Dining",
  description:
    "Explore 200+ additive-free, 100% Halal Sri Lankan Rice & Curry, coastal seafood, saffron dum biryani, hoppers, and desserts cooked fresh daily.",
  path: "/menu",
  ogTitle: "100% Halal Menu & Dining | White House Hotel",
  ogDescription:
    "200+ additive-free Sri Lankan Rice & Curry, coastal seafood, saffron dum biryani, hoppers, and artisanal desserts.",
  image: "/images/hero/kitchen.jpg",
  imageAlt: "Cast-Iron Garlic Butter Prawns - White House Kitchen",
  keywords: [
    "Halal Sri Lankan menu",
    "Sri Lankan rice and curry",
    "saffron chicken dum biryani",
    "garlic butter prawns Sri Lanka",
    "additive-free Halal dining",
  ],
});

type MenuItemWithRelations = Prisma.MenuItemGetPayload<{
  include: {
    category: true;
    images: true;
    dietaryTags: true;
  };
}>;

const fallbackMenuDishes: MenuDish[] = [
  {
    id: "wh-1",
    name: "Cast-Iron Garlic Butter Prawns",
    category: "Coastal Seafood",
    description:
      "Plump coastal lagoon prawns pan-seared in cast iron with roasted garlic, cultured butter, flat-leaf parsley, and charred lemon.",
    basePrice: 1800,
    prepTime: 18,
    spiceLevel: "MILD",
    isFeatured: true,
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/garlic_butter_prawns_1785926162414.png",
  },
  {
    id: "wh-2",
    name: "Saffron Chicken Dum Biryani",
    category: "Rice & Biryani",
    description:
      "Slow-braised spiced chicken layered with aged saffron basmati, crisp caramelised shallots, fresh mint chutney, and cooling raita.",
    basePrice: 1600,
    prepTime: 25,
    spiceLevel: "MEDIUM",
    isFeatured: true,
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/chicken_biryani_1785926200420.png",
  },
  {
    id: "wh-3",
    name: "Sri Lankan Lagoon Seafood Fried Rice",
    category: "Rice & Biryani",
    description:
      "Fragrant wok-tossed basmati rice with fresh prawns, tender calamari, crisp curry leaves, and whole roasted island spices.",
    basePrice: 1500,
    prepTime: 20,
    spiceLevel: "MEDIUM",
    isFeatured: true,
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/seafood_fried_rice_1785926143125.png",
  },
  {
    id: "wh-4",
    name: "Earthenware Roasted Beef Curry",
    category: "Clay-Pot Curries",
    description:
      "Slow-simmered dark roasted Ceylon spice beef curry cooked in clay pots with aromatic pandan, ginger, and toasted curry leaves.",
    basePrice: 1400,
    prepTime: 30,
    spiceLevel: "HOT",
    isFeatured: true,
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/beef_curry_1785926171528.png",
  },
  {
    id: "wh-5",
    name: "Wok-Glazed Devilled Chicken",
    category: "Island Signatures",
    description:
      "Crisp chicken tossed over high flame with sweet bell peppers, caramelised red onions, green chillies, and pure natural spice glaze.",
    basePrice: 1200,
    prepTime: 20,
    spiceLevel: "HOT",
    isFeatured: false,
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/devilled_chicken_1785926153812.png",
  },
  {
    id: "wh-6",
    name: "Lacy Egg Hoppers & Lunu Miris",
    category: "Morning & High Tea",
    description:
      "Crisp fermented rice-flour bowl hoppers cooked to order and served warm alongside stone-ground red chilli & lime sambol.",
    basePrice: 400,
    prepTime: 12,
    spiceLevel: "MEDIUM",
    isFeatured: false,
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/hoppers_1785926180683.png",
  },
  {
    id: "wh-7",
    name: "Spiced Kitul Jaggery Watalappam",
    category: "Artisanal Desserts",
    description:
      "Silky baked coconut milk custard sweetened with pure kithul jaggery, green cardamom, nutmeg, and roasted Sri Lankan cashews.",
    basePrice: 650,
    prepTime: 10,
    spiceLevel: "NONE",
    isFeatured: true,
    dietaryTags: [{ name: "100% Halal" }],
    image: "/images/food/watalappam_1785926189768.png",
  },
];

export default async function MenuPage() {
  let dbItems: MenuItemWithRelations[] = [];
  let dbCategories: MenuCategory[] = [];
  try {
    [dbItems, dbCategories] = await Promise.all([
      prisma.menuItem.findMany({
        where: { isAvailable: true },
        include: {
          category: true,
          images: { where: { isPrimary: true }, take: 1 },
          dietaryTags: true,
        },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.menuCategory.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
    ]);
  } catch (error) {
    console.error("Failed to fetch menu items:", error);
  }

  const mappedItems: MenuDish[] = dbItems.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category?.name || "Chef's Selection",
    description: item.description || "",
    basePrice: item.basePrice?.toNumber
      ? item.basePrice.toNumber()
      : Number(item.basePrice),
    prepTime: item.prepTime,
    spiceLevel: item.spiceLevel,
    isFeatured: item.isFeatured,
    dietaryTags: item.dietaryTags.map((t) => ({ name: t.name })),
    image:
      item.images?.[0]?.secureUrl ||
      "/images/food/garlic_butter_prawns_1785926162414.png",
  }));

  const useFallback = mappedItems.length === 0;
  const menuItems = useFallback ? fallbackMenuDishes : mappedItems;

  const uniqueCategories = useFallback
    ? Array.from(new Set(fallbackMenuDishes.map((d) => d.category)))
    : dbCategories.length > 0
      ? dbCategories.map((c) => c.name)
      : Array.from(new Set(mappedItems.map((d) => d.category)));

  const categories = ["All", ...uniqueCategories];

  const menuJsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${getSiteUrl()}/menu#menu`,
    name: `${SITE_NAME} - 100% Natural Halal Menu`,
    description:
      "Over 200 additive-free Sri Lankan Rice & Curry, coastal seafood, saffron biryanis, and artisanal desserts prepared fresh daily.",
    url: toAbsoluteUrl("/menu"),
    inLanguage: "en",
    hasMenuSection: uniqueCategories.map((categoryName) => ({
      "@type": "MenuSection",
      name: categoryName,
      hasMenuItem: menuItems
        .filter((item) => item.category === categoryName)
        .slice(0, 10)
        .map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description || undefined,
          image: toAbsoluteUrl(item.image),
          suitableForDiet: "https://schema.org/HalalDiet",
          offers: {
            "@type": "Offer",
            price: String(item.basePrice),
            priceCurrency: "LKR",
          },
        })),
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Menu & Dining", path: "/menu" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([menuJsonLd, breadcrumbJsonLd]),
        }}
      />
      <MenuClient categories={categories} menuItems={menuItems} />
    </>
  );
}
