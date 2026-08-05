import { prisma } from "@/lib/prisma";
import { Plus, Star } from "lucide-react";

export default async function TestimonialsPage() {
  let testimonials: Awaited<ReturnType<typeof prisma.testimonial.findMany>> = [];
  try {
    testimonials = await prisma.testimonial.findMany({
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    // DB not connected
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Testimonials</h1>
          <p className="text-gray-500 text-sm mt-0.5">{testimonials.length} reviews</p>
        </div>
        <button className="flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold-dark transition-all">
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-12 text-center text-gray-400 shadow-sm border border-gray-100">
            No testimonials yet. Run the seed script to add sample data.
          </div>
        ) : (
          testimonials.map((t: any) => (
            <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-4">{t.content}</p>
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm text-charcoal">{t.author}</p>
                  {t.role && <p className="text-xs text-gold">{t.role}</p>}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${t.isActive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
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
