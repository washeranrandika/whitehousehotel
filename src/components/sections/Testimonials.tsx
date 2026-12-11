"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    id: "1",
    author: "Priya Jayawardena",
    role: "Wedding Bride",
    event: "500-Pax Wedding Reception",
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
    <section className="py-24 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#0D171E]/10">
            <div>
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                06 · Guest Reflections
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#0D171E] tracking-[-0.015em] leading-[1.03]">
                Words from{" "}
                <span className="italic text-[#8C6A28]">Our Table &amp; Ballroom.</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 bg-[#F1ECE3] border border-[#0D171E]/8 rounded-full px-5 py-2.5 self-start md:self-auto">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-[#B89146] text-[#B89146]" />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#0D171E]">4.9 / 5</span>
              <span className="text-xs text-[#4A5560]">Verified Guests</span>
            </div>
          </div>
        </FadeUp>

        <StaggerContainer
          className="grid grid-cols-1 lg:grid-cols-3 gap-7 mt-12"
          stagger={0.09}
          delayChildren={0.06}
        >
          {testimonials.map((item) => (
            <StaggerItem key={item.id} y={24}>
              <article className="h-full bg-white rounded-2xl border border-[#0D171E]/8 p-7 sm:p-8 shadow-[0_6px_28px_rgba(13,23,30,0.04)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10.5px] uppercase tracking-[0.2em] font-semibold text-[#8C6A28] bg-[#F1ECE3] px-3 py-1 rounded-full">
                      {item.event}
                    </span>
                    <Quote className="w-5 h-5 text-[#D4B26E]/60" />
                  </div>

                  <blockquote className="font-serif text-2xl text-[#0D171E] leading-[1.38] font-normal mb-8">
                    &ldquo;{item.content}&rdquo;
                  </blockquote>
                </div>

                <div className="flex items-center gap-3.5 pt-5 border-t border-[#0D171E]/8">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-full object-cover border border-[#B89146]/35"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#0D171E]">{item.author}</p>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#4A5560]">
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
