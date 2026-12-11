import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function EditMenuItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  
  const item = await prisma.menuItem.findUnique({
    where: { id: resolvedParams.id },
  });

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-2xl">
      <Link href="/admin/menu/items" className="inline-flex items-center gap-2 text-tertiary hover:text-primary text-sm mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Menu Items
      </Link>

      <h1 className="font-serif text-2xl font-bold text-primary mb-8">Edit Menu Item: {item.name}</h1>

      <div className="bg-secondary rounded shadow-sm border border-tertiary p-8 space-y-6">
        <p className="text-tertiary text-sm">
          Editing functionality is currently being implemented. 
          The item ID is: <span className="font-mono text-primary">{item.id}</span>
        </p>
        
        
        <div className="p-4 bg-secondary rounded border border-tertiary">
           <pre className="text-xs overflow-auto">{JSON.stringify(item, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
