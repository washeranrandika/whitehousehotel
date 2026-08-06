"use client";

import Link from "next/link";
import { Utensils, Heart, Hotel, Palmtree, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const experiences = [
  {
    icon: Utensils,
    title: "Fine Dining Restaurant",
    subtitle: "Culinary Masterpieces",
    description: "Savour over 200+ authentic Sri Lankan and international dishes prepared by our Head of Chef using 100% natural, healthy foods without artificial taste items.",
    image: "/images/interior-dining.jpg",
    link: "/menu",
    tag: "Natural & Healthy Foods",
  },
  {
    icon: Heart,
    title: "Grand Wedding Hall",
    subtitle: "Regal Celebrations",
    description: "Host up to 500 guests in our breathtaking wedding hall with dedicated planning and luxury décor.",
    image: "/images/buffet-hall.jpg",
    link: "/wedding",
    tag: "Up to 500 Guests",
  },
  {
    icon: Hotel,
    title: "Boutique Hotel Stays",
    subtitle: "Ultimate Comfort",
    description: "Rest in luxuriously appointed suites with 24/7 room service, air conditioning, and high-speed Wi-Fi.",
    image: "/images/exterior-building.jpg",
    link: "/services#hotel",
    tag: "24/7 Concierge",
  },
  {
    icon: Palmtree,
    title: "Garden & Patio Dining",
    subtitle: "Al Fresco Romance",
    description: "Enjoy breezy outdoor patio dining under lush tropical palm fronds and red garden parasols.",
    image: "/images/outdoor-patio.jpg",
    link: "/services#dining",
    tag: "Garden Oasis",
  },
];

export function ExperienceFeatures() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="The White House Experience"
            title="World-Class Hospitality & Venue"
            subtitle="Explore the signature offerings that make White House Hotel & Restaurant Sri Lanka's premier destination."
          />
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12" stagger={0.1} delayChildren={0.1}>
          {experiences.map((exp) => {
            const Icon = exp.icon;
            return (
              <StaggerItem key={exp.title}>
                <Link
                  href={exp.link}
                  className="group relative bg-white rounded overflow-hidden border border-gray-100 shadow-luxury hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 h-full"
                >
                  {/* Image Header */}
                  <div className="aspect-[4/3] relative overflow-hidden bg-stone-100">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[11px] font-semibold text-[#0F2942] uppercase tracking-wider px-3 py-1 rounded-lg shadow-sm">
                      {exp.tag}
                    </span>
                    <div className="absolute bottom-3 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-4 h-4 text-gold" />
                        <span className="text-xs uppercase tracking-widest font-semibold text-gold">
                          {exp.subtitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#0F2942] group-hover:text-gold transition-colors mb-2">
                        {exp.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                        {exp.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center text-xs font-semibold text-[#0F2942] group-hover:text-gold transition-colors">
                      <span>Discover More</span>
                      <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
