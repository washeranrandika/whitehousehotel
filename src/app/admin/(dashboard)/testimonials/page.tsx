import { prisma } from "@/lib/prisma";
import { Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default async function TestimonialsPage() {
  let testimonials: Awaited<ReturnType<typeof prisma.testimonial.findMany>> = [];
  try {
    testimonials = await prisma.testimonial.findMany({
      orderBy: { sortOrder: "asc" },
    });
  } catch {
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-primary">Testimonials</h1>
          <p className="text-tertiary text-sm mt-0.5">{testimonials.length} reviews</p>
        </div>
        <Button type="button" size="sm" className="rounded-lg px-5 py-2.5 text-sm normal-case tracking-normal">
          <Plus className="w-4 h-4" /> Add Testimonial
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.length === 0 ? (
          <div className="col-span-full bg-secondary rounded p-12 text-center text-tertiary shadow-sm border border-tertiary">
            No testimonials yet. Run the seed script to add sample data.
          </div>
        ) : (
          testimonials.map((t: any) => (
            <div key={t.id} className="bg-secondary rounded p-6 shadow-sm border border-tertiary">
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-tertiary text-tertiary" />
                ))}
              </div>
              <p className="text-tertiary text-sm leading-relaxed mb-4 line-clamp-4">{t.content}</p>
              <div className="border-t border-tertiary pt-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm text-primary">{t.author}</p>
                  {t.role && <p className="text-xs text-primary">{t.role}</p>}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${t.isActive ? "bg-secondary text-tertiary" : "bg-red-100 text-red-600"}`}>
                  {t.isActive ? "Active" : "Hidden"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
