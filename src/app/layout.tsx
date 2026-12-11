import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL}`
    : "http://localhost:3000");

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "White House Hotel & Family Restaurant",
  title: {
    default: "White House Hotel & Family Restaurant | Dining, Stays & Weddings",
    template: "%s | White House Hotel",
  },
  description:
    "Enjoy 100% natural Halal Sri Lankan dining, comfortable boutique stays, and wedding celebrations for up to 250 guests at White House Hotel & Family Restaurant in Sri Lanka.",
  keywords: [
    "White House Hotel Sri Lanka",
    "White House Family Restaurant",
    "Halal restaurant Sri Lanka",
    "Sri Lankan restaurant",
    "wedding hall Sri Lanka",
    "wedding venue",
    "hotel accommodation Sri Lanka",
    "event hall",
    "catering",
  ],
  authors: [{ name: "White House Hotel & Restaurant" }],
  creator: "White House Hotel & Restaurant",
  alternates: { canonical: "/" },
  category: "hospitality",
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: siteUrl,
    title: "White House Hotel & Family Restaurant | Dining, Stays & Weddings",
    description:
      "Natural Halal dining, boutique stays, and wedding celebrations for up to 250 guests in Sri Lanka.",
    siteName: "White House Hotel & Family Restaurant",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "White House Hotel & Family Restaurant in Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "White House Hotel & Family Restaurant",
    description:
      "Natural Halal dining, boutique stays, and wedding celebrations in Sri Lanka.",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <head>
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Restaurant", "LodgingBusiness"],
              name: "White House Hotel & Restaurant",
              description:
                "Premium hotel, restaurant, and wedding venue offering luxury dining and accommodation.",
              priceRange: "$$",
              servesCuisine: ["Sri Lankan", "International", "Continental"],
              url: siteUrl,
              image: `${siteUrl}/opengraph-image.jpg`,
              hasMenu: `${siteUrl}/menu`,
              acceptsReservations: true,
              telephone: "+94716009100",
              email: "sheranrandika@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressCountry: "LK",
              },
              areaServed: { "@type": "Country", name: "Sri Lanka" },
            }),
          }}
        />
      </head>
      <body
        className={`${plusJakarta.className} min-h-screen flex flex-col bg-secondary text-primary font-sans antialiased selection:bg-secondary/25 selection:text-primary`}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
