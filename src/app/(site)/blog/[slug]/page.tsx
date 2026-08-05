import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import { formatDate, readingTime } from "@/lib/utils";

// Placeholder content — will be fetched from DB in production
const POSTS: Record<string, { title: string; excerpt: string; content: string; category: string; publishedAt: Date; author: string }> = {
  "sri-lankan-wedding-cuisine": {
    title: "The Art of Sri Lankan Wedding Cuisine",
    excerpt: "Discover the rich traditions and flavours behind the elaborate feast that graces every Sri Lankan wedding table.",
    content: `<p>Sri Lankan weddings are celebrated with extraordinary food that reflects the island's diverse culinary heritage. The wedding feast — known locally as the <em>poduru aluth</em> — is a carefully curated spread that brings together the finest rice dishes, curries, sambols, and sweet preparations.</p><h2>The Heart of the Feast: Biryani</h2><p>No Sri Lankan wedding is complete without a perfectly prepared biryani. Our executive chef uses premium basmati rice, hand-selected spices including saffron, cardamom, and whole cinnamon, combined with tender chicken or mutton slow-cooked for hours to achieve that signature depth of flavour.</p><h2>The Essential Curries</h2><p>A traditional wedding spread includes no fewer than a dozen curries — from the rich black pepper mutton to the delicate coconut fish curry. Each curry tells a story of its region, its season, and its maker.</p><h2>Sweet Endings</h2><p>The dessert table at a Sri Lankan wedding is nothing short of spectacular. Wattalapam — a coconut custard pudding flavoured with jaggery and spices — holds pride of place, alongside kiri bath (milk rice), kavum, and kokis.</p>`,
    category: "Culture",
    publishedAt: new Date("2025-12-15"),
    author: "White House Hotel Team",
  },
};

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = POSTS[slug];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text- mb-4">Post Not Found</h1>
          <Link href="/blog" className="text- hover:underline">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from- to-[#3d2f20] py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block bg-/20 text- text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-bold mb-6">{post.title}</h1>
          <div className="flex items-center justify-center gap-4 text-gray-400 text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> {formatDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {readingTime(post.content)} min read
            </span>
            <span>By {post.author}</span>
          </div>
        </div>
      </div>

      {/* Cover Image Placeholder */}
      <div className="max-w-4xl mx-auto px-6 -mt-8 relative z-10">
        <div className="aspect-[16/7] rounded-2xl overflow-hidden bg-gradient-to-br from-stone-200 to-stone-300 shadow- flex items-center justify-center">
          <p className="text-stone-500">{post.title}</p>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/blog" className="inline-flex items-center gap-2 text- text-sm mb-8 hover:gap-3 transition-all">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
        <div
          className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text- prose-a:text- prose-p:text-gray-600 prose-p:leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </>
  );
}
