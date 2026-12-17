import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, Award, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/LinkButton";
import { GOOGLE_MAPS_URL, HOTEL_ADDRESS } from "@/lib/seo";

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
    <footer className="bg-primary text-secondary/80 border-t border-tertiary/15 pb-20 md:pb-0">
      <div className="border-b border-tertiary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-10">
          <div className="space-y-4 max-w-2xl">
            <p className="text-secondary text-xs font-semibold uppercase tracking-[0.28em]">
              Reservations &amp; Private Enquiries
            </p>
            <h3 className="font-serif text-4xl md:text-5xl font-normal text-secondary leading-[1.06]">
              Plan your table, stay, or{" "}
              <span className="italic text-secondary">grand celebration</span>.
            </h3>
            <p className="text-secondary/75 text-base font-normal leading-relaxed">
              Speak directly with our hospitality desk to book a dining table, tour the
              250-guest ballroom, or reserve a boutique suite.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <LinkButton
              variant="secondary"
              size="lg"
              href="/contact"
              className="gap-2.5"
            >
              <span>Make a Reservation</span>
              <ArrowRight className="w-4 h-4" />
            </LinkButton>
            <LinkButton
              variant="outlineInverse"
              size="lg"
              href="tel:0716009100"
              className="gap-2 font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-secondary" />
              <span>071 600 9100</span>
            </LinkButton>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-4 space-y-4 sm:space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo light size="lg" />
            </Link>

            <p className="text-secondary/75 text-sm leading-relaxed font-normal max-w-sm">
              Sri Lanka&apos;s landmark destination for wholesome fine dining, 250-guest
              wedding celebrations, and boutique hotel stays. Owned &amp; guided by Mr.
              Tikiri Kumara since 2009.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 border border-tertiary/15 px-3 py-1.5 rounded-sm text-xs uppercase tracking-[0.14em] text-secondary">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Halal Certified
              </span>
              <span className="inline-flex items-center gap-1.5 border border-tertiary/15 px-3 py-1.5 rounded-sm text-xs uppercase tracking-[0.14em] text-secondary">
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
                  className="w-9 h-9 rounded-sm border border-tertiary/15 hover:border-tertiary hover:bg-tertiary/10 text-secondary/70 hover:text-primary flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-xs uppercase tracking-[0.24em] font-semibold text-secondary pb-3 border-b border-tertiary/10">
              Explore
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 md:block md:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary/70 hover:text-secondary transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-secondary/50 group-hover:w-5 group-hover:bg-tertiary/10 transition-all" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs uppercase tracking-[0.24em] font-semibold text-secondary pb-3 border-b border-tertiary/10">
              Hours
            </h4>
            <dl className="space-y-4 text-xs">
              <div className="pb-3 border-b border-tertiary/8">
                <dt className="text-secondary/75 uppercase tracking-[0.14em] mb-1">
                  Mon – Fri
                </dt>
                <dd className="text-secondary font-medium">6:00 AM – 11:00 PM</dd>
              </div>
              <div className="pb-3 border-b border-tertiary/8">
                <dt className="text-secondary/75 uppercase tracking-[0.14em] mb-1">
                  Saturday
                </dt>
                <dd className="text-secondary font-medium">6:00 AM – 12:00 AM</dd>
              </div>
              <div>
                <dt className="text-secondary/75 uppercase tracking-[0.14em] mb-1">
                  Sunday
                </dt>
                <dd className="text-secondary font-medium">7:00 AM – 11:00 PM</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-xs uppercase tracking-[0.24em] font-semibold text-secondary pb-3 border-b border-tertiary/10">
              Visit &amp; Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary/75 hover:text-secondary transition-colors leading-relaxed text-xs"
                >
                  {HOTEL_ADDRESS.streetAddress},
                  <br />
                  {HOTEL_ADDRESS.addressLocality}, Sri Lanka
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <a
                  href="tel:0716009100"
                  className="text-xs text-secondary/80 hover:text-secondary font-medium transition-colors"
                >
                  071 600 9100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <a
                  href="mailto:sheranrandika@gmail.com"
                  className="text-xs text-secondary/80 hover:text-secondary font-medium transition-colors"
                >
                  sheranrandika@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-tertiary/10 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col lg:flex-row justify-between items-center gap-3 sm:gap-4 text-center lg:text-left text-xs tracking-[0.12em] uppercase text-secondary/75">
          <p>
            &copy; {new Date().getFullYear()} White House Hotel &amp; Restaurant. All
            rights reserved.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://sheranrandika.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              title="Sheran Randika | Software Engineer & Full-Stack Developer"
              className="text-secondary hover:text-accent underline underline-offset-4 transition-colors"
            >
              Sheran Randika
            </a>
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-secondary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
