import type { Metadata } from "next";
import Image from "next/image";
import { LinkButton } from "@/components/ui/LinkButton";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { formatDate, readingTime } from "@/lib/utils";
import { JOURNAL_POSTS } from "../posts-data";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt.toISOString(),
      authors: [post.author],
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[75vh] pt-28 bg-secondary flex items-center justify-center px-6">
        <div className="text-center max-w-md space-y-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold">
            The Journal
          </p>
          <h1 className="font-serif text-4xl text-primary">
            Dispatch Not Found
          </h1>
          <p className="text-sm text-tertiary font-light">
            The article you are looking for may have moved. Explore our latest
            stories from the kitchen and ballroom below.
          </p>
          <LinkButton
            variant="primary"
            size="md"
            href="/blog"
            className="gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-secondary" />
            <span>Back to Journal</span>
          </LinkButton>
        </div>
      </div>
    );
  }

  const related = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt.toISOString(),
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "White House Hotel & Family Restaurant",
    },
    articleSection: post.category,
  };

  return (
    <div className="bg-secondary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      
      <header className="bg-primary text-secondary pt-36 pb-28 lg:pt-44 text-center border-b border-tertiary/20">
        <div className="max-w-3xl mx-auto px-6 space-y-5">
          <span className="inline-block bg-secondary/10 border border-secondary/15 text-secondary text-[10.5px] font-semibold uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-full">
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

      
      <div className="max-w-4xl mx-auto px-6 -mt-16 relative z-10">
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-secondary border border-tertiary/10 shadow-2xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </div>

      
      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Journal Dispatches</span>
        </Link>

        <p className="font-serif italic text-2xl sm:text-3xl text-primary leading-snug pb-8 mb-8 border-b border-tertiary/10">
          {post.excerpt}
        </p>

        <div
          className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:text-primary prose-headings:mt-10 prose-headings:mb-4 prose-p:text-tertiary prose-p:font-light prose-p:leading-[1.8] prose-a:text-primary"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        
        <div className="mt-16 rounded-2xl bg-secondary border border-tertiary/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-primary font-semibold mb-1">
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
        <section className="py-16 bg-secondary border-t border-tertiary/8">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary font-semibold mb-6">
              Continue Reading
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group bg-secondary rounded-2xl p-6 border border-tertiary/8 hover:shadow-lg transition-all"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-2xl text-primary group-hover:text-primary transition-colors mt-1.5 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-tertiary font-light line-clamp-2">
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
