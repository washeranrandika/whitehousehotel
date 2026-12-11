"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LookbookItem {
  id: string;
  category: "Architecture & Lawn" | "Grand Ballroom" | "Natural Kitchen";
  label: string;
  caption: string;
  src: string;
}

const categories = [
  "All",
  "Architecture & Lawn",
  "Grand Ballroom",
  "Natural Kitchen",
] as const;

export function GalleryClient({ items }: { items: LookbookItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={cn(
                "px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-all",
                active
                  ? "bg-[#0D171E] text-[#FAF8F5] shadow-sm"
                  : "bg-[#F1ECE3] text-[#4A5560] hover:text-[#0D171E] hover:bg-[#E7E0D3]"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Lookbook Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="text-left group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#0D171E]/10 bg-[#EDE7DC] shadow-[0_6px_28px_rgba(13,23,30,0.04)] focus:outline-none focus:ring-2 focus:ring-[#B89146]"
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081016]/85 via-[#081016]/20 to-transparent flex flex-col justify-end p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <span className="text-[#E5C88D] text-[10px] font-semibold uppercase tracking-[0.22em] block mb-1">
                    {item.category}
                  </span>
                  <span className="font-serif text-2xl text-[#FAF8F5] font-normal leading-tight block">
                    {item.label}
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center shrink-0 group-hover:bg-[#D4B26E] group-hover:text-[#0D171E] transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Full-Screen Lightbox Modal */}
      {currentItem && (
        <div
          className="fixed inset-0 z-50 bg-[#081016]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-colors"
            aria-label="Close lookbook viewer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-[#D4B26E] text-white hover:text-[#0D171E] flex items-center justify-center border border-white/15 transition-colors z-10"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-5xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0D171E]">
              <Image
                src={currentItem.src}
                alt={currentItem.label}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#FAF8F5] px-1">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D4B26E] font-semibold">
                  {currentItem.category}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal">
                  {currentItem.label}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-light">
                  {currentItem.caption}
                </p>
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-white/50 tabular-nums shrink-0">
                {(lightboxIndex ?? 0) + 1} / {filtered.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-[#D4B26E] text-white hover:text-[#0D171E] flex items-center justify-center border border-white/15 transition-colors z-10"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </>
  );
}
