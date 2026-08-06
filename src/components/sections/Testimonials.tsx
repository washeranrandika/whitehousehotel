"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    id: "1",
    author: "Priya Jayawardena",
    role: "Wedding Bride",
    content: "Our wedding at White House was absolutely magical. From the stunning banquet hall décor to the exquisite buffet, every detail exceeded our dreams!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    event: "Grand Banquet Hall",
  },
  {
    id: "2",
    author: "Chamara Perera",
    role: "Regular Gourmet Diner",
    content: "The dining experience here is unmatched in Sri Lanka. The grilled lobster and pepper crab are extraordinary, and the service is truly regal.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    event: "Fine Dining",
  },
  {
    id: "3",
    author: "Amara Silva",
    role: "Corporate Executive",
    content: "White House handled our annual corporate gala flawlessly. Professional staff, outstanding food quality, and the private dining hall setup was world class.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    event: "Corporate Gala",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const go = useCallback((index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  }, [current]);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Guest Reviews"
            title="Loved by Guests & Couples"
            subtitle="Real stories from families, couples, and corporate guests who celebrated at White House"
          />
        </FadeUp>

        <FadeUp delay={0.15}>
          <div
            className="relative mt-14"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Single card carousel */}
            <div className="overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-white border border-gray-100 shadow-luxury rounded-2xl p-10"
                >
                  {/* Stars + tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-1">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-blue bg-blue/10 px-3 py-1 rounded-full">
                      {testimonials[current].event}
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-gray-600 text-lg leading-relaxed italic mb-8">
                    &ldquo;{testimonials[current].content}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                    <img
                      src={testimonials[current].avatar}
                      alt={testimonials[current].author}
                      className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
                    />
                    <div>
                      <p className="font-serif font-bold text-charcoal">{testimonials[current].author}</p>
                      <p className="text-xs text-gray-400">{testimonials[current].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-5 mt-8">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-full border border-gray-200 bg-white text-charcoal hover:border-blue hover:text-blue transition-colors flex items-center justify-center shadow-sm"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === current ? "w-6 h-2.5 bg-gold" : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-9 h-9 rounded-full border border-gray-200 bg-white text-charcoal hover:border-blue hover:text-blue transition-colors flex items-center justify-center shadow-sm"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
