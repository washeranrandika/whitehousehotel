import { prisma } from "@/lib/prisma";
import {
  UtensilsCrossed, Heart, BookOpen, Image, MessageSquare, Star
} from "lucide-react";
import Link from "next/link";

async function getStats() {
  try {
    const [menuItems, categories, blogPosts, packages, gallery, contacts, testimonials, unreadContacts] =
      await Promise.all([
        prisma.menuItem.count(),
        prisma.menuCategory.count(),
        prisma.blogPost.count(),
        prisma.weddingPackage.count(),
        prisma.galleryImage.count(),
        prisma.contactSubmission.count(),
        prisma.testimonial.count(),
        prisma.contactSubmission.count({ where: { isRead: false } }),
      ]);
    return { menuItems, categories, blogPosts, packages, gallery, contacts, testimonials, unreadContacts };
  } catch {
    return { menuItems: 0, categories: 0, blogPosts: 0, packages: 0, gallery: 0, contacts: 0, testimonials: 0, unreadContacts: 0 };
  }
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const statCards = [
    { label: "Menu Items", value: stats.menuItems, icon: UtensilsCrossed, href: "/admin/menu/items", color: "bg-secondary text-tertiary" },
    { label: "Categories", value: stats.categories, icon: UtensilsCrossed, href: "/admin/menu/categories", color: "bg-secondary text-tertiary" },
    { label: "Blog Posts", value: stats.blogPosts, icon: BookOpen, href: "/admin/blog/posts", color: "bg-secondary text-tertiary" },
    { label: "Wedding Packages", value: stats.packages, icon: Heart, href: "/admin/wedding/packages", color: "bg-secondary text-tertiary" },
    { label: "Gallery Images", value: stats.gallery, icon: Image, href: "/admin/gallery", color: "bg-secondary text-tertiary" },
    { label: "Inquiries", value: stats.contacts, icon: MessageSquare, href: "/admin/contacts", color: "bg-secondary text-tertiary", badge: stats.unreadContacts > 0 ? stats.unreadContacts : undefined },
    { label: "Testimonials", value: stats.testimonials, icon: Star, href: "/admin/testimonials", color: "bg-secondary text-tertiary" },
  ];

  const quickActions = [
    { label: "Add Menu Item", href: "/admin/menu/items/new", color: "bg-primary text-secondary" },
    { label: "Add Blog Post", href: "/admin/blog/posts/new", color: "bg-primary text-secondary" },
    { label: "Add Wedding Package", href: "/admin/wedding/packages/new", color: "bg-primary text-secondary" },
    { label: "Upload Gallery Images", href: "/admin/gallery", color: "bg-primary text-secondary" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-primary">Dashboard</h1>
        <p className="text-tertiary mt-1">Welcome back! Here&apos;s an overview of your website content.</p>
      </div>

      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="bg-secondary rounded p-5 shadow-sm border border-tertiary hover:shadow-md transition-all hover:border-tertiary/30 relative group"
            >
              {card.badge !== undefined && (
                <span className="absolute top-3 right-3 bg-red-500 text-secondary text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {card.badge}
                </span>
              )}
              <div className={`w-10 h-10 rounded flex items-center justify-center mb-3 ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-primary">{card.value}</p>
              <p className="text-xs text-tertiary mt-0.5">{card.label}</p>
            </Link>
          );
        })}
      </div>

      
      <div className="bg-secondary rounded p-6 shadow-sm border border-tertiary">
        <h2 className="font-semibold text-primary mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:opacity-90 ${action.color}`}
            >
              {action.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
