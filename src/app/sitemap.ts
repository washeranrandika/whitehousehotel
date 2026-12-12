import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/seo";
import { JOURNAL_POSTS } from "./(site)/blog/posts-data";

export const revalidate = 3600;

const SITE_LAST_UPDATED = new Date("2026-12-12T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        toAbsoluteUrl("/images/hero/mansion.jpg"),
        toAbsoluteUrl("/images/hero/garden.jpg"),
        toAbsoluteUrl("/images/hero/ballroom.jpg"),
        toAbsoluteUrl("/images/hero/kitchen.jpg"),
      ],
    },
    {
      url: `${siteUrl}/menu`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        toAbsoluteUrl("/images/hero/kitchen.jpg"),
        toAbsoluteUrl("/images/food/chicken_biryani_1785926200420.png"),
        toAbsoluteUrl("/images/food/seafood_fried_rice_1785926143125.png"),
      ],
    },
    {
      url: `${siteUrl}/wedding`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        toAbsoluteUrl("/images/hero/ballroom.jpg"),
        toAbsoluteUrl("/images/buffet-hall.jpg"),
      ],
    },
    {
      url: `${siteUrl}/services`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        toAbsoluteUrl("/images/hero/mansion.jpg"),
        toAbsoluteUrl("/images/hero/garden.jpg"),
      ],
    },
    {
      url: `${siteUrl}/about`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [toAbsoluteUrl("/images/hero/mansion.jpg")],
    },
    {
      url: `${siteUrl}/gallery`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.75,
      images: [
        toAbsoluteUrl("/images/hero/mansion.jpg"),
        toAbsoluteUrl("/images/hero/garden.jpg"),
        toAbsoluteUrl("/images/hero/ballroom.jpg"),
        toAbsoluteUrl("/images/hero/kitchen.jpg"),
      ],
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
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
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [toAbsoluteUrl(post.coverImage)],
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
          url: `${siteUrl}/blog/${post.slug}`,
          lastModified: post.updatedAt || post.publishedAt || SITE_LAST_UPDATED,
          changeFrequency: "monthly",
          priority: 0.7,
          ...(post.coverImage
            ? { images: [toAbsoluteUrl(post.coverImage)] }
            : {}),
        });
      }
    }
  } catch {
    // Gracefully fall back to static journal articles if DB is unreachable at build time
  }

  return [...staticRoutes, ...articleRoutes];
}
