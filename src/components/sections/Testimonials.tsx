import { Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const testimonials = [
  {
    id: "1",
    author: "Priya Jayawardena",
    role: "Wedding Bride",
    content:
      "Our wedding at White House was absolutely magical. From the stunning banquet hall décor to the exquisite buffet, every detail exceeded our dreams!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    event: "Grand Banquet Hall",
  },
  {
    id: "2",
    author: "Chamara Perera",
    role: "Regular Gourmet Diner",
    content:
      "The dining experience here is unmatched in Sri Lanka. The grilled lobster and pepper crab are extraordinary, and the service is truly regal.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    event: "Fine Dining",
  },
  {
    id: "3",
    author: "Amara Silva",
    role: "Corporate Executive",
    content:
      "White House handled our annual corporate gala flawlessly. Professional staff, outstanding food quality, and the private dining hall setup was world class.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    event: "Corporate Gala",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Guest Reviews"
          title="Loved by Guests &amp; Couples"
          subtitle="Real stories from families, couples, and corporate guests who celebrated at White House"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-8 shadow-luxury border border-gray-100 relative hover:border-gold/40 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  {/* Stars */}
                  <div className="flex gap-1 text-gold">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="bg-[#0F2942]/10 text-[#0F2942] text-[11px] font-semibold px-3 py-1 rounded-full">
                    {t.event}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-gray-600 text-sm leading-relaxed mb-8 relative z-10 italic">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-11 h-11 rounded-full object-cover border-2 border-gold/40 shadow-sm"
                />
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#0F2942] group-hover:text-gold transition-colors">
                    {t.author}
                  </h4>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
