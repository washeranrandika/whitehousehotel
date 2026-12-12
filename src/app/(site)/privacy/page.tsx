import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how White House Hotel & Family Restaurant collects and safeguards guest data across dining reservations, boutique stays, and 250-guest events.",
  path: "/privacy",
  ogTitle: "Privacy Policy | White House Hotel",
  ogDescription:
    "How White House Hotel & Family Restaurant protects guest privacy across table reservations, boutique suite stays, and event enquiries.",
});

const sections = [
  {
    id: "information-collected",
    index: "01",
    title: "Information We Collect",
    paragraphs: [
      "When you reserve a dining table, enquire about our 250-guest wedding ballroom, book a boutique suite, or send us a message through our website, we collect only the details needed to host you seamlessly.",
      "This may include your full name, email address, telephone or WhatsApp number, preferred reservation dates, estimated guest count, event type, and any dietary or accessibility notes you voluntarily share with our kitchen or events desk.",
    ],
  },
  {
    id: "how-we-use",
    index: "02",
    title: "How We Use Your Information",
    paragraphs: [
      "We use your contact and booking details solely to confirm reservations, prepare tailored wedding or catering proposals, accommodate Halal and dietary requests, and coordinate your arrival and stay.",
      "White House Hotel & Family Restaurant never sells, rents, or trades guest contact records to third-party advertisers or marketing brokers.",
    ],
  },
  {
    id: "reservations-events",
    index: "03",
    title: "Reservations, Stays & Event Enquiries",
    paragraphs: [
      "Messages submitted through our website contact and reservation forms are delivered securely to our hospitality management desk so our concierge or wedding coordinator can reply promptly.",
      "For confirmed overnight accommodation or wedding hall contracts, additional identity or billing information may be recorded at check-in or contract signing in accordance with Sri Lankan hospitality regulations.",
    ],
  },
  {
    id: "cookies-technical",
    index: "04",
    title: "Cookies & Technical Data",
    paragraphs: [
      "Our website uses essential technical cookies required for smooth navigation, form reliability, and secure administrative authentication. Standard server logs (such as browser type, device viewport, and page performance metrics) help us keep the site fast and dependable across desktop and mobile devices.",
    ],
  },
  {
    id: "security-retention",
    index: "05",
    title: "Data Security & Retention",
    paragraphs: [
      "We store digital enquiries on access-controlled, encrypted infrastructure accessible only to authorised White House Hotel staff. Reservation and enquiry records are retained only for as long as necessary to fulfil your booking, honour follow-up event coordination, or meet statutory accounting obligations.",
    ],
  },
  {
    id: "your-rights",
    index: "06",
    title: "Your Privacy Rights",
    paragraphs: [
      "In keeping with Sri Lanka's Personal Data Protection Act (PDPA) and international hospitality best practices, you may request access to the personal information we hold about you, ask us to correct inaccurate details, or request deletion of your enquiry record at any time.",
    ],
  },
  {
    id: "contact-privacy",
    index: "07",
    title: "Contact Our Privacy Desk",
    paragraphs: [
      "If you have any questions about this Privacy Policy or wish to update or remove your guest information, please contact our management desk directly by phone or email. We aim to respond to all privacy requests within 48 hours.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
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
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Guest Privacy &amp; Data Protection</span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            Privacy <span className="italic">Policy.</span>
          </h1>
          <p className="text-secondary/70 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            How White House Hotel &amp; Family Restaurant safeguards your personal
            details across dining reservations, boutique stays, and event enquiries.
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-secondary/50 pt-1">
            Last Updated · December 2026
          </p>
        </div>
      </section>

      {/* Two-Column Editorial Legal Body */}
      <section className="py-10 sm:py-16 lg:py-24 bg-secondary text-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            {/* Sticky Left Table of Contents & Desk Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 sm:space-y-6">
              <div className="rounded-2xl border border-tertiary/15 p-4 sm:p-7 bg-secondary">
                <p className="text-[10.5px] uppercase tracking-[0.24em] font-semibold text-tertiary mb-4 pb-3 border-b border-tertiary/15">
                  Contents
                </p>
                <nav aria-label="Privacy policy sections" className="space-y-2.5">
                  {sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="group flex items-baseline gap-3 text-sm text-tertiary hover:text-primary transition-colors py-1"
                    >
                      <span className="text-[10.5px] font-semibold tracking-[0.18em] text-primary/50 group-hover:text-primary tabular-nums">
                        {sec.index}
                      </span>
                      <span className="font-light group-hover:font-medium">
                        {sec.title}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl bg-primary text-secondary p-4 sm:p-7 space-y-3 sm:space-y-4">
                <p className="text-[10.5px] uppercase tracking-[0.24em] text-secondary/65 font-semibold">
                  Management Desk
                </p>
                <p className="font-serif text-2xl font-normal leading-snug">
                  Questions about your booking data?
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

            {/* Right Main Policy Clauses */}
            <div className="lg:col-span-8 space-y-7 sm:space-y-12">
              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 pb-6 sm:pb-10 border-b border-tertiary/15 last:border-b-0"
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] font-semibold text-tertiary mb-2">
                    Section {sec.index}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-primary mb-4 leading-tight">
                    {sec.title}
                  </h2>
                  <div className="space-y-4 text-tertiary text-base font-light leading-[1.8]">
                    {sec.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                </article>
              ))}

              {/* Cross-Link Footer Box */}
              <div className="rounded-2xl border border-tertiary/15 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-tertiary font-semibold mb-1">
                    Related Guest Agreement
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-primary">
                    Review our Terms of Service
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <LinkButton href="/terms" variant="outline" size="md">
                    <span>Terms of Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </LinkButton>
                  <Link
                    href="/contact#booking-form"
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-primary hover:text-tertiary underline underline-offset-4 px-2 py-2 transition-colors"
                  >
                    Contact Desk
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
