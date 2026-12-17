"use client";

import Image from "@/components/ui/SmartImage";
import { Star, Quote } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    id: "1",
    author: "Priya Jayawardena",
    role: "Wedding Bride",
    event: "250-Pax Wedding Reception",
    content:
      "Our wedding at White House was effortlessly magical. From the botanical ballroom staging to the natural Halal banquet, our guests still talk about the warmth and food.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "2",
    author: "Chamara Perera",
    role: "Regular Diner",
    event: "Restaurant & Garden Lawn",
    content:
      "The cast-iron garlic prawns and clay-pot curries taste pure, balanced, and deeply memorable. Knowing everything is cooked without artificial enhancers makes it our weekly ritual.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "3",
    author: "Amara Silva",
    role: "Corporate Director",
    event: "Annual Executive Gala",
    content:
      "White House orchestrated our annual gala and overnight executive stays flawlessly. Attentive coordinators, effortless parking, and genuine Sri Lankan grace.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
];

export function Testimonials() {
  return (
    <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 border-b border-tertiary/10">
            <div>
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                06 · Guest Reflections
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-primary tracking-[-0.015em] leading-[1.03]">
                Words from{" "}
                <span className="italic text-primary">Our Table &amp; Ballroom.</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 bg-secondary border border-tertiary/8 rounded-none px-5 py-2.5 self-start md:self-auto">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-tertiary text-primary" />
                ))}
              </div>
              <span className="text-xs font-semibold text-primary">4.9 / 5</span>
              <span className="text-xs text-tertiary">Verified Guests</span>
            </div>
          </div>
        </FadeUp>

        <StaggerContainer
          className="mobile-rail grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-7 mt-7 sm:mt-12"
          stagger={0.09}
          delayChildren={0.06}
        >
          {testimonials.map((item) => (
            <StaggerItem key={item.id} y={24} className="h-full">
              <article className="h-full bg-secondary rounded-2xl border border-tertiary/8 p-5 sm:p-8 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary bg-secondary px-3 py-1 rounded-none">
                      {item.event}
                    </span>
                    <Quote className="w-5 h-5 text-secondary/75" />
                  </div>

                  <blockquote className="font-serif text-2xl text-primary leading-[1.38] font-normal mb-5 sm:mb-8">
                    &ldquo;{item.content}&rdquo;
                  </blockquote>
                </div>

                <div className="flex items-center gap-3 sm:gap-3.5 pt-4 sm:pt-5 border-t border-tertiary/8">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-full object-cover border border-tertiary/35"
                  />
                  <div>
                    <p className="text-sm font-semibold text-primary">{item.author}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-tertiary">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
