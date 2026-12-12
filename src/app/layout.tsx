import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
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

export const viewport: Viewport = {
  themeColor: "#0A0D10",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "White House Hotel & Family Restaurant",
  title: {
    default: "White House Hotel & Family Restaurant | Dining, Stays & Weddings",
    template: "%s | White House Hotel & Family Restaurant",
  },
  description:
    "Enjoy 100% natural Halal Sri Lankan dining with zero artificial enhancers, tranquil boutique hotel stays, and wedding receptions for up to 250 guests at White House Hotel & Family Restaurant.",
  keywords: [
    "White House Hotel Sri Lanka",
    "White House Family Restaurant",
    "Halal restaurant Sri Lanka",
    "natural Sri Lankan dining",
    "wedding hall 250 guests Sri Lanka",
    "wedding venue Sri Lanka",
    "Halal banquet hall",
    "boutique hotel accommodation Sri Lanka",
    "event hall and catering",
  ],
  authors: [{ name: "White House Hotel & Family Restaurant" }],
  creator: "White House Hotel & Family Restaurant",
  publisher: "White House Hotel & Family Restaurant",
  alternates: { canonical: "/" },
  category: "hospitality",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "/",
    title: "White House Hotel & Family Restaurant | Dining, Stays & Weddings",
    description:
      "100% natural Halal Sri Lankan dining, boutique stays, and wedding receptions for up to 250 guests.",
    siteName: "White House Hotel & Family Restaurant",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "White House Hotel & Family Restaurant - 100% Natural Halal Dining, Boutique Stays & 250-Guest Wedding Ballroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "White House Hotel & Family Restaurant",
    description:
      "100% natural Halal dining, boutique stays, and wedding receptions for up to 250 guests in Sri Lanka.",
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
  verification: {
    other: {
      "msvalidate.01": "A85396D0434DBD6771F317BFC00752C5",
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "White House Hotel & Family Restaurant",
      inLanguage: "en",
    },
    {
      "@type": ["Restaurant", "Hotel", "EventVenue"],
      "@id": `${siteUrl}/#venue`,
      name: "White House Hotel & Family Restaurant",
      alternateName: "White House Hotel",
      description:
        "Sunlit Sri Lankan hospitality estate offering 100% natural, additive-free Halal dining, boutique suites, and a wedding & event ballroom for up to 250 guests.",
      url: siteUrl,
      logo: `${siteUrl}/logo-black.png`,
      image: [
        `${siteUrl}/opengraph-image.jpg`,
        `${siteUrl}/images/main-1.PNG`,
        `${siteUrl}/images/IMG_0998.PNG`,
      ],
      founder: {
        "@type": "Person",
        name: "Mr. Tikiri Kumara",
      },
      foundingDate: "2009",
      maximumAttendeeCapacity: 250,
      priceRange: "$$",
      currenciesAccepted: "LKR",
      servesCuisine: [
        "Sri Lankan",
        "Halal",
        "Seafood",
        "International",
        "Continental",
      ],
      hasMenu: `${siteUrl}/menu`,
      acceptsReservations: true,
      telephone: "+94716009100",
      email: "sheranrandika@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressCountry: "LK",
      },
      areaServed: {
        "@type": "Country",
        name: "Sri Lanka",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "06:00",
          closes: "23:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "06:00",
          closes: "23:59",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "07:00",
          closes: "23:00",
        },
      ],
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "250-Guest Wedding & Reception Ballroom",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "100% Halal Certified Natural Kitchen",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Boutique Hotel Suites",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Private Courtyard Parking (200+ Vehicles)",
          value: true,
        },
      ],
    },
  ],
};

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
            __html: JSON.stringify(structuredData),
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
