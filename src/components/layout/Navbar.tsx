"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Calendar,
  Utensils,
  Heart,
  Phone,
  Clock,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

const precinctChapters = [
  {
    href: "/menu",
    shortLabel: "Dine",
    title: "Kitchen & Garden Menu",
    subtitle: "200+ natural Halal Sri Lankan & coastal dishes",
    index: "01",
    image: "/images/food/garlic_butter_prawns_1785926162414.png",
    group: "left",
  },
  {
    href: "/wedding",
    shortLabel: "Weddings",
    title: "The 250-Guest Ballroom",
    subtitle: "Botanical & chandelier wedding receptions",
    index: "02",
    image: "/images/IMG_0998.PNG",
    group: "left",
  },
  {
    href: "/services",
    shortLabel: "Stay",
    title: "Boutique Suites & Precinct",
    subtitle: "Sunlit upstairs rooms, catering & private lawns",
    index: "03",
    image: "/images/main-1.PNG",
    group: "left",
  },
  {
    href: "/about",
    shortLabel: "Story",
    title: "Heritage & Stewardship",
    subtitle: "Guided by Mr. Tikiri Kumara since 2009",
    index: "04",
    image: "/images/food/hoppers_1785926180683.png",
    group: "right",
  },
  {
    href: "/gallery",
    shortLabel: "Lookbook",
    title: "Estate Visual Archive",
    subtitle: "Architecture, garden patio & banquet craft",
    index: "05",
    image: "/images/outdoor-patio.jpg",
    group: "right",
  },
  {
    href: "/blog",
    shortLabel: "Journal",
    title: "The White House Journal",
    subtitle: "Culinary dispatches & celebration guides",
    index: "06",
    image: "/images/food/chicken_biryani_1785926200420.png",
    group: "right",
  },
];

const leftWingLinks = precinctChapters.filter((c) => c.group === "left");
const rightWingLinks = precinctChapters.filter((c) => c.group === "right");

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
      
      <div
        className={cn(
          "fixed inset-x-0 z-50 px-3 sm:px-6 transition-all duration-300 pointer-events-none",
          isScrolled ? "top-2.5" : "top-3.5 sm:top-4"
        )}
      >
        <header
          className={cn(
            "pointer-events-auto max-w-7xl mx-auto transition-all duration-300 bg-primary/95 backdrop-blur-2xl border border-secondary/15 shadow-lg",
            isScrolled && !drawerOpen
              ? "rounded-xl px-4 sm:px-6 py-2"
              : "rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3"
          )}
        >
          
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
            
            <div className="flex items-center justify-self-start gap-3.5 xl:gap-5">
              <button
                type="button"
                onClick={toggleDrawer}
                aria-expanded={drawerOpen}
                aria-label="Open visual precinct menu"
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full border px-3 sm:px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-300 shrink-0",
                  drawerOpen
                    ? "bg-secondary border-secondary text-primary"
                    : "bg-secondary/5 hover:bg-secondary/12 border-secondary/20 text-secondary"
                )}
              >
                {drawerOpen ? (
                  <X className="w-3.5 h-3.5" />
                ) : (
                  <span className="flex flex-col gap-[3.5px] w-3.5" aria-hidden="true">
                    <span className="h-[1.5px] w-full bg-secondary rounded-full transition-all group-hover:w-2.5" />
                    <span className="h-[1.5px] w-2.5 bg-secondary/70 rounded-full transition-all group-hover:w-full" />
                  </span>
                )}
                <span className="hidden sm:inline">
                  {drawerOpen ? "Close" : "Explore"}
                </span>
              </button>

              <nav
                className="hidden lg:flex items-center gap-4 xl:gap-6"
                aria-label="Primary experiences"
              >
                {leftWingLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setDrawerOpenPath(null)}
                      className={cn(
                        "relative py-1 text-[11px] uppercase tracking-[0.18em] font-medium whitespace-nowrap transition-colors duration-200 group",
                        active ? "text-secondary" : "text-secondary/70 hover:text-secondary"
                      )}
                    >
                      {link.shortLabel}
                      <span
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 h-px bg-secondary transition-transform duration-300 origin-center",
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            
            <Link
              href="/"
              onClick={() => setDrawerOpenPath(null)}
              aria-label="White House Hotel & Family Restaurant Home"
              className="justify-self-center shrink-0 px-4 sm:px-7 xl:px-9 transition-opacity duration-200 hover:opacity-90"
            >
              <BrandLogo
                light
                centered
                priority
                compact={isScrolled && !drawerOpen}
              />
            </Link>

            
            <div className="flex items-center justify-self-end gap-2.5 sm:gap-3.5 xl:gap-5">
              <nav
                className="hidden xl:flex items-center gap-5"
                aria-label="Editorial chapters"
              >
                {rightWingLinks.map((link) => {
                  const active =
                    pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setDrawerOpenPath(null)}
                      className={cn(
                        "relative py-1 text-[11px] uppercase tracking-[0.18em] font-medium whitespace-nowrap transition-colors duration-200 group",
                        active ? "text-secondary" : "text-secondary/70 hover:text-secondary"
                      )}
                    >
                      {link.shortLabel}
                      <span
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 h-px bg-secondary transition-transform duration-300 origin-center",
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />
                    </Link>
                  );
                })}
              </nav>

              <a
                href="tel:0716009100"
                title="Concierge Desk: 071 600 9100"
                aria-label="Call Concierge Desk 071 600 9100"
                className="hidden md:inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/5 hover:bg-secondary/12 text-secondary px-3 py-2 text-[11px] font-medium tracking-wide whitespace-nowrap transition-colors shrink-0"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden lg:inline xl:hidden">071 600 9100</span>
              </a>

              <Link
                href="/contact#booking-form"
                onClick={() => setDrawerOpenPath(null)}
                className="inline-flex items-center gap-1.5 sm:gap-2 bg-secondary text-primary hover:bg-tertiary hover:text-secondary text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] px-3.5 sm:px-5 py-2.5 rounded-full whitespace-nowrap shadow-lg transition-all duration-300 shrink-0 group"
              >
                <span>Reserve</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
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
                <div className="pt-6 mt-4 border-t border-secondary/15 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-3 max-h-[78vh] overflow-y-auto no-scrollbar">
                  
                  <div className="lg:col-span-7 space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-secondary/55 font-semibold mb-3">
                      The Precinct Directory
                    </p>
                    <div className="divide-y divide-secondary/10">
                      {[
                        ...precinctChapters,
                        {
                          href: "/contact",
                          shortLabel: "Contact",
                          title: "Reservations & Private Desk",
                          subtitle: "Table bookings, ballroom tours & suite enquiries",
                          index: "07",
                          image: "/images/main-1.PNG",
                          group: "right",
                        },
                      ].map((chapter) => {
                        const active = pathname === chapter.href;
                        return (
                          <Link
                            key={chapter.href}
                            href={chapter.href}
                            onMouseEnter={() => setHoveredChapter(chapter)}
                            onClick={() => setDrawerOpenPath(null)}
                            className="group py-3 flex items-center justify-between gap-4 transition-colors"
                          >
                            <div className="flex items-baseline gap-4 min-w-0">
                              <span className="text-[10.5px] font-semibold tracking-[0.2em] text-secondary/45 tabular-nums shrink-0">
                                {chapter.index}
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={cn(
                                    "font-serif text-2xl sm:text-3xl leading-tight transition-colors truncate",
                                    active
                                      ? "italic text-secondary"
                                      : "text-secondary/85 group-hover:text-secondary"
                                  )}
                                >
                                  {chapter.title}
                                </p>
                                <p className="text-xs text-secondary/50 font-light truncate hidden sm:block">
                                  {chapter.subtitle}
                                </p>
                              </div>
                            </div>
                            <span className="w-8 h-8 rounded-full border border-secondary/15 flex items-center justify-center text-secondary/60 group-hover:border-secondary group-hover:bg-secondary group-hover:text-primary transition-all shrink-0">
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  
                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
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
                            sizes="440px"
                            className="object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent p-4 flex flex-col justify-end">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-secondary/70 font-semibold">
                          Chapter {hoveredChapter.index} · Preview
                        </span>
                        <p className="font-serif italic text-xl text-secondary">
                          {hoveredChapter.title}
                        </p>
                      </div>
                    </div>

                    
                    <div className="rounded-xl bg-secondary/5 border border-secondary/10 p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.18em] text-secondary/85 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          100% Halal &amp; Natural
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-secondary/65">
                          <Clock className="w-3.5 h-3.5" />
                          6 AM – 11 PM
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <a
                          href="tel:0716009100"
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-secondary/20 hover:border-secondary py-2.5 px-3 text-[11px] uppercase tracking-[0.15em] font-semibold text-secondary transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>071 600 9100</span>
                        </a>
                        <Link
                          href="/wedding"
                          onClick={() => setDrawerOpenPath(null)}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-primary hover:bg-tertiary/10 py-2.5 px-3 text-[11px] uppercase tracking-[0.15em] font-semibold transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>250-Pax Hall</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      
      <div className="md:hidden fixed bottom-3 inset-x-4 z-40">
        <div className="bg-primary/95 backdrop-blur-xl border border-secondary/20 rounded-full shadow-2xl grid grid-cols-3 divide-x divide-secondary/10 overflow-hidden">
          <Link
            href="/menu"
            className="flex items-center justify-center gap-1.5 py-3 text-[11px] font-medium text-secondary/90 hover:text-secondary"
          >
            <Utensils className="w-3.5 h-3.5 text-secondary/75" />
            <span>Dine</span>
          </Link>
          <Link
            href="/wedding"
            className="flex items-center justify-center gap-1.5 py-3 text-[11px] font-medium text-secondary/90 hover:text-secondary"
          >
            <Heart className="w-3.5 h-3.5 text-secondary/75" />
            <span>Weddings</span>
          </Link>
          <Link
            href="/contact#booking-form"
            className="flex items-center justify-center gap-1.5 py-3 text-[11px] font-semibold bg-secondary text-primary hover:bg-tertiary hover:text-secondary transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reserve</span>
          </Link>
        </div>
      </div>
    </>
  );
}
