import Link from "next/link";
import { Utensils, Hotel, Heart, ChefHat, PartyPopper, Coffee, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const services = [
  {
    icon: Utensils,
    title: "Restaurant Dining",
    description: "Savor an exquisite dining experience with our curated menu featuring Sri Lankan and international cuisine.",
    href: "/services#dining",
    color: "from-amber-50 to-orange-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
  },
  {
    icon: Hotel,
    title: "Hotel Accommodation",
    description: "Rest in our elegantly appointed rooms and suites, designed for the discerning traveler.",
    href: "/services#hotel",
    color: "from-blue-50 to-indigo-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
  },
  {
    icon: Heart,
    title: "Wedding Hall",
    description: "Host your dream wedding in our stunning hall, accommodating up to 500 guests in elegance.",
    href: "/wedding",
    color: "from-rose-50 to-pink-50",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-700",
  },
  {
    icon: ChefHat,
    title: "Catering Services",
    description: "Professional catering for all occasions — from intimate gatherings to grand corporate events.",
    href: "/services#catering",
    color: "from-emerald-50 to-teal-50",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
  },
  {
    icon: PartyPopper,
    title: "Events & Functions",
    description: "Let our events team transform your vision into reality for any corporate or social occasion.",
    href: "/services#events",
    color: "from-purple-50 to-violet-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
  },
  {
    icon: Coffee,
    title: "Private Dining",
    description: "Exclusive private dining experiences for intimate celebrations and corporate entertainment.",
    href: "/services#private",
    color: "from-stone-50 to-zinc-50",
    iconBg: "bg-stone-100",
    iconColor: "text-stone-700",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="What We Offer"
          title="Our Services"
          subtitle="A complete hospitality experience under one prestigious roof"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className={`group p-7 rounded-2xl bg-gradient-to-br ${service.color} border border-gray-100 hover:border-gold/30 hover:shadow-luxury-lg transition-all duration-300 card-hover`}
              >
                <div
                  className={`w-12 h-12 ${service.iconBg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <Icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-gold text-sm font-medium group-hover:gap-2.5 transition-all">
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
