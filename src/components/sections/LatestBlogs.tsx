"use client";

import Link from "next/link";
import { LinkButton } from "@/components/ui/LinkButton";
import Image from "@/components/ui/SmartImage";
import { ArrowRight, Calendar } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { formatDate } from "@/lib/utils";

const latestPosts = [
  {
    id: "1",
    index: "01",
    title: "The Art of the Sri Lankan Wedding Banquet",
    excerpt:
      "Discover the heirloom spices, hospitality rituals, and natural culinary craft behind an unforgettable Sri Lankan wedding feast.",
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    category: "Celebrations",
    publishedAt: new Date("2025-12-15"),
    slug: "sri-lankan-wedding-cuisine",
  },
  {
    id: "2",
    index: "02",
    title: "Choreographing a 250-Guest Ballroom Reception",
    excerpt:
      "From guest arrival under white colonnades to warm chandelier lighting, our events team shares timeless spatial planning notes.",
    coverImage: "/images/IMG_0998.jpg",
    category: "Venue Guide",
    publishedAt: new Date("2025-12-01"),
    slug: "planning-perfect-wedding-hall",
  },
  {
    id: "3",
    index: "03",
    title: "Coastal Catch & Pure Spices: Inside Our Halal Kitchen",
    excerpt:
      "How our Head of Chef builds deep Sri Lankan flavour profiles daily using whole roasted spices and zero artificial enhancers.",
    coverImage: "/images/food/seafood_fried_rice_1785926143125.png",
    category: "Kitchen Notes",
    publishedAt: new Date("2025-11-20"),
    slug: "top-10-seafood-dishes",
  },
];

export function LatestBlogs() {
  return (
    <section className="py-12 sm:py-20 lg:py-28 short:py-20 bg-secondary border-t border-tertiary/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-10 border-b border-tertiary/10">
            <div>
              <p className="text-primary uppercase tracking-[0.26em] text-xs font-semibold mb-3">
                07 · The Journal
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-primary tracking-[-0.015em] leading-[1.03]">
                Stories &amp;{" "}
                <span className="italic text-primary">Kitchen Dispatches.</span>
              </h2>
            </div>

            <LinkButton
              variant="ghost"
              size="sm"
              href="/blog"
              className="gap-2 group shrink-0"
            >
              <span>Read All Dispatches</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
            </LinkButton>
          </div>
        </FadeUp>

        <StaggerContainer
          className="mobile-rail grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-7 sm:mt-12"
          stagger={0.1}
          delayChildren={0.08}
        >
          {latestPosts.map((post) => (
            <StaggerItem key={post.id} y={24} className="h-full">
              <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-secondary border border-tertiary/10 img-zoom">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-secondary/92 backdrop-blur-md text-primary text-xs font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-none">
                    {post.category}
                  </span>
                </div>

                <div className="pt-3.5 sm:pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-tertiary mb-2.5">
                      <span className="font-serif italic text-sm text-primary normal-case tracking-normal">
                        Issue {post.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-primary" />
                        {formatDate(post.publishedAt)}
                      </span>
                    </div>

                    <h3 className="font-serif text-[28px] font-normal text-primary mb-2.5 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                      {post.title}
                    </h3>

                    <p className="text-tertiary text-sm leading-relaxed font-normal line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary group-hover:text-primary transition-colors pt-2">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
