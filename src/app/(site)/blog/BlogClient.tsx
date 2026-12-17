"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Image from "@/components/ui/SmartImage";
import { Calendar, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { JournalArticle } from "./posts-data";

const categories = ["All", "Celebrations", "Venue Guide", "Kitchen Notes", "Events"];

export function BlogClient({ posts }: { posts: JournalArticle[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-3 sm:pb-4 mb-6 sm:mb-12 no-scrollbar">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <Button
              key={cat}
              type="button"
              variant={active ? "primary" : "ghost"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2.5 whitespace-nowrap"
            >
              {cat}
            </Button>
          );
        })}
      </div>

      
      {featured && (
        <Link href={`/blog/${featured.slug}`} className="group block mb-8 sm:mb-16">
          <article className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-secondary border border-tertiary/10 shadow-lg">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[400px] bg-secondary img-zoom overflow-hidden">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="lg:col-span-5 p-5 sm:p-12 bg-secondary flex flex-col justify-between">
              <div>
                <span className="inline-block bg-primary text-secondary text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-none mb-3.5 sm:mb-5">
                  Lead Dispatch · {featured.category}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-primary mb-3 sm:mb-4 group-hover:text-primary transition-colors leading-[1.08]">
                  {featured.title}
                </h2>
                <p className="text-tertiary text-sm sm:text-base font-normal leading-relaxed mb-4 sm:mb-6">
                  {featured.excerpt}
                </p>
              </div>

              <div className="pt-4 sm:pt-5 border-t border-tertiary/10 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-tertiary">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  {formatDate(featured.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.18em] text-primary group-hover:text-primary">
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </article>
        </Link>
      )}

      
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {rest.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-secondary rounded-2xl overflow-hidden border border-tertiary/8 shadow-lg hover:shadow-lg transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-secondary img-zoom overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-secondary/95 backdrop-blur-md text-primary text-xs font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-none">
                    {post.category}
                  </span>
                </div>

                <div className="p-4 sm:p-6">
                  <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-primary mb-2.5 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-tertiary text-sm font-normal leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-3 sm:pt-4 border-t border-tertiary/8 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-tertiary">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary group-hover:text-primary inline-flex items-center gap-1">
                  <span>Read</span>
                  <ArrowRight className="w-3 h-3 text-primary" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
