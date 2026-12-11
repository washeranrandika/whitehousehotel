"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  UtensilsCrossed,
  Heart,
  BookOpen,
  Image,
  Briefcase,
  MessageSquare,
  LogOut,
  ChevronRight,
  Users,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";

const navGroups = [
  {
    label: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/menu/categories", label: "Menu Categories", icon: UtensilsCrossed },
      { href: "/admin/menu/items", label: "Menu Items", icon: UtensilsCrossed },
      { href: "/admin/wedding/packages", label: "Wedding Packages", icon: Heart },
      { href: "/admin/blog/posts", label: "Blog Posts", icon: BookOpen },
      { href: "/admin/gallery", label: "Gallery", icon: Image },
      { href: "/admin/services", label: "Services", icon: Briefcase },
      { href: "/admin/testimonials", label: "Testimonials", icon: Users },
    ],
  },
  {
    label: "Inquiries",
    items: [
      { href: "/admin/contacts", label: "Contact Messages", icon: MessageSquare },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-gray-100 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <Link href="/admin" className="flex flex-col items-start gap-2">
          <BrandLogo size="sm" />
          <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 font-semibold">
            Admin Panel
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-6">
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {group.label}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = ("exact" in item && item.exact)
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn("admin-nav-link", isActive && "active")}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-50" />}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-gray-100 space-y-1">
        <Link href="/" className="admin-nav-link">
          <Settings className="w-4 h-4" />
          View Website
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="admin-nav-link w-full text-left text-red-500 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
