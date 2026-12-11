"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  Users,
  Sparkles,
  Car,
  Utensils,
} from "lucide-react";
import { SlideInLeft, SlideInRight } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

const weddingTiers = [
  {
    id: "pearl",
    name: "Pearl Tier",
    badge: "Intimate Reception",
    guests: "Up to 100 Guests",
    price: "Rs. 85,000",
    summary:
      "Tailored for graceful engagements, Nikah ceremonies, and intimate family receptions.",
    inclusions: [
      "Signature 100% Halal Buffet Dinner",
      "Bespoke Stage & Fresh Floral Styling",
      "Private Air-Conditioned Bridal Suite",
      "Professional Audio System & 2-Hour Hall Exclusive",
    ],
  },
  {
    id: "diamond",
    name: "Diamond Tier",
    badge: "Most Popular",
    guests: "Up to 200 Guests",
    price: "Rs. 165,000",
    summary:
      "Our signature mid-scale celebration package balancing lush floral staging with an extended banquet spread.",
    inclusions: [
      "Premium Multi-Course Halal Banquet Buffet",
      "Full Ballroom Floral & Ambient LED Lighting Design",
      "Private Bridal Suite & Photography Staging Support",
      "3-Hour Exclusive Ballroom Access & 200-Car Parking",
    ],
  },
  {
    id: "royal",
    name: "Royal Ballroom",
    badge: "Flagship Celebration",
    guests: "Up to 500 Guests",
    price: "Rs. 295,000",
    summary:
      "Full-day estate exclusivity for grand Sri Lankan weddings with dedicated end-to-end coordination.",
    inclusions: [
      "Grand Chef's Feast Buffet & Ceremonial Wedding Cake",
      "Full-Day Ballroom Booking, Valet Arrival & Dedicated Coordinator",
      "Luxury Bridal Suite, Concert-Grade Sound & Lighting Rig",
      "Custom Botanical & Chandelier Reception Scenography",
    ],
  },
];

export function WeddingShowcase() {
  const [selectedId, setSelectedId] = useState("diamond");
  const activeTier =
    weddingTiers.find((tier) => tier.id === selectedId) || weddingTiers[1];

  const enquiryHref = `/contact?type=Wedding&guests=${encodeURIComponent(
    `${activeTier.guests} · ${activeTier.name}`
  )}#booking-form`;

  return (
    <section className="py-24 lg:py-32 bg-[#0D171E] text-[#FAF8F5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Interactive Australian-Style Event Lookbook & Package Configurator */}
          <SlideInLeft className="lg:col-span-6">
            <div className="space-y-7">
              <div>
                <p className="text-[#D4B26E] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                  04 · Weddings &amp; Grand Celebrations
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-normal text-[#FAF8F5] leading-[1.02] tracking-[-0.015em]">
                  Unforgettable Weddings,{" "}
                  <span className="italic text-[#E5C88D]">
                    Choreographed with Grace.
                  </span>
                </h2>
              </div>

              <p className="text-[#FAF8F5]/75 text-base leading-relaxed font-light max-w-xl">
                From lush botanical green walls and marble reception floors to our
                chandelier banquet hall, explore transparent celebration tiers built for
                100 to 500 guests.
              </p>

              {/* Interactive Tier Selector Pills */}
              <div className="bg-[#14232E] p-1.5 rounded-xl border border-white/10 grid grid-cols-3 gap-1.5">
                {weddingTiers.map((tier) => {
                  const isActive = tier.id === selectedId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedId(tier.id)}
                      className={cn(
                        "py-3 px-3 rounded-lg text-left transition-all duration-200 focus:outline-none",
                        isActive
                          ? "bg-[#D4B26E] text-[#0D171E] shadow-md"
                          : "text-[#FAF8F5]/75 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span
                        className={cn(
                          "block text-[10px] uppercase tracking-[0.16em] font-semibold",
                          isActive ? "text-[#0D171E]/75" : "text-[#D4B26E]"
                        )}
                      >
                        {tier.guests.replace("Up to ", "")}
                      </span>
                      <span className="block font-serif text-lg sm:text-xl font-medium leading-tight mt-0.5">
                        {tier.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tier Detail Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTier.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="bg-[#13222C] border border-[#C5A059]/25 rounded-2xl p-6 sm:p-7 space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-[#D4B26E] font-semibold mb-1">
                        {activeTier.badge} · {activeTier.guests}
                      </span>
                      <h3 className="font-serif text-3xl text-white font-normal">
                        {activeTier.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-3xl sm:text-4xl text-[#E5C88D]">
                        {activeTier.price}
                      </p>
                      <p className="text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                        All-Inclusive Starting Rate
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-white/75 font-light leading-relaxed">
                    {activeTier.summary}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeTier.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2.5 text-xs text-white/85 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#D4B26E] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Conversion CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={enquiryHref}
                  className="inline-flex items-center gap-3 bg-[#D4B26E] hover:bg-[#E2C383] text-[#0D171E] font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 rounded-full transition-colors group"
                >
                  <span>Enquire {activeTier.name}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/wedding"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-[#D4B26E] text-[#FAF8F5] font-medium text-xs uppercase tracking-[0.18em] px-7 py-4 rounded-full transition-colors"
                >
                  Full Wedding Brochure
                </Link>
              </div>
            </div>
          </SlideInLeft>

          {/* Right: Asymmetric Ballroom Visual Composition */}
          <SlideInRight delay={0.12} className="lg:col-span-6">
            <div className="space-y-4">
              {/* Main Ballroom Panorama */}
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/12 bg-[#152530] img-zoom shadow-2xl">
                <Image
                  src="/images/IMG_0998.PNG"
                  alt="White House Grand Celebration Ballroom with biophilic green walls"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081016]/85 via-[#081016]/30 to-transparent p-5 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4B26E] font-semibold">
                      Main Reception Hall
                    </p>
                    <p className="font-serif text-2xl text-white">
                      Botanical &amp; Marble Grand Ballroom
                    </p>
                  </div>
                  <span className="text-xs text-white/80 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                    500 Pax
                  </span>
                </div>
              </div>

              {/* Dual Supporting Detail Frames */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#152530] img-zoom">
                  <Image
                    src="/images/buffet-hall.jpg"
                    alt="Chandelier Banquet & Halal Buffet Hall"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081016]/80 to-transparent p-3.5">
                    <p className="text-xs font-serif italic text-white/95">
                      Chandelier Buffet Promenade
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#13222C] p-5 flex flex-col justify-between">
                  <Sparkles className="w-5 h-5 text-[#D4B26E]" />
                  <div className="space-y-3 my-2">
                    <div className="flex items-center gap-2.5 text-xs text-white/85">
                      <Users className="w-3.5 h-3.5 text-[#D4B26E] shrink-0" />
                      <span>100 – 500 Seated Guests</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/85">
                      <Utensils className="w-3.5 h-3.5 text-[#D4B26E] shrink-0" />
                      <span>In-House Halal Banquet</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/85">
                      <Car className="w-3.5 h-3.5 text-[#D4B26E] shrink-0" />
                      <span>200+ Private Parking Bays</span>
                    </div>
                  </div>
                  <Link
                    href="/contact?type=Wedding#booking-form"
                    className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D4B26E] hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Schedule Private Walkthrough</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
