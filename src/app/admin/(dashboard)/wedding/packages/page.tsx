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
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-primary">Wedding Packages</h1>
          <p className="text-tertiary text-sm mt-0.5">{packages.length} packages</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-secondary px-5 py-2.5 rounded-lg-lg text-sm font-medium  transition-all">
          <Plus className="w-4 h-4" /> Add Package
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.length === 0 ? (
          <div className="col-span-full bg-secondary rounded p-12 text-center text-tertiary shadow-sm border border-tertiary">
            No wedding packages yet.
          </div>
        ) : (
          packages.map((pkg: any) => (
            <div key={pkg.id} className="bg-secondary rounded shadow-sm border border-tertiary overflow-hidden">
              <div className="aspect-video bg-tertiary/10 flex items-center justify-center">
                <span className="text-tertiary text-sm">{pkg.name}</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-serif text-lg font-semibold text-primary">{pkg.name}</h3>
                  {pkg.isFeatured && (
                    <span className="bg-secondary text-primary text-xs px-2 py-0.5 rounded-lg-lg">Popular</span>
                  )}
                </div>
                <p className="text-primary font-bold text-xl mb-1">
                  Rs. {Number(pkg.price).toLocaleString()}
                </p>
                <p className="text-tertiary text-sm mb-3">Up to {pkg.capacity} guests</p>
                <ul className="space-y-1 mb-4">
                  {(pkg.includedServices as string[]).slice(0, 3).map((s) => (
                    <li key={s} className="flex items-center gap-1.5 text-xs text-tertiary">
                      <CheckCircle className="w-3.5 h-3.5 text-primary" /> {s}
                    </li>
                  ))}
                  {(pkg.includedServices as string[]).length > 3 && (
                    <li className="text-xs text-tertiary">+{(pkg.includedServices as string[]).length - 3} more</li>
                  )}
                </ul>
                <div className="flex gap-2">
                  <button className="flex-1 text-center py-2 text-xs font-medium border border-tertiary text-primary rounded-lg-lg  hover:text-secondary transition-all">
                    Edit
                  </button>
                  <span className={`px-3 py-2 text-xs rounded-full ${pkg.isAvailable ? "bg-secondary text-primary" : "bg-red-100 text-red-700"}`}>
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
