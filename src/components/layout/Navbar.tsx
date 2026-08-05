"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Clock, MapPin, Calendar, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/menu", label: "Our Menu" },
  { href: "/wedding", label: "Wedding Hall" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#0A1F38] text-white text-xs py-2.5 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Open Daily: 6:00 AM – 11:00 PM</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-400">
              <MapPin className="w-3.5 h-3.5 text-[#E5A800]" />
              <span>White House Hotel, Sri Lanka</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#E5A800] text-[11px] uppercase tracking-wider font-semibold">
              ★ ★ ★ ★ ★ 5-Star Hospitality
            </span>
            <a
              href="tel:+94XXXXXXXXX"
              className="flex items-center gap-1.5 text-white font-medium hover:text-[#E5A800] transition-colors bg-white/10 px-3 py-1 rounded-full border border-white/15"
            >
              <Phone className="w-3 h-3 text-[#E5A800]" />
              <span>+94 XX XXX XXXX</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating Glass Header */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300 py-3 px-4 md:px-8",
          isScrolled ? "bg-white/90 backdrop-blur-xl shadow-2xl border-b border-gray-100" : "bg-white/95 backdrop-blur-md"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center group py-0.5">
            <img
              src="/logo.png"
              alt="White House Hotel & Restaurant Logo"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0A1F38]/5 p-1.5 rounded-full border border-[#0A1F38]/10 backdrop-blur-md">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 relative",
                    active
                      ? "bg-[#0056B3] text-white shadow-md"
                      : "text-[#0A1F38] hover:text-[#0056B3] hover:bg-white/80"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-[#E5A800] via-[#FFD034] to-[#E5A800] hover:brightness-110 text-[#0A1F38] text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-200 shadow-gold hover:scale-105"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reserve Table</span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-[#0A1F38]/5 border border-[#0A1F38]/10 text-[#0A1F38] hover:bg-[#0A1F38]/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 rounded-3xl bg-[#0A1F38] text-white shadow-2xl border border-white/10 p-6">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between",
                    pathname === link.href
                      ? "bg-[#0056B3] text-white"
                      : "text-gray-200 hover:bg-white/10"
                  )}
                >
                  <span>{link.label}</span>
                  {pathname === link.href && <span className="w-2 h-2 rounded-full bg-[#E5A800]" />}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-4 text-center bg-gradient-to-r from-[#E5A800] to-[#FFD034] text-[#0A1F38] font-bold text-sm uppercase tracking-wider px-6 py-4 rounded-xl shadow-gold"
              >
                Reserve a Table
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
