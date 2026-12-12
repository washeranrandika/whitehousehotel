import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { JOURNAL_POSTS } from "./(site)/blog/posts-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL}`
      : "http://localhost:3000");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/menu`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/wedding`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const seenSlugs = new Set<string>();
  const articleRoutes: MetadataRoute.Sitemap = [];

  for (const post of JOURNAL_POSTS) {
    seenSlugs.add(post.slug);
    articleRoutes.push({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt,
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  try {
    const dbPosts = await prisma.blogPost.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true, publishedAt: true },
    });
    for (const post of dbPosts) {
      if (!seenSlugs.has(post.slug)) {
        seenSlugs.add(post.slug);
        articleRoutes.push({
          url: `${siteUrl}/blog/${post.slug}`,
          lastModified: post.updatedAt || post.publishedAt || now,
          changeFrequency: "monthly",
          priority: 0.65,
        });
      }
    }
  } catch {
    // Gracefully fall back to static journal articles if DB is unreachable at build time
  }

  return [...staticRoutes, ...articleRoutes];
}
