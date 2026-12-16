"use client";

import { SlideInLeft, SlideInRight } from "@/components/ui/AnimatedSection";
import { ArrowRight, Leaf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LinkButton } from "@/components/ui/LinkButton";

export function AboutPreview() {
  return (
    <section
      id="about"
      className="py-12 sm:py-20 lg:py-32 short:py-20 bg-sand border-y border-tertiary/10 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center tall:items-start">
          <SlideInLeft className="lg:col-span-6 tall:sticky tall:top-28">
            <div className="relative pb-4 sm:pb-16">
              <div className="relative w-[86%] aspect-[4/5] tall:aspect-auto tall:h-[min(40rem,calc(100svh-13rem))] overflow-hidden rounded-2xl border border-tertiary/10 bg-secondary shadow-lg img-zoom">
                <Image
                  src="/images/food/hoppers_1785926180683.png"
                  alt="Traditional Sri Lankan Egg Hoppers & Sambol prepared with 100% natural ingredients"
                  fill
                  sizes="(max-width: 1024px) 86vw, 44vw"
                  className="object-cover"
                />
              </div>

              <div className="hidden sm:block absolute bottom-0 right-0 w-[50%] aspect-[4/3] overflow-hidden rounded-2xl border-[6px] border-sand shadow-2xl bg-secondary img-zoom">
                <Image
                  src="/images/food/watalappam_1785926189768.png"
                  alt="Artisanal Sri Lankan Watalappam spiced with pure jaggery and roasted cashews"
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute top-5 right-2 sm:right-6 bg-primary text-secondary px-4 py-3 rounded-xl shadow-xl border border-secondary/10 max-w-[195px]">
                <div className="flex items-center gap-2 text-secondary text-xs uppercase tracking-[0.2em] font-semibold mb-1">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>Kitchen Ethos</span>
                </div>
                <p className="font-serif italic text-base leading-snug text-secondary">
                  Zero artificial taste enhancers. Ever.
                </p>
              </div>
            </div>
          </SlideInLeft>

          <SlideInRight delay={0.1} className="lg:col-span-6">
            <div className="space-y-4 sm:space-y-7">
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold">
                02 · Heritage &amp; Culinary Philosophy
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-primary leading-[1.03] tracking-[-0.015em]">
                Honest Produce.{" "}
                <span className="italic text-primary">Gracious Sri Lankan</span>{" "}
                Warmth.
              </h2>

              <div className="space-y-4 text-tertiary text-base leading-[1.75] font-normal">
                <p>
                  Founded in 2009 and personally guided by{" "}
                  <strong className="font-medium text-primary">
                    Mr. Tikiri Kumara
                  </strong>
                  , White House Hotel &amp; Restaurant was conceived as a calm
                  sanctuary where families, travellers, and wedding guests dine
                  without compromise.
                </p>
                <p>
                  Under our Head of Chef, every curry, biryani, and coastal
                  seafood dish is prepared from scratch using whole roasted
                  spices, fresh catch, and 100% Halal-certified ingredients -
                  strictly free from MSG or artificial flavourings.
                </p>
              </div>

              <blockquote className="bg-secondary border-l-2 border-tertiary rounded-r-xl p-4 sm:p-6 shadow-sm">
                <p className="font-serif italic text-xl sm:text-2xl text-primary leading-snug">
                  &ldquo;When guests gather under our roof - whether for a quiet
                  morning hopper or a 250-guest wedding feast - the food should
                  feel as pure and generous as home.&rdquo;
                </p>
                <footer className="mt-3 text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                  - Mr. Tikiri Kumara · Founder &amp; Proprietor
                </footer>
              </blockquote>

              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-3 border-t border-tertiary/12">
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-primary">
                    200+
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-tertiary mt-1">
                    Natural Dishes
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-primary">
                    100%
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-tertiary mt-1">
                    Halal Certified
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-primary">
                    Est. &apos;09
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-tertiary mt-1">
                    Family Heritage
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <LinkButton
                  variant="primary"
                  size="lg"
                  href="/about"
                  className="gap-3 group"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4 text-secondary transition-transform group-hover:translate-x-1" />
                </LinkButton>
              </div>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
