import type { Metadata } from "next";
import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";
import {
  ArrowRight,
  Check,
  Utensils,
  BedDouble,
  Heart,
  PartyPopper,
  Coffee,
  Palmtree,
  Truck,
} from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Boutique Stays & Catering",
  description:
    "Discover sunlit boutique hotel suites, 100% Halal family dining, 250-guest ballroom events, garden lawn gatherings, and off-site catering services.",
  path: "/services",
  ogTitle: "Boutique Stays, Dining & Catering | White House Hotel",
  ogDescription:
    "Boutique hotel suites, 100% Halal fine dining, 250-guest ballroom receptions, outdoor catering, and garden lawn events.",
  image: "/images/hero/mansion.jpg",
  imageAlt: "White House Hotel Suites & Precinct Facade",
});

const services = [
  {
    index: "01",
    icon: BedDouble,
    id: "hotel",
    eyebrow: "Stay · Upstairs Sanctuary",
    title: "Boutique Suites & Accommodation",
    description:
      "Tucked behind sunlit white colonnades and pergola balconies, our air-conditioned deluxe rooms and family suites offer crisp linens, calm interiors, and 24/7 concierge care for travellers and wedding parties.",
    features: [
      "Deluxe Rooms & Family Suites",
      "24/7 In-Room Dining & Concierge",
      "High-Speed Fibre Wi-Fi",
      "Whisper-Quiet Climate Control",
      "Wedding Party Room Blocks",
      "Secure Private Courtyard Parking",
    ],
    ctaLabel: "Enquire Suite Availability",
    ctaHref: "/contact?type=Boutique%20Suite%20Stay#booking-form",
    imgSrc: "/images/main-1.PNG",
  },
  {
    index: "02",
    icon: Utensils,
    id: "dining",
    eyebrow: "Dine · Natural Halal Kitchen",
    title: "Restaurant & Fine Dining",
    description:
      "An unhurried culinary destination serving over 200 Sri Lankan Rice & Curry, saffron biryani, and coastal seafood dishes - cooked fresh daily with zero artificial flavour enhancers.",
    features: [
      "200+ Fresh Natural Dishes",
      "100% Halal Certified Kitchen",
      "Zero Artificial Enhancers",
      "Morning Hoppers to Late Dinner",
      "Family & Kids Selections",
      "Warm Table Service",
    ],
    ctaLabel: "Explore Full Menu",
    ctaHref: "/menu",
    imgSrc: "/images/food/garlic_butter_prawns_1785926162414.png",
  },
  {
    index: "03",
    icon: Heart,
    id: "wedding",
    eyebrow: "Celebrate · Up to 250 Guests",
    title: "Grand Wedding Ballroom",
    description:
      "Our marble and botanical ballroom welcomes 100 to 250 guests with chandelier lighting, dedicated wedding coordination, private bridal suites, and custom Halal banquets.",
    features: [
      "100 – 250 Seated Capacity",
      "Dedicated Wedding Coordinator",
      "Custom Stage & Floral Styling",
      "Chandelier Buffet Promenade",
      "Concert Audio & LED Lighting",
      "Private Bridal Dressing Suite",
    ],
    ctaLabel: "Open Wedding Lookbook",
    ctaHref: "/wedding",
    imgSrc: "/images/IMG_0998.PNG",
  },
  {
    index: "04",
    icon: Palmtree,
    id: "outdoor",
    eyebrow: "Al Fresco · Tropical Grounds",
    title: "Garden Lawn & Patio Events",
    description:
      "Gather beneath bougainvillea-draped columns and crimson parasols on our manicured lawn for sunset dinners, high-tea receptions, and open-air garden parties.",
    features: [
      "Manicured Open-Air Lawn",
      "Parasol & Courtyard Seating",
      "Sunset High Tea & Lunches",
      "Marquee & Acoustic Setup Ready",
      "Warm Festoon Evening Lighting",
      "Ideal for Intimate Gatherings",
    ],
    ctaLabel: "Reserve Garden Lawn",
    ctaHref:
      "/contact?type=Table%20Reservation&guests=6%E2%80%938%20Guests%20%C2%B7%20Garden%20Patio#booking-form",
    imgSrc: "/images/outdoor-patio.jpg",
  },
  {
    index: "05",
    icon: Truck,
    id: "catering",
    eyebrow: "Off-Site · Island Hospitality",
    title: "Bespoke Outdoor Catering",
    description:
      "Bring the signature flavours of the White House Halal kitchen to your home, corporate campus, or marquee venue - complete with silver chafing service and uniformed staff.",
    features: [
      "Custom Menu Curation",
      "100% Natural Halal Preparation",
      "Silver Chafing & Linen Setup",
      "Uniformed Service Team",
      "Live Hopper & Action Stations",
      "End-to-End Setup & Reset",
    ],
    ctaLabel: "Request Catering Proposal",
    ctaHref: "/contact?type=Corporate%20Event#booking-form",
    imgSrc: "/images/buffet-hall.jpg",
  },
  {
    index: "06",
    icon: PartyPopper,
    id: "events",
    eyebrow: "Corporate & Milestones",
    title: "Conferences & Gala Hosting",
    description:
      "Versatile hall configurations equipped for corporate award nights, executive seminars, milestone birthdays, and formal banquets.",
    features: [
      "Theatre, Banquet & Boardroom Layouts",
      "Projector, Wireless Mic & Pro AV",
      "Executive Tea & Buffet Breaks",
      "On-Site Event Coordinator",
      "High-Speed Guest Wi-Fi",
      "200+ Vehicle Courtyard Parking",
    ],
    ctaLabel: "Plan a Corporate Event",
    ctaHref: "/contact?type=Corporate%20Event#booking-form",
    imgSrc: "/images/interior-dining.jpg",
  },
  {
    index: "07",
    icon: Coffee,
    id: "private",
    eyebrow: "Discreet Hosting",
    title: "Private Family & Executive Dining",
    description:
      "Reserve secluded dining tables and private rooms tailored for business hosting, family homecomings, and quiet celebratory dinners.",
    features: [
      "Secluded Private Seating",
      "Tailored Set & Sharing Menus",
      "Dedicated Table Attendant",
      "Custom Floral Table Styling",
      "Flexible Group Timings",
      "Pre-Ordered Feast Options",
    ],
    ctaLabel: "Reserve Private Dining",
    ctaHref:
      "/contact?type=Table%20Reservation&guests=10%2B%20Guests%20%C2%B7%20Private%20Dining#booking-form",
    imgSrc: "/images/food/chicken_biryani_1785926200420.png",
  },
];

export default function ServicesPage() {
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${SITE_NAME} Hospitality Services`,
    url: toAbsoluteUrl("/services"),
    itemListElement: services.map((svc, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      itemOffered: {
        "@type": "Service",
        name: svc.title,
        description: svc.description,
        url: toAbsoluteUrl(`/services#${svc.id}`),
        image: toAbsoluteUrl(svc.imgSrc),
      },
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services & Stays", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([servicesJsonLd, breadcrumbJsonLd]),
        }}
      />
      <section className="relative bg-primary text-secondary pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 short:pt-32 short:pb-14 overflow-hidden border-b border-tertiary/20">
        <Image
          src="/images/hero/mansion.jpg"
          alt="White House Hotel & Restaurant architectural precinct"
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/55" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <p className="text-secondary uppercase tracking-[0.28em] text-xs font-semibold">
            The Complete Hospitality Estate
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            Stay, Dine &amp;{" "}
            <span className="italic text-secondary">Gather.</span>
          </h1>
          <p className="text-secondary/75 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Explore every facet of the White House precinct - from sunlit
            upstairs suites and garden tables to full-scale event catering.
          </p>
        </div>
      </section>

      <div className="bg-secondary border-b border-tertiary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {services.map((svc) => (
            <LinkButton
              key={svc.id}
              variant="secondary"
              size="sm"
              href={`#${svc.id}`}
              className="px-4 py-2 text-xs whitespace-nowrap"
            >
              {svc.index} · {svc.title.split("&")[0].trim()}
            </LinkButton>
          ))}
        </div>
      </div>

      <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-20 lg:space-y-28">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isEven = i % 2 === 0;
            return (
              <div
                key={svc.id}
                id={svc.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center scroll-mt-28"
              >
                <div className={`lg:col-span-6 ${!isEven ? "lg:order-2" : ""}`}>
                  <div className="aspect-[16/11] rounded-2xl overflow-hidden img-zoom border border-tertiary/10 shadow-lg relative bg-secondary">
                    <Image
                      src={svc.imgSrc}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                    <span className="absolute top-4 left-4 bg-secondary/95 backdrop-blur-md text-primary text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-none">
                      {svc.index} · {svc.eyebrow}
                    </span>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 space-y-4 sm:space-y-6 ${!isEven ? "lg:order-1" : ""}`}
                >
                  <div className="inline-flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary border border-tertiary/10 rounded-xl flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs uppercase tracking-[0.24em] font-semibold text-primary">
                      {svc.eyebrow}
                    </span>
                  </div>

                  <h2 className="font-serif text-4xl sm:text-5xl font-normal text-primary leading-[1.04]">
                    {svc.title}
                  </h2>

                  <p className="text-tertiary text-base leading-relaxed font-normal">
                    {svc.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-tertiary/10">
                    {svc.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm text-primary/85 font-normal"
                      >
                        <Check className="w-4 h-4 text-primary shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <LinkButton
                      variant="primary"
                      size="lg"
                      href={svc.ctaHref}
                      className="gap-3 group"
                    >
                      <span>{svc.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 text-secondary transition-transform group-hover:translate-x-1" />
                    </LinkButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
