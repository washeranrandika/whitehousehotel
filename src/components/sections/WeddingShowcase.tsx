"use client";

import Link from "next/link";
import { ArrowRight, Users, Music, Camera, Utensils, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SlideInLeft, SlideInRight, FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const facilities = [
  { icon: Users, label: "Up to 500 Guests" },
  { icon: Music, label: "Sound System" },
  { icon: Camera, label: "Photography Support" },
  { icon: Utensils, label: "In-House Catering" },
  { icon: Sparkles, label: "Premium Décor" },
];

export function WeddingShowcase() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2942] via-[#1E3A8A] to-[#0A192F]" aria-hidden />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23C8A96A' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Content — slides in from left */}
          <SlideInLeft>
            <div>
              <SectionHeader
                eyebrow="Wedding & Events"
                title="Your Dream Wedding Begins Here"
                subtitle="Transform your special day into an unforgettable fairy tale in our magnificent wedding hall designed for grandeur and intimacy."
                align="left"
                light
              />

              {/* Staggered facility chips */}
              <StaggerContainer className="flex flex-wrap gap-3 mb-10" stagger={0.08} delayChildren={0.1}>
                {facilities.map(({ icon: Icon, label }) => (
                  <StaggerItem key={label} y={16}>
                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2">
                      <Icon className="w-4 h-4 text-gold" />
                      <span className="text-white text-sm">{label}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <FadeUp delay={0.4}>
                <div className="flex gap-4">
                  <Link
                    href="/wedding"
                    className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-medium px-7 py-3.5 rounded-lg transition-all duration-200"
                  >
                    Explore Wedding Hall
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border border-white/40 hover:border-gold text-white font-medium px-7 py-3.5 rounded-lg transition-all duration-200"
                  >
                    Book a Visit
                  </Link>
                </div>
              </FadeUp>
            </div>
          </SlideInLeft>

          {/* Image Grid — slides in from right */}
          <SlideInRight delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded overflow-hidden aspect-[3/4] border border-white/10 shadow-2xl img-zoom">
                  <img src="/images/buffet-hall.jpg" alt="White House Wedding Banquet Hall & Buffet Setup" className="w-full h-full object-cover" />
                </div>
                <div className="rounded overflow-hidden aspect-square border border-white/10 shadow-2xl img-zoom">
                  <img src="/images/logo-signboard.jpg" alt="White House Hotel Signboard" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded overflow-hidden aspect-square border border-white/10 shadow-2xl img-zoom">
                  <img src="/images/outdoor-patio.jpg" alt="White House Outdoor Lawn & Garden" className="w-full h-full object-cover" />
                </div>
                <div className="rounded overflow-hidden aspect-[3/4] border border-white/10 shadow-2xl img-zoom">
                  <img src="/images/interior-dining.jpg" alt="White House Main Event Hall Dining Entrance" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </SlideInRight>

        </div>
      </div>
    </section>
  );
}
