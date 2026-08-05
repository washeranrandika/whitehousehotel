import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Pencil } from "lucide-react";

export default async function MenuCategoriesPage() {
  let categories: Awaited<ReturnType<typeof prisma.menuCategory.findMany>> = [];
  try {
    categories = await prisma.menuCategory.findMany({
      include: { _count: { select: { menuItems: true } } },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    // DB not connected
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Menu Categories</h1>
          <p className="text-gray-500 text-sm mt-0.5">{categories.length} categories</p>
        </div>
        <button className="flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold-dark transition-all">
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-12 text-center text-gray-400 shadow-sm border border-gray-100">
            <p>No categories yet. Categories will appear here after syncing the database.</p>
          </div>
        ) : (
          categories.map((cat: any) => (
            <div key={cat.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-gold/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-3">
                <span className="text-gold font-bold text-sm">{cat.name[0]}</span>
              </div>
              <h3 className="font-semibold text-charcoal mb-1">{cat.name}</h3>
              <p className="text-xs text-gray-400">
                {(cat as unknown as { _count: { menuItems: number } })._count.menuItems} items
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${cat.isActive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                  {cat.isActive ? "Active" : "Hidden"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
