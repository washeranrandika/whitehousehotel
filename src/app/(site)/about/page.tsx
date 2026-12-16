import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  Leaf,
  ShieldCheck,
  Users,
  Check,
  ArrowRight,
} from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Story & Heritage",
  description:
    "Founded in 2009 by Mr. Tikiri Kumara, White House Hotel unites 100% natural Halal Sri Lankan cooking, boutique stays, and 250-guest hospitality.",
  path: "/about",
  ogTitle: "Our Story & Heritage | White House Hotel",
  ogDescription:
    "Over 15 years of Sri Lankan hospitality guided by Mr. Tikiri Kumara - uniting 100% natural Halal dining, boutique stays, and 250-guest celebrations.",
  image: "/images/hero/mansion.jpg",
  imageAlt: "White House Hotel & Family Restaurant Heritage Architecture",
});

const milestones = [
  {
    year: "2009",
    title: "The Founding Table",
    description:
      "Mr. Tikiri Kumara opened White House Restaurant with a clear promise: warm Sri Lankan hospitality paired with pure, additive-free home cooking.",
  },
  {
    year: "2012",
    title: "Boutique Suites Launch",
    description:
      "Expanded upstairs behind our signature white colonnades to welcome overnight travellers, families, and bridal parties.",
  },
  {
    year: "2015",
    title: "The Grand Wedding Hall",
    description:
      "Unveiled our 250-guest reception ballroom and chandelier buffet promenade, becoming a landmark address for family celebrations.",
  },
  {
    year: "2018",
    title: "Regional Culinary Recognition",
    description:
      "Honoured for three consecutive years for natural Halal banquet excellence and attentive event coordination.",
  },
  {
    year: "2022",
    title: "Architectural & Botanical Renewal",
    description:
      "Completed an extensive refresh introducing biophilic green ballroom walls, marble finishes, and sunlit garden patio seating.",
  },
  {
    year: "Today",
    title: "5,000+ Monthly Guests",
    description:
      "Supported by over 150 hospitality professionals serving daily dining, destination weddings, corporate galas, and restful stays.",
  },
];

const hallmarks = [
  "Personally owned & guided by Mr. Tikiri Kumara",
  "100% natural ingredients - zero artificial taste enhancers",
  "Led by our seasoned Head of Chef & 150+ hospitality staff",
  "100% Halal-certified dining & banquet kitchen",
  "250-guest marble & botanical grand ballroom",
  "Dedicated wedding & corporate event coordinators",
  "Tranquil air-conditioned deluxe rooms & suites",
  "24/7 guest desk & 200+ private courtyard parking bays",
];

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE_NAME}`,
    url: toAbsoluteUrl("/about"),
    mainEntity: { "@id": `${getSiteUrl()}/#venue` },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Story", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([aboutJsonLd, breadcrumbJsonLd]),
        }}
      />
      <section className="relative bg-primary text-secondary pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 short:pt-32 short:pb-14 overflow-hidden border-b border-tertiary/20">
        <Image
          src="/images/hero/mansion.jpg"
          alt="White House Hotel & Restaurant sunlit white colonnades"
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/50" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <p className="text-secondary uppercase tracking-[0.28em] text-xs font-semibold">
            Est. 2009 · Our Story &amp; Stewardship
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            Built on{" "}
            <span className="italic text-secondary">Honest Hospitality.</span>
          </h1>
          <p className="text-secondary/75 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Guided by founder Mr. Tikiri Kumara, White House has spent over 15
            years bringing families together around wholesome food, sunlit
            architecture, and joyful celebrations.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center mb-12 sm:mb-20 lg:mb-24">
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold">
                01 · Leadership &amp; Kitchen Ethos
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-primary leading-[1.04]">
                Pure Ingredients,{" "}
                <span className="italic text-primary">Zero Shortcuts.</span>
              </h2>
              <div className="space-y-4 text-tertiary text-base leading-[1.75] font-normal">
                <p>
                  White House Hotel &amp; Restaurant was founded by{" "}
                  <strong className="font-medium text-primary">
                    Owner Mr. Tikiri Kumara
                  </strong>{" "}
                  with a conviction that luxury hospitality begins with care for
                  guest well-being.
                </p>
                <p>
                  Under our{" "}
                  <strong className="font-medium text-primary">
                    Head of Chef
                  </strong>
                  , our kitchen follows an uncompromising standard:{" "}
                  <strong className="font-medium text-primary">
                    we never use MSG or artificial taste enhancers
                  </strong>
                  . Every curry paste, saffron stock, and coastal seafood glaze
                  is built slowly from fresh produce and whole roasted Ceylon
                  spices.
                </p>
                <p>
                  Today, more than 150 team members carry that promise across
                  our restaurant, garden lawn, boutique suites, and 250-guest
                  grand ballroom.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
              {[
                {
                  icon: Award,
                  title: "Founder-Led Vision",
                  desc: "Personally stewarded by Mr. Tikiri Kumara since opening our doors in 2009.",
                },
                {
                  icon: Leaf,
                  title: "Zero Artificial Enhancers",
                  desc: "100% natural, wholesome preparation crafted fresh by our Head of Chef.",
                },
                {
                  icon: ShieldCheck,
                  title: "100% Halal Certified",
                  desc: "Trusted by families and wedding hosts across Sri Lanka for pure Halal dining.",
                },
                {
                  icon: Users,
                  title: "150+ Hospitality Team",
                  desc: "Warm, attentive chefs, coordinators, and room stewards at your service.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-secondary rounded-2xl p-4 sm:p-7 border border-tertiary/8 shadow-lg"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-primary mb-2">
                    {title}
                  </h3>
                  <p className="text-tertiary text-sm font-normal leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 mb-12 sm:mb-20 lg:mb-24">
            {[
              {
                src: "/images/main-1.PNG",
                label: "Sunlit White Colonnades",
              },
              {
                src: "/images/outdoor-patio.jpg",
                label: "Bougainvillea Garden Lawn",
              },
              {
                src: "/images/IMG_0998.PNG",
                label: "Botanical Marble Ballroom",
              },
              {
                src: "/images/food/hoppers_1785926180683.png",
                label: "Natural Earthenware Kitchen",
              },
            ].map((photo) => (
              <div
                key={photo.label}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-tertiary/10 bg-secondary img-zoom"
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-4">
                  <span className="font-serif italic text-lg text-secondary">
                    {photo.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-secondary rounded-2xl border border-tertiary/8 p-5 sm:p-14">
            <div className="max-w-2xl mb-6 sm:mb-10">
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                02 · Our Standards
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-primary leading-[1.04]">
                The White House{" "}
                <span className="italic text-primary">Hallmarks.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
              {hallmarks.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3.5 pb-3.5 border-b border-tertiary/8"
                >
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-primary text-sm sm:text-base font-normal">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-primary text-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-12 mb-7 sm:mb-12 border-b border-secondary/10">
            <div>
              <p className="text-secondary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                03 · Milestones
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-secondary leading-[1.04]">
                Fifteen Years of{" "}
                <span className="italic text-secondary">Continuity.</span>
              </h2>
            </div>
            <LinkButton
              variant="outlineInverse"
              size="sm"
              href="/contact"
              className="gap-2"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </LinkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="bg-primary border border-secondary/10 rounded-2xl p-5 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif italic text-4xl text-secondary block mb-3">
                    {m.year}
                  </span>
                  <h3 className="font-serif text-2xl text-secondary mb-2">
                    {m.title}
                  </h3>
                  <p className="text-sm text-secondary/70 font-normal leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
