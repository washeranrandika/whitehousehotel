"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  HOTEL_ADDRESS,
} from "@/lib/seo";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  eventType: z.string().optional(),
  eventDate: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

function ContactFormSection() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const prefilledType = searchParams.get("type") || "";
  const prefilledDate = searchParams.get("date") || "";
  const prefilledGuests = searchParams.get("guests") || "";

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      eventType: prefilledType,
      eventDate: prefilledDate,
      subject: prefilledType
        ? `${prefilledType}${prefilledGuests ? ` - ${prefilledGuests}` : ""}`
        : "",
      message:
        prefilledType || prefilledGuests
          ? `Hello White House Concierge, I would like to enquire about ${
              prefilledType || "a reservation"
            }${prefilledGuests ? ` for ${prefilledGuests}` : ""}${
              prefilledDate ? ` on ${prefilledDate}` : ""
            }.`
          : "",
    },
  });

  useEffect(() => {
    if (prefilledType) setValue("eventType", prefilledType);
    if (prefilledDate) setValue("eventDate", prefilledDate);
    if (prefilledType || prefilledGuests) {
      setValue(
        "subject",
        `${prefilledType || "Reservation"}${
          prefilledGuests ? ` - ${prefilledGuests}` : ""
        }`,
      );
      setValue(
        "message",
        `Hello White House Concierge, I would like to enquire about ${
          prefilledType || "a reservation"
        }${prefilledGuests ? ` for ${prefilledGuests}` : ""}${
          prefilledDate ? ` on ${prefilledDate}` : ""
        }.`,
      );
    }
  }, [prefilledType, prefilledDate, prefilledGuests, setValue]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitted(true);
        reset();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="booking-form"
      className="bg-secondary border border-tertiary/10 rounded-2xl p-5 sm:p-8 md:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
        <h2 className="font-serif text-3xl font-normal text-primary">
          Reservation &amp; Private Enquiry
        </h2>
        {prefilledType && (
          <span className="inline-flex items-center gap-1.5 bg-primary text-secondary text-xs uppercase tracking-[0.16em] font-semibold px-3.5 py-1.5 rounded-none">
            <Sparkles className="w-3 h-3 text-secondary" />
            <span>{prefilledType}</span>
          </span>
        )}
      </div>

      {submitted ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-secondary rounded-none flex items-center justify-center mx-auto mb-4">
            <Send className="w-7 h-7 text-tertiary" />
          </div>
          <h3 className="font-serif text-3xl text-primary mb-2">
            Enquiry Received
          </h3>
          <p className="text-tertiary">
            Thank you for contacting White House. Our concierge desk will
            respond shortly.
          </p>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setSubmitted(false)}
            className="mt-6"
          >
            Send Another Enquiry
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">
                Name *
              </label>
              <input
                {...register("name")}
                className="w-full px-4 py-3 rounded-xl border border-tertiary/12 bg-secondary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary/20 transition"
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">
                Email *
              </label>
              <input
                {...register("email")}
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-tertiary/12 bg-secondary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary/20 transition"
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <div>
              <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">
                Phone
              </label>
              <input
                {...register("phone")}
                className="w-full px-4 py-3 rounded-xl border border-tertiary/12 bg-secondary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary/20 transition"
                placeholder="071 600 9100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">
                Experience / Event
              </label>
              <select
                {...register("eventType")}
                className="w-full px-4 py-3 rounded-xl border border-tertiary/12 bg-secondary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary/20 transition text-primary"
              >
                <option value="">Select experience</option>
                <option value="Table Reservation">Table Reservation</option>
                <option value="Wedding">Wedding &amp; Banquet</option>
                <option value="Boutique Suite Stay">Boutique Suite Stay</option>
                <option value="Engagement">Engagement</option>
                <option value="Birthday Party">Birthday Party</option>
                <option value="Corporate Event">Corporate Event</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">
                Preferred Date
              </label>
              <input
                {...register("eventDate")}
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-tertiary/12 bg-secondary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary/20 transition text-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">
              Subject
            </label>
            <input
              {...register("subject")}
              className="w-full px-4 py-3 rounded-xl border border-tertiary/12 bg-secondary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary/20 transition"
              placeholder="Party size, wedding package, or suite enquiry"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider mb-1.5">
              Message *
            </label>
            <textarea
              {...register("message")}
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-tertiary/12 bg-secondary text-sm focus:outline-none focus:border-tertiary focus:ring-2 focus:ring-primary/20 transition resize-none"
              placeholder="Tell us about your preferred timing, seating, or celebration details..."
            />
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">
                {errors.message.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            className="w-full"
          >
            <Send className="w-4 h-4" />
            Confirm Enquiry
          </Button>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <div className="bg-primary px-4 sm:px-6 pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 short:pt-32 short:pb-14 text-center border-b border-tertiary/20">
        <p className="text-secondary uppercase tracking-[0.28em] text-xs font-semibold mb-4">
          Concierge &amp; Reservations
        </p>
        <h1 className="font-serif text-5xl md:text-6xl text-secondary font-normal mb-4">
          Plan Your{" "}
          <span className="italic text-secondary">Visit or Celebration</span>
        </h1>
        <p className="text-secondary/70 text-base sm:text-lg max-w-xl mx-auto font-normal">
          Speak directly with our hospitality desk for garden tables, 250-guest
          ballroom tours, or boutique suite stays.
        </p>
      </div>

      <section className="py-10 sm:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-normal text-primary mb-4 sm:mb-6">
                  Direct Desk
                </h2>
                <div className="space-y-4 sm:space-y-5">
                  {[
                    {
                      icon: Phone,
                      label: "Phone",
                      value: "071 600 9100",
                      href: "tel:0716009100",
                    },
                    {
                      icon: Mail,
                      label: "Email",
                      value: "sheranrandika@gmail.com",
                      href: "mailto:sheranrandika@gmail.com",
                    },
                    {
                      icon: MessageCircle,
                      label: "WhatsApp",
                      value: "070 110 0062",
                      href: "https://wa.me/94701100062",
                    },
                    {
                      icon: MapPin,
                      label: "Estate Address",
                      value: HOTEL_ADDRESS.displayFull,
                      href: GOOGLE_MAPS_URL,
                    },
                  ].map(({ icon: Icon, label, value, href }) => {
                    const isExternal = href.startsWith("http");
                    return (
                      <a
                        key={label}
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="flex items-start gap-4 group"
                      >
                        <div className="w-10 h-10 bg-secondary border border-tertiary/10 rounded-xl flex items-center justify-center shrink-0 group- transition-colors">
                          <Icon className="w-4 h-4 text-primary group-hover:text-secondary transition-colors" />
                        </div>
                        <div>
                          <p className="text-xs text-tertiary uppercase tracking-wider">
                            {label}
                          </p>
                          <p className="text-primary text-sm font-medium group-hover:text-primary transition-colors">
                            {value}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="bg-secondary rounded-2xl border border-tertiary/8 p-4 sm:p-6">
                <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> Opening Hours
                </h3>
                <div className="space-y-2.5 text-sm">
                  {[
                    ["Mon – Fri", "6:00 AM – 11:00 PM"],
                    ["Saturday", "6:00 AM – 12:00 AM"],
                    ["Sunday", "7:00 AM – 11:00 PM"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-tertiary font-normal">{day}</span>
                      <span className="text-primary font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <Suspense
                fallback={
                  <div className="bg-secondary rounded-2xl p-10 min-h-[420px] animate-pulse" />
                }
              >
                <ContactFormSection />
              </Suspense>
            </div>
          </div>

          <div className="mt-10 sm:mt-16 pt-8 sm:pt-14 border-t border-tertiary/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] font-semibold text-primary mb-2">
                  Location &amp; Directions
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-primary">
                  Find White House{" "}
                  <span className="italic text-primary">on the Map</span>
                </h2>
                <p className="text-tertiary text-sm font-normal mt-1">
                  {HOTEL_ADDRESS.displayFull}
                </p>
              </div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/20 bg-secondary px-4 sm:px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-primary hover:bg-primary hover:text-secondary transition-colors shrink-0"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-tertiary/15 bg-secondary shadow-sm">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                title="White House Hotel & Family Restaurant Location Map"
                width="600"
                height="450"
                className="w-full h-[320px] sm:h-[420px] lg:h-[460px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
