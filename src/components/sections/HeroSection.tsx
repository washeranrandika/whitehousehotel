"use client";

import Link from "next/link";
import {
  Star,
  Award,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  ChevronDown,
} from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/main-1.PNG"
          alt="White House Hotel & Restaurant"
          className="w-full h-full object-cover object-center"
          style={{ filter: "brightness(0.92) saturate(1.05)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.55) 40%, rgba(255,255,255,0.08) 70%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to left, rgba(0,86,179,0.18) 0%, transparent 50%)",
          }}
        />
      </div>
      <div
        className="absolute top-0 inset-x-0 h-[3px] z-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, #E5A800 30%, #FFD034 60%, #E5A800 80%, transparent)",
        }}
      />
      <div
        className="absolute bottom-0 inset-x-0 h-[2px] z-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, #E5A800 40%, transparent)",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-0 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 xl:col-span-7 space-y-4">
            <div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded"
              style={{
                background: "rgba(0,86,179,0.08)",
                border: "1px solid rgba(0,86,179,0.25)",
                backdropFilter: "blur(8px)",
              }}
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-gold text-gold" />
                ))}
              </div>
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "#0056B3" }}
              >
                Sri Lanka&apos;s Premier Hotel &amp; Venue
              </span>
            </div>
            <div>
              <p
                className="font-sans text-sm uppercase tracking-[0.3em] font-semibold mb-3"
                style={{ color: "#0056B3" }}
              >
                Welcome to
              </p>
              <h1
                className="font-serif font-bold leading-[1.05] tracking-tight"
                style={{
                  fontSize: "clamp(2.8rem, 5.5vw, 5rem)",
                  color: "#0A1F38",
                }}
              >
                White House
                <br />
                <span
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #0056B3 0%, #0066D6 50%, #003875 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Hotel &amp; Restaurant
                </span>
              </h1>
              <p
                className="font-sans text-lg font-light mt-2"
                style={{ color: "#0056B3", opacity: 0.7 }}
              >
                A Legacy of Luxury Since 2009
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div
                className="h-px w-16"
                style={{
                  background: "linear-gradient(to right, #E5A800, transparent)",
                }}
              />
              <Star className="w-3 h-3 fill-gold text-gold" />
              <div
                className="h-px w-10"
                style={{
                  background: "linear-gradient(to left, #E5A800, transparent)",
                }}
              />
            </div>
            <p
              className="text-base sm:text-lg max-w-lg leading-relaxed font-light"
              style={{ color: "#334155" }}
            >
              Where culinary artistry meets regal celebrations. Experience 15+
              years of Sri Lankan hospitality, fine dining, and magnificent
              500-guest wedding halls.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                {
                  icon: (
                    <ShieldCheck
                      className="w-4 h-4"
                      style={{ color: "#0056B3" }}
                    />
                  ),
                  label: "100% Halal Certified",
                },
                {
                  icon: (
                    <Award className="w-4 h-4" style={{ color: "#0056B3" }} />
                  ),
                  label: "500-Guest Wedding Hall",
                },
                {
                  icon: <Star className="w-4 h-4 fill-gold text-gold" />,
                  label: "Luxury Boutique Rooms",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm px-4 py-2 rounded font-medium"
                  style={{
                    background: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(0,86,179,0.2)",
                    color: "#0A1F38",
                    backdropFilter: "blur(8px)",
                    boxShadow: "0 2px 12px rgba(0,86,179,0.08)",
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {/* Primary – Gold */}
              <Link href="/menu">
                <button
                  className="group inline-flex items-center gap-2 px-8 py-3.5 rounded text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, #E5A800 0%, #FFD034 50%, #C88900 100%)",
                    boxShadow: "0 4px 20px rgba(229,168,0,0.4)",
                  }}
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>

              {/* Secondary – Royal Blue */}
              <Link href="/wedding">
                <button
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #0056B3, #0066D6)",
                    boxShadow: "0 4px 20px rgba(0,86,179,0.35)",
                  }}
                >
                  Book Wedding Hall
                </button>
              </Link>

              {/* Phone */}
              <a
                href="tel:0716009100"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 px-4 py-3"
                style={{ color: "#0056B3" }}
              >
                <PhoneCall className="w-4 h-4 text-gold" />
                <span>071 600 9100</span>
              </a>
            </div>
          </div>

          {/* ── Right Column: Premium White Card ── */}
          <div className="lg:col-span-6 xl:col-span-5 relative hidden lg:flex items-center justify-center">
            {/* Blue glow halo */}
            <div
              className="absolute -inset-8 rounded blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(0,86,179,0.12) 0%, transparent 70%)",
              }}
            />

            {/* Main image card */}
            <div
              className="relative rounded overflow-hidden w-full"
              style={{
                border: "1.5px solid rgba(229,168,0,0.4)",
                boxShadow:
                  "0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(255,255,255,0.8), inset 0 1px 0 rgba(255,255,255,0.9)",
              }}
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="/images/IMG_0998.PNG"
                  alt="White House Hotel Interior"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  style={{ filter: "brightness(0.95) saturate(1.1)" }}
                />
                {/* Very light gradient scrim at bottom only */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,30,80,0.65) 0%, transparent 50%)",
                  }}
                />

                {/* Top badge */}
                <div
                  className="absolute top-4 left-4 text-xs font-semibold px-4 py-2 rounded"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    border: "1px solid rgba(229,168,0,0.5)",
                    color: "#0056B3",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  ✦ Official Premises
                </div>

                {/* Rating chip top-right */}
                <div
                  className="absolute top-4 right-4 flex items-center gap-1 text-white text-xs font-bold px-3 py-2 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #E5A800, #FFD034)",
                    boxShadow: "0 2px 12px rgba(229,168,0,0.5)",
                  }}
                >
                  <Star className="w-3 h-3 fill-white text-white" />
                  <span>5.0</span>
                </div>

                {/* Bottom info panel */}
                <div
                  className="absolute bottom-4 left-4 right-4 p-5 rounded"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    border: "1px solid rgba(229,168,0,0.25)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  }}
                >
                  <p
                    className="font-serif text-base font-bold"
                    style={{ color: "#0A1F38" }}
                  >
                    White House Mansion
                  </p>
                  <p
                    className="text-xs font-medium mt-0.5"
                    style={{ color: "#0056B3" }}
                  >
                    Fine Dining · Hotel · Event Venue
                  </p>
                  <div className="mt-3 flex items-center gap-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-gold text-gold" />
                    ))}
                    <span className="text-xs ml-1" style={{ color: "#64748b" }}>
                      5.0 · Google Reviews
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat pill */}
            <div
              className="absolute -left-6 top-1/3 px-5 py-3 rounded text-center"
              style={{
                background: "rgba(255,255,255,0.95)",
                border: "1.5px solid rgba(229,168,0,0.35)",
                boxShadow: "0 8px 32px rgba(0,86,179,0.15)",
                backdropFilter: "blur(16px)",
              }}
            >
              <p
                className="font-serif text-2xl font-bold"
                style={{
                  backgroundImage: "linear-gradient(135deg, #E5A800, #FFD034)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                15+
              </p>
              <p
                className="text-[10px] uppercase tracking-widest mt-0.5"
                style={{ color: "#0056B3" }}
              >
                Yrs Excellence
              </p>
            </div>
          </div>
        </div>

        {/* ── Stats Strip ── */}
        <div
          className="mt-6 grid grid-cols-2 md:grid-cols-4 max-w-4xl mx-auto rounded overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.88)",
            border: "1.5px solid rgba(229,168,0,0.3)",
            backdropFilter: "blur(20px)",
            boxShadow:
              "0 20px 60px rgba(0,86,179,0.12), 0 0 0 1px rgba(255,255,255,0.5)",
          }}
        >
          {[
            { value: "15+", label: "Years of Excellence" },
            { value: "500+", label: "Banquet Capacity" },
            { value: "200+", label: "Gourmet Dishes" },
            { value: "5.0★", label: "Customer Rating" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center py-6 px-4 hover:bg-blue-50 transition-colors duration-300"
              style={{
                borderRight: i < 3 ? "1px solid rgba(0,86,179,0.1)" : undefined,
              }}
            >
              <p
                className="font-serif text-3xl md:text-4xl font-bold"
                style={{
                  backgroundImage: "linear-gradient(135deg, #0056B3, #0066D6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </p>
              <p
                className="text-xs uppercase tracking-wider mt-1"
                style={{ color: "#64748b" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
