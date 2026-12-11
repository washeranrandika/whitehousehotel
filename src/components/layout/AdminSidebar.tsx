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
import { Button } from "@/components/ui/Button";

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
    <aside className="w-64 shrink-0 bg-secondary border-r border-tertiary min-h-screen flex flex-col">
      
      <div className="px-6 py-5 border-b border-tertiary">
        <Link href="/admin" className="flex flex-col items-start gap-2">
          <BrandLogo size="sm" />
          <span className="text-[10px] uppercase tracking-[0.22em] text-tertiary font-semibold">
            Admin Panel
          </span>
        </Link>
      </div>

      
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-6">
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-tertiary">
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

      
      <div className="px-3 py-4 border-t border-tertiary space-y-1">
        <Link href="/" className="admin-nav-link">
          <Settings className="w-4 h-4" />
          View Website
        </Link>
        <Button
          type="button"
          variant="danger"
          size="md"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full justify-start rounded-lg px-4 py-2 text-left normal-case tracking-normal"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
