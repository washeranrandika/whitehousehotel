"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SlideInLeft, SlideInRight, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const features = [
  "100% Natural Healthy Foods (Zero Artificial Taste)",
  "Led by Head of Chef & Expert Team",
  "Grand Banquet Hall for up to 500 Guests",
  "Boutique Hotel Accommodation",
  "Dedicated Wedding Event Planners",
  "100% Authentic Halal Certified Kitchen",
];

export function AboutPreview() {
  return (
    <section id="about" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Dual Overlapping Image Side — slides in from left */}
          <SlideInLeft>
            <div className="relative">
              {/* Main larger image */}
              <div className="relative rounded overflow-hidden aspect-[4/5] shadow-luxury-lg img-zoom max-w-[85%] border-4 border-white">
                <img
                  src="/images/outdoor-patio.jpg"
                  alt="White House Hotel Garden & Outdoor Patio"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Secondary overlapping image */}
              <div className="absolute top-1/3 right-0 w-3/5 aspect-[4/3] rounded overflow-hidden shadow-2xl border-4 border-white img-zoom hidden sm:block">
                <img
                  src="/images/interior-dining.jpg"
                  alt="White House Event Hall Entrance"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating accent badge */}
              <div className="absolute -bottom-6 left-6 bg-[#0F2942] text-white rounded p-5 shadow-2xl border border-gold/30 flex items-center gap-4">
                <div className="w-12 h-12 rounded bg-gold/20 flex items-center justify-center text-gold">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-gold">15+</p>
                  <p className="text-[11px] uppercase tracking-wider text-gray-300">
                    Years of Hospitality Excellence
                  </p>
                </div>
              </div>
            </div>
          </SlideInLeft>

          {/* Content Side — slides in from right */}
          <SlideInRight delay={0.15}>
            <div className="lg:pl-4">
              <SectionHeader
                eyebrow="Our Legacy"
                title="A Symbol of Elegance & Heritage"
                align="left"
              />
              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Nestled in Sri Lanka, White House Hotel &amp; Restaurant — owned by Mr. Tikiri Kumara — is a landmark of refined elegance and culinary mastery. Under the leadership of our Head of Chef, we use 100% natural, healthy foods without any artificial taste items.
                </p>
                <p>
                  Whether you are joining us for an intimate gourmet dinner, relaxing in our boutique hotel suites, or celebrating your dream wedding in our grand hall, every moment is crafted to perfection.
                </p>
              </div>

              {/* Staggered checkmark features */}
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10" stagger={0.07} delayChildren={0.05}>
                {features.map((feature) => (
                  <StaggerItem key={feature} y={20}>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                      <span className="text-sm font-medium text-[#0F2942]">{feature}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#0F2942] hover:bg-[#1E3A8A] text-white font-semibold px-8 py-4 rounded-lg transition-all shadow-luxury hover:gap-3"
              >
                Read Our Full Story
                <ArrowRight className="w-4 h-4 text-gold" />
              </Link>
            </div>
          </SlideInRight>

        </div>
      </div>
    </section>
  );
}
