"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { GOOGLE_MAPS_URL, HOTEL_ADDRESS } from "@/lib/seo";
import { cn } from "@/lib/utils";

const WEEKLY_HOURS: { open: number; close: number }[] = [
  { open: 7 * 60, close: 23 * 60 },
  { open: 6 * 60, close: 23 * 60 },
  { open: 6 * 60, close: 23 * 60 },
  { open: 6 * 60, close: 23 * 60 },
  { open: 6 * 60, close: 23 * 60 },
  { open: 6 * 60, close: 23 * 60 },
  { open: 6 * 60, close: 24 * 60 },
];

function formatTime(minutes: number) {
  if (minutes >= 24 * 60) return "Midnight";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${suffix}`;
}

interface OpenStatus {
  isOpen: boolean;
  label: string;
}

function getOpenStatus(now: Date): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday);
  const current = hour * 60 + minute;
  const today = WEEKLY_HOURS[day < 0 ? 1 : day];

  if (current >= today.open && current < today.close) {
    return { isOpen: true, label: `Open now · until ${formatTime(today.close)}` };
  }
  if (current < today.open) {
    return { isOpen: false, label: `Closed · opens ${formatTime(today.open)}` };
  }
  const tomorrow = WEEKLY_HOURS[(day + 1) % 7];
  return { isOpen: false, label: `Closed · opens ${formatTime(tomorrow.open)} tomorrow` };
}

export function VisitInfoBar() {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  const items = [
    {
      icon: Clock,
      label: "Hours",
      value: "Daily · 6 AM – 11 PM",
      detail: (
        <span className="inline-flex items-center gap-1.5">
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              status === null
                ? "bg-tertiary/40"
                : status.isOpen
                  ? "bg-emerald-600"
                  : "bg-tertiary"
            )}
            aria-hidden="true"
          />
          <span aria-live="polite">{status?.label ?? "Sundays from 7 AM"}</span>
        </span>
      ),
    },
    {
      icon: MapPin,
      label: "Find us",
      value: HOTEL_ADDRESS.displayShort,
      detail: "Get directions",
      href: GOOGLE_MAPS_URL,
      external: true,
    },
    {
      icon: Phone,
      label: "Reservations",
      value: "071 600 9100",
      detail: "Tap to call the desk",
      href: "tel:0716009100",
    },
    {
      icon: ShieldCheck,
      label: "Our kitchen",
      value: "100% Halal & natural",
      detail: "No artificial additives",
    },
  ];

  return (
    <section aria-label="Visit information" className="bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 lg:pt-14">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 sm:gap-x-8 lg:divide-x divide-tertiary/15 border-b border-tertiary/10 pb-8 sm:pb-12">
          {items.map(({ icon: Icon, label, value, detail, href, external }, idx) => {
            const content = (
              <>
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-tertiary">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {label}
                </p>
                <p className="font-serif text-xl sm:text-2xl text-primary leading-snug mt-1.5">
                  {value}
                </p>
                <p
                  className={cn(
                    "text-xs mt-1 font-normal text-tertiary",
                    href && "inline-flex items-center gap-1 font-medium text-primary underline-offset-4 group-hover:underline"
                  )}
                >
                  {detail}
                  {href && <ArrowUpRight className="w-3 h-3" aria-hidden="true" />}
                </p>
              </>
            );
            return (
              <li key={label} className={cn(idx > 0 && "lg:pl-8")}>
                {href ? (
                  <a
                    href={href}
                    className="group block"
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
