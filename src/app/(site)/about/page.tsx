import type { Metadata } from "next";
import { Award, Target, Eye, Users, CheckCircle } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about White House Hotel & Restaurant — our history, mission, vision, and the passionate team behind Sri Lanka's premier dining and wedding venue.",
};

const milestones = [
  { year: "2009", title: "Founded", description: "White House Restaurant first opened its doors with a vision to redefine Sri Lankan hospitality." },
  { year: "2012", title: "Hotel Launch", description: "Expanded into hotel accommodation, offering guests a complete luxury experience." },
  { year: "2015", title: "Wedding Hall", description: "Opened our grand wedding hall, quickly becoming the preferred venue for celebrations." },
  { year: "2018", title: "Award Winning", description: "Recognized as Best Restaurant & Event Venue in the region for three consecutive years." },
  { year: "2022", title: "Renovation", description: "Completed a full luxury renovation and redesign to elevate our guest experience further." },
  { year: "2025", title: "Today", description: "Serving over 5,000 guests monthly across dining, events, weddings, and accommodation." },
];

const whyChooseUs = [
  "Over 15 years of hospitality excellence",
  "Award-winning culinary team",
  "Dedicated wedding coordination service",
  "All-inclusive event packages",
  "Premium Halal certified kitchen",
  "24/7 concierge service for hotel guests",
  "State-of-the-art sound & lighting systems",
  "Professional in-house décor team",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F2942] via-[#1E3A8A] to-[#0A192F] py-32 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Our Story</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-6">
            About White House
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            A story of passion, excellence, and unwavering commitment to creating 
            unforgettable moments for every guest who walks through our doors.
          </p>
        </div>
      </div>

      {/* History & Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <SectionHeader eyebrow="Our History" title="Born from Passion" align="left" />
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  White House Hotel &amp; Restaurant was founded with a singular vision: to create 
                  a space where the finest Sri Lankan traditions meet contemporary luxury. What started 
                  as a modest restaurant has grown into the region&apos;s most celebrated dining and 
                  event destination.
                </p>
                <p>
                  Our founder believed that every meal should tell a story, and every event should 
                  leave a lasting impression. This philosophy is woven into every dish we create, 
                  every table we set, and every celebration we host.
                </p>
                <p>
                  Today, with over 150 dedicated team members and facilities spanning 20,000 sq. ft., 
                  we continue to honor that founding vision while constantly innovating to exceed 
                  the expectations of our discerning guests.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Award, title: "Mission", desc: "To deliver world-class hospitality experiences that celebrate Sri Lankan culture and cuisine with modern luxury." },
                { icon: Eye, title: "Vision", desc: "To be South Asia's most recognized name in luxury dining and event hospitality." },
                { icon: Target, title: "Values", desc: "Excellence, authenticity, innovation, and heartfelt service in everything we do." },
                { icon: Users, title: "Team", desc: "Over 150 passionate hospitality professionals committed to your experience." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-cream rounded-2xl p-6">
                  <Icon className="w-8 h-8 text-gold mb-3" />
                  <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            <div className="rounded-2xl overflow-hidden shadow-luxury aspect-[4/3] img-zoom">
              <img src="/images/exterior-building.jpg" alt="White House Mansion Premises" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-luxury aspect-[4/3] img-zoom">
              <img src="/images/outdoor-patio.jpg" alt="White House Garden Patio" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-luxury aspect-[4/3] img-zoom">
              <img src="/images/buffet-hall.jpg" alt="White House Event Hall & Buffet" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-luxury aspect-[4/3] img-zoom">
              <img src="/images/interior-dining.jpg" alt="White House Main Dining Entrance" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-gradient-to-br from-cream to-white rounded-3xl p-10 md:p-16">
            <SectionHeader eyebrow="Why Choose Us" title="The White House Difference" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {whyChooseUs.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader
            eyebrow="Milestones"
            title="Our Journey"
            light
          />
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gold/30 hidden md:block" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`flex gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Content */}
                  <div className={`md:w-5/12 ${i % 2 === 0 ? "md:pl-8" : "md:pr-8 md:text-right"}`}>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                      <span className="text-gold font-serif text-2xl font-bold">{m.year}</span>
                      <h3 className="text-white font-semibold mt-1 mb-2">{m.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{m.description}</p>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="hidden md:flex md:w-2/12 items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-gold ring-4 ring-gold/20" />
                  </div>
                  {/* Spacer */}
                  <div className="hidden md:block md:w-5/12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
