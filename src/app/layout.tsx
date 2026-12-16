import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import {
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  GEO_COORDINATES,
  getSiteUrl,
  GOOGLE_MAPS_URL,
  HOTEL_ADDRESS,
  SHORT_SITE_NAME,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";
import "./globals.css";

const siteUrl = getSiteUrl();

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
  themeColor: "#1C1916",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | Dining & Weddings`,
    template: `%s | ${SHORT_SITE_NAME}`,
  },
  description:
    "100% natural Halal Sri Lankan dining, sunlit boutique suites, and a 250-guest wedding ballroom on Hakmana Road, Nathuwala, Walasmulla.",
  keywords: [
    "White House Hotel Walasmulla",
    "White House Restaurant Nathuwala",
    "White House Hotel Sri Lanka",
    "hotel in Walasmulla",
    "Halal restaurant Walasmulla",
    "wedding hall Walasmulla",
    "reception hall Hakmana Road",
    "wedding hall 250 guests Sri Lanka",
    "boutique hotel Hambantota",
    "natural Sri Lankan dining",
    "Halal banquet hall Sri Lanka",
  ],
  authors: [{ name: SITE_NAME, url: siteUrl }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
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
    title: `${SITE_NAME} | Dining & Weddings`,
    description:
      "100% natural Halal Sri Lankan dining, sunlit boutique suites, and wedding receptions for up to 250 guests.",
    siteName: SITE_NAME,
    images: [
      {
        url: toAbsoluteUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Dining & Weddings`,
    description:
      "100% natural Halal dining, boutique stays, and wedding receptions for up to 250 guests in Sri Lanka.",
    images: [toAbsoluteUrl("/twitter-image.jpg")],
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
      name: SITE_NAME,
      alternateName: SHORT_SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#venue` },
    },
    {
      "@type": ["Restaurant", "Hotel", "EventVenue"],
      "@id": `${siteUrl}/#venue`,
      name: SITE_NAME,
      alternateName: SHORT_SITE_NAME,
      description:
        "Sunlit Sri Lankan hospitality estate offering 100% natural, additive-free Halal dining, boutique suites, and a wedding & event ballroom for up to 250 guests.",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl("/logo-black.png"),
        width: 997,
        height: 538,
      },
      image: [
        toAbsoluteUrl(DEFAULT_OG_IMAGE),
        toAbsoluteUrl("/images/hero/mansion.jpg"),
        toAbsoluteUrl("/images/hero/garden.jpg"),
        toAbsoluteUrl("/images/hero/ballroom.jpg"),
        toAbsoluteUrl("/images/hero/kitchen.jpg"),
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
      hasMenu: toAbsoluteUrl("/menu"),
      acceptsReservations: toAbsoluteUrl("/contact#booking-form"),
      telephone: "+94716009100",
      email: "sheranrandika@gmail.com",
      hasMap: GOOGLE_MAPS_URL,
      sameAs: ["https://wa.me/94701100062", GOOGLE_MAPS_URL],
      geo: {
        "@type": "GeoCoordinates",
        latitude: GEO_COORDINATES.latitude,
        longitude: GEO_COORDINATES.longitude,
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+94716009100",
          email: "sheranrandika@gmail.com",
          contactType: "reservations",
          areaServed: "LK",
          availableLanguage: ["English", "Sinhala", "Tamil"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: HOTEL_ADDRESS.streetAddress,
        addressLocality: HOTEL_ADDRESS.addressLocality,
        addressRegion: HOTEL_ADDRESS.addressRegion,
        postalCode: HOTEL_ADDRESS.postalCode,
        addressCountry: HOTEL_ADDRESS.addressCountry,
      },
      areaServed: [
        { "@type": "City", name: "Walasmulla" },
        { "@type": "AdministrativeArea", name: "Hambantota District" },
        { "@type": "AdministrativeArea", name: "Southern Province" },
        { "@type": "Country", name: "Sri Lanka" },
      ],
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
