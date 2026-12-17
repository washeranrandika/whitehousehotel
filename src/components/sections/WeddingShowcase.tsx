"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
import { CallWhatsAppButtons } from "@/components/ui/CallWhatsAppButtons";
import Image from "@/components/ui/SmartImage";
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
    guests: "Up to 250 Guests",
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
    <section className="py-12 sm:py-20 lg:py-32 short:py-20 bg-primary text-secondary overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center tall:items-start">
          
          <SlideInLeft className="lg:col-span-6">
            <div className="space-y-5 sm:space-y-7">
              <div>
                <p className="text-secondary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                  04 · Weddings &amp; Grand Celebrations
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[44px] xl:text-[58px] font-normal text-secondary leading-[1.02] tracking-[-0.015em]">
                  Unforgettable Weddings,{" "}
                  <span className="italic text-secondary">
                    Choreographed with Grace.
                  </span>
                </h2>
              </div>

              <p className="text-secondary/75 text-base leading-relaxed font-normal max-w-xl">
                From lush botanical green walls and marble reception floors to our
                chandelier banquet hall, explore tailored celebration tiers built for
                100 to 250 guests.
              </p>

              
              <div className="bg-primary p-1.5 rounded-xl border border-secondary/10 grid grid-cols-3 gap-1.5">
                {weddingTiers.map((tier) => {
                  const isActive = tier.id === selectedId;
                  return (
                    <Button
                      key={tier.id}
                      type="button"
                      variant={isActive ? "secondary" : "outlineInverse"}
                      size="sm"
                      onClick={() => setSelectedId(tier.id)}
                      className="w-full flex-col items-start justify-start gap-0.5 rounded-lg px-2 sm:px-3 py-2 sm:py-3 text-left normal-case tracking-normal"
                    >
                      <span
                        className={cn(
                          "block text-xs uppercase tracking-[0.16em] font-semibold",
                          isActive ? "text-primary/75" : "text-secondary"
                        )}
                      >
                        {tier.guests.replace("Up to ", "")}
                      </span>
                      <span className="block font-serif text-lg sm:text-xl font-medium leading-tight">
                        {tier.name}
                      </span>
                    </Button>
                  );
                })}
              </div>

              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTier.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="bg-primary border border-tertiary/25 rounded-2xl p-4 sm:p-7 space-y-4 sm:space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-secondary/10">
                    <div>
                      <span className="inline-block text-xs uppercase tracking-[0.22em] text-secondary font-semibold mb-1">
                        {activeTier.badge} · {activeTier.guests}
                      </span>
                      <h3 className="font-serif text-3xl text-secondary font-normal">
                        {activeTier.name}
                      </h3>
                    </div>
                    <p className="text-xs uppercase tracking-[0.16em] text-secondary/75 text-right">
                      Price on request
                    </p>
                  </div>

                  <p className="text-sm text-secondary/75 font-normal leading-relaxed">
                    {activeTier.summary}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    {activeTier.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2.5 text-xs text-secondary/85 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <CallWhatsAppButtons
                  inverse
                  message={`Hello White House Hotel, I'd like to check the hall price for the ${activeTier.name} wedding package (${activeTier.guests}).`}
                />
                <LinkButton
                  variant="outlineInverse"
                  size="lg"
                  href="/wedding"
                  className="gap-2 font-medium"
                >
                  Full Wedding Brochure
                </LinkButton>
                <Link
                  href={enquiryHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary/85 underline-offset-4 hover:underline"
                >
                  Or send an enquiry form
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </SlideInLeft>

          
          <SlideInRight delay={0.12} className="lg:col-span-6 tall:sticky tall:top-28">
            <div className="space-y-4">
              
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-secondary/12 bg-primary img-zoom shadow-2xl">
                <Image
                  src="/images/IMG_0998.jpg"
                  alt="White House Grand Celebration Ballroom with biophilic green walls"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent p-3.5 sm:p-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-secondary font-semibold">
                      Main Reception Hall
                    </p>
                    <p className="font-serif text-2xl text-secondary">
                      Botanical &amp; Marble Grand Ballroom
                    </p>
                  </div>
                  <span className="text-xs text-secondary/80 bg-secondary/10 backdrop-blur-md px-3 py-1 rounded-none border border-secondary/15">
                    250 Pax
                  </span>
                </div>
              </div>

              
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-secondary/10 bg-primary img-zoom">
                  <Image
                    src="/images/buffet-hall.jpg"
                    alt="Chandelier Banquet & Halal Buffet Hall"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-3.5">
                    <p className="text-xs font-serif italic text-secondary/95">
                      Chandelier Buffet Promenade
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-secondary/10 bg-primary p-3.5 sm:p-5 flex flex-col justify-between">
                  <Sparkles className="w-5 h-5 text-secondary" />
                  <div className="space-y-3 my-2">
                    <div className="flex items-center gap-2.5 text-xs text-secondary/85">
                      <Users className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>100 – 250 Seated Guests</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-secondary/85">
                      <Utensils className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>In-House Halal Banquet</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-secondary/85">
                      <Car className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>200+ Private Parking Bays</span>
                    </div>
                  </div>
                  <Link
                    href="/contact?type=Wedding#booking-form"
                    className="text-xs uppercase tracking-[0.18em] font-semibold text-secondary hover:text-secondary inline-flex items-center gap-1.5 transition-colors"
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
