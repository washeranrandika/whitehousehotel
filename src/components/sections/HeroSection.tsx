"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Heart,
  ShieldCheck,
  Users,
  Utensils,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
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

const heroStats = [
  { value: "2009", label: "Family-run since" },
  { value: "200+", label: "Halal dishes" },
  { value: "250", label: "Wedding guests" },
];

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
    <section className="relative bg-secondary text-primary overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] w-[46rem] h-[46rem] rounded-full bg-sand blur-3xl opacity-80"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 lg:pt-36 short:pt-28 pb-8 sm:pb-12 short:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 short:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <span className="inline-flex items-center gap-2 rounded-none bg-sand border border-tertiary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Open daily · 6 AM – 11 PM · Walasmulla
            </span>

            <h1
              className="font-serif font-normal text-primary leading-[1.02] tracking-[-0.02em] mt-5 short:mt-4 text-[clamp(2.75rem,5.4vw,5.25rem)] short:text-[clamp(2.5rem,4.2vw,3.75rem)]"
            >
              Dine, stay &amp;{" "}
              <span className="italic text-accent">celebrate</span> at the
              White House.
            </h1>

            <p className="text-tertiary text-base sm:text-lg short:text-base leading-relaxed mt-5 short:mt-4 max-w-md">
              A family-run Sri Lankan estate with 200+ natural Halal dishes,
              garden dining, calm boutique suites and a 250-guest ballroom.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7 short:mt-5">
              <LinkButton
                variant="primary"
                size="lg"
                href="/contact#booking-form"
                className="gap-2 group"
              >
                <span>Book a table</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </LinkButton>
              <LinkButton variant="outline" size="lg" href="/menu">
                View menu
              </LinkButton>
            </div>

            <dl className="grid grid-cols-3 gap-4 mt-9 pt-6 border-t border-tertiary/15 max-w-md short:hidden">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-serif text-3xl sm:text-4xl text-primary leading-none">
                    {stat.value}
                  </dd>
                  <dd className="text-xs uppercase tracking-[0.14em] text-tertiary mt-2">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 relative"
          >
            <div className="relative h-[340px] sm:h-[480px] lg:h-[600px] short:h-[calc(100svh-18.5rem)] short:min-h-[300px] overflow-hidden bg-sand shadow-[0_30px_80px_-30px_rgb(var(--color-primary)/0.35)]">
              {heroScenes.map((scene, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.div
                    key={scene.id}
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 1.03 }}
                    transition={{
                      opacity: { duration: 1, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
                    }}
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-0 will-change-[opacity,transform]",
                      isActive ? "z-[1]" : "z-0 pointer-events-none"
                    )}
                  >
                    <Image
                      src={scene.src}
                      alt={scene.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      quality={90}
                      placeholder="blur"
                      preload={idx === 0}
                      loading={idx === 0 ? undefined : "eager"}
                      className={cn("object-cover", scene.objectPosition)}
                    />
                  </motion.div>
                );
              })}

              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-3/5 z-[2] bg-gradient-to-t from-primary/70 via-primary/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 z-[3] p-4 sm:p-6 flex flex-col gap-3">
                <p className="font-serif italic text-lg sm:text-2xl text-secondary leading-snug max-w-lg drop-shadow">
                  {activeScene.caption}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {heroScenes.map((scene, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-pressed={active}
                        className={cn(
                          "rounded-none px-3 py-1.5 text-xs sm:text-xs font-medium backdrop-blur-md transition-colors",
                          active
                            ? "bg-secondary text-primary"
                            : "bg-primary/40 text-secondary border border-secondary/30 hover:bg-primary/60"
                        )}
                      >
                        {scene.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="hidden sm:flex absolute -left-6 lg:-left-10 top-10 z-10 items-center gap-3 rounded-2xl bg-secondary/95 backdrop-blur-md border border-tertiary/10 shadow-xl px-4 py-3">
              <span className="w-10 h-10 rounded-none bg-sand flex items-center justify-center text-primary">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-primary leading-tight">100% Halal</p>
                <p className="text-xs text-tertiary">Natural, additive-free kitchen</p>
              </div>
            </div>
          </motion.div>
        </div>

        <form
          onSubmit={handleBookingSubmit}
          className="relative mt-10 sm:mt-14 short:mt-6 bg-secondary rounded-2xl shadow-[0_20px_60px_-25px_rgb(var(--color-primary)/0.3)] border border-tertiary/10 overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 px-3.5 sm:px-6 py-2.5 sm:py-3 border-b border-tertiary/10">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {(Object.keys(experienceConfig) as ExperienceKey[]).map((key) => {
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
                    aria-pressed={isSelected}
                    className="gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 normal-case tracking-[0.04em]"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </Button>
                );
              })}
            </div>

            <Link
              href={currentConfig.secondaryHref}
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              {currentConfig.secondaryLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-tertiary/10 items-center">
            <div className="md:col-span-4 px-4 sm:px-6 py-3 sm:py-4">
              <label
                htmlFor="hero-booking-date"
                className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-tertiary font-semibold mb-1"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Date</span>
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
                className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-tertiary font-semibold mb-1"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Guests</span>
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

            <div className="md:col-span-3 p-3.5 sm:p-4">
              <Button type="submit" variant="primary" size="lg" className="w-full rounded-xl px-6 group">
                <span>{currentConfig.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
