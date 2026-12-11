"use client";

import Link from "next/link";
import Image from "next/image";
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
    title: "Choreographing a 500-Guest Ballroom Reception",
    excerpt:
      "From guest arrival under white colonnades to warm chandelier lighting, our events team shares timeless spatial planning notes.",
    coverImage: "/images/IMG_0998.PNG",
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
    <section className="py-24 lg:py-28 bg-[#F1ECE3] border-t border-[#0D171E]/8">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0D171E]/10">
            <div>
              <p className="text-[#8C6A28] uppercase tracking-[0.26em] text-[11px] font-semibold mb-3">
                07 · The Journal
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#0D171E] tracking-[-0.015em] leading-[1.03]">
                Stories &amp;{" "}
                <span className="italic text-[#8C6A28]">Kitchen Dispatches.</span>
              </h2>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0D171E] hover:text-[#8C6A28] transition-colors group shrink-0"
            >
              <span>Read All Dispatches</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B89146] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeUp>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
          stagger={0.1}
          delayChildren={0.08}
        >
          {latestPosts.map((post) => (
            <StaggerItem key={post.id} y={24}>
              <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#E5DEC9] border border-[#0D171E]/10 img-zoom">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-[#FAF8F5]/92 backdrop-blur-md text-[#0D171E] text-[10px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                <div className="pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#4A5560] mb-2.5">
                      <span className="font-serif italic text-sm text-[#8C6A28] normal-case tracking-normal">
                        Issue {post.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-[#B89146]" />
                        {formatDate(post.publishedAt)}
                      </span>
                    </div>

                    <h3 className="font-serif text-[28px] font-normal text-[#0D171E] mb-2.5 group-hover:text-[#8C6A28] transition-colors line-clamp-2 leading-tight">
                      {post.title}
                    </h3>

                    <p className="text-[#4A5560] text-sm leading-relaxed font-light line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D171E] group-hover:text-[#8C6A28] transition-colors pt-2">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B89146] transition-transform group-hover:translate-x-1" />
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
