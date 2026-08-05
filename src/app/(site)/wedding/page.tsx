import type { Metadata } from "next";
import { CheckCircle, Users, Music, Camera, Utensils, Wind, Car, Sparkles, Sun } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Wedding Hall",
  description:
    "Host your dream wedding at White House Hotel & Restaurant. Elegant halls, professional coordination, and all-inclusive packages for up to 500 guests.",
};

const facilities = [
  { icon: Wind, label: "Air Conditioned Hall", desc: "Climate-controlled comfort for all your guests" },
  { icon: Sparkles, label: "Bridal Suite", desc: "A private, beautifully appointed room for the bride" },
  { icon: Sun, label: "Stage & Backdrop", desc: "Professionally designed stage with customizable décor" },
  { icon: Music, label: "Sound System", desc: "State-of-the-art audio for music and ceremonies" },
  { icon: Camera, label: "Lighting", desc: "Professional LED and ambient lighting setups" },
  { icon: Car, label: "Ample Parking", desc: "Secure parking for over 200 vehicles" },
  { icon: Utensils, label: "In-House Catering", desc: "Halal certified kitchen with 200+ menu options" },
  { icon: Users, label: "Coordinator", desc: "A dedicated wedding coordinator for your day" },
];

const eventTypes = [
  { title: "Weddings", desc: "Grand weddings with all-inclusive packages" },
  { title: "Engagements", desc: "Intimate and elegant engagement ceremonies" },
  { title: "Birthdays", desc: "Memorable birthday celebrations" },
  { title: "Corporate Events", desc: "Professional corporate dinners and galas" },
  { title: "Conferences", desc: "Business conferences and seminars" },
  { title: "Family Gatherings", desc: "Warm and welcoming family occasions" },
];

const packages = [
  { name: "Pearl Package", price: "Rs. 85,000", capacity: "100 pax", services: ["Buffet dinner", "Floral decoration", "Sound system", "Bridal room", "2 hours hall booking"] },
  { name: "Diamond Package", price: "Rs. 165,000", capacity: "200 pax", services: ["Premium buffet", "Full decoration", "Sound & lighting", "Bridal room", "Photography support", "3 hours booking", "Parking"] },
  { name: "Royal Package", price: "Rs. 295,000", capacity: "500 pax", services: ["Grand buffet", "Premium decoration", "Professional sound & lights", "Bridal suite", "Photography team", "Full-day booking", "Valet parking", "Wedding coordinator", "Cake"] },
];

export default function WeddingPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative min-h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="/images/buffet-hall.jpg"
          alt="White House Hotel Wedding Hall"
          className="absolute inset-0 w-full h-full object-cover filter brightness-75 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-20">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Celebrations</p>
          <h1 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6">
            Your Perfect<br />
            <span className="text-gold">Wedding Day</span>
          </h1>
          <p className="text-gray-300 text-lg mb-8">
            An exquisite setting for the most important day of your life. Timeless elegance meets modern luxury.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold px-8 py-4 rounded-full transition-all shadow-gold">
            Book a Consultation
          </Link>
        </div>
      </div>

      {/* Facilities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="What We Offer" title="Hall Facilities" subtitle="Everything you need for a flawless celebration under one elegant roof" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-cream rounded-2xl p-6 text-center card-hover">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">{label}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Pricing" title="Wedding Packages" subtitle="Thoughtfully crafted packages to suit every vision and budget" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div
                key={pkg.name}
                className={`rounded-3xl p-8 shadow-luxury card-hover ${
                  i === 1
                    ? "bg-charcoal text-white scale-105"
                    : "bg-white"
                }`}
              >
                {i === 1 && (
                  <span className="inline-block bg-gold text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className={`font-serif text-2xl font-bold mb-2 ${i === 1 ? "text-white" : "text-charcoal"}`}>
                  {pkg.name}
                </h3>
                <p className={`text-3xl font-bold text-gold mb-1`}>{pkg.price}</p>
                <p className={`text-sm mb-6 ${i === 1 ? "text-gray-400" : "text-gray-500"}`}>Up to {pkg.capacity}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                      <span className={i === 1 ? "text-gray-300" : "text-gray-600"}>{s}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center py-3 rounded-full font-semibold text-sm transition-all ${
                    i === 1
                      ? "bg-gold hover:bg-gold-dark text-white"
                      : "border-2 border-gold text-gold hover:bg-gold hover:text-white"
                  }`}
                >
                  Book This Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Events" title="We Host It All" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {eventTypes.map((evt) => (
              <div key={evt.title} className="bg-cream rounded-2xl p-5 text-center card-hover border border-transparent hover:border-gold/30">
                <h3 className="font-serif font-semibold text-charcoal mb-2">{evt.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{evt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gold text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif text-4xl text-white font-bold mb-4">Ready to Begin?</h2>
          <p className="text-white/80 mb-8">Contact our wedding specialists to start planning your perfect day.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-gold font-bold px-8 py-4 rounded-full hover:bg-cream transition-all">
            Contact Our Wedding Team
          </Link>
        </div>
      </section>
    </>
  );
}
