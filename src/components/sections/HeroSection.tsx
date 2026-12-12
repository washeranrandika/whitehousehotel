"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Heart,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
import heroMansion from "../../../public/images/hero/mansion.jpg";
import heroGarden from "../../../public/images/hero/garden.jpg";
import heroBallroom from "../../../public/images/hero/ballroom.jpg";
import heroKitchen from "../../../public/images/hero/kitchen.jpg";

interface HeroScene {
  id: string;
  index: string;
  label: string;
  caption: string;
  src: StaticImageData;
  alt: string;
  objectPosition: string;
}

const heroScenes: HeroScene[] = [
  {
    id: "mansion",
    index: "01",
    label: "The White House",
    caption:
      "Sunlit white colonnades, pergola terraces & private courtyard grounds",
    src: heroMansion,
    alt: "White House Hotel & Wedding Hall sunlit white architectural facade",
    objectPosition: "object-[52%_45%] sm:object-center",
  },
  {
    id: "garden",
    index: "02",
    label: "Garden Lawn",
    caption:
      "Unhurried al fresco dining beneath bougainvillea & crimson parasols",
    src: heroGarden,
    alt: "Al fresco garden lawn dining at White House Hotel",
    objectPosition: "object-[50%_55%] sm:object-center",
  },
  {
    id: "ballroom",
    index: "03",
    label: "Grand Ballroom",
    caption:
      "Biophilic botanical walls, marble floors & receptions up to 250 guests",
    src: heroBallroom,
    alt: "White House Grand Celebration & Wedding Ballroom",
    objectPosition: "object-center",
  },
  {
    id: "kitchen",
    index: "04",
    label: "Natural Kitchen",
    caption:
      "200+ Sri Lankan & coastal dishes cooked fresh - 100% Halal, zero additives",
    src: heroKitchen,
    alt: "Cast-iron Garlic Butter Prawns from the White House Kitchen",
    objectPosition: "object-[66%_52%] sm:object-center",
  },
];

type ExperienceKey = "dining" | "wedding" | "stay";

const experienceConfig: Record<
  ExperienceKey,
  {
    label: string;
    eventType: string;
    icon: typeof Utensils;
    guestOptions: string[];
    ctaLabel: string;
    secondaryHref: string;
    secondaryLabel: string;
  }
> = {
  dining: {
    label: "Table Dining",
    eventType: "Table Reservation",
    icon: Utensils,
    guestOptions: [
      "2 Guests · Intimate Table",
      "4 Guests · Family Table",
      "6–8 Guests · Garden Patio",
      "10+ Guests · Private Dining",
    ],
    ctaLabel: "Reserve a Table",
    secondaryHref: "/menu",
    secondaryLabel: "Browse 200+ Dishes",
  },
  wedding: {
    label: "Weddings & Events",
    eventType: "Wedding",
    icon: Heart,
    guestOptions: [
      "Up to 100 Guests · Pearl Tier",
      "100–200 Guests · Diamond Tier",
      "200–250 Guests · Royal Ballroom",
      "Corporate Gala / Milestone Event",
    ],
    ctaLabel: "Book Venue Tour",
    secondaryHref: "/wedding",
    secondaryLabel: "View Wedding Packages",
  },
  stay: {
    label: "Boutique Stay",
    eventType: "Boutique Suite Stay",
    icon: BedDouble,
    guestOptions: [
      "1 Deluxe Room · 2 Adults",
      "1 Boutique Suite · Family",
      "2+ Suites · Group Stay",
      "Bridal & Wedding Party Block",
    ],
    ctaLabel: "Enquire Suite Stay",
    secondaryHref: "/services#hotel",
    secondaryLabel: "Explore Suites",
  },
};

export function HeroSection() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [experience, setExperience] = useState<ExperienceKey>("dining");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(experienceConfig.dining.guestOptions[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroScenes.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleExperienceChange = (next: ExperienceKey) => {
    setExperience(next);
    setGuests(experienceConfig[next].guestOptions[0]);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cfg = experienceConfig[experience];
    const params = new URLSearchParams({
      type: cfg.eventType,
      guests,
    });
    if (date) params.set("date", date);
    router.push(`/contact?${params.toString()}#booking-form`);
  };

  const activeScene = heroScenes[activeIndex];
  const currentConfig = experienceConfig[experience];

  return (
    <section className="relative bg-primary text-secondary">
      
      <div className="relative min-h-[82svh] sm:min-h-[88svh] lg:min-h-[92svh] flex flex-col justify-end overflow-hidden pt-24 sm:pt-36 lg:pt-44 pb-8 sm:pb-14 lg:pb-32">
        
        {heroScenes.map((scene, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.div
              key={scene.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.015,
              }}
              transition={{
                opacity: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
              }}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 will-change-[opacity,transform]",
                isActive ? "z-[1]" : "z-0 pointer-events-none",
              )}
            >
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                sizes="100vw"
                quality={95}
                placeholder="blur"
                preload={idx === 0}
                loading={idx === 0 ? undefined : "eager"}
                className={cn("object-cover", scene.objectPosition)}
              />
            </motion.div>
          );
        })}

        
        <div
          className="absolute inset-0 z-[2] bg-gradient-to-r from-primary/50 via-primary/25 to-primary/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-[2] bg-gradient-to-t from-primary via-primary/30 to-transparent"
          aria-hidden="true"
        />

        
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-end">
            
            <div className="lg:col-span-8 space-y-4 sm:space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3 px-2 sm:px-4 py-1 sm:py-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium text-secondary/95">
                  Est. 2009 · Walasmulla · 100% Natural &amp; Halal Certified
                </span>
              </div>

              <h1
                className="font-serif font-normal text-secondary leading-[1.04] tracking-[-0.015em]"
                style={{ fontSize: "clamp(2.75rem, 5vw, 4.9rem)" }}
              >
                Where Sunlit Architecture
                <span className="block mt-1">
                  Meets{" "}
                  <span className="italic font-normal text-secondary">
                    Table, Stay &amp; Celebration.
                  </span>
                </span>
              </h1>

              <p className="text-secondary/80 text-base sm:text-lg max-w-xl leading-relaxed font-light">
                A tranquil Sri Lankan hospitality estate guided by Mr. Tikiri
                Kumara - uniting over 200 additive-free dishes, open-air garden
                dining, restful boutique suites, and a 250-guest grand ballroom.
              </p>

              
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 pt-0.5 sm:pt-1">
                <LinkButton
                  variant="outlineInverse"
                  size="md"
                  href={currentConfig.secondaryHref}
                  className="gap-2 group"
                >
                  <span>{currentConfig.secondaryLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </LinkButton>
                <span className="text-secondary/25 hidden sm:inline">|</span>
                <span className="text-xs text-secondary/70 tracking-wide">
                  Open Daily · 6:00 AM – 11:00 PM
                </span>
              </div>
            </div>

            
            <div className="lg:col-span-4 lg:pb-1">
              <div className="bg-primary/65 backdrop-blur-md border border-secondary/15 rounded-xl p-4 sm:p-5 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.22em] text-secondary">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Estate Lookbook
                  </span>
                  <span className="tabular-nums text-secondary/65">
                    {activeScene.index} / 04
                  </span>
                </div>

                <p className="font-serif italic text-xl text-secondary/95 leading-snug min-h-[3.25rem]">
                  &ldquo;{activeScene.caption}&rdquo;
                </p>

                <div className="grid grid-cols-4 gap-2 pt-1">
                  {heroScenes.map((scene, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="text-left group focus:outline-none"
                      >
                        <div className="h-0.5 w-full bg-secondary/20 overflow-hidden rounded-full mb-2">
                          <div
                            className={cn(
                              "h-full bg-secondary transition-all duration-500",
                              active ? "w-full" : "w-0 group-hover:w-1/2",
                            )}
                          />
                        </div>
                        <span
                          className={cn(
                            "block text-[10px] uppercase tracking-[0.14em] truncate transition-colors",
                            active
                              ? "text-secondary font-semibold"
                              : "text-secondary/50 group-hover:text-secondary/80",
                          )}
                        >
                          {scene.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="relative z-20 bg-secondary text-primary px-4 sm:px-6 pt-4 sm:pt-0 pb-6 sm:pb-8 lg:pb-0">
        <div className="max-w-7xl mx-auto lg:-mt-16">
          <form
            onSubmit={handleBookingSubmit}
            className="bg-secondary rounded-2xl shadow-lg border border-tertiary/10 overflow-hidden"
          >
            
            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-secondary border-b border-tertiary/8">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {(Object.keys(experienceConfig) as ExperienceKey[]).map(
                  (key) => {
                    const item = experienceConfig[key];
                    const Icon = item.icon;
                    const isSelected = experience === key;
                    return (
                      <Button
                        key={key}
                        type="button"
                        variant={isSelected ? "primary" : "ghost"}
                        size="sm"
                        onClick={() => handleExperienceChange(key)}
                        className="gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 normal-case tracking-[0.06em]"
                      >
                        <Icon
                          className={cn(
                            "w-3.5 h-3.5",
                            isSelected ? "text-secondary" : "text-primary",
                          )}
                        />
                        <span>{item.label}</span>
                      </Button>
                    );
                  },
                )}
              </div>

              <p className="hidden md:block text-[11px] uppercase tracking-[0.2em] text-primary font-semibold">
                Direct Concierge Desk · Instant Priority Response
              </p>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-primary/8 items-center">
              
              <div className="md:col-span-4 px-4 sm:px-6 py-3 sm:py-4">
                <label
                  htmlFor="hero-booking-date"
                  className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-primary font-semibold mb-1"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Preferred Date</span>
                </label>
                <input
                  id="hero-booking-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-primary focus:outline-none cursor-pointer"
                />
              </div>

              
              <div className="md:col-span-5 px-4 sm:px-6 py-3 sm:py-4">
                <label
                  htmlFor="hero-booking-guests"
                  className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-primary font-semibold mb-1"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Party Size &amp; Setting</span>
                </label>
                <select
                  id="hero-booking-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-primary focus:outline-none cursor-pointer"
                >
                  {currentConfig.guestOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              
              <div className="md:col-span-3 p-3.5 sm:p-4 sm:px-5">
                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="w-full rounded-xl px-6 group"
                >
                  <span>{currentConfig.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
