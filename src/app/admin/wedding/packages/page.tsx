import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, CheckCircle } from "lucide-react";

export default async function WeddingPackagesPage() {
  let packages: Awaited<ReturnType<typeof prisma.weddingPackage.findMany>> = [];
  try {
    packages = await prisma.weddingPackage.findMany({
      include: { images: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    // DB not connected
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Wedding Packages</h1>
          <p className="text-gray-500 text-sm mt-0.5">{packages.length} packages</p>
        </div>
        <button className="flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold-dark transition-all">
          <Plus className="w-4 h-4" /> Add Package
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-12 text-center text-gray-400 shadow-sm border border-gray-100">
            No wedding packages yet.
          </div>
        ) : (
          packages.map((pkg: any) => (
            <div key={pkg.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="aspect-video bg-stone-100 flex items-center justify-center">
                <span className="text-stone-400 text-sm">{pkg.name}</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-serif text-lg font-semibold text-charcoal">{pkg.name}</h3>
                  {pkg.isFeatured && (
                    <span className="bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full">Popular</span>
                  )}
                </div>
                <p className="text-gold font-bold text-xl mb-1">
                  Rs. {Number(pkg.price).toLocaleString()}
                </p>
                <p className="text-gray-500 text-sm mb-3">Up to {pkg.capacity} guests</p>
                <ul className="space-y-1 mb-4">
                  {(pkg.includedServices as string[]).slice(0, 3).map((s) => (
                    <li key={s} className="flex items-center gap-1.5 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-gold" /> {s}
                    </li>
                  ))}
                  {(pkg.includedServices as string[]).length > 3 && (
                    <li className="text-xs text-gray-400">+{(pkg.includedServices as string[]).length - 3} more</li>
                  )}
                </ul>
                <div className="flex gap-2">
                  <button className="flex-1 text-center py-2 text-xs font-medium border border-gold text-gold rounded-full hover:bg-gold hover:text-white transition-all">
                    Edit
                  </button>
                  <span className={`px-3 py-2 text-xs rounded-full ${pkg.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {pkg.isAvailable ? "Active" : "Hidden"}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
