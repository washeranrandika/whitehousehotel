"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "@/components/ui/SmartImage";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LinkButton } from "@/components/ui/LinkButton";
import { Button } from "@/components/ui/Button";
import {
  X,
  Calendar,
  Utensils,
  MessageCircle,
  Phone,
  Clock,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";
import { CALL_HREF, WHATSAPP_URL } from "@/lib/seo";

const precinctChapters = [
  {
    href: "/menu",
    shortLabel: "Menu",
    title: "Kitchen & Garden Menu",
    subtitle: "200+ natural Halal Sri Lankan & coastal dishes",
    index: "01",
    image: "/images/hero/kitchen.jpg",
  },
  {
    href: "/wedding",
    shortLabel: "Weddings",
    title: "The 250-Guest Ballroom",
    subtitle: "Botanical & chandelier wedding receptions",
    index: "02",
    image: "/images/hero/ballroom.jpg",
  },
  {
    href: "/services",
    shortLabel: "Stay",
    title: "Boutique Suites & Precinct",
    subtitle: "Sunlit upstairs rooms, catering & private lawns",
    index: "03",
    image: "/images/hero/mansion.jpg",
  },
  {
    href: "/about",
    shortLabel: "About",
    title: "Heritage & Stewardship",
    subtitle: "Guided by Mr. Tikiri Kumara since 2009",
    index: "04",
    image: "/images/food/hoppers_1785926180683.png",
  },
  {
    href: "/gallery",
    shortLabel: "Gallery",
    title: "Estate Visual Archive",
    subtitle: "Architecture, garden patio & banquet craft",
    index: "05",
    image: "/images/hero/garden.jpg",
  },
  {
    href: "/blog",
    shortLabel: "Journal",
    title: "The White House Journal",
    subtitle: "Culinary dispatches & celebration guides",
    index: "06",
    image: "/images/food/chicken_biryani_1785926200420.png",
  },
];

const drawerChapters = [
  ...precinctChapters,
  {
    href: "/contact",
    shortLabel: "Contact",
    title: "Reservations & Private Desk",
    subtitle: "Table bookings, ballroom tours & suite enquiries",
    index: "07",
    image: "/images/hero/mansion.jpg",
  },
];


export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpenPath, setDrawerOpenPath] = useState<string | null>(null);
  const [hoveredChapter, setHoveredChapter] = useState(precinctChapters[0]);
  const pathname = usePathname();
  const drawerOpen = drawerOpenPath === pathname;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const toggleDrawer = () =>
    setDrawerOpenPath((prev) => (prev === pathname ? null : pathname));

  return (
    <>
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpenPath(null)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-primary/25 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <div
        className={cn(
          "fixed inset-x-0 z-50 px-2.5 sm:px-6 transition-all duration-300 pointer-events-none",
          isScrolled ? "top-2 sm:top-2.5" : "top-2.5 sm:top-4"
        )}
      >
        <header
          className={cn(
            "pointer-events-auto max-w-7xl mx-auto transition-all duration-300 bg-secondary/80 backdrop-blur-2xl border border-tertiary/10 shadow-[0_10px_40px_-20px_rgb(var(--color-primary)/0.35)]",
            isScrolled && !drawerOpen
              ? "rounded-xl px-3 sm:px-6 py-1.5 sm:py-2"
              : "rounded-2xl px-3 sm:px-6 py-2 sm:py-3 short:py-2"
          )}
        >
          
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            <Link
              href="/"
              onClick={() => setDrawerOpenPath(null)}
              aria-label="White House Hotel & Family Restaurant Home"
              className="shrink-0 transition-opacity duration-200 hover:opacity-90"
            >
              <BrandLogo priority compact={isScrolled && !drawerOpen} />
            </Link>

            <nav
              className="hidden lg:flex items-center gap-5 xl:gap-7"
              aria-label="Primary"
            >
              {precinctChapters.map((link) => {
                const active =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpenPath(null)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1 text-xs uppercase tracking-[0.18em] font-medium whitespace-nowrap transition-colors duration-200 group",
                      active ? "text-primary" : "text-primary/70 hover:text-primary"
                    )}
                  >
                    {link.shortLabel}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-px bg-primary transition-transform duration-300 origin-center",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <LinkButton
                variant="outline"
                size="sm"
                href="tel:0716009100"
                title="Reservations: 071 600 9100"
                aria-label="Call reservations 071 600 9100"
                className="hidden md:inline-flex gap-2 px-3 py-2 text-xs font-medium normal-case tracking-wide whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden xl:inline">071 600 9100</span>
              </LinkButton>

              <LinkButton
                variant="primary"
                size="sm"
                href="/contact#booking-form"
                onClick={() => setDrawerOpenPath(null)}
                className="hidden md:inline-flex gap-2 text-xs px-5 py-2.5 whitespace-nowrap group"
              >
                <span>Book</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </LinkButton>

              <Button
                type="button"
                variant={drawerOpen ? "primary" : "outline"}
                size="sm"
                onClick={toggleDrawer}
                aria-expanded={drawerOpen}
                aria-label={drawerOpen ? "Close menu" : "Open menu"}
                className="group gap-2 rounded-none px-3 py-2 text-xs whitespace-nowrap"
              >
                {drawerOpen ? (
                  <X className="w-3.5 h-3.5" />
                ) : (
                  <span className="flex flex-col gap-[3.5px] w-3.5" aria-hidden="true">
                    <span className="h-[1.5px] w-full rounded-full bg-primary group-hover:bg-secondary transition-colors" />
                    <span className="h-[1.5px] w-2.5 rounded-full bg-primary/70 group-hover:bg-secondary transition-all group-hover:w-full" />
                  </span>
                )}
                <span className="lg:hidden">
                  {drawerOpen ? "Close" : "Explore"}
                </span>
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {drawerOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  data-lenis-prevent
                  className="pt-4 sm:pt-5 mt-3 sm:mt-4 border-t border-primary/15 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 pb-3 max-h-[calc(100svh-5.75rem)] overflow-y-auto overscroll-contain"
                >
                  <div className="lg:col-span-8">
                    <p className="text-xs uppercase tracking-[0.28em] text-primary/75 font-semibold mb-3">
                      Explore the hotel
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 border-t border-primary/10">
                      {drawerChapters.map((chapter, idx) => {
                        const active =
                          pathname === chapter.href ||
                          pathname.startsWith(`${chapter.href}/`);
                        const isFullSpan = idx === drawerChapters.length - 1;
                        return (
                          <Link
                            key={chapter.href}
                            href={chapter.href}
                            onMouseEnter={() => setHoveredChapter(chapter)}
                            onFocus={() => setHoveredChapter(chapter)}
                            onClick={() => setDrawerOpenPath(null)}
                            className={cn(
                              "group py-2.5 sm:py-3 border-b border-primary/10 flex items-center justify-between gap-3 transition-colors",
                              isFullSpan && "md:col-span-2"
                            )}
                          >
                            <div className="flex items-baseline gap-3 min-w-0">
                              <span className="text-xs font-semibold tracking-[0.2em] text-primary/75 tabular-nums shrink-0">
                                {chapter.index}
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={cn(
                                    "font-serif text-xl sm:text-2xl leading-snug transition-colors truncate",
                                    active
                                      ? "italic text-primary"
                                      : "text-primary/85 group-hover:text-primary"
                                  )}
                                >
                                  {chapter.title}
                                </p>
                                <p className="text-xs text-primary/70 font-normal truncate hidden sm:block mt-0.5">
                                  {chapter.subtitle}
                                </p>
                              </div>
                            </div>
                            <span className="w-8 h-8 rounded-none border border-primary/15 flex items-center justify-center text-primary/75 group-hover:border-primary group-hover:bg-primary group-hover:text-secondary transition-all shrink-0">
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                    <div className="hidden lg:block relative aspect-[16/10] rounded-xl overflow-hidden border border-secondary/15 bg-primary">
                      <AnimatePresence mode="sync">
                        <motion.div
                          key={hoveredChapter.href}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={hoveredChapter.image}
                            alt={hoveredChapter.title}
                            fill
                            sizes="400px"
                            className="object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-4 flex flex-col justify-end">
                        <span className="text-xs uppercase tracking-[0.22em] text-secondary/70 font-semibold">
                          Chapter {hoveredChapter.index} · Preview
                        </span>
                        <p className="font-serif italic text-xl text-secondary">
                          {hoveredChapter.title}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-primary/5 border border-primary/10 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-primary/85 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          100% Halal &amp; Natural
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-primary/75">
                          <Clock className="w-3.5 h-3.5" />
                          6 AM – 11 PM
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <LinkButton
                          variant="outline"
                          size="sm"
                          href="tel:0716009100"
                          className="gap-2 py-2.5 px-3 text-xs whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span className="sm:hidden">Call us</span>
                          <span className="hidden sm:inline">071 600 9100</span>
                        </LinkButton>
                        <LinkButton
                          variant="primary"
                          size="sm"
                          href="/wedding"
                          onClick={() => setDrawerOpenPath(null)}
                          className="gap-2 py-2.5 px-3 text-xs whitespace-nowrap"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span className="sm:hidden">Weddings</span>
                          <span className="hidden sm:inline">250-Pax Hall</span>
                        </LinkButton>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      
      {/* Phone tab bar: the four things guests do most */}
      <nav
        aria-label="Quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-primary/95 backdrop-blur-xl border-t border-secondary/15 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4">
          {[
            { href: "/menu", label: "Menu", icon: Utensils },
            { href: CALL_HREF, label: "Call", icon: Phone },
            { href: WHATSAPP_URL, label: "WhatsApp", icon: MessageCircle, external: true },
          ].map(({ href, label, icon: Icon, external }) => {
            const active = href === pathname;
            const cls = cn(
              "flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium transition-colors",
              active ? "text-secondary" : "text-secondary/75 hover:text-secondary"
            );
            const inner = (
              <>
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span>{label}</span>
              </>
            );
            return href.startsWith("/") ? (
              <Link key={label} href={href} className={cls} aria-current={active ? "page" : undefined}>
                {inner}
              </Link>
            ) : (
              <a
                key={label}
                href={href}
                className={cls}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {inner}
              </a>
            );
          })}
          <Link
            href="/contact#booking-form"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold bg-secondary text-primary"
          >
            <Calendar className="w-5 h-5" aria-hidden="true" />
            <span>Book</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
