import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";

export default async function MenuItemsPage() {
  let items: Awaited<ReturnType<typeof prisma.menuItem.findMany>> = [];
  try {
    items = await prisma.menuItem.findMany({
      include: { category: true, images: true },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    });
  } catch {}

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-primary">
            Menu Items
          </h1>
          <p className="text-tertiary text-sm mt-0.5">
            {items.length} items total
          </p>
        </div>
        <LinkButton
          variant="primary"
          size="sm"
          href="/admin/menu/items/new"
          className="rounded-lg px-5 py-2.5 text-sm normal-case tracking-normal"
        >
          <Plus className="w-4 h-4" /> Add Item
        </LinkButton>
      </div>

      <div className="bg-secondary rounded shadow-sm border border-tertiary overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary border-b border-tertiary">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Name
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Category
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Price
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-tertiary uppercase tracking-wider">
                Featured
              </th>
              <th className="px-6 py-4" />
            </tr>
          </thead>
          <tbody className="divide-y divide-tertiary">
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-tertiary text-sm"
                >
                  No menu items yet.{" "}
                  <Link
                    href="/admin/menu/items/new"
                    className="text-primary hover:underline"
                  >
                    Add your first item
                  </Link>
                </td>
              </tr>
            ) : (
              items.map((item: any) => (
                <tr
                  key={item.id}
                  className="hover:bg-secondary/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-tertiary/10 overflow-hidden shrink-0" />
                      <div>
                        <p className="font-medium text-sm text-primary">
                          {item.name}
                        </p>
                        <p className="text-xs text-tertiary mt-0.5">
                          {item.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-tertiary">
                    {("category" in item && (item as any).category?.name) ||
                      "-"}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-primary">
                    Rs. {Number(item.basePrice).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.isAvailable
                          ? "bg-secondary text-primary"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {item.isFeatured && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg-lg text-xs font-medium bg-secondary text-primary">
                        Featured
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <LinkButton
                        variant="ghost"
                        size="sm"
                        href={`/admin/menu/items/${item.id}`}
                        className="rounded p-2"
                        aria-label="Edit menu item"
                      >
                        <Pencil className="w-4 h-4" />
                      </LinkButton>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
