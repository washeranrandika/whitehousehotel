import { prisma } from "@/lib/prisma";
import { MenuClient } from "./MenuClient";

export default async function MenuPage() {
  let dbItems: any[] = [];
  let dbCategories: any[] = [];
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
      })
    ]);
  } catch (error) {
    console.error("Failed to fetch menu items:", error);
  }

  const menuItems = dbItems.map(item => ({
    id: item.id,
    name: item.name,
    category: item.category?.name || "Uncategorized",
    description: item.description || "",
    basePrice: item.basePrice?.toNumber ? item.basePrice.toNumber() : Number(item.basePrice),
    prepTime: item.prepTime,
    spiceLevel: item.spiceLevel,
    isFeatured: item.isFeatured,
    dietaryTags: item.dietaryTags,
    image: item.images?.[0]?.secureUrl || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
  }));

  const categories = ["All", ...dbCategories.map(c => c.name)];

  return <MenuClient categories={categories} menuItems={menuItems} />;
}

