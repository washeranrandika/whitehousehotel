import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, Award, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const quickLinks = [
  { href: "/about", label: "Our Heritage" },
  { href: "/menu", label: "Kitchen & Menu" },
  { href: "/wedding", label: "Grand Wedding Hall" },
  { href: "/services", label: "Stay & Concierge" },
  { href: "/gallery", label: "Photo Gallery" },
  { href: "/blog", label: "The Journal" },
  { href: "/contact", label: "Reservations" },
];

export function Footer() {
  return (
    <footer className="bg-[#0D171E] text-[#FAF8F5]/80 border-t border-[#C5A059]/20 pb-20 md:pb-0">
      {/* Architectural Reservation Invitation */}
      <div className="border-b border-[#FAF7F2]/10">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <p className="text-[#D2AF6C] text-[11px] font-semibold uppercase tracking-[0.28em]">
              Reservations &amp; Private Enquiries
            </p>
            <h3 className="font-serif text-4xl md:text-5xl font-normal text-[#FAF7F2] leading-[1.06]">
              Plan your table, stay, or{" "}
              <span className="italic text-[#E4C78D]">grand celebration</span>.
            </h3>
            <p className="text-[#FAF7F2]/65 text-base font-light leading-relaxed">
              Speak directly with our hospitality desk to book a dining table, tour the
              500-guest ballroom, or reserve a boutique suite.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-[#D2AF6C] hover:bg-[#DFC186] text-[#0E1B2A] font-semibold px-7 py-4 rounded-full text-xs uppercase tracking-[0.18em] transition-colors"
            >
              <span>Make a Reservation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:0716009100"
              className="inline-flex items-center gap-2 border border-[#FAF7F2]/25 hover:border-[#D2AF6C] text-[#FAF7F2] font-medium px-6 py-4 rounded-full text-xs uppercase tracking-[0.18em] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D2AF6C]" />
              <span>071 600 9100</span>
            </a>
          </div>
        </div>
      </div>

      {/* Directory Columns */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo light size="lg" />
            </Link>

            <p className="text-[#FAF7F2]/65 text-sm leading-relaxed font-light max-w-sm">
              Sri Lanka&apos;s landmark destination for wholesome fine dining, 500-guest
              wedding celebrations, and boutique hotel stays. Owned &amp; guided by Mr.
              Tikiri Kumara since 2009.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 border border-[#FAF7F2]/15 px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-[0.14em] text-[#D2AF6C]">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Halal Certified
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#FAF7F2]/15 px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-[0.14em] text-[#D2AF6C]">
                <Award className="w-3.5 h-3.5" />
                Est. 2009
              </span>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {[
                { Icon: FacebookIcon, href: "#", label: "Facebook" },
                { Icon: InstagramIcon, href: "#", label: "Instagram" },
                { Icon: YoutubeIcon, href: "#", label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-sm border border-[#FAF7F2]/15 hover:border-[#D2AF6C] hover:bg-[#D2AF6C] text-[#FAF7F2]/70 hover:text-[#0E1B2A] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#D2AF6C] pb-3 border-b border-[#FAF7F2]/10">
              Explore
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FAF7F2]/70 hover:text-[#FAF7F2] transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-[#D2AF6C]/50 group-hover:w-5 group-hover:bg-[#D2AF6C] transition-all" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Opening Hours */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#D2AF6C] pb-3 border-b border-[#FAF7F2]/10">
              Hours
            </h4>
            <dl className="space-y-4 text-xs">
              <div className="pb-3 border-b border-[#FAF7F2]/8">
                <dt className="text-[#FAF7F2]/50 uppercase tracking-[0.14em] mb-1">
                  Mon – Fri
                </dt>
                <dd className="text-[#FAF7F2] font-medium">6:00 AM – 11:00 PM</dd>
              </div>
              <div className="pb-3 border-b border-[#FAF7F2]/8">
                <dt className="text-[#FAF7F2]/50 uppercase tracking-[0.14em] mb-1">
                  Saturday
                </dt>
                <dd className="text-[#FAF7F2] font-medium">6:00 AM – 12:00 AM</dd>
              </div>
              <div>
                <dt className="text-[#FAF7F2]/50 uppercase tracking-[0.14em] mb-1">
                  Sunday
                </dt>
                <dd className="text-[#FAF7F2] font-medium">7:00 AM – 11:00 PM</dd>
              </div>
            </dl>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#D2AF6C] pb-3 border-b border-[#FAF7F2]/10">
              Visit &amp; Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D2AF6C] mt-0.5 shrink-0" />
                <span className="text-[#FAF7F2]/75 leading-relaxed text-xs">
                  White House Hotel &amp; Restaurant
                  <br />
                  Main Street, Sri Lanka
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D2AF6C] shrink-0" />
                <a
                  href="tel:0716009100"
                  className="text-xs text-[#FAF7F2]/80 hover:text-[#D2AF6C] font-medium transition-colors"
                >
                  071 600 9100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D2AF6C] shrink-0" />
                <a
                  href="mailto:sheranrandika@gmail.com"
                  className="text-xs text-[#FAF7F2]/80 hover:text-[#D2AF6C] font-medium transition-colors"
                >
                  sheranrandika@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="border-t border-[#FAF7F2]/10 bg-[#081016]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] tracking-[0.12em] uppercase text-[#FAF7F2]/50">
          <p>
            &copy; {new Date().getFullYear()} White House Hotel &amp; Restaurant. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#D2AF6C] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D2AF6C] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
