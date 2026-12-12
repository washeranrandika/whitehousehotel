import type { Metadata } from "next";
import Image from "next/image";
import { BlogClient } from "./BlogClient";
import { JOURNAL_POSTS } from "./posts-data";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "The Journal",
  description:
    "Culinary dispatches, 250-guest Sri Lankan wedding planning guides, and natural Halal kitchen notes from White House Hotel & Family Restaurant.",
  openGraph: {
    url: "/blog",
    title: "The White House Journal | Stories & Kitchen Notes",
    description:
      "Culinary stories, 250-guest wedding choreography guides, and natural Halal spice notes from White House Hotel.",
    images: [
      {
        url: "/images/food/chicken_biryani_1785926200420.png",
        width: 1024,
        height: 1024,
        alt: "The White House Journal - Culinary & Event Dispatches",
      },
    ],
  },
};

export default function BlogPage() {
  return (
    <>
      <section className="relative bg-primary text-secondary pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 overflow-hidden border-b border-secondary/20">
        <Image
          src="/images/food/chicken_biryani_1785926200420.png"
          alt="The White House Journal - Culinary & Event Stories"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/55" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <p className="text-secondary uppercase tracking-[0.28em] text-[11px] font-semibold">
            Stories · Recipes · Event Choreography
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            The White House{" "}
            <span className="italic text-secondary">Journal.</span>
          </h1>
          <p className="text-secondary/75 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Notes from our Halal kitchen, 250-guest ballroom directors, and
            hospitality stewards.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <BlogClient posts={JOURNAL_POSTS} />
        </div>
      </section>
    </>
  );
}
