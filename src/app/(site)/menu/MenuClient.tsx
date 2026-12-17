"use client";

import { useState } from "react";
import Image from "@/components/ui/SmartImage";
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
import { Button } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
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
  dietaryTags: { name: string }[];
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
      <section className="relative bg-primary text-secondary pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 short:pt-32 short:pb-14 overflow-hidden border-b border-tertiary/20">
        <Image
          src="/images/outdoor-patio.jpg"
          alt="Al fresco dining & culinary craft at White House Hotel"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/55" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <div className="inline-flex items-center gap-2 bg-secondary/10 backdrop-blur-md border border-secondary/15 rounded-none px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-secondary font-semibold">
            <Leaf className="w-3.5 h-3.5" />
            <span>100% Halal · Zero Artificial Enhancers</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            The Kitchen &amp;{" "}
            <span className="italic text-secondary">Garden Menu.</span>
          </h1>

          <p className="text-secondary/75 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Prepared fresh to order under our Head of Chef - featuring whole
            roasted Ceylon spices, lagoon seafood, saffron biryanis, and morning
            hoppers.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24 bg-secondary min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-secondary rounded-2xl border border-tertiary/10 p-3.5 sm:p-5 shadow-lg mb-6 sm:mb-8">
            <div className="flex flex-col lg:flex-row gap-3.5 items-stretch lg:items-center justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="text"
                  placeholder="Search dishes, spices, seafood, biryani..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-secondary rounded-xl border border-tertiary/10 text-sm text-primary placeholder:text-tertiary/70 focus:outline-none focus:border-tertiary transition"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant={featuredOnly ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setFeaturedOnly(!featuredOnly)}
                  className="gap-2 rounded-xl px-5 py-3"
                >
                  <Sparkles
                    className={cn(
                      "w-3.5 h-3.5",
                      featuredOnly ? "text-secondary" : "text-primary",
                    )}
                  />
                  <span>Chef&apos;s Signatures</span>
                </Button>

                <div className="inline-flex bg-secondary p-1 rounded-xl border border-tertiary/10">
                  <Button
                    type="button"
                    variant={viewMode === "cards" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("cards")}
                    className="gap-1.5 rounded-lg px-3.5 py-2 normal-case tracking-normal"
                    aria-label="Visual card view"
                  >
                    <LayoutGrid className="w-3.5 h-3.5 text-primary" />
                    <span>Gallery</span>
                  </Button>
                  <Button
                    type="button"
                    variant={viewMode === "ledger" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("ledger")}
                    className="gap-1.5 rounded-lg px-3.5 py-2 normal-case tracking-normal"
                    aria-label="Print menu ledger view"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-primary" />
                    <span>Print Menu</span>
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-tertiary/8 no-scrollbar">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <Button
                    key={cat}
                    type="button"
                    variant={active ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => setActiveCategory(cat)}
                    className="px-4 py-2 whitespace-nowrap"
                  >
                    {cat}
                  </Button>
                );
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12 sm:py-20 px-4 bg-secondary rounded-2xl border border-tertiary/10">
              <Utensils className="w-10 h-10 text-primary/75 mx-auto mb-3" />
              <p className="font-serif text-2xl text-primary mb-1">
                No dishes match your current filter
              </p>
              <p className="text-sm text-tertiary font-normal mb-5">
                Try clearing your search or exploring all kitchen categories.
              </p>
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => {
                  setActiveCategory("All");
                  setSearch("");
                  setFeaturedOnly(false);
                }}
                className="rounded-lg"
              >
                Reset All Filters
              </Button>
            </div>
          ) : viewMode === "cards" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bg-secondary rounded-2xl overflow-hidden border border-tertiary/8 shadow-lg hover:shadow-lg transition-all duration-500 group grid grid-cols-[7.5rem_1fr] md:flex md:flex-col md:justify-between"
                >
                  {/* Phones: compact row with a thumbnail. Tablet and up: photo card. */}
                  <div className="min-h-[8.5rem] md:min-h-0 md:aspect-[4/3] bg-secondary img-zoom relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      unoptimized={!isKnownImageSource(item.image)}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3.5 left-3.5 hidden md:flex items-center gap-2">
                      <span className="bg-secondary/95 backdrop-blur-md text-primary text-xs uppercase tracking-[0.18em] font-semibold px-3 py-1 rounded-none">
                        {item.category}
                      </span>
                      {item.isFeatured && (
                        <span className="bg-primary/85 backdrop-blur-md text-secondary text-xs uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-none inline-flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          Signature
                        </span>
                      )}
                    </div>
                    <span className="absolute bottom-3.5 right-3.5 hidden md:inline bg-primary/90 backdrop-blur-md text-secondary text-sm font-semibold tabular-nums px-3.5 py-1 rounded-none">
                      {formatPrice(item.basePrice)}
                    </span>
                  </div>

                  <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <p className="md:hidden flex items-center justify-between gap-2 text-xs uppercase tracking-[0.14em] text-tertiary mb-1">
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <span className="truncate">{item.category}</span>
                          {item.isFeatured && (
                            <Sparkles className="w-3.5 h-3.5 shrink-0 text-accent" aria-label="Chef's signature" />
                          )}
                        </span>
                        <span className="text-sm font-semibold text-primary tabular-nums normal-case tracking-normal shrink-0">
                          {formatPrice(item.basePrice)}
                        </span>
                      </p>
                      <h2 className="font-serif text-xl sm:text-[26px] font-normal text-primary group-hover:text-primary transition-colors leading-snug mb-1.5 sm:mb-2">
                        {item.name}
                      </h2>
                      <p className="text-tertiary text-sm leading-relaxed font-normal mb-2.5 sm:mb-5 line-clamp-2 md:line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 sm:pt-4 border-t border-tertiary/8">
                      <div className="flex items-center gap-2 flex-wrap">
                        <SpiceBadge level={item.spiceLevel} />
                        {item.dietaryTags?.map((tag) => (
                          <Badge key={tag.name}>{tag.name}</Badge>
                        ))}
                      </div>
                      {item.prepTime && (
                        <div className="flex items-center gap-1 text-tertiary text-xs">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          <span>{item.prepTime}m</span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-secondary rounded-2xl border border-tertiary/10 p-4 sm:p-12 shadow-lg">
              <div className="flex items-center justify-between pb-3.5 sm:pb-5 mb-5 sm:mb-8 border-b border-tertiary/10">
                <span className="text-xs uppercase tracking-[0.24em] font-semibold text-primary">
                  White House Kitchen Ledger · {filtered.length} Plates
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-tertiary hidden sm:inline">
                  100% Natural · Halal Certified
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-5 sm:gap-y-8">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    className="pb-4 sm:pb-6 border-b border-tertiary/8 flex items-start gap-3 sm:gap-4"
                  >
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-secondary border border-tertiary/10">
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
                        <h3 className="font-serif text-2xl text-primary leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-sm font-semibold text-primary tabular-nums shrink-0">
                          {formatPrice(item.basePrice)}
                        </span>
                      </div>
                      <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold mt-0.5 mb-1.5">
                        {item.category}
                        {item.prepTime ? ` · ${item.prepTime} min` : ""}
                      </p>
                      <p className="text-xs sm:text-sm text-tertiary font-normal leading-relaxed mb-2.5">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <SpiceBadge level={item.spiceLevel} />
                        {item.dietaryTags?.map((tag) => (
                          <Badge key={tag.name}>{tag.name}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 sm:mt-16 rounded-2xl bg-secondary border border-tertiary/10 p-5 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-2">
                Dine In · Garden Patio · Private Catering
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-primary font-normal">
                Reserve a garden table or{" "}
                <span className="italic text-primary">
                  custom banquet menu.
                </span>
              </h3>
            </div>
            <LinkButton
              variant="primary"
              size="lg"
              href="/contact?type=Table%20Reservation#booking-form"
              className="shrink-0 gap-3 group"
            >
              <span>Reserve Your Table</span>
              <ArrowRight className="w-4 h-4 text-secondary transition-transform group-hover:translate-x-1" />
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
