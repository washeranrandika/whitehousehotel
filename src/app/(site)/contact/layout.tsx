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
    "Visit Hakmana Road, Nathuwala, Walasmulla or call 071 600 9100 to reserve dining tables, boutique suites, or tour our 250-guest wedding ballroom.",
  path: "/contact",
  ogTitle: "Reservations & Directions (Walasmulla) | White House Hotel",
  ogDescription:
    "Find White House Hotel on Hakmana Road, Nathuwala, Walasmulla. Reserve garden tables, boutique suites, or a 250-guest ballroom tour.",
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
