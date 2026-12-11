import { prisma } from "@/lib/prisma";
import { Plus, Pencil } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default async function ServicesPage() {
  let services: Awaited<ReturnType<typeof prisma.service.findMany>> = [];
  try {
    services = await prisma.service.findMany({
      orderBy: { sortOrder: "asc" },
    });
  } catch {
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-primary">Services</h1>
          <p className="text-tertiary text-sm mt-0.5">{services.length} services</p>
        </div>
        <Button type="button" size="sm" className="rounded-lg px-5 py-2.5 text-sm normal-case tracking-normal">
          <Plus className="w-4 h-4" /> Add Service
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.length === 0 ? (
          <div className="col-span-full bg-secondary rounded p-12 text-center text-tertiary shadow-sm border border-tertiary">
            <p>No services yet. Services will appear here after syncing the database.</p>
          </div>
        ) : (
          services.map((svc: any) => (
            <div key={svc.id} className="bg-secondary rounded p-6 shadow-sm border border-tertiary hover:border-tertiary/30 transition-all flex flex-col h-full">
              <h3 className="font-serif text-xl font-bold text-primary mb-2">{svc.name}</h3>
              <p className="text-sm text-tertiary line-clamp-2 mb-4 flex-1">
                {svc.description}
              </p>
              
              <div className="mt-auto">
                <div className="flex items-center justify-between border-t border-tertiary pt-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${svc.isActive ? "bg-secondary text-primary" : "bg-red-100 text-red-700"}`}>
                    {svc.isActive ? "Active" : "Hidden"}
                  </span>
                  <Button type="button" variant="ghost" size="sm" className="rounded p-2">
                    <Pencil className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
