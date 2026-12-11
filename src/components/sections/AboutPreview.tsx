"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import { SlideInLeft, SlideInRight } from "@/components/ui/AnimatedSection";

export function AboutPreview() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#F1ECE3] border-y border-[#0D171E]/8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: "The Calile / Lake House" Asymmetric Magazine Spread (Zero broken AI facade!) */}
          <SlideInLeft className="lg:col-span-6">
            <div className="relative pb-12 sm:pb-16">
              {/* Primary Sensory Study: Earthenware Hoppers & Morning Light */}
              <div className="relative w-[86%] aspect-[4/5] overflow-hidden rounded-2xl border border-[#0D171E]/10 bg-[#E5DEC9] shadow-[0_20px_50px_rgba(13,23,30,0.10)] img-zoom">
                <Image
                  src="/images/food/hoppers_1785926180683.png"
                  alt="Traditional Sri Lankan Egg Hoppers & Sambol prepared with 100% natural ingredients"
                  fill
                  sizes="(max-width: 1024px) 86vw, 44vw"
                  className="object-cover"
                />
              </div>

              {/* Overlapping Dessert / Craft Inset */}
              <div className="hidden sm:block absolute bottom-0 right-0 w-[50%] aspect-[4/3] overflow-hidden rounded-2xl border-[6px] border-[#F1ECE3] shadow-2xl bg-[#E5DEC9] img-zoom">
                <Image
                  src="/images/food/watalappam_1785926189768.png"
                  alt="Artisanal Sri Lankan Watalappam spiced with pure jaggery and roasted cashews"
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover"
                />
              </div>

              {/* Botanical Provenance Badge */}
              <div className="absolute top-5 right-2 sm:right-6 bg-[#29392F] text-[#FAF8F5] px-4 py-3 rounded-xl shadow-xl border border-white/10 max-w-[195px]">
                <div className="flex items-center gap-2 text-[#D4B26E] text-[10px] uppercase tracking-[0.2em] font-semibold mb-1">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>Kitchen Ethos</span>
                </div>
                <p className="font-serif italic text-base leading-snug text-[#FAF8F5]">
                  Zero artificial taste enhancers. Ever.
                </p>
              </div>
            </div>
          </SlideInLeft>

          {/* Right: Editorial Narrative & Founder Quote */}
          <SlideInRight delay={0.1} className="lg:col-span-6">
            <div className="space-y-7">
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold">
                02 · Heritage &amp; Culinary Philosophy
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#0D171E] leading-[1.03] tracking-[-0.015em]">
                Honest Produce.{" "}
                <span className="italic text-[#8C6A28]">Gracious Sri Lankan</span>{" "}
                Warmth.
              </h2>

              <div className="space-y-4 text-[#4A5560] text-base leading-[1.75] font-light">
                <p>
                  Founded in 2009 and personally guided by{" "}
                  <strong className="font-medium text-[#0D171E]">
                    Mr. Tikiri Kumara
                  </strong>
                  , White House Hotel &amp; Restaurant was conceived as a calm sanctuary
                  where families, travellers, and wedding guests dine without compromise.
                </p>
                <p>
                  Under our Head of Chef, every curry, biryani, and coastal seafood dish
                  is prepared from scratch using whole roasted spices, fresh catch, and
                  100% Halal-certified ingredients — strictly free from MSG or artificial
                  flavourings.
                </p>
              </div>

              {/* Editorial Pull-Quote Box */}
              <blockquote className="bg-[#FAF8F5] border-l-2 border-[#B89146] rounded-r-xl p-5 sm:p-6 shadow-sm">
                <p className="font-serif italic text-xl sm:text-2xl text-[#0D171E] leading-snug">
                  &ldquo;When guests gather under our roof — whether for a quiet morning
                  hopper or a 500-guest wedding feast — the food should feel as pure and
                  generous as home.&rdquo;
                </p>
                <footer className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#8C6A28] font-semibold">
                  — Mr. Tikiri Kumara · Founder &amp; Proprietor
                </footer>
              </blockquote>

              {/* Clean Architectural Provenance Figures */}
              <div className="grid grid-cols-3 gap-6 pt-3 border-t border-[#0D171E]/12">
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-[#0D171E]">200+</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#4A5560] mt-1">
                    Natural Dishes
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-[#0D171E]">100%</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#4A5560] mt-1">
                    Halal Certified
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-[#0D171E]">Est. &apos;09</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#4A5560] mt-1">
                    Family Heritage
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 bg-[#0D171E] hover:bg-[#192D3C] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.18em] px-7 py-4 rounded-full transition-all duration-300 group"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4 text-[#D4B26E] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
