import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Mail, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Booking guidelines and terms of service for restaurant dining, boutique hotel stays, and 250-guest wedding receptions at White House Hotel.",
  path: "/terms",
  ogTitle: "Terms of Service | White House Hotel",
  ogDescription:
    "Booking, cancellation, and hospitality guidelines for dining, boutique stays, and 250-guest celebrations at White House Hotel.",
});

const clauses = [
  {
    id: "acceptance",
    index: "01",
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing this website, reserving a dining table, booking accommodation, or scheduling an event at White House Hotel & Family Restaurant, you agree to these Terms of Service and our accompanying Privacy Policy.",
      "Specific written contracts issued for weddings, corporate galas, or off-site catering supersede general website guidelines wherever they specify tailored timelines or inclusions.",
    ],
  },
  {
    id: "dining-reservations",
    index: "02",
    title: "Restaurant & Garden Dining",
    paragraphs: [
      "All dishes served at White House Hotel & Family Restaurant are prepared fresh in our 100% Halal-certified kitchen using natural ingredients without artificial taste enhancers. Menu availability and seasonal coastal seafood items may vary daily.",
      "Please notify our service staff of any food allergies or dietary requirements when placing your reservation or order. Group tables of 8 or more guests may require advance confirmation and a pre-selected sharing menu during peak weekends and holidays.",
    ],
  },
  {
    id: "wedding-events",
    index: "03",
    title: "Wedding Hall & Event Bookings (Max. 250 Guests)",
    paragraphs: [
      "Our reception ballroom and chandelier buffet promenade comfortably accommodate a maximum of 250 seated guests. Final confirmed guest counts must be submitted at least 7 days prior to the event date so our culinary and banquet teams can prepare fresh menus accurately.",
      "Wedding dates are officially reserved upon receipt of the agreed booking advance. Requests to reschedule a confirmed event date are accommodated subject to hall availability; cancellation terms and deposit refunds follow the signed event agreement provided by our events coordinator.",
    ],
  },
  {
    id: "hotel-stays",
    index: "04",
    title: "Boutique Hotel Accommodation",
    paragraphs: [
      "Room and suite reservations are subject to availability and confirmation from our front desk. Valid government-issued photo identification (NIC or passport) is required for all adult guests upon check-in.",
      "Guests are kindly asked to respect quiet hours for fellow travellers and wedding parties staying on the property. Any accidental damage to suite furnishings or hotel premises may be billed to the registered guest.",
    ],
  },
  {
    id: "pricing-payments",
    index: "05",
    title: "Pricing, Quotes & Payments",
    paragraphs: [
      "All menu prices and wedding package starting rates displayed on this website are stated in Sri Lankan Rupees (LKR) and are provided as a transparent guide. Custom floral staging, extended hall hours, specialty live stations, or bespoke menus are itemised separately in your formal quotation.",
      "White House Hotel reserves the right to adjust menu or package pricing in line with seasonal market costs, while honouring all written rates locked under confirmed bookings.",
    ],
  },
  {
    id: "intellectual-property",
    index: "06",
    title: "Website Content & Brand Assets",
    paragraphs: [
      "All photographs, architectural visuals, logo marks, menu descriptions, and editorial articles published on this website belong to White House Hotel & Family Restaurant or are licensed for our use and may not be reproduced commercially without prior written consent.",
    ],
  },
  {
    id: "governing-law",
    index: "07",
    title: "Liability & Governing Law",
    paragraphs: [
      "While we maintain secure private courtyard parking and attentive on-site staff, guests remain responsible for their personal belongings and vehicles while on the premises. These Terms of Service are governed by the laws of the Democratic Socialist Republic of Sri Lanka.",
    ],
  },
];

export default function TermsOfServicePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms of Service", path: "/terms" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Monochrome Editorial Header */}
      <section className="bg-primary text-secondary pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 border-b border-tertiary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <div className="inline-flex items-center gap-2 border border-secondary/20 bg-secondary/5 rounded-full px-4 py-1.5 text-[10.5px] uppercase tracking-[0.24em] text-secondary/85 font-semibold">
            <FileText className="w-3.5 h-3.5" />
            <span>Hospitality &amp; Booking Terms</span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            Terms of <span className="italic">Service.</span>
          </h1>
          <p className="text-secondary/70 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Clear guidelines governing restaurant dining, boutique hotel stays, and
            celebrations for up to 250 guests at White House Hotel &amp; Family
            Restaurant.
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-secondary/50 pt-1">
            Effective · December 2026
          </p>
        </div>
      </section>

      {/* Two-Column Editorial Terms Body */}
      <section className="py-10 sm:py-16 lg:py-24 bg-secondary text-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            {/* Sticky Left Index */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 sm:space-y-6">
              <div className="rounded-2xl border border-tertiary/15 p-4 sm:p-7 bg-secondary">
                <p className="text-[10.5px] uppercase tracking-[0.24em] font-semibold text-tertiary mb-4 pb-3 border-b border-tertiary/15">
                  Clause Index
                </p>
                <nav aria-label="Terms of service sections" className="space-y-2.5">
                  {clauses.map((clause) => (
                    <a
                      key={clause.id}
                      href={`#${clause.id}`}
                      className="group flex items-baseline gap-3 text-sm text-tertiary hover:text-primary transition-colors py-1"
                    >
                      <span className="text-[10.5px] font-semibold tracking-[0.18em] text-primary/50 group-hover:text-primary tabular-nums">
                        {clause.index}
                      </span>
                      <span className="font-light group-hover:font-medium">
                        {clause.title}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl bg-primary text-secondary p-4 sm:p-7 space-y-3 sm:space-y-4">
                <p className="text-[10.5px] uppercase tracking-[0.24em] text-secondary/65 font-semibold">
                  Concierge &amp; Events Desk
                </p>
                <p className="font-serif text-2xl font-normal leading-snug">
                  Need a formal wedding or event contract?
                </p>
                <div className="space-y-2.5 pt-1 text-xs">
                  <a
                    href="tel:0716009100"
                    className="flex items-center gap-2.5 text-secondary/85 hover:text-secondary transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>071 600 9100</span>
                  </a>
                  <a
                    href="mailto:sheranrandika@gmail.com"
                    className="flex items-center gap-2.5 text-secondary/85 hover:text-secondary transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>sheranrandika@gmail.com</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Main Terms Clauses */}
            <div className="lg:col-span-8 space-y-7 sm:space-y-12">
              {clauses.map((clause) => (
                <article
                  key={clause.id}
                  id={clause.id}
                  className="scroll-mt-28 pb-6 sm:pb-10 border-b border-tertiary/15 last:border-b-0"
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] font-semibold text-tertiary mb-2">
                    Clause {clause.index}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-primary mb-4 leading-tight">
                    {clause.title}
                  </h2>
                  <div className="space-y-4 text-tertiary text-base font-light leading-[1.8]">
                    {clause.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                </article>
              ))}

              {/* Cross-Link Footer Box */}
              <div className="rounded-2xl border border-tertiary/15 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-tertiary font-semibold mb-1">
                    Data Protection
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-primary">
                    Read our Privacy Policy
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <LinkButton href="/privacy" variant="outline" size="md">
                    <span>Privacy Policy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </LinkButton>
                  <Link
                    href="/contact#booking-form"
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-primary hover:text-tertiary underline underline-offset-4 px-2 py-2 transition-colors"
                  >
                    Book an Enquiry
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
