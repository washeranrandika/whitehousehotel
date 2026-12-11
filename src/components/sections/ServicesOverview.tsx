"use client";

import Link from "next/link";
import { Utensils, Hotel, Heart, ChefHat, PartyPopper, Coffee, ArrowRight } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const services = [
  {
    index: "01",
    icon: Utensils,
    title: "Restaurant Dining",
    description:
      "Elevated dining featuring Sri Lankan Rice & Curry, seafood specialties, and wholesome international plates.",
    href: "/services#dining",
  },
  {
    index: "02",
    icon: Hotel,
    title: "Hotel Accommodation",
    description:
      "Calm, sunlit suites and deluxe rooms tailored for resting travellers, families, and wedding parties.",
    href: "/services#hotel",
  },
  {
    index: "03",
    icon: Heart,
    title: "Wedding Hall",
    description:
      "Chandelier-lit ballroom welcoming up to 500 guests with custom décor, bridal suite, and full coordination.",
    href: "/wedding",
  },
  {
    index: "04",
    icon: ChefHat,
    title: "Catering Services",
    description:
      "Full-service outdoor and banquet catering prepared by our Head of Chef with zero artificial additives.",
    href: "/services#catering",
  },
  {
    index: "05",
    icon: PartyPopper,
    title: "Events & Functions",
    description:
      "Tailored event production for corporate galas, milestone anniversaries, and formal conferences.",
    href: "/services#events",
  },
  {
    index: "06",
    icon: Coffee,
    title: "Private Dining",
    description:
      "Intimate private rooms and garden patio tables curated for quiet celebrations and business hosting.",
    href: "/services#private",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-24 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Anchor */}
          <FadeUp className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="space-y-5">
              <p className="text-[#B88B3B] uppercase tracking-[0.26em] text-[11px] font-semibold">
                05 · Hospitality Directory
              </p>
              <h2 className="font-serif text-4xl md:text-[52px] font-normal text-[#0E1B2A] leading-[1.04] tracking-[-0.015em]">
                Every Occasion,{" "}
                <span className="italic text-[#8F6A27]">
                  Considered
                </span>
              </h2>
              <div className="w-12 h-px bg-[#B88B3B]" />
              <p className="text-[#475569] text-base leading-relaxed font-light">
                A complete hospitality estate under one roof — thoughtfully designed to
                shift seamlessly from intimate dining to grand celebrations.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0E1B2A] hover:text-[#8F6A27] transition-colors group"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B88B3B] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </FadeUp>

          {/* Right: Architectural 2x3 Hairline Grid */}
          <StaggerContainer
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#0E1B2A]/12"
            stagger={0.07}
            delayChildren={0.08}
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title} y={20}>
                  <Link
                    href={service.href}
                    className="group p-8 bg-[#F2EDE4]/55 hover:bg-[#FFFFFF] border-r border-b border-[#0E1B2A]/12 transition-all duration-300 flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B88B3B]">
                          {service.index}
                        </span>
                        <div className="w-9 h-9 rounded-sm border border-[#0E1B2A]/12 group-hover:border-[#B88B3B]/60 flex items-center justify-center text-[#0E1B2A] group-hover:text-[#8F6A27] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="font-serif text-[26px] font-normal text-[#0E1B2A] group-hover:text-[#8F6A27] transition-colors mb-2.5">
                        {service.title}
                      </h3>

                      <p className="text-[#475569] text-sm leading-relaxed font-light mb-6">
                        {service.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E1B2A]/75 group-hover:text-[#8F6A27] transition-colors">
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B88B3B] transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
