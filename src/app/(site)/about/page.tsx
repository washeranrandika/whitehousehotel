import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Leaf, ShieldCheck, Users, Check, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story & Heritage",
  description:
    "Discover the story of White House Hotel & Restaurant — founded in 2009 and guided by Mr. Tikiri Kumara with a 100% natural, Halal-certified culinary philosophy.",
};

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
      "Unveiled our 500-guest reception ballroom and chandelier buffet promenade, becoming a landmark address for family celebrations.",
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
  "100% natural ingredients — zero artificial taste enhancers",
  "Led by our seasoned Head of Chef & 150+ hospitality staff",
  "100% Halal-certified dining & banquet kitchen",
  "500-guest marble & botanical grand ballroom",
  "Dedicated wedding & corporate event coordinators",
  "Tranquil air-conditioned deluxe rooms & suites",
  "24/7 guest desk & 200+ private courtyard parking bays",
];

export default function AboutPage() {
  return (
    <>
      {/* Editorial Story Hero */}
      <section className="relative bg-[#0D171E] text-[#FAF8F5] pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden border-b border-[#C5A059]/20">
        <Image
          src="/images/main-1.PNG"
          alt="White House Hotel & Restaurant sunlit white colonnades"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D171E] via-[#0D171E]/80 to-[#0D171E]/50" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-5">
          <p className="text-[#D4B26E] uppercase tracking-[0.28em] text-[11px] font-semibold">
            Est. 2009 · Our Story &amp; Stewardship
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#FAF8F5] leading-[0.98] tracking-[-0.015em]">
            Built on{" "}
            <span className="italic text-[#E5C88D]">Honest Hospitality.</span>
          </h1>
          <p className="text-[#FAF8F5]/75 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Guided by founder Mr. Tikiri Kumara, White House has spent over 15 years
            bringing families together around wholesome food, sunlit architecture, and
            joyful celebrations.
          </p>
        </div>
      </section>

      {/* Leadership & Culinary Philosophy Spread */}
      <section className="py-24 lg:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center mb-24">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold">
                01 · Leadership &amp; Kitchen Ethos
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0D171E] leading-[1.04]">
                Pure Ingredients,{" "}
                <span className="italic text-[#8C6A28]">Zero Shortcuts.</span>
              </h2>
              <div className="space-y-4 text-[#4A5560] text-base leading-[1.75] font-light">
                <p>
                  White House Hotel &amp; Restaurant was founded by{" "}
                  <strong className="font-medium text-[#0D171E]">
                    Owner Mr. Tikiri Kumara
                  </strong>{" "}
                  with a conviction that luxury hospitality begins with care for guest
                  well-being.
                </p>
                <p>
                  Under our{" "}
                  <strong className="font-medium text-[#0D171E]">Head of Chef</strong>,
                  our kitchen follows an uncompromising standard:{" "}
                  <strong className="font-medium text-[#0D171E]">
                    we never use MSG or artificial taste enhancers
                  </strong>
                  . Every curry paste, saffron stock, and coastal seafood glaze is
                  built slowly from fresh produce and whole roasted Ceylon spices.
                </p>
                <p>
                  Today, more than 150 team members carry that promise across our
                  restaurant, garden lawn, boutique suites, and 500-guest grand
                  ballroom.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                  className="bg-white rounded-2xl p-7 border border-[#0D171E]/8 shadow-[0_6px_28px_rgba(13,23,30,0.04)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F1ECE3] flex items-center justify-center text-[#8C6A28] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#0D171E] mb-2">{title}</h3>
                  <p className="text-[#4A5560] text-sm font-light leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Authentic 4-Frame Estate Photo Essay (No AI facade!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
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
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#0D171E]/10 bg-[#EDE7DC] img-zoom"
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081016]/80 to-transparent p-4">
                  <span className="font-serif italic text-lg text-[#FAF8F5]">
                    {photo.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* The White House Difference Ledger */}
          <div className="bg-[#F1ECE3] rounded-2xl border border-[#0D171E]/8 p-8 sm:p-14">
            <div className="max-w-2xl mb-10">
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                02 · Our Standards
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#0D171E] leading-[1.04]">
                The White House{" "}
                <span className="italic text-[#8C6A28]">Hallmarks.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
              {hallmarks.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3.5 pb-3.5 border-b border-[#0D171E]/8"
                >
                  <Check className="w-4 h-4 text-[#8C6A28] shrink-0" />
                  <span className="text-[#0D171E] text-sm sm:text-base font-light">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Heritage Timeline */}
      <section className="py-24 lg:py-28 bg-[#0D171E] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-12 border-b border-white/10">
            <div>
              <p className="text-[#D4B26E] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                03 · Milestones
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#FAF8F5] leading-[1.04]">
                Fifteen Years of{" "}
                <span className="italic text-[#E5C88D]">Continuity.</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#E5C88D] hover:text-white transition-colors"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="bg-[#13222C] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif italic text-4xl text-[#E5C88D] block mb-3">
                    {m.year}
                  </span>
                  <h3 className="font-serif text-2xl text-white mb-2">{m.title}</h3>
                  <p className="text-sm text-white/70 font-light leading-relaxed">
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
