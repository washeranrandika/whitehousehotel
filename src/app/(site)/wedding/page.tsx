import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Users,
  Music,
  Camera,
  Utensils,
  Wind,
  Car,
  Sparkles,
  Sun,
  ArrowRight,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Weddings & Grand Ballroom",
  description:
    "Host up to 500 guests at White House Hotel & Restaurant's chandelier & botanical ballroom. Explore transparent wedding packages, Halal banquets, and private tours.",
};

const facilities = [
  {
    icon: Wind,
    label: "Climate-Controlled Ballroom",
    desc: "Whisper-quiet air conditioning engineered for 500 seated guests.",
  },
  {
    icon: Sparkles,
    label: "Private Bridal Suite",
    desc: "Sunlit dressing sanctuary reserved exclusively for the bridal party.",
  },
  {
    icon: Sun,
    label: "Bespoke Stage & Florals",
    desc: "Custom Poruwa, Nikah, or modern floral backdrop scenography.",
  },
  {
    icon: Music,
    label: "Concert-Grade Acoustics",
    desc: "Balanced sound reinforcement for live bands, speeches, and DJs.",
  },
  {
    icon: Camera,
    label: "Architectural Lighting",
    desc: "Warm chandelier dimming paired with programmable ambient LED washes.",
  },
  {
    icon: Car,
    label: "200+ Private Parking Bays",
    desc: "Gracious white-colonnade porte-cochère arrival and valet support.",
  },
  {
    icon: Utensils,
    label: "100% Halal Banquet Kitchen",
    desc: "Over 200 natural Sri Lankan & international dishes with zero additives.",
  },
  {
    icon: Users,
    label: "Dedicated Wedding Director",
    desc: "Single point of contact from menu tasting through final send-off.",
  },
];

const packages = [
  {
    name: "Pearl Tier",
    badge: "Intimate Celebrations",
    price: "Rs. 85,000",
    capacity: "Up to 100 Guests",
    featured: false,
    summary:
      "Ideal for graceful engagements, Nikah ceremonies, and intimate family receptions.",
    services: [
      "Signature 100% Halal Buffet Dinner",
      "Bespoke Stage & Fresh Floral Styling",
      "Professional Audio System",
      "Private Air-Conditioned Bridal Room",
      "2-Hour Exclusive Hall Booking",
    ],
  },
  {
    name: "Diamond Tier",
    badge: "Most Popular",
    price: "Rs. 165,000",
    capacity: "Up to 200 Guests",
    featured: true,
    summary:
      "Our signature mid-scale wedding celebration balancing lush floral design with an extended banquet feast.",
    services: [
      "Premium Multi-Course Halal Buffet",
      "Full Ballroom Floral & Ambient Lighting",
      "Concert Audio & Wireless Microphones",
      "Private Bridal Suite & Photography Support",
      "3-Hour Exclusive Ballroom Access",
      "Complimentary 200-Vehicle Courtyard Parking",
    ],
  },
  {
    name: "Royal Ballroom",
    badge: "Flagship Full-Day",
    price: "Rs. 295,000",
    capacity: "Up to 500 Guests",
    featured: false,
    summary:
      "Grand full-day estate celebration with dedicated wedding coordination, valet arrival, and custom staging.",
    services: [
      "Grand Chef's Feast Buffet & Welcome Drinks",
      "Bespoke Botanical & Chandelier Scenography",
      "Full Concert Sound, LED & Pin-Spot Lighting",
      "Luxury Bridal Suite + Overnight Suite Upgrade",
      "Full-Day Ballroom Exclusivity & Valet Team",
      "Dedicated Wedding Coordinator & Ceremonial Cake",
    ],
  },
];

const eventTypes = [
  {
    index: "01",
    title: "Grand Weddings",
    desc: "Traditional Poruwa, Nikah, and contemporary white-glove receptions up to 500 guests.",
  },
  {
    index: "02",
    title: "Engagements & Homecomings",
    desc: "Warm chandelier-lit dinners and garden photo backdrops tailored for 80 to 250 guests.",
  },
  {
    index: "03",
    title: "Corporate Galas",
    desc: "Award nights, annual dinners, and executive conferences with full AV production.",
  },
  {
    index: "04",
    title: "Milestone Anniversaries",
    desc: "Private banquet halls and garden patio celebrations with bespoke family menus.",
  },
];

export default function WeddingPage() {
  return (
    <>
      {/* Full-Bleed Architectural Ballroom Hero */}
      <section className="relative min-h-[78vh] flex items-end bg-[#0D171E] text-[#FAF8F5] overflow-hidden border-b border-[#C5A059]/20 pt-36 pb-20 lg:pt-44 lg:pb-28">
        <Image
          src="/images/IMG_0998.PNG"
          alt="White House Grand Wedding Ballroom with botanical green walls and marble floors"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081016]/92 via-[#081016]/65 to-[#081016]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081016] via-transparent to-[#081016]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl space-y-6">
            <p className="text-[#D4B26E] uppercase tracking-[0.28em] text-[11px] font-semibold">
              Weddings &amp; Private Receptions · Up to 500 Guests
            </p>
            <h1
              className="font-serif font-normal text-[#FAF8F5] leading-[0.96] tracking-[-0.015em]"
              style={{ fontSize: "clamp(3rem, 5.8vw, 5.4rem)" }}
            >
              Grandly Staged.{" "}
              <span className="italic text-[#E5C88D] block mt-1">
                Effortlessly Hosted.
              </span>
            </h1>
            <p className="text-[#FAF8F5]/80 text-base sm:text-lg max-w-xl font-light leading-relaxed">
              Arrive beneath sunlit white colonnades into a luminous marble and
              botanical ballroom — backed by an additive-free 100% Halal banquet
              kitchen and dedicated coordination.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact?type=Wedding#booking-form"
                className="inline-flex items-center gap-3 bg-[#D4B26E] hover:bg-[#E2C383] text-[#0D171E] font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 rounded-full transition-colors group"
              >
                <span>Book a Private Ballroom Tour</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="tel:0716009100"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-[#D4B26E] text-[#FAF8F5] font-medium text-xs uppercase tracking-[0.18em] px-6 py-4 rounded-full transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4B26E]" />
                <span>Speak to Events Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Spatial Architecture Showcase: Arrival -> Ballroom -> Buffet Promenade */}
      <section className="py-24 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#0D171E]/10">
            <div className="max-w-2xl">
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                01 · Spatial Choreography
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0D171E] leading-[1.04]">
                Designed for{" "}
                <span className="italic text-[#8C6A28]">Seamless Flow.</span>
              </h2>
            </div>
            <p className="text-[#4A5560] text-sm sm:text-base max-w-md font-light leading-relaxed">
              Every wedding unfolds across three connected architectural zones so
              arrival, dining, and celebration feel unhurried.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                step: "Zone I · Arrival",
                title: "White Colonnade Entrance",
                desc: "Dedicated glass-enclosed Wedding Hall entrance, manicured courtyard photo lawn, and 200+ private parking bays.",
                src: "/images/main-1.PNG",
              },
              {
                step: "Zone II · Ceremony & Reception",
                title: "Botanical Marble Ballroom",
                desc: "High-ceilinged reception hall framed by lush vertical greenery, recessed architectural lighting, and clear sightlines for 500 guests.",
                src: "/images/IMG_0998.PNG",
              },
              {
                step: "Zone III · The Feast",
                title: "Chandelier Buffet Promenade",
                desc: "Separate silver-service chafing promenade keeping the main ballroom floor serene while guests enjoy over 200 culinary selections.",
                src: "/images/buffet-hall.jpg",
              },
            ].map((zone) => (
              <div
                key={zone.step}
                className="bg-white rounded-2xl overflow-hidden border border-[#0D171E]/8 shadow-[0_6px_28px_rgba(13,23,30,0.04)] flex flex-col"
              >
                <div className="relative aspect-[16/11] bg-[#EDE7DC] img-zoom overflow-hidden">
                  <Image
                    src={zone.src}
                    alt={zone.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 flex-1">
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#8C6A28] font-semibold mb-2">
                    {zone.step}
                  </p>
                  <h3 className="font-serif text-3xl text-[#0D171E] font-normal mb-2.5">
                    {zone.title}
                  </h3>
                  <p className="text-sm text-[#4A5560] font-light leading-relaxed">
                    {zone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Wedding Packages */}
      <section className="py-24 lg:py-28 bg-[#F1ECE3] border-y border-[#0D171E]/8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
              02 · Celebration Tiers
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0D171E] leading-[1.04] mb-4">
              Transparent{" "}
              <span className="italic text-[#8C6A28]">Wedding Packages.</span>
            </h2>
            <p className="text-[#4A5560] text-base font-light leading-relaxed">
              Every tier can be tailored by our Head of Chef and floral coordinator to
              honour your family&apos;s traditions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg) => {
              const enquiryUrl = `/contact?type=Wedding&guests=${encodeURIComponent(
                `${pkg.capacity} · ${pkg.name}`
              )}#booking-form`;

              return (
                <div
                  key={pkg.name}
                  className={`rounded-2xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                    pkg.featured
                      ? "bg-[#0D171E] text-[#FAF8F5] border border-[#C5A059]/35 shadow-2xl lg:-translate-y-2"
                      : "bg-white text-[#0D171E] border border-[#0D171E]/10 shadow-[0_6px_28px_rgba(13,23,30,0.04)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`text-[10px] uppercase tracking-[0.22em] font-semibold px-3 py-1 rounded-full ${
                          pkg.featured
                            ? "bg-[#D4B26E] text-[#0D171E]"
                            : "bg-[#F1ECE3] text-[#8C6A28]"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          pkg.featured ? "text-[#FAF8F5]/75" : "text-[#4A5560]"
                        }`}
                      >
                        {pkg.capacity}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-normal mb-2">
                      {pkg.name}
                    </h3>

                    <div className="pb-5 mb-5 border-b border-current/10">
                      <p
                        className={`font-serif text-4xl ${
                          pkg.featured ? "text-[#E5C88D]" : "text-[#8C6A28]"
                        }`}
                      >
                        {pkg.price}
                      </p>
                      <p
                        className={`text-xs mt-2 font-light leading-relaxed ${
                          pkg.featured ? "text-[#FAF8F5]/70" : "text-[#4A5560]"
                        }`}
                      >
                        {pkg.summary}
                      </p>
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {pkg.services.map((s) => (
                        <li key={s} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              pkg.featured ? "text-[#D4B26E]" : "text-[#8C6A28]"
                            }`}
                          />
                          <span
                            className={
                              pkg.featured
                                ? "text-[#FAF8F5]/85 font-light"
                                : "text-[#4A5560] font-light"
                            }
                          >
                            {s}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={enquiryUrl}
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                      pkg.featured
                        ? "bg-[#D4B26E] hover:bg-[#E2C383] text-[#0D171E]"
                        : "bg-[#0D171E] hover:bg-[#192D3C] text-[#FAF8F5]"
                    }`}
                  >
                    <span>Enquire {pkg.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ballroom Amenities & Occasions */}
      <section className="py-24 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
              03 · Specifications &amp; Production
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0D171E] leading-[1.04]">
              Every Detail,{" "}
              <span className="italic text-[#8C6A28]">In-House.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {facilities.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="bg-white rounded-2xl p-6 border border-[#0D171E]/8 shadow-[0_4px_20px_rgba(13,23,30,0.03)]"
              >
                <div className="w-10 h-10 bg-[#F1ECE3] rounded-xl flex items-center justify-center mb-4 text-[#8C6A28]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl text-[#0D171E] mb-1.5">{label}</h3>
                <p className="text-[#4A5560] text-xs sm:text-sm font-light leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Occasions Strip */}
          <div className="bg-[#0D171E] text-[#FAF8F5] rounded-2xl p-8 sm:p-12 border border-[#C5A059]/25">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-white/10">
              <div>
                <p className="text-[#D4B26E] uppercase tracking-[0.24em] text-[11px] font-semibold mb-2">
                  Private Events &amp; Galas
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal">
                  Beyond Wedding Receptions
                </h3>
              </div>
              <Link
                href="/contact?type=Corporate%20Event#booking-form"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#E5C88D] hover:text-white transition-colors"
              >
                <span>Enquire Custom Event</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {eventTypes.map((evt) => (
                <div key={evt.title} className="space-y-2">
                  <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#D4B26E] font-semibold">
                    {evt.index}
                  </span>
                  <h4 className="font-serif text-2xl text-white font-normal">
                    {evt.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                    {evt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
