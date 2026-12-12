import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/seo";
import { JOURNAL_POSTS } from "./(site)/blog/posts-data";

export const revalidate = 3600;

const SITE_LAST_UPDATED = new Date("2026-12-12T00:00:00.000Z");

function toXmlSafeUrl(pathOrUrl: string): string {
  return toAbsoluteUrl(pathOrUrl)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: toXmlSafeUrl("/"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        toXmlSafeUrl("/images/hero/mansion.jpg"),
        toXmlSafeUrl("/images/hero/garden.jpg"),
        toXmlSafeUrl("/images/hero/ballroom.jpg"),
        toXmlSafeUrl("/images/hero/kitchen.jpg"),
      ],
    },
    {
      url: toXmlSafeUrl("/menu"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        toXmlSafeUrl("/images/hero/kitchen.jpg"),
        toXmlSafeUrl("/images/food/chicken_biryani_1785926200420.png"),
        toXmlSafeUrl("/images/food/seafood_fried_rice_1785926143125.png"),
      ],
    },
    {
      url: toXmlSafeUrl("/wedding"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        toXmlSafeUrl("/images/hero/ballroom.jpg"),
        toXmlSafeUrl("/images/buffet-hall.jpg"),
      ],
    },
    {
      url: toXmlSafeUrl("/services"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        toXmlSafeUrl("/images/hero/mansion.jpg"),
        toXmlSafeUrl("/images/hero/garden.jpg"),
      ],
    },
    {
      url: toXmlSafeUrl("/about"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [toXmlSafeUrl("/images/hero/mansion.jpg")],
    },
    {
      url: toXmlSafeUrl("/gallery"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.75,
      images: [
        toXmlSafeUrl("/images/hero/mansion.jpg"),
        toXmlSafeUrl("/images/hero/garden.jpg"),
        toXmlSafeUrl("/images/hero/ballroom.jpg"),
        toXmlSafeUrl("/images/hero/kitchen.jpg"),
      ],
    },
    {
      url: toXmlSafeUrl("/blog"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: toXmlSafeUrl("/contact"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: toXmlSafeUrl("/privacy"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: toXmlSafeUrl("/terms"),
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const seenSlugs = new Set<string>();
  const articleRoutes: MetadataRoute.Sitemap = [];

  for (const post of JOURNAL_POSTS) {
    seenSlugs.add(post.slug);
    articleRoutes.push({
      url: toXmlSafeUrl(`/blog/${post.slug}`),
      lastModified: post.publishedAt,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [toXmlSafeUrl(post.coverImage)],
    });
  }

  try {
    const dbPosts = await prisma.blogPost.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true, publishedAt: true, coverImage: true },
    });
    for (const post of dbPosts) {
      if (!seenSlugs.has(post.slug)) {
        seenSlugs.add(post.slug);
        articleRoutes.push({
          url: toXmlSafeUrl(`/blog/${post.slug}`),
          lastModified: post.updatedAt || post.publishedAt || SITE_LAST_UPDATED,
          changeFrequency: "monthly",
          priority: 0.7,
          ...(post.coverImage
            ? { images: [toXmlSafeUrl(post.coverImage)] }
            : {}),
        });
      }
    }
  } catch {
    // Gracefully fall back to static journal articles if DB is unreachable at build time
  }

  // Homepage URL without trailing slash to match canonical
  staticRoutes[0].url = siteUrl;

  return [...staticRoutes, ...articleRoutes];
}
