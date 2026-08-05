"use client";

import Link from "next/link";
import { ChevronDown, Star, Award, ShieldCheck, ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-[#0A192F]">
      {/* Background Radial Glow & Image Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/exterior-building.jpg"
          alt="White House Hotel & Restaurant Mansion"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.4] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/98 via-[#0F2942]/90 to-[#1E3A8A]/60" />
      </div>

      {/* Gold Top & Bottom Accent Border Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-70" aria-hidden />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-70" aria-hidden />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Brand & Headlines */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Top Star Rating Pill */}
            <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-gold text-xs font-semibold uppercase tracking-widest shadow-luxury">
              <div className="flex gap-0.5 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>
              <span className="w-1 h-1 rounded-full bg-gold/50" />
              <span className="text-white/90 font-medium tracking-wider">Sri Lanka&apos;s Premier Hotel &amp; Venue</span>
            </div>

            {/* Main Luxury Title */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Welcome to<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold">
                White House
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl font-sans font-light text-white/90 mt-2">
                Hotel &amp; Family Restaurant
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-300 text-base sm:text-lg max-w-xl leading-relaxed font-light">
              Where culinary artistry meets regal celebrations. Experience 15+ years of Sri Lankan hospitality, fine dining, and magnificent 500-guest wedding halls.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 rounded-full text-white text-xs">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>100% Halal Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 rounded-full text-white text-xs">
                <Award className="w-4 h-4 text-gold" />
                <span>500-Guest Wedding Hall</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 rounded-full text-white text-xs">
                <Star className="w-4 h-4 text-gold" />
                <span>Luxury Boutique Rooms</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/menu">
                <Button size="lg" className="bg-gold hover:bg-gold-dark text-white font-semibold px-8 py-4 rounded-full shadow-gold hover:scale-105 transition-all flex items-center gap-2 text-base">
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/wedding">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/80 text-white bg-white/5 backdrop-blur-md hover:bg-white hover:text-[#0F2942] font-semibold px-8 py-4 rounded-full transition-all text-base"
                >
                  Book Wedding Hall
                </Button>
              </Link>
              <a
                href="tel:+94XXXXXXXXX"
                className="hidden sm:inline-flex items-center gap-2 text-white/80 hover:text-gold text-sm font-medium transition-colors px-4 py-3"
              >
                <PhoneCall className="w-4 h-4 text-gold" />
                <span>+94 XX XXX XXXX</span>
              </a>
            </div>
          </div>

          {/* Right Column: Layered 3D Showcase Card Frame */}
          <div className="lg:col-span-5 relative">
            {/* Ambient Backlight Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-gold/20 via-blue-light/30 to-gold/20 rounded-3xl blur-2xl opacity-60" />

            {/* Main Showcase Image Card */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-gold/40 shadow-2xl group bg-[#0F2942]">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src="/images/exterior-building.jpg"
                  alt="White House Hotel Exterior Mansion"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-transparent opacity-80" />
                
                {/* Top Badge */}
                <div className="absolute top-4 left-4 bg-[#0F2942]/90 backdrop-blur-md border border-gold/40 text-gold text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg">
                  Official Premises
                </div>

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl flex items-center justify-between text-white">
                  <div>
                    <p className="font-serif text-lg font-bold text-white">White House Mansion</p>
                    <p className="text-xs text-gold font-medium">Fine Dining · Hotel · Event Venue</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Floating Bottom Glassmorphic Stats Strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/5 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-2xl max-w-5xl mx-auto">
          <div className="border-r border-white/10 pr-4 last:border-0">
            <p className="font-serif text-3xl md:text-4xl font-bold text-gold">15+</p>
            <p className="text-xs uppercase tracking-wider text-gray-300 mt-1">Years of Excellence</p>
          </div>
          <div className="border-r border-white/10 pr-4 last:border-0">
            <p className="font-serif text-3xl md:text-4xl font-bold text-gold">500+</p>
            <p className="text-xs uppercase tracking-wider text-gray-300 mt-1">Banquet Capacity</p>
          </div>
          <div className="border-r border-white/10 pr-4 last:border-0">
            <p className="font-serif text-3xl md:text-4xl font-bold text-gold">200+</p>
            <p className="text-xs uppercase tracking-wider text-gray-300 mt-1">Gourmet Dishes</p>
          </div>
          <div>
            <p className="font-serif text-3xl md:text-4xl font-bold text-gold">5.0★</p>
            <p className="text-xs uppercase tracking-wider text-gray-300 mt-1">Customer Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
