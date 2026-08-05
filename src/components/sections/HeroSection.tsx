"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Royal Navy Blue & Gold Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/exterior-building.jpg"
          alt="White House Hotel & Restaurant Exterior"
          className="w-full h-full object-cover object-center scale-105 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/95 via-[#0F2942]/75 to-[#1E3A8A]/50" />
      </div>

      {/* Overlay Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8A96A' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" aria-hidden />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" aria-hidden />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-16 bg-gold" />
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold">
            Luxury · Elegance · Celebration
          </span>
          <div className="h-px w-16 bg-gold" />
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          White House
          <span className="block text-gold">Hotel &amp; Restaurant</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Where every meal is a masterpiece and every celebration becomes an 
          unforgettable memory. Experience the pinnacle of Sri Lankan hospitality.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/menu">
            <Button variant="gold" size="lg">
              View Our Menu
            </Button>
          </Link>
          <Link href="/wedding">
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-charcoal"
            >
              Book Wedding Hall
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10"
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 hover:text-gold transition-colors group"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  );
}
