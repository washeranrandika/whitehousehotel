import { Phone, Mail, MapPin, CalendarCheck } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { GOOGLE_MAPS_URL, HOTEL_ADDRESS } from "@/lib/seo";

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
          <LinkButton
            variant="outlineInverse"
            size="md"
            href="tel:0716009100"
            className="gap-2.5 rounded-sm px-6 py-3.5 normal-case tracking-normal"
          >
            <Phone className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">071 600 9100</span>
          </LinkButton>
          <LinkButton
            variant="outlineInverse"
            size="md"
            href="mailto:sheranrandika@gmail.com"
            className="gap-2.5 rounded-sm px-6 py-3.5 normal-case tracking-normal"
          >
            <Mail className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">sheranrandika@gmail.com</span>
          </LinkButton>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 border border-tertiary/20 hover:border-secondary/60 text-secondary rounded-sm px-6 py-3.5 transition-colors"
          >
            <MapPin className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">{HOTEL_ADDRESS.displayShort}</span>
          </a>
        </div>

        <LinkButton
          variant="secondary"
          size="lg"
          href="/contact"
          className="gap-2 px-9"
        >
          Book Your Reservation Now
        </LinkButton>
      </div>
    </section>
  );
}
