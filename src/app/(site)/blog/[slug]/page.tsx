import type { Metadata } from "next";
import Image from "@/components/ui/SmartImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { prisma } from "@/lib/prisma";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getSiteUrl,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";
import { formatDate, readingTime } from "@/lib/utils";
import { JOURNAL_POSTS, type JournalArticle } from "../posts-data";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

interface ResolvedArticle extends JournalArticle {
  updatedAt?: Date;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

async function resolveArticle(slug: string): Promise<ResolvedArticle | null> {
  const staticPost = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (staticPost) {
    return staticPost;
  }

  try {
    const dbPost = await prisma.blogPost.findFirst({
      where: { slug, isPublished: true },
      include: { category: true },
    });
    if (!dbPost) return null;

    return {
      id: dbPost.id,
      slug: dbPost.slug,
      title: dbPost.title,
      excerpt:
        dbPost.excerpt ||
        dbPost.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 155),
      category:
        (dbPost.category?.name as JournalArticle["category"]) || "Kitchen Notes",
      publishedAt: dbPost.publishedAt || dbPost.createdAt,
      updatedAt: dbPost.updatedAt,
      author: dbPost.author || SITE_NAME,
      isFeatured: dbPost.isFeatured,
      coverImage: dbPost.coverImage || "/images/hero/kitchen.jpg",
      content: dbPost.content,
      seoTitle: dbPost.seoTitle,
      seoDescription: dbPost.seoDescription,
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await resolveArticle(slug);

  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested journal article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    ogTitle: post.seoTitle || post.title,
    ogDescription: post.seoDescription || post.excerpt,
    image: post.coverImage,
    imageAlt: post.title,
    imageWidth: 1200,
    imageHeight: 675,
    type: "article",
    publishedTime: post.publishedAt.toISOString(),
    modifiedTime: (post.updatedAt || post.publishedAt).toISOString(),
    authors: [post.author],
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await resolveArticle(slug);

  if (!post) {
    notFound();
  }

  const related = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const articleUrl = toAbsoluteUrl(`/blog/${post.slug}`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: [toAbsoluteUrl(post.coverImage)],
    datePublished: post.publishedAt.toISOString(),
    dateModified: (post.updatedAt || post.publishedAt).toISOString(),
    author: {
      "@type": "Organization",
      name: post.author,
      url: getSiteUrl(),
    },
    publisher: {
      "@type": "Organization",
      "@id": `${getSiteUrl()}/#venue`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl("/logo-black.png"),
        width: 997,
        height: 538,
      },
    },
    articleSection: post.category,
    inLanguage: "en",
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <div className="bg-secondary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleJsonLd, breadcrumbJsonLd]),
        }}
      />
      
      <header className="bg-primary text-secondary pt-24 pb-16 sm:pt-36 sm:pb-28 lg:pt-44 short:pt-32 text-center border-b border-tertiary/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-3.5 sm:space-y-5">
          <span className="inline-block bg-secondary/10 border border-secondary/15 text-secondary text-xs font-semibold uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-none">
            {post.category}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-secondary leading-[1.03]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-secondary/70 text-xs uppercase tracking-[0.15em] pt-2">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-secondary" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="text-secondary/25">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-secondary" />
              {readingTime(post.content)} min read
            </span>
            <span className="text-secondary/25">·</span>
            <span>{post.author}</span>
          </div>
        </div>
      </header>

      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-16 relative z-10">
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-secondary border border-tertiary/10 shadow-2xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </div>

      
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary hover:text-primary mb-5 sm:mb-8 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Journal Dispatches</span>
        </Link>

        <p className="font-serif italic text-2xl sm:text-3xl text-primary leading-snug pb-5 sm:pb-8 mb-5 sm:mb-8 border-b border-tertiary/10">
          {post.excerpt}
        </p>

        <div
          className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:text-primary prose-headings:mt-10 prose-headings:mb-4 prose-p:text-tertiary prose-p:font-normal prose-p:leading-[1.8] prose-a:text-primary"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        
        <div className="mt-10 sm:mt-16 rounded-2xl bg-secondary border border-tertiary/10 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-primary font-semibold mb-1">
              Experience White House
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-primary">
              Reserve a table or private venue tour.
            </h3>
          </div>
          <LinkButton
            variant="primary"
            size="md"
            href="/contact#booking-form"
            className="shrink-0 gap-2.5"
          >
            <span>Make an Enquiry</span>
            <ArrowRight className="w-3.5 h-3.5 text-secondary" />
          </LinkButton>
        </div>
      </article>

      
      {related.length > 0 && (
        <section className="py-10 sm:py-16 bg-secondary border-t border-tertiary/8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-4 sm:mb-6">
              Continue Reading
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group bg-secondary rounded-2xl p-4 sm:p-6 border border-tertiary/8 hover:shadow-lg transition-all"
                >
                  <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-2xl text-primary group-hover:text-primary transition-colors mt-1.5 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-tertiary font-normal line-clamp-2">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
