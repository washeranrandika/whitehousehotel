import type { Metadata } from "next";
import Image from "next/image";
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
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[75vh] pt-28 bg-[#FAF8F5] flex items-center justify-center px-6">
        <div className="text-center max-w-md space-y-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6A28] font-semibold">
            The Journal
          </p>
          <h1 className="font-serif text-4xl text-[#0D171E]">
            Dispatch Not Found
          </h1>
          <p className="text-sm text-[#4A5560] font-light">
            The article you are looking for may have moved. Explore our latest
            stories from the kitchen and ballroom below.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-[#0D171E] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.18em] px-6 py-3.5 rounded-full"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#D4B26E]" />
            <span>Back to Journal</span>
          </Link>
        </div>
      </div>
    );
  }

  const related = JOURNAL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="bg-[#FAF8F5]">
      {/* Editorial Article Header */}
      <header className="bg-[#0D171E] text-[#FAF8F5] pt-36 pb-28 lg:pt-44 text-center border-b border-[#C5A059]/20">
        <div className="max-w-3xl mx-auto px-6 space-y-5">
          <span className="inline-block bg-white/10 border border-white/15 text-[#E5C88D] text-[10.5px] font-semibold uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-full">
            {post.category}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF8F5] leading-[1.03]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[#FAF8F5]/70 text-xs uppercase tracking-[0.15em] pt-2">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#D4B26E]" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="text-white/25">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D4B26E]" />
              {readingTime(post.content)} min read
            </span>
            <span className="text-white/25">·</span>
            <span>{post.author}</span>
          </div>
        </div>
      </header>

      {/* Overlapping Cover Photograph */}
      <div className="max-w-4xl mx-auto px-6 -mt-16 relative z-10">
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#EDE7DC] border border-[#0D171E]/10 shadow-2xl">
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

      {/* Article Body */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A28] hover:text-[#0D171E] mb-8 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Journal Dispatches</span>
        </Link>

        <p className="font-serif italic text-2xl sm:text-3xl text-[#0D171E] leading-snug pb-8 mb-8 border-b border-[#0D171E]/10">
          {post.excerpt}
        </p>

        <div
          className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:text-[#0D171E] prose-headings:mt-10 prose-headings:mb-4 prose-p:text-[#4A5560] prose-p:font-light prose-p:leading-[1.8] prose-a:text-[#8C6A28]"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* End-of-Article Concierge Invitation */}
        <div className="mt-16 rounded-2xl bg-[#F1ECE3] border border-[#0D171E]/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#8C6A28] font-semibold mb-1">
              Experience White House
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0D171E]">
              Reserve a table or private venue tour.
            </h3>
          </div>
          <Link
            href="/contact#booking-form"
            className="inline-flex items-center justify-center gap-2.5 bg-[#0D171E] hover:bg-[#192D3C] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.18em] px-6 py-3.5 rounded-full shrink-0"
          >
            <span>Make an Enquiry</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4B26E]" />
          </Link>
        </div>
      </article>

      {/* Related Stories */}
      {related.length > 0 && (
        <section className="py-16 bg-[#F1ECE3] border-t border-[#0D171E]/8">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6A28] font-semibold mb-6">
              Continue Reading
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-[#0D171E]/8 hover:shadow-lg transition-all"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C6A28] font-semibold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-2xl text-[#0D171E] group-hover:text-[#8C6A28] transition-colors mt-1.5 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#4A5560] font-light line-clamp-2">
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
