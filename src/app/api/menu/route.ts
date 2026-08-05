import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.menuItem.findMany({
      where: { isAvailable: true },
      include: {
        category: true,
        images: { orderBy: { isPrimary: "desc" } },
        variations: true,
        dietaryTags: true,
      },
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }],
    });
    return NextResponse.json(items);
  } catch (error) {
    console.error("Menu items error:", error);
    return NextResponse.json({ error: "Failed to fetch items" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const item = await prisma.menuItem.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        categoryId: body.categoryId,
        basePrice: body.basePrice,
        spiceLevel: body.spiceLevel || "NONE",
        prepTime: body.prepTime,
        isAvailable: body.isAvailable ?? true,
        isFeatured: body.isFeatured ?? false,
        sortOrder: body.sortOrder || 0,
      },
    });
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("Create menu item error:", error);
    return NextResponse.json({ error: "Failed to create menu item" }, { status: 500 });
  }
}
