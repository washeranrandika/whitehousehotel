import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "White House Hotel & Restaurant | Premium Dining & Wedding Venue",
    template: "%s | White House Hotel & Restaurant",
  },
  description:
    "Experience luxury dining, elegant wedding halls, and premium hotel accommodation at White House Hotel & Restaurant. Your premier destination for celebrations, events, and fine dining.",
  keywords: [
    "White House Hotel",
    "wedding hall",
    "restaurant",
    "fine dining",
    "hotel accommodation",
    "wedding venue",
    "event hall",
    "catering",
  ],
  authors: [{ name: "White House Hotel & Restaurant" }],
  creator: "White House Hotel & Restaurant",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "White House Hotel & Restaurant | Premium Dining & Wedding Venue",
    description:
      "Experience luxury dining, elegant wedding halls, and premium hotel accommodation.",
    siteName: "White House Hotel & Restaurant",
  },
  twitter: {
    card: "summary_large_image",
    title: "White House Hotel & Restaurant",
    description: "Premium Dining, Wedding Hall & Hotel Accommodation",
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
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <head>
        {/* Structured data — LocalBusiness / Restaurant */}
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
              hasMenu: `${process.env.NEXT_PUBLIC_SITE_URL}/menu`,
              acceptsReservations: true,
              telephone: "0716009100",
              email: "sheranrandika@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressCountry: "LK",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-charcoal font-sans">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
