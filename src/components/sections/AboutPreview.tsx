import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutPreview() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            {/* Main image placeholder */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-stone-200 to-stone-300 shadow-luxury-lg">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-stone-500 text-sm">Restaurant Interior Image</p>
              </div>
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 bg-gold text-white rounded-2xl p-6 shadow-gold">
              <p className="font-serif text-4xl font-bold">15+</p>
              <p className="text-xs uppercase tracking-wider mt-1 text-white/80">
                Years of Excellence
              </p>
            </div>
            {/* Decorative border */}
            <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-gold rounded-2xl opacity-40" aria-hidden />
          </div>

          {/* Content Side */}
          <div>
            <SectionHeader
              eyebrow="Our Story"
              title="A Legacy of Luxury & Hospitality"
              align="left"
            />
            <div className="space-y-5 text-gray-600 leading-relaxed">
              <p>
                Nestled in the heart of the city, White House Hotel &amp; Restaurant 
                has been a symbol of refined elegance and exceptional hospitality 
                for over 15 years. We are more than a restaurant — we are a 
                destination where memories are created.
              </p>
              <p>
                From our carefully crafted menu featuring the finest Sri Lankan 
                and international cuisine, to our breathtaking wedding halls that 
                transform your special day into an unforgettable fairy tale, every 
                detail is curated to perfection.
              </p>
              <p>
                Our dedicated team of culinary experts and hospitality professionals 
                work tirelessly to ensure that every guest experience exceeds 
                expectations.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-gray-100">
              {[
                { value: "5000+", label: "Happy Guests" },
                { value: "200+", label: "Menu Items" },
                { value: "500+", label: "Events Hosted" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-2xl font-bold text-gold">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all"
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
