"use client";

import Link from "next/link";
import { LinkButton } from "@/components/ui/LinkButton";
import Image from "@/components/ui/SmartImage";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeUp, ScaleFadeIn } from "@/components/ui/AnimatedSection";

const lookbookFrames = [
  {
    id: "facade",
    category: "Architecture",
    label: "Sunlit White Colonnades & Wedding Entrance",
    src: "/images/main-1.jpg",
    span: "md:col-span-7",
    aspect: "aspect-[16/11]",
  },
  {
    id: "patio",
    category: "Al Fresco Lawn",
    label: "Bougainvillea & Parasol Garden Dining",
    src: "/images/outdoor-patio.jpg",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-auto md:h-full",
  },
  {
    id: "banquet",
    category: "Banquet Craft",
    label: "Chandelier Buffet & Silver Service",
    src: "/images/buffet-hall.jpg",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    id: "culinary",
    category: "Natural Kitchen",
    label: "Saffron Dum Biryani in Brass Vessels",
    src: "/images/food/chicken_biryani_1785926200420.png",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    id: "entrance",
    category: "Celebration Hall",
    label: "Warm Chandelier Reception Doors",
    src: "/images/interior-dining.jpg",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
];

export function GalleryPreview() {
  return (
    <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary border-b border-tertiary/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-10 border-b border-tertiary/10">
            <div>
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                05 · Visual Lookbook
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-primary tracking-[-0.015em] leading-[1.03]">
                Light, Stone &amp;{" "}
                <span className="italic text-primary">Atmosphere.</span>
              </h2>
            </div>

            <LinkButton
              variant="ghost"
              size="sm"
              href="/gallery"
              className="gap-2 group shrink-0"
            >
              <span>Open Full Lookbook</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
            </LinkButton>
          </div>
        </FadeUp>

        
        <div className="mobile-rail grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 mt-7 sm:mt-12">
          {lookbookFrames.map((frame, i) => (
            <ScaleFadeIn key={frame.id} delay={i * 0.05} className={frame.span}>
              <Link
                href="/gallery"
                className={`block img-zoom rounded-2xl overflow-hidden border border-tertiary/10 bg-secondary group relative min-h-[250px] ${frame.aspect}`}
              >
                <Image
                  src={frame.src}
                  alt={frame.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/15 to-transparent flex flex-col justify-end p-4 sm:p-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="text-secondary text-xs font-semibold uppercase tracking-[0.22em] block mb-1">
                        {frame.category}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-secondary font-normal leading-tight block">
                        {frame.label}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-none bg-secondary/15 backdrop-blur-md text-secondary flex items-center justify-center shrink-0 opacity-80 group-hover:opacity-100 group-hover:bg-tertiary/10 group-hover:text-primary transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScaleFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
