import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LinkButton } from "@/components/ui/LinkButton";
import { CallWhatsAppButtons } from "@/components/ui/CallWhatsAppButtons";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  GEO_COORDINATES,
  getSiteUrl,
  GOOGLE_MAPS_URL,
  HOTEL_ADDRESS,
  toAbsoluteUrl,
} from "@/lib/seo";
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

export const metadata: Metadata = buildPageMetadata({
  title: "250-Guest Wedding Ballroom",
  description:
    "Host up to 250 guests in our botanical marble wedding hall on Hakmana Road, Nathuwala, Walasmulla. Pearl, Diamond & Royal Halal banquet packages.",
  path: "/wedding",
  ogTitle: "250-Guest Wedding Ballroom in Walasmulla | White House Hotel",
  ogDescription:
    "Botanical & marble reception ballroom for up to 250 guests on Hakmana Road, Nathuwala, Walasmulla with transparent Halal wedding packages.",
  image: "/images/hero/ballroom.jpg",
  imageAlt: "White House 250-Guest Grand Wedding Ballroom",
  keywords: [
    "wedding hall Walasmulla",
    "reception hall Hakmana Road",
    "250 guest wedding hall Sri Lanka",
    "Halal wedding venue Hambantota",
    "wedding packages LKR Sri Lanka",
    "Poruwa and Nikah reception hall Walasmulla",
    "White House wedding ballroom",
  ],
});

const facilities = [
  {
    icon: Wind,
    label: "Climate-Controlled Ballroom",
    desc: "Whisper-quiet air conditioning engineered for 250 seated guests.",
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
    capacity: "Up to 250 Guests",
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
    desc: "Traditional Poruwa, Nikah, and contemporary white-glove receptions up to 250 guests.",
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
  const siteUrl = getSiteUrl();

  const weddingJsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    "@id": `${siteUrl}/wedding#ballroom`,
    name: "White House Grand Wedding Ballroom",
    description:
      "Botanical marble reception hall and chandelier buffet promenade hosting weddings and private celebrations for up to 250 guests.",
    url: toAbsoluteUrl("/wedding"),
    image: [
      toAbsoluteUrl("/images/hero/ballroom.jpg"),
      toAbsoluteUrl("/images/buffet-hall.jpg"),
    ],
    telephone: "+94716009100",
    hasMap: GOOGLE_MAPS_URL,
    geo: {
      "@type": "GeoCoordinates",
      latitude: GEO_COORDINATES.latitude,
      longitude: GEO_COORDINATES.longitude,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: HOTEL_ADDRESS.streetAddress,
      addressLocality: HOTEL_ADDRESS.addressLocality,
      addressRegion: HOTEL_ADDRESS.addressRegion,
      postalCode: HOTEL_ADDRESS.postalCode,
      addressCountry: HOTEL_ADDRESS.addressCountry,
    },
    maximumAttendeeCapacity: 250,
    makesOffer: [
      {
        "@type": "Offer",
        name: "Pearl Wedding Package (Up to 100 Guests)",
        url: toAbsoluteUrl("/contact?type=Wedding#booking-form"),
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Diamond Wedding Package (Up to 200 Guests)",
        url: toAbsoluteUrl("/contact?type=Wedding#booking-form"),
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Royal Ballroom Wedding Package (Up to 250 Guests)",
        url: toAbsoluteUrl("/contact?type=Wedding#booking-form"),
        availability: "https://schema.org/InStock",
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How many guests can the White House Wedding Ballroom accommodate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our air-conditioned marble and botanical reception ballroom comfortably accommodates up to 250 seated guests, supported by an adjacent chandelier buffet promenade and over 200 private courtyard parking bays.",
        },
      },
      {
        "@type": "Question",
        name: "Are wedding banquets at White House Hotel 100% Halal and additive-free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Every wedding banquet and reception menu is prepared in our 100% Halal-certified kitchen using natural whole spices and fresh ingredients with zero artificial taste enhancers.",
        },
      },
      {
        "@type": "Question",
        name: "What wedding packages are available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We offer three tiers: Pearl (up to 100 guests), Diamond (up to 200 guests), and Royal Ballroom (up to 250 guests), alongside bespoke Poruwa, Nikah, and homecoming reception planning. Call 071 600 9100 or WhatsApp 070 110 0062 for current hall prices and a tailored quote.",
        },
      },
    ],
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Weddings & Ballroom", path: "/wedding" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([weddingJsonLd, faqJsonLd, breadcrumbJsonLd]),
        }}
      />

      <section className="relative min-h-[70vh] sm:min-h-[78vh] flex items-end bg-primary text-secondary overflow-hidden border-b border-tertiary/20 pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 short:pt-32 short:pb-14">
        <Image
          src="/images/hero/ballroom.jpg"
          alt="White House Grand Wedding Ballroom with botanical green walls and marble floors"
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/92 via-primary/65 to-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            <p className="text-secondary uppercase tracking-[0.28em] text-xs font-semibold">
              Weddings &amp; Private Receptions · Up to 250 Guests
            </p>
            <h1
              className="font-serif font-normal text-secondary leading-[0.96] tracking-[-0.015em]"
              style={{ fontSize: "clamp(3rem, 5.8vw, 5.4rem)" }}
            >
              Grandly Staged.{" "}
              <span className="italic text-secondary block mt-1">
                Effortlessly Hosted.
              </span>
            </h1>
            <p className="text-secondary/80 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Arrive beneath sunlit white colonnades into a luminous marble and
              botanical ballroom - backed by an additive-free 100% Halal banquet
              kitchen and dedicated coordination.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <LinkButton
                variant="secondary"
                size="lg"
                href="/contact?type=Wedding#booking-form"
                className="gap-3 group"
              >
                <span>Book a Private Ballroom Tour</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </LinkButton>
              <LinkButton
                variant="outlineInverse"
                size="lg"
                href="tel:0716009100"
                className="gap-2 font-medium px-6"
              >
                <Phone className="w-3.5 h-3.5 text-secondary" />
                <span>Speak to Events Desk</span>
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 border-b border-tertiary/10">
            <div className="max-w-2xl">
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                01 · Spatial Choreography
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-primary leading-[1.04]">
                Designed for{" "}
                <span className="italic text-primary">Seamless Flow.</span>
              </h2>
            </div>
            <p className="text-tertiary text-sm sm:text-base max-w-md font-normal leading-relaxed">
              Every wedding unfolds across three connected architectural zones
              so arrival, dining, and celebration feel unhurried.
            </p>
          </div>

          <div className="mobile-rail grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8 mt-7 sm:mt-12">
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
                desc: "High-ceilinged reception hall framed by lush vertical greenery, recessed architectural lighting, and clear sightlines for 250 guests.",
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
                className="bg-secondary rounded-2xl overflow-hidden border border-tertiary/8 shadow-lg flex flex-col"
              >
                <div className="relative aspect-[16/11] bg-secondary img-zoom overflow-hidden">
                  <Image
                    src={zone.src}
                    alt={zone.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 sm:p-7 flex-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-primary font-semibold mb-2">
                    {zone.step}
                  </p>
                  <h3 className="font-serif text-3xl text-primary font-normal mb-2.5">
                    {zone.title}
                  </h3>
                  <p className="text-sm text-tertiary font-normal leading-relaxed">
                    {zone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary border-y border-tertiary/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
            <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
              02 · Celebration Tiers
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-primary leading-[1.04] mb-4">
              Tailored{" "}
              <span className="italic text-primary">Wedding Packages.</span>
            </h2>
            <p className="text-tertiary text-base font-normal leading-relaxed">
              Every tier can be tailored by our Head of Chef and floral
              coordinator to honour your family&apos;s traditions. Call or
              WhatsApp us for current hall prices and a quote for your date.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8 items-stretch">
            {packages.map((pkg) => {
              const enquiryUrl = `/contact?type=Wedding&guests=${encodeURIComponent(
                `${pkg.capacity} · ${pkg.name}`,
              )}#booking-form`;

              return (
                <div
                  key={pkg.name}
                  className={`rounded-2xl p-5 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                    pkg.featured
                      ? "bg-primary text-secondary border border-tertiary/35 shadow-2xl lg:-translate-y-2"
                      : "bg-secondary text-primary border border-tertiary/10 shadow-lg"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`text-xs uppercase tracking-[0.22em] font-semibold px-3 py-1 rounded-none ${
                          pkg.featured
                            ? "bg-secondary text-primary"
                            : "bg-secondary text-primary"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          pkg.featured ? "text-secondary/75" : "text-tertiary"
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
                        className={`text-xs uppercase tracking-[0.2em] font-semibold ${
                          pkg.featured ? "text-secondary/75" : "text-tertiary"
                        }`}
                      >
                        Price on request
                      </p>
                      <p
                        className={`text-xs mt-2 font-normal leading-relaxed ${
                          pkg.featured ? "text-secondary/70" : "text-tertiary"
                        }`}
                      >
                        {pkg.summary}
                      </p>
                    </div>

                    <ul className="space-y-2.5 sm:space-y-3.5 mb-5 sm:mb-8">
                      {pkg.services.map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              pkg.featured ? "text-secondary" : "text-primary"
                            }`}
                          />
                          <span
                            className={
                              pkg.featured
                                ? "text-secondary/85 font-normal"
                                : "text-tertiary font-normal"
                            }
                          >
                            {s}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <CallWhatsAppButtons
                      block
                      inverse={pkg.featured}
                      message={`Hello White House Hotel, I'd like to check the hall price for the ${pkg.name} wedding package (${pkg.capacity}).`}
                    />
                    <Link
                      href={enquiryUrl}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline ${
                        pkg.featured ? "text-secondary/85" : "text-primary"
                      }`}
                    >
                      Or send an enquiry form
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 mb-10 sm:mb-20">
          <div className="max-w-2xl mb-8 sm:mb-14 lg:mb-0 lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
              03 · Specifications &amp; Production
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-primary leading-[1.04]">
              Every Detail,{" "}
              <span className="italic text-primary">In-House.</span>
            </h2>
            <p className="text-tertiary text-base leading-relaxed mt-5">
              Climate control, lighting, sound, parking and a Halal banquet
              kitchen, all run by our own team on the estate.
            </p>
          </div>

          <div className="mobile-rail lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {facilities.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="bg-secondary rounded-2xl p-4 sm:p-6 border border-tertiary/8 shadow-lg"
              >
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center mb-4 text-primary">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl text-primary mb-1.5">
                  {label}
                </h3>
                <p className="text-tertiary text-xs sm:text-sm font-normal leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
          </div>

          <div className="bg-primary text-secondary rounded-2xl p-5 sm:p-12 border border-tertiary/25">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-8 mb-5 sm:mb-8 border-b border-secondary/10">
              <div>
                <p className="text-secondary uppercase tracking-[0.24em] text-xs font-semibold mb-2">
                  Private Events &amp; Galas
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-secondary font-normal">
                  Beyond Wedding Receptions
                </h3>
              </div>
              <LinkButton
                variant="outlineInverse"
                size="md"
                href="/contact?type=Corporate%20Event#booking-form"
                className="gap-2"
              >
                <span>Enquire Custom Event</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LinkButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {eventTypes.map((evt) => (
                <div key={evt.title} className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-secondary font-semibold">
                    {evt.index}
                  </span>
                  <h4 className="font-serif text-2xl text-secondary font-normal">
                    {evt.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary/70 font-normal leading-relaxed">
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
