import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Reservations & Contact",
  description:
    "Call 071 600 9100 or enquire online to reserve a garden dining table, book a boutique suite, or tour our 250-guest wedding ballroom in Sri Lanka.",
  path: "/contact",
  ogTitle: "Reservations & Concierge Desk | White House Hotel",
  ogDescription:
    "Reserve a garden dining table, book a boutique suite, or tour our 250-guest wedding ballroom in Sri Lanka.",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE_NAME}`,
    url: toAbsoluteUrl("/contact"),
    mainEntity: { "@id": `${getSiteUrl()}/#venue` },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Reservations & Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([contactJsonLd, breadcrumbJsonLd]),
        }}
      />
      {children}
    </>
  );
}
