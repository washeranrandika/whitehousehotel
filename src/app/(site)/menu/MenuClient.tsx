"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Sparkles,
  Clock,
  Utensils,
  LayoutGrid,
  BookOpen,
  ArrowRight,
  Leaf,
} from "lucide-react";
import { Badge, SpiceBadge } from "@/components/ui/Badge";
import { cn, formatPrice } from "@/lib/utils";

export interface MenuDish {
  id: string;
  name: string;
  category: string;
  description: string;
  basePrice: number;
  prepTime: number | null;
  spiceLevel: string;
  isFeatured: boolean;
  dietaryTags: { name: string; color: string }[];
  image: string;
}

function isKnownImageSource(src: string) {
  return (
    src.startsWith("/") ||
    src.includes("res.cloudinary.com") ||
    src.includes("images.unsplash.com")
  );
}

export function MenuClient({
  categories,
  menuItems,
}: {
  categories: string[];
  menuItems: MenuDish[];
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"cards" | "ledger">("cards");

  const filtered = menuItems.filter((item) => {
    const matchCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchFeatured = !featuredOnly || item.isFeatured;
    return matchCategory && matchSearch && matchFeatured;
  });

  return (
    <>
      {/* Australian Hospitality Culinary Hero */}
      <section className="relative bg-[#0D171E] text-[#FAF8F5] pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden border-b border-[#C5A059]/20">
        <Image
          src="/images/outdoor-patio.jpg"
          alt="Al fresco dining & culinary craft at White House Hotel"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D171E] via-[#0D171E]/80 to-[#0D171E]/55" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#E5C88D] font-semibold">
            <Leaf className="w-3.5 h-3.5" />
            <span>100% Halal · Zero Artificial Enhancers</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#FAF8F5] leading-[0.98] tracking-[-0.015em]">
            The Kitchen &amp;{" "}
            <span className="italic text-[#E5C88D]">Garden Menu.</span>
          </h1>

          <p className="text-[#FAF8F5]/75 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Prepared fresh to order under our Head of Chef — featuring whole roasted
            Ceylon spices, lagoon seafood, saffron biryanis, and morning hoppers.
          </p>
        </div>
      </section>

      {/* Main Filterable Dining Directory */}
      <section className="py-16 lg:py-24 bg-[#FAF8F5] min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Controls Bar: Search + Chef's Specials + View Mode Switcher */}
          <div className="bg-white rounded-2xl border border-[#0D171E]/10 p-4 sm:p-5 shadow-[0_6px_28px_rgba(13,23,30,0.04)] mb-8">
            <div className="flex flex-col lg:flex-row gap-3.5 items-stretch lg:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#8C6A28]" />
                <input
                  type="text"
                  placeholder="Search dishes, spices, seafood, biryani..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] rounded-xl border border-[#0D171E]/10 text-sm text-[#0D171E] placeholder:text-[#4A5560]/70 focus:outline-none focus:border-[#B89146] transition"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFeaturedOnly(!featuredOnly)}
                  className={cn(
                    "inline-flex items-center gap-2 px-5 py-3 rounded-xl border text-xs font-semibold uppercase tracking-[0.16em] transition-all",
                    featuredOnly
                      ? "bg-[#0D171E] text-[#FAF8F5] border-[#0D171E]"
                      : "bg-[#FAF8F5] text-[#0D171E] border-[#0D171E]/12 hover:border-[#0D171E]/35"
                  )}
                >
                  <Sparkles
                    className={cn(
                      "w-3.5 h-3.5",
                      featuredOnly ? "text-[#D4B26E]" : "text-[#8C6A28]"
                    )}
                  />
                  <span>Chef&apos;s Signatures</span>
                </button>

                {/* Australian Restaurant View Mode Switcher */}
                <div className="inline-flex bg-[#F1ECE3] p-1 rounded-xl border border-[#0D171E]/10">
                  <button
                    type="button"
                    onClick={() => setViewMode("cards")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all",
                      viewMode === "cards"
                        ? "bg-white text-[#0D171E] shadow-sm"
                        : "text-[#4A5560] hover:text-[#0D171E]"
                    )}
                    aria-label="Visual card view"
                  >
                    <LayoutGrid className="w-3.5 h-3.5 text-[#8C6A28]" />
                    <span>Gallery</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("ledger")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all",
                      viewMode === "ledger"
                        ? "bg-white text-[#0D171E] shadow-sm"
                        : "text-[#4A5560] hover:text-[#0D171E]"
                    )}
                    aria-label="Print menu ledger view"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#8C6A28]" />
                    <span>Print Menu</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-4 border-t border-[#0D171E]/8 no-scrollbar">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-all",
                      active
                        ? "bg-[#0D171E] text-[#FAF8F5]"
                        : "bg-[#F1ECE3] text-[#4A5560] hover:text-[#0D171E] hover:bg-[#E7E0D3]"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dish Results */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-[#0D171E]/10">
              <Utensils className="w-10 h-10 text-[#8C6A28]/50 mx-auto mb-3" />
              <p className="font-serif text-2xl text-[#0D171E] mb-1">
                No dishes match your current filter
              </p>
              <p className="text-sm text-[#4A5560] font-light mb-5">
                Try clearing your search or exploring all kitchen categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearch("");
                  setFeaturedOnly(false);
                }}
                className="text-xs font-semibold text-[#8C6A28] uppercase tracking-[0.18em] underline underline-offset-4"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === "cards" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#0D171E]/8 shadow-[0_6px_28px_rgba(13,23,30,0.04)] hover:shadow-[0_20px_48px_rgba(13,23,30,0.09)] transition-all duration-500 group flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] bg-[#EDE7DC] img-zoom relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      unoptimized={!isKnownImageSource(item.image)}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="bg-[#FAF8F5]/95 backdrop-blur-md text-[#0D171E] text-[10px] uppercase tracking-[0.18em] font-semibold px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                      {item.isFeatured && (
                        <span className="bg-[#0D171E]/85 backdrop-blur-md text-[#E5C88D] text-[10px] uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          Signature
                        </span>
                      )}
                    </div>
                    <span className="absolute bottom-3.5 right-3.5 bg-[#0D171E]/90 backdrop-blur-md text-[#FAF8F5] text-sm font-semibold tabular-nums px-3.5 py-1 rounded-full">
                      {formatPrice(item.basePrice)}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-[26px] font-normal text-[#0D171E] group-hover:text-[#8C6A28] transition-colors leading-snug mb-2">
                        {item.name}
                      </h2>
                      <p className="text-[#4A5560] text-sm leading-relaxed font-light mb-5 line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#0D171E]/8">
                      <div className="flex items-center gap-2 flex-wrap">
                        <SpiceBadge level={item.spiceLevel} />
                        {item.dietaryTags?.map((tag) => (
                          <Badge key={tag.name} color={tag.color}>
                            {tag.name}
                          </Badge>
                        ))}
                      </div>
                      {item.prepTime && (
                        <div className="flex items-center gap-1 text-[#4A5560] text-xs">
                          <Clock className="w-3.5 h-3.5 text-[#B89146]" />
                          <span>{item.prepTime}m</span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* Editorial Print-Menu Tasting Ledger */
            <div className="bg-white rounded-2xl border border-[#0D171E]/10 p-6 sm:p-12 shadow-[0_6px_28px_rgba(13,23,30,0.04)]">
              <div className="flex items-center justify-between pb-5 mb-8 border-b border-[#0D171E]/10">
                <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#8C6A28]">
                  White House Kitchen Ledger · {filtered.length} Plates
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#4A5560] hidden sm:inline">
                  100% Natural · Halal Certified
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="pb-6 border-b border-[#0D171E]/8 flex items-start gap-4"
                  >
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-[#EDE7DC] border border-[#0D171E]/10">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        unoptimized={!isKnownImageSource(item.image)}
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-serif text-2xl text-[#0D171E] leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-sm font-semibold text-[#0D171E] tabular-nums shrink-0">
                          {formatPrice(item.basePrice)}
                        </span>
                      </div>
                      <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8C6A28] font-semibold mt-0.5 mb-1.5">
                        {item.category}
                        {item.prepTime ? ` · ${item.prepTime} min` : ""}
                      </p>
                      <p className="text-xs sm:text-sm text-[#4A5560] font-light leading-relaxed mb-2.5">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <SpiceBadge level={item.spiceLevel} />
                        {item.dietaryTags?.map((tag) => (
                          <Badge key={tag.name} color={tag.color}>
                            {tag.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Garden & Private Table Booking Strip */}
          <div className="mt-16 rounded-2xl bg-[#F1ECE3] border border-[#0D171E]/10 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6A28] font-semibold mb-2">
                Dine In · Garden Patio · Private Catering
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#0D171E] font-normal">
                Reserve a garden table or{" "}
                <span className="italic text-[#8C6A28]">custom banquet menu.</span>
              </h3>
            </div>
            <Link
              href="/contact?type=Table%20Reservation#booking-form"
              className="inline-flex items-center justify-center gap-3 bg-[#0D171E] hover:bg-[#192D3C] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.18em] px-7 py-4 rounded-full transition-colors shrink-0 group"
            >
              <span>Reserve Your Table</span>
              <ArrowRight className="w-4 h-4 text-[#D4B26E] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
