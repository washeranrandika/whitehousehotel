import type { Metadata } from "next";
import Image from "next/image";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";
import { BlogClient } from "./BlogClient";
import { JOURNAL_POSTS } from "./posts-data";

export const metadata: Metadata = buildPageMetadata({
  title: "The Journal & Event Guides",
  description:
    "Read Sri Lankan wedding planning guides for up to 250 guests, natural Halal kitchen stories, and hospitality notes from White House Hotel.",
  path: "/blog",
  ogTitle: "The White House Journal | Culinary & Wedding Guides",
  ogDescription:
    "Culinary stories, 250-guest wedding choreography guides, and natural Halal spice notes from White House Hotel.",
  image: "/images/hero/kitchen.jpg",
  imageAlt: "The White House Journal - Culinary & Event Dispatches",
});

export default function BlogPage() {
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Journal`,
    url: toAbsoluteUrl("/blog"),
    blogPost: JOURNAL_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: toAbsoluteUrl(`/blog/${post.slug}`),
      image: toAbsoluteUrl(post.coverImage),
      datePublished: post.publishedAt.toISOString(),
      author: {
        "@type": "Organization",
        name: post.author,
      },
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([blogJsonLd, breadcrumbJsonLd]),
        }}
      />
      <section className="relative bg-primary text-secondary pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 short:pt-32 short:pb-14 overflow-hidden border-b border-secondary/20">
        <Image
          src="/images/hero/kitchen.jpg"
          alt="The White House Journal - Culinary & Event Stories"
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/55" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <p className="text-secondary uppercase tracking-[0.28em] text-xs font-semibold">
            Stories · Recipes · Event Choreography
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            The White House{" "}
            <span className="italic text-secondary">Journal.</span>
          </h1>
          <p className="text-secondary/75 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Notes from our Halal kitchen, 250-guest ballroom directors, and
            hospitality stewards.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <BlogClient posts={JOURNAL_POSTS} />
        </div>
      </section>
    </>
  );
}
