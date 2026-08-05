import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";
import { Utensils, Hotel, Heart, ChefHat, PartyPopper, Coffee, Palmtree, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Discover the full range of premium services at White House Hotel & Restaurant — from fine dining and hotel stays to weddings, events, and catering.",
};

const services = [
  {
    icon: Utensils,
    id: "dining",
    title: "Restaurant Dining",
    description: "An elevated dining experience featuring our award-winning menu of Sri Lankan and international cuisine, served in our elegantly designed restaurant.",
    features: ["200+ menu items", "Private dining rooms", "Live cooking stations", "Special occasion menus", "Halal certified kitchen", "Kids menu available"],
    ctaLabel: "View Menu",
    ctaHref: "/menu",
    imgSrc: "/images/interior-dining.jpg",
  },
  {
    icon: Hotel,
    id: "hotel",
    title: "Hotel Accommodation",
    description: "Rest in our luxuriously appointed rooms and suites, each designed to provide the ultimate comfort for business and leisure travelers alike.",
    features: ["Deluxe and suite rooms", "Room service 24/7", "High-speed Wi-Fi", "Air conditioning", "In-room minibar", "Concierge service"],
    ctaLabel: "Book a Room",
    ctaHref: "/contact",
    imgSrc: "/images/exterior-building.jpg",
  },
  {
    icon: Heart,
    id: "wedding",
    title: "Wedding Hall",
    description: "Our breathtaking wedding halls have hosted over 500 celebrations. With dedicated coordination and premium facilities, your dream wedding is within reach.",
    features: ["Hall for up to 500 guests", "Dedicated coordinator", "Custom décor packages", "In-house catering", "Sound & lighting", "Bridal suite"],
    ctaLabel: "Explore Wedding Hall",
    ctaHref: "/wedding",
    imgSrc: "/images/buffet-hall.jpg",
  },
  {
    icon: PartyPopper,
    id: "events",
    title: "Event Hosting",
    description: "From intimate gatherings to grand galas, our versatile event spaces and professional team ensure every event is executed flawlessly.",
    features: ["Multiple venue options", "AV equipment", "Custom seating arrangements", "Event planning support", "Catering included", "Valet parking"],
    ctaLabel: "Plan an Event",
    ctaHref: "/contact",
    imgSrc: "/images/outdoor-patio.jpg",
  },
  {
    icon: Truck,
    id: "catering",
    title: "Outdoor Catering",
    description: "Bring the exquisite taste of White House to your chosen venue. Full-service catering for weddings, corporate events, and private parties.",
    features: ["On-site live kitchen", "Customized menu design", "Full serving staff", "Tableware & linen provided", "Beverage service", "Setup & cleanup"],
    ctaLabel: "Request Catering Quote",
    ctaHref: "/contact",
    imgSrc: "/images/buffet-hall.jpg",
  },
  {
    icon: Coffee,
    id: "private",
    title: "Private Dining",
    description: "Reserve our exclusive private dining rooms for business entertainment, romantic dinners, or intimate family celebrations.",
    features: ["Fully private room", "Personalized menu", "Dedicated wait staff", "Curated ambiance", "Wine & beverage pairing", "Custom floral arrangements"],
    ctaLabel: "Reserve Private Room",
    ctaHref: "/contact",
  },
  {
    icon: Palmtree,
    id: "outdoor",
    title: "Outdoor Events",
    description: "Transform our lush outdoor spaces into breathtaking venues for garden parties, outdoor weddings, and corporate picnics.",
    features: ["Garden & outdoor areas", "Tent & marquee setups", "Outdoor catering", "Garden lighting", "Live entertainment ready", "Custom landscaping"],
    ctaLabel: "Inquire Now",
    ctaHref: "/contact",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F2942] via-[#1E3A8A] to-[#0A192F] py-28 text-center">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">What We Offer</p>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-4">Our Services</h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto">
          A complete hospitality experience — dining, celebrations, accommodation, and more
        </p>
      </div>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-16">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              const isEven = i % 2 === 0;
              return (
                <div
                  key={svc.id}
                  id={svc.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? "lg:flex-row-reverse" : ""}`}
                >
                  {/* Image */}
                  <div className={`${!isEven ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden img-zoom shadow-luxury-lg relative bg-stone-100">
                      <img
                        src={svc.imgSrc}
                        alt={svc.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${!isEven ? "lg:order-1" : ""}`}>
                    <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">{svc.title}</h2>
                    <p className="text-gray-600 leading-relaxed mb-6">{svc.description}</p>
                    <ul className="grid grid-cols-2 gap-2 mb-8">
                      {svc.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-gold shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={svc.ctaHref}
                      className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-medium px-7 py-3.5 rounded-full transition-all"
                    >
                      {svc.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
