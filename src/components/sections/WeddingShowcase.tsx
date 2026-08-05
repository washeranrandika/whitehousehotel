import Link from "next/link";
import { ArrowRight, Users, Music, Camera, Utensils, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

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
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal to-[#3d2f20]" aria-hidden />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23C8A96A' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <SectionHeader
              eyebrow="Wedding & Events"
              title="Your Dream Wedding Begins Here"
              subtitle="Transform your special day into an unforgettable fairy tale in our magnificent wedding hall designed for grandeur and intimacy."
              align="left"
              light
            />

            {/* Facilities */}
            <div className="flex flex-wrap gap-3 mb-10">
              {facilities.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2"
                >
                  <Icon className="w-4 h-4 text-gold" />
                  <span className="text-white text-sm">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Link
                href="/wedding"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-medium px-7 py-3.5 rounded-full transition-all duration-200"
              >
                Explore Wedding Hall
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white/40 hover:border-gold text-white font-medium px-7 py-3.5 rounded-full transition-all duration-200"
              >
                Book a Visit
              </Link>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-br from-stone-400/30 to-stone-600/30 border border-white/10 flex items-center justify-center">
                <p className="text-white/40 text-xs">Wedding Hall Photo 1</p>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-stone-400/20 to-stone-600/20 border border-white/10 flex items-center justify-center">
                <p className="text-white/40 text-xs">Bridal Room</p>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-stone-400/20 to-stone-600/20 border border-white/10 flex items-center justify-center">
                <p className="text-white/40 text-xs">Decoration</p>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-br from-stone-400/30 to-stone-600/30 border border-white/10 flex items-center justify-center">
                <p className="text-white/40 text-xs">Wedding Dinner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
