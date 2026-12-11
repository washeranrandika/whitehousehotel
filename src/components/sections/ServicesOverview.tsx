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
      "Chandelier-lit ballroom welcoming up to 250 guests with custom décor, bridal suite, and full coordination.",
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
    <section className="py-24 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <FadeUp className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="space-y-5">
              <p className="text-primary uppercase tracking-[0.26em] text-[11px] font-semibold">
                05 · Hospitality Directory
              </p>
              <h2 className="font-serif text-4xl md:text-[52px] font-normal text-primary leading-[1.04] tracking-[-0.015em]">
                Every Occasion,{" "}
                <span className="italic text-primary">
                  Considered
                </span>
              </h2>
              <div className="w-12 h-px bg-secondary" />
              <p className="text-tertiary text-base leading-relaxed font-light">
                A complete hospitality estate under one roof — thoughtfully designed to
                shift seamlessly from intimate dining to grand celebrations.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary hover:text-primary transition-colors group"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </FadeUp>

          
          <StaggerContainer
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 border-t border-l border-tertiary/12"
            stagger={0.07}
            delayChildren={0.08}
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title} y={20}>
                  <Link
                    href={service.href}
                    className="group p-8 bg-secondary/55 hover:bg-tertiary/10 border-r border-b border-tertiary/12 transition-all duration-300 flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-[11px] font-semibold tracking-[0.22em] text-primary">
                          {service.index}
                        </span>
                        <div className="w-9 h-9 rounded-sm border border-tertiary/12 group-hover:border-tertiary/60 flex items-center justify-center text-primary group-hover:text-primary transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="font-serif text-[26px] font-normal text-primary group-hover:text-primary transition-colors mb-2.5">
                        {service.title}
                      </h3>

                      <p className="text-tertiary text-sm leading-relaxed font-light mb-6">
                        {service.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary/75 group-hover:text-primary transition-colors">
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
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
