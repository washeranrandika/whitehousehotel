"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeUp, ScaleFadeIn } from "@/components/ui/AnimatedSection";

const lookbookFrames = [
  {
    id: "facade",
    category: "Architecture",
    label: "Sunlit White Colonnades & Wedding Entrance",
    src: "/images/main-1.PNG",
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
    <section className="py-24 lg:py-28 bg-[#F1ECE3] border-b border-[#0D171E]/8">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0D171E]/10">
            <div>
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                05 · Visual Lookbook
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#0D171E] tracking-[-0.015em] leading-[1.03]">
                Light, Stone &amp;{" "}
                <span className="italic text-[#8C6A28]">Atmosphere.</span>
              </h2>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0D171E] hover:text-[#8C6A28] transition-colors group shrink-0"
            >
              <span>Open Full Lookbook</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B89146] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeUp>

        {/* Asymmetric Editorial Bento Lookbook */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-12">
          {lookbookFrames.map((frame, i) => (
            <ScaleFadeIn key={frame.id} delay={i * 0.05} className={frame.span}>
              <Link
                href="/gallery"
                className={`block img-zoom rounded-2xl overflow-hidden border border-[#0D171E]/10 bg-[#E5DEC9] group relative min-h-[250px] ${frame.aspect}`}
              >
                <Image
                  src={frame.src}
                  alt={frame.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081016]/80 via-[#081016]/15 to-transparent flex flex-col justify-end p-5 sm:p-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[#E5C88D] text-[10px] font-semibold uppercase tracking-[0.22em] block mb-1">
                        {frame.category}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-[#FAF8F5] font-normal leading-tight block">
                        {frame.label}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center shrink-0 opacity-80 group-hover:opacity-100 group-hover:bg-[#D4B26E] group-hover:text-[#0D171E] transition-all">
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
