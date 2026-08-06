"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { formatDate } from "@/lib/utils";

const latestPosts = [
  {
    id: "1",
    title: "The Art of Sri Lankan Wedding Cuisine",
    excerpt: "Discover the rich traditions and flavours behind the elaborate feast that graces every Sri Lankan wedding table.",
    coverImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    category: "Culture",
    publishedAt: new Date("2025-12-15"),
    slug: "sri-lankan-wedding-cuisine",
  },
  {
    id: "2",
    title: "Planning the Perfect Wedding Hall: A Complete Guide",
    excerpt: "From seating arrangements to lighting design, our expert team shares the insider secrets to an unforgettable venue setup.",
    coverImage: "/images/buffet-hall.jpg",
    category: "Wedding Tips",
    publishedAt: new Date("2025-12-01"),
    slug: "planning-perfect-wedding-hall",
  },
  {
    id: "3",
    title: "Top 10 Seafood Dishes You Must Try at White House",
    excerpt: "Our executive chef highlights the most celebrated seafood creations that have made us the talk of the city.",
    coverImage: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=800&q=80",
    category: "Food & Dining",
    publishedAt: new Date("2025-11-20"),
    slug: "top-10-seafood-dishes",
  },
];

export function LatestBlogs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="flex items-end justify-between mb-12">
            <SectionHeader
              eyebrow="Our Blog"
              title="Latest Stories"
              align="left"
              className="mb-0"
            />
            <Link
              href="/blog"
              className="hidden md:inline-flex items-center gap-2 text-gold font-semibold text-sm hover:gap-3 transition-all"
            >
              View All Posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.12} delayChildren={0.1}>
          {latestPosts.map((post) => (
            <StaggerItem key={post.id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group card-hover bg-white rounded overflow-hidden border border-gray-100 hover:border-gold/30 shadow-luxury block h-full"
              >
                {/* Image */}
                <div className="aspect-[16/9] bg-stone-100 img-zoom relative overflow-hidden">
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs">
                      {post.title}
                    </div>
                  )}
                </div>
                {/* Content */}
                <div className="p-6">
                  <span className="text-gold text-xs font-semibold uppercase tracking-wider">{post.category}</span>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mt-2 mb-3 group-hover:text-gold transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(post.publishedAt)}
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp delay={0.3}>
          <div className="text-center mt-8 md:hidden">
            <Link href="/blog" className="text-gold font-semibold text-sm">
              View All Posts →
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
