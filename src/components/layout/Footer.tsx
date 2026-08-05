import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ShieldCheck, Award, ArrowRight, Heart } from "lucide-react";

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
  { href: "/about", label: "About White House" },
  { href: "/menu", label: "Gourmet Food Menu" },
  { href: "/wedding", label: "Grand Wedding Hall" },
  { href: "/services", label: "Hotel & Dining Services" },
  { href: "/gallery", label: "Photo Gallery" },
  { href: "/blog", label: "Latest News & Events" },
  { href: "/contact", label: "Bookings & Contact" },
];

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0A1F38] via-[#051124] to-[#020A17] text-gray-300 overflow-hidden pt-12">
      

      {/* Floating Newsletter & Reservation Banner */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-gradient-to-r from-[#0056B3] via-[#003875] to-[#0A1F38] rounded-3xl p-8 md:p-12 border border-[#E5A800]/30 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <span className="text-[#E5A800] text-xs font-bold uppercase tracking-widest bg-black/20 px-3.5 py-1 rounded-full border border-[#E5A800]/30">
              Royal VIP Experience
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white">
              Reserve Your Special Occasion
            </h3>
            <p className="text-gray-200 text-sm max-w-lg">
              Contact our team today to reserve your table, book our 500-guest wedding hall, or enquire about room bookings.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-[#E5A800] to-[#FFD034] hover:brightness-110 text-[#0A1F38] font-bold px-8 py-4 rounded-full text-sm uppercase tracking-wider shadow-gold hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>Instant Reservation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+94XXXXXXXXX"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-6 py-4 rounded-full text-sm transition-all"
            >
              Call Front Desk
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Col 1: Brand & Logo */}
          <div className="lg:col-span-4 space-y-6">
            <div className="">
              <img
                src="/logo.png"
                alt="White House Hotel & Restaurant Official Logo"
                className="h-24 w-auto object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Sri Lanka&apos;s premier destination for fine dining, 500-guest luxury wedding halls, and comfortable boutique hotel stays. Serving excellence for over 15 years.
            </p>
            
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs text-[#E5A800]">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Halal Certified</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs text-[#E5A800]">
                <Award className="w-4 h-4" />
                <span>5-Star Hospitality</span>
              </div>
            </div>

            {/* Social Media Buttons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { Icon: FacebookIcon, href: "#", label: "Facebook" },
                { Icon: InstagramIcon, href: "#", label: "Instagram" },
                { Icon: YoutubeIcon, href: "#", label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#E5A800] text-gray-300 hover:text-[#0A1F38] border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-serif font-bold text-lg mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E5A800]" />
              Quick Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#E5A800] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5A800] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Business Hours */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-serif font-bold text-lg mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E5A800]" />
              Opening Hours
            </h4>
            <div className="space-y-4 text-xs">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                <span className="text-gray-400 block mb-1">Mon – Fri</span>
                <span className="text-[#E5A800] font-bold">6:00 AM – 11:00 PM</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                <span className="text-gray-400 block mb-1">Saturday</span>
                <span className="text-[#E5A800] font-bold">6:00 AM – 12:00 AM</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                <span className="text-gray-400 block mb-1">Sunday</span>
                <span className="text-[#E5A800] font-bold">7:00 AM – 11:00 PM</span>
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-serif font-bold text-lg mb-6 border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E5A800]" />
              Location &amp; Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                <MapPin className="w-4 h-4 text-[#E5A800] mt-0.5 shrink-0" />
                <span className="text-gray-300 leading-relaxed text-xs">
                  White House Hotel &amp; Restaurant,<br />Main Street, Sri Lanka
                </span>
              </li>
              <li className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                <Phone className="w-4 h-4 text-[#E5A800] shrink-0" />
                <a
                  href="tel:+94XXXXXXXXX"
                  className="text-xs text-gray-300 hover:text-[#E5A800] font-medium transition-colors"
                >
                  +94 XX XXX XXXX
                </a>
              </li>
              <li className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                <Mail className="w-4 h-4 text-[#E5A800] shrink-0" />
                <a
                  href="mailto:info@whitehousehotel.lk"
                  className="text-xs text-gray-300 hover:text-[#E5A800] font-medium transition-colors"
                >
                  info@whitehousehotel.lk
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} White House Hotel &amp; Restaurant. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#E5A800] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#E5A800] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
