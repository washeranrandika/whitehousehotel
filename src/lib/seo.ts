import type { Metadata } from "next";

export const DEFAULT_PRODUCTION_URL =
  "https://whitehousehotelandrestaurant.vercel.app";

export const SITE_NAME = "White House Hotel & Family Restaurant";
export const SHORT_SITE_NAME = "White House Hotel";
export const DEFAULT_OG_IMAGE = "/opengraph-image.jpg";
export const DEFAULT_OG_ALT =
  "White House Hotel & Family Restaurant - 100% Natural Halal Dining, Boutique Stays & 250-Guest Wedding Ballroom";

export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/Q7gouLdQwtfaJyDh9";
export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.93277232472238!2d80.69074524374705!3d6.140863547719088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae14f00424b4c79%3A0x999509143c1e3d89!2sWhite%20House%20Restaurant!5e0!3m2!1sen!2slk!4v1797067122104!5m2!1sen!2slk";
export const GEO_COORDINATES = {
  latitude: 6.140863547719088,
  longitude: 80.69074524374705,
} as const;

export const HOTEL_ADDRESS = {
  streetAddress: "Hakmana Road, Nathuwala",
  addressLocality: "Walasmulla",
  addressRegion: "Southern Province",
  postalCode: "82450",
  addressCountry: "LK",
  displayShort: "Hakmana Road, Nathuwala, Walasmulla",
  displayFull: "Hakmana Road, Nathuwala, Walasmulla, Sri Lanka",
} as const;

function normalizeOrigin(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    return parsed.origin;
  } catch {
    return null;
  }
}

function isLocalOrigin(origin: string): boolean {
  try {
    const { hostname } = new URL(origin);
    return (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "0.0.0.0" ||
      hostname.endsWith(".local")
    );
  } catch {
    return true;
  }
}

/**
 * Resolves the canonical public origin for metadataBase, sitemap.xml,
 * robots.txt, OpenGraph URLs, and JSON-LD structured data.
 *
 * Intentionally ignores localhost/127.0.0.1 env values so accidentally copied
 * local .env values (e.g. NEXT_PUBLIC_SITE_URL=http://localhost:3000) can
 * never leak into production sitemaps, canonicals, or rich results.
 */
export function getSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const candidate of candidates) {
    const normalized = normalizeOrigin(candidate);
    if (normalized && !isLocalOrigin(normalized)) {
      return normalized;
    }
  }

  return DEFAULT_PRODUCTION_URL;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalizedPath = pathOrUrl.startsWith("/")
    ? pathOrUrl
    : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export interface PageSeoInput {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const {
    title,
    absoluteTitle,
    description,
    path,
    ogTitle,
    ogDescription,
    image = DEFAULT_OG_IMAGE,
    imageAlt = DEFAULT_OG_ALT,
    imageWidth = image === DEFAULT_OG_IMAGE ? 1200 : 2048,
    imageHeight = image === DEFAULT_OG_IMAGE ? 630 : 1152,
    type = "website",
    publishedTime,
    modifiedTime,
    authors,
    keywords,
    noIndex = false,
  } = input;

  const resolvedOgTitle =
    ogTitle || absoluteTitle || `${title} | ${SHORT_SITE_NAME}`;
  const resolvedOgDesc = ogDescription || description;
  const resolvedImageUrl = toAbsoluteUrl(image);

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      type,
      locale: "en_LK",
      siteName: SITE_NAME,
      url: path,
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      ...(type === "article"
        ? {
            publishedTime,
            ...(modifiedTime ? { modifiedTime } : {}),
            ...(authors ? { authors } : {}),
          }
        : {}),
      images: [
        {
          url: resolvedImageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      images: [resolvedImageUrl],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}
