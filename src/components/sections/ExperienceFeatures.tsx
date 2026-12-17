"use client";

import Link from "next/link";
import Image from "@/components/ui/SmartImage";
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
import { FadeUp } from "@/components/ui/AnimatedSection";

const pillars = [
  {
    index: "01",
    tag: "Dine · Restaurant & Lawn",
    title: "Natural Kitchen & Garden Lawn",
    description:
      "Over 200 Sri Lankan, biryani, and coastal seafood dishes cooked fresh to order with 100% natural produce and zero artificial enhancers - served indoors or beneath our garden parasols.",
    image: "/images/outdoor-patio.jpg",
    alt: "Al fresco garden lawn dining at White House Hotel & Restaurant",
    meta: "6:00 AM – 11:00 PM · 100% Halal",
    cta: "Explore Menu",
    href: "/menu",
    icon: Utensils,
  },
  {
    index: "02",
    tag: "Celebrate · Up to 250 Guests",
    title: "The Grand Ballroom",
    description:
      "A luminous reception hall framed by biophilic botanical walls, chandelier lighting, bridal suites, and bespoke in-house banquet feasts orchestrated by dedicated wedding coordinators.",
    image: "/images/IMG_0998.jpg",
    alt: "White House Grand Celebration & Wedding Ballroom",
    meta: "100 – 250 Pax · Full Production",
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
    image: "/images/main-1.jpg",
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
    detail: "Discreet hosting for 10 to 250 guests",
  },
  {
    icon: Car,
    label: "200+ Vehicle Private Parking",
    detail: "Secure, manicured courtyard arrival",
  },
];

export function ExperienceFeatures() {
  return (
    <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 border-b border-tertiary/10">
            <div className="max-w-2xl">
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                01 · The Precinct
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-primary tracking-[-0.015em] leading-[1.03]">
                Three Worlds,{" "}
                <span className="italic text-primary">
                  One White-Columned Estate.
                </span>
              </h2>
            </div>
            <p className="text-tertiary text-sm sm:text-base max-w-md font-normal leading-relaxed">
              Inspired by timeless sanctuary venues, move effortlessly from
              morning garden dining to grand evening receptions and restful
              upstairs suites.
            </p>
          </div>
        </FadeUp>

        <div className="mobile-rail pt-7 sm:pt-12 space-y-5 sm:space-y-8 lg:space-y-[14vh]">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.index}
                className="lg:sticky"
                style={{ top: `calc(7.5rem + ${idx * 1.75}rem)` }}
              >
                <FadeUp y={28} delay={idx * 0.05} className="h-full">
                  <Link
                    href={pillar.href}
                    className="group h-full grid grid-cols-1 content-start lg:grid-cols-12 bg-secondary overflow-hidden border border-tertiary/12 shadow-[0_24px_60px_-30px_rgb(var(--color-primary)/0.4)]"
                  >
                    <div className="relative lg:col-span-7 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(30rem,calc(100svh-12rem))] overflow-hidden bg-sand">
                      <Image
                        src={pillar.image}
                        alt={pillar.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 bg-secondary/92 backdrop-blur-md text-primary text-xs font-semibold uppercase tracking-[0.18em] px-3.5 py-1.5">
                        {pillar.tag}
                      </span>
                      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-secondary font-medium">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{pillar.meta}</span>
                      </div>
                    </div>

                    <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                      <div>
                        <span className="font-serif italic text-5xl lg:text-7xl text-tertiary/40 leading-none">
                          {pillar.index}
                        </span>
                        <h3 className="font-serif text-3xl lg:text-4xl font-normal text-primary leading-tight mt-4 mb-3">
                          {pillar.title}
                        </h3>
                        <p className="text-tertiary text-sm sm:text-base leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-tertiary/12 flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                          {pillar.cta}
                        </span>
                        <span className="w-10 h-10 bg-primary text-secondary flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </FadeUp>
              </div>
            );
          })}
        </div>

        <FadeUp delay={0.15}>
          <div className="mt-8 sm:mt-14 rounded-2xl bg-secondary border border-tertiary/8 p-4 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:divide-x divide-primary/10">
              {estateAmenities.map(({ icon: Icon, label, detail }, idx) => (
                <div
                  key={label}
                  className={
                    idx > 0
                      ? "lg:pl-6 flex items-start gap-3.5"
                      : "flex items-start gap-3.5"
                  }
                >
                  <div className="w-9 h-9 rounded-lg bg-secondary border border-tertiary/10 flex items-center justify-center shrink-0 text-primary">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {label}
                    </p>
                    <p className="text-xs text-tertiary font-normal mt-1 leading-relaxed">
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
