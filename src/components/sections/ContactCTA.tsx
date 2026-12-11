import Link from "next/link";
import { Phone, Mail, MapPin, CalendarCheck } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden border-t border-tertiary/20">
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 border border-tertiary/15 px-4 py-1.5 rounded-sm mb-6 text-secondary text-[11px] font-semibold uppercase tracking-[0.24em]">
          <CalendarCheck className="w-3.5 h-3.5 text-secondary" />
          <span>Reservations &amp; Event Bookings</span>
        </div>

        <h2 className="font-serif text-4xl md:text-6xl text-secondary font-normal mb-4">
          Ready for an{" "}
          <span className="italic text-secondary">
            Unforgettable Experience?
          </span>
        </h2>
        <p className="text-secondary/70 text-base sm:text-lg mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          Whether planning your dream wedding, reserving a table for dinner, or
          arranging a stay, our hospitality team is at your service.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href="tel:0716009100"
            className="flex items-center gap-2.5 border border-tertiary/20 hover:border-tertiary text-secondary rounded-sm px-6 py-3.5 transition-colors"
          >
            <Phone className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">071 600 9100</span>
          </a>
          <a
            href="mailto:sheranrandika@gmail.com"
            className="flex items-center gap-2.5 border border-tertiary/20 hover:border-tertiary text-secondary rounded-sm px-6 py-3.5 transition-colors"
          >
            <Mail className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">sheranrandika@gmail.com</span>
          </a>
          <div className="flex items-center gap-2.5 border border-tertiary/20 text-secondary rounded-sm px-6 py-3.5">
            <MapPin className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">White House Hotel, Sri Lanka</span>
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-secondary hover:bg-tertiary/10 text-primary font-semibold px-9 py-4 rounded-full text-xs uppercase tracking-[0.18em] transition-colors"
        >
          Book Your Reservation Now
        </Link>
      </div>
    </section>
  );
}
