import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Pencil } from "lucide-react";

export default async function ServicesPage() {
  let services: Awaited<ReturnType<typeof prisma.service.findMany>> = [];
  try {
    services = await prisma.service.findMany({
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    // DB not connected
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Services</h1>
          <p className="text-gray-500 text-sm mt-0.5">{services.length} services</p>
        </div>
        <button className="flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gold-dark transition-all">
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.length === 0 ? (
          <div className="col-span-full bg-white rounded p-12 text-center text-gray-400 shadow-sm border border-gray-100">
            <p>No services yet. Services will appear here after syncing the database.</p>
          </div>
        ) : (
          services.map((svc: any) => (
            <div key={svc.id} className="bg-white rounded p-6 shadow-sm border border-gray-100 hover:border-gold/30 transition-all flex flex-col h-full">
              <h3 className="font-serif text-xl font-bold text-charcoal mb-2">{svc.name}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
                {svc.description}
              </p>
              
              <div className="mt-auto">
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${svc.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {svc.isActive ? "Active" : "Hidden"}
                  </span>
                  <button className="text-gray-400 hover:text-gold transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
