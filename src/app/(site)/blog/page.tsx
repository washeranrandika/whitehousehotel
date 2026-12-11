import type { Metadata } from "next";
import Image from "next/image";
import { JOURNAL_POSTS } from "./posts-data";
import { BlogClient } from "./BlogClient";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Culinary dispatches, Sri Lankan wedding planning guides, and kitchen notes from White House Hotel & Restaurant.",
};

export default function BlogPage() {
  return (
    <>
      {/* Editorial Journal Hero */}
      <section className="relative bg-[#0D171E] text-[#FAF8F5] pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden border-b border-[#C5A059]/20">
        <Image
          src="/images/food/chicken_biryani_1785926200420.png"
          alt="The White House Journal — Culinary & Event Stories"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D171E] via-[#0D171E]/80 to-[#0D171E]/55" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-5">
          <p className="text-[#D4B26E] uppercase tracking-[0.28em] text-[11px] font-semibold">
            Stories · Recipes · Event Choreography
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#FAF8F5] leading-[0.98] tracking-[-0.015em]">
            The White House{" "}
            <span className="italic text-[#E5C88D]">Journal.</span>
          </h1>
          <p className="text-[#FAF8F5]/75 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Notes from our Halal kitchen, 500-guest ballroom directors, and hospitality
            stewards.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <BlogClient posts={JOURNAL_POSTS} />
        </div>
      </section>
    </>
  );
}
