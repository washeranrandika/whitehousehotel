import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const testimonials = [
  {
    id: "1",
    author: "Priya Jayawardena",
    role: "Wedding Client",
    content:
      "Our wedding at White House was absolutely magical. From the stunning décor to the exquisite food, every detail was perfection. Our guests are still talking about it months later!",
    rating: 5,
    avatar: null,
  },
  {
    id: "2",
    author: "Chamara Perera",
    role: "Regular Diner",
    content:
      "The dining experience here is unmatched in the city. The seafood platter is extraordinary and the service is always impeccable. This is our go-to restaurant for special occasions.",
    rating: 5,
    avatar: null,
  },
  {
    id: "3",
    author: "Amara Silva",
    role: "Corporate Event",
    content:
      "White House handled our annual corporate dinner flawlessly. Professional staff, outstanding food quality, and the private dining room was perfectly set up. Highly recommended!",
    rating: 5,
    avatar: null,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Guest Reviews"
          title="What Our Guests Say"
          subtitle="Real stories from the families and couples who celebrated with us"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-8 shadow-luxury relative card-hover"
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-6 text-gold/20 font-serif text-7xl leading-none select-none">
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill- text-gold"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-gray-100 pt-5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center text-gold font-serif font-bold text-sm">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-charcoal">
                    {t.author}
                  </p>
                  <p className="text-xs text-gold">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
