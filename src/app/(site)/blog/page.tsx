import type { Metadata } from "next";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Discover recipes, wedding tips, dining guides, and stories from White House Hotel & Restaurant.",
};

const blogPosts = [
  { id: "1", title: "The Art of Sri Lankan Wedding Cuisine", excerpt: "Discover the rich traditions and flavours behind the elaborate feast that graces every Sri Lankan wedding table.", category: "Culture", publishedAt: new Date("2025-12-15"), slug: "sri-lankan-wedding-cuisine", isFeatured: true, coverImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" },
  { id: "2", title: "Planning the Perfect Wedding Hall: A Complete Guide", excerpt: "From seating arrangements to lighting design, our expert team shares the insider secrets to an unforgettable venue setup.", category: "Wedding Tips", publishedAt: new Date("2025-12-01"), slug: "planning-perfect-wedding-hall", isFeatured: false, coverImage: "/images/buffet-hall.jpg" },
  { id: "3", title: "Top 10 Seafood Dishes You Must Try at White House", excerpt: "Our executive chef highlights the most celebrated seafood creations that have made us the talk of the city.", category: "Food & Dining", publishedAt: new Date("2025-11-20"), slug: "top-10-seafood-dishes", isFeatured: false, coverImage: "https://images.unsplash.com/photo-1553240799-36bbf332a5c3?auto=format&fit=crop&w=800&q=80" },
  { id: "4", title: "A Guide to Celebrating Milestone Anniversaries", excerpt: "From intimate private dinners to grand ballroom receptions, learn how to craft the perfect anniversary celebration.", category: "Events", publishedAt: new Date("2025-11-05"), slug: "celebrating-milestone-anniversaries", isFeatured: false, coverImage: "/images/outdoor-patio.jpg" },
  { id: "5", title: "The Secret Behind Our Award-Winning Biryani", excerpt: "Executive Chef Suresh reveals the techniques and traditions behind our legendary wedding biryani recipe.", category: "Food & Dining", publishedAt: new Date("2025-10-18"), slug: "award-winning-biryani-secret", isFeatured: false, coverImage: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80" },
  { id: "6", title: "Corporate Event Planning: Making Every Detail Count", excerpt: "How White House Hotel transforms corporate dinners and conferences into memorable professional experiences.", category: "Events", publishedAt: new Date("2025-10-02"), slug: "corporate-event-planning-guide", isFeatured: false, coverImage: "/images/interior-dining.jpg" },
];

const categories = ["All", "Culture", "Wedding Tips", "Food & Dining", "Events"];
const featured = blogPosts.find((p) => p.isFeatured);
const rest = blogPosts.filter((p) => !p.isFeatured);

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F2942] via-[#1E3A8A] to-[#0A192F] py-28 text-center">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Stories & Insights</p>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-4">Our Blog</h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto">
          Recipes, wedding tips, dining guides, and stories from our world
        </p>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Featured Post */}
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="group block mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-luxury-lg border border-gray-100">
                <div className="aspect-video lg:aspect-auto bg-stone-100 lg:min-h-[380px] img-zoom relative overflow-hidden">
                  <img src={featured.coverImage} alt={featured.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-10 bg-cream flex flex-col justify-center">
                  <span className="inline-block bg-gold/10 text-gold text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full w-fit mb-4">
                    Featured · {featured.category}
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-charcoal mb-4 group-hover:text-gold transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{featured.excerpt}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar className="w-4 h-4" />
                    {formatDate(featured.publishedAt)}
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Other Posts */}
          <SectionHeader eyebrow="Latest Articles" title="Recent Posts" align="left" className="mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-luxury"
              >
                <div className="aspect-[16/9] bg-stone-100 img-zoom relative overflow-hidden">
                  <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
