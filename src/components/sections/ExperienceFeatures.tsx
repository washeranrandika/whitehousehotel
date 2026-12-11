"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Utensils,
  Heart,
  BedDouble,
  ChefHat,
  Sparkles,
  Car,
  ShieldCheck,
} from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const pillars = [
  {
    index: "01",
    tag: "Dine · Restaurant & Lawn",
    title: "Natural Kitchen & Garden Lawn",
    description:
      "Over 200 Sri Lankan, biryani, and coastal seafood dishes cooked fresh to order with 100% natural produce and zero artificial enhancers — served indoors or beneath our garden parasols.",
    image: "/images/outdoor-patio.jpg",
    alt: "Al fresco garden lawn dining at White House Hotel & Restaurant",
    meta: "6:00 AM – 11:00 PM · 100% Halal",
    cta: "Explore Menu",
    href: "/menu",
    icon: Utensils,
  },
  {
    index: "02",
    tag: "Celebrate · Up to 500 Guests",
    title: "The Grand Ballroom",
    description:
      "A luminous reception hall framed by biophilic botanical walls, chandelier lighting, bridal suites, and bespoke in-house banquet feasts orchestrated by dedicated wedding coordinators.",
    image: "/images/IMG_0998.PNG",
    alt: "White House Grand Celebration & Wedding Ballroom",
    meta: "100 – 500 Pax · Full Production",
    cta: "Wedding Lookbook",
    href: "/wedding",
    icon: Heart,
  },
  {
    index: "03",
    tag: "Stay · Private Estate",
    title: "Sunlit Boutique Suites",
    description:
      "Retreat upstairs behind white colonnades and pergola terraces to calm, air-conditioned deluxe rooms and family suites with crisp linens and 24/7 concierge care.",
    image: "/images/main-1.PNG",
    alt: "White House sunlit architectural mansion & boutique suites",
    meta: "Deluxe & Suites · 24/7 Concierge",
    cta: "Discover Stays",
    href: "/services#hotel",
    icon: BedDouble,
  },
];

const estateAmenities = [
  {
    icon: ShieldCheck,
    label: "100% Halal & Additive-Free",
    detail: "Pure spices & fresh coastal produce",
  },
  {
    icon: ChefHat,
    label: "Outdoor & Event Catering",
    detail: "Bespoke buffets anywhere on the island",
  },
  {
    icon: Sparkles,
    label: "Corporate & Private Dining",
    detail: "Discreet hosting for 10 to 500 guests",
  },
  {
    icon: Car,
    label: "200+ Vehicle Private Parking",
    detail: "Secure, manicured courtyard arrival",
  },
];

export function ExperienceFeatures() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Chapter Header */}
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#0D171E]/10">
            <div className="max-w-2xl">
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                01 · The Precinct
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#0D171E] tracking-[-0.015em] leading-[1.03]">
                Three Worlds,{" "}
                <span className="italic text-[#8C6A28]">One White-Columned Estate.</span>
              </h2>
            </div>
            <p className="text-[#4A5560] text-sm sm:text-base max-w-md font-light leading-relaxed">
              Inspired by timeless sanctuary venues, move effortlessly from morning garden
              dining to grand evening receptions and restful upstairs suites.
            </p>
          </div>
        </FadeUp>

        {/* Australian "State Buildings" 3-Pillar Architectural Triptych */}
        <StaggerContainer
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12"
          stagger={0.1}
          delayChildren={0.06}
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.index} y={28}>
                <Link
                  href={pillar.href}
                  className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-[#0D171E]/8 shadow-[0_6px_30px_rgba(13,23,30,0.04)] hover:shadow-[0_20px_50px_rgba(13,23,30,0.10)] transition-all duration-500"
                >
                  {/* Tall Editorial Portrait Frame */}
                  <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[10/11] overflow-hidden bg-[#EDE7DC]">
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081016]/65 via-transparent to-transparent" />

                    {/* Top Floating Index Pill */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="bg-[#FAF8F5]/92 backdrop-blur-md text-[#0D171E] text-[10.5px] font-semibold uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full">
                        {pillar.tag}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-[#0D171E]/75 backdrop-blur-md text-[#D4B26E] flex items-center justify-center border border-white/15 group-hover:bg-[#D4B26E] group-hover:text-[#0D171E] transition-colors duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Bottom Metadata Over Image */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/90 font-medium">
                      <Icon className="w-3.5 h-3.5 text-[#D4B26E]" />
                      <span>{pillar.meta}</span>
                    </div>
                  </div>

                  {/* Card Editorial Copy */}
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-3xl font-normal text-[#0D171E] group-hover:text-[#8C6A28] transition-colors leading-tight mb-3">
                        {pillar.title}
                      </h3>
                      <p className="text-[#4A5560] text-sm leading-relaxed font-light">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-[#0D171E]/8 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D171E] group-hover:text-[#8C6A28] transition-colors">
                        {pillar.cta}
                      </span>
                      <span className="text-xs font-serif italic text-[#8C6A28]">
                        Chapter {pillar.index}
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Concise Estate Amenities Ribbon (Replaces redundant 6-box Services grid) */}
        <FadeUp delay={0.15}>
          <div className="mt-14 rounded-2xl bg-[#F1ECE3] border border-[#0D171E]/8 p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x divide-[#0D171E]/10">
              {estateAmenities.map(({ icon: Icon, label, detail }, idx) => (
                <div
                  key={label}
                  className={idx > 0 ? "lg:pl-6 flex items-start gap-3.5" : "flex items-start gap-3.5"}
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#0D171E]/10 flex items-center justify-center shrink-0 text-[#8C6A28]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0D171E]">
                      {label}
                    </p>
                    <p className="text-xs text-[#4A5560] font-light mt-1 leading-relaxed">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
