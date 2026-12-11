import Link from "next/link";
import { Phone, Mail, MapPin, CalendarCheck } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-24 bg-[#0E1B2A] relative overflow-hidden border-t border-[#C9A45C]/20">
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 border border-[#FAF7F2]/15 px-4 py-1.5 rounded-sm mb-6 text-[#D2AF6C] text-[11px] font-semibold uppercase tracking-[0.24em]">
          <CalendarCheck className="w-3.5 h-3.5 text-[#D2AF6C]" />
          <span>Reservations &amp; Event Bookings</span>
        </div>

        <h2 className="font-serif text-4xl md:text-6xl text-[#FAF7F2] font-normal mb-4">
          Ready for an{" "}
          <span className="italic text-[#E4C78D]">
            Unforgettable Experience?
          </span>
        </h2>
        <p className="text-[#FAF7F2]/70 text-base sm:text-lg mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          Whether planning your dream wedding, reserving a table for dinner, or
          arranging a stay, our hospitality team is at your service.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href="tel:0716009100"
            className="flex items-center gap-2.5 border border-[#FAF7F2]/20 hover:border-[#D2AF6C] text-[#FAF7F2] rounded-sm px-6 py-3.5 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#D2AF6C]" />
            <span className="text-sm font-medium">071 600 9100</span>
          </a>
          <a
            href="mailto:sheranrandika@gmail.com"
            className="flex items-center gap-2.5 border border-[#FAF7F2]/20 hover:border-[#D2AF6C] text-[#FAF7F2] rounded-sm px-6 py-3.5 transition-colors"
          >
            <Mail className="w-4 h-4 text-[#D2AF6C]" />
            <span className="text-sm font-medium">sheranrandika@gmail.com</span>
          </a>
          <div className="flex items-center gap-2.5 border border-[#FAF7F2]/20 text-[#FAF7F2] rounded-sm px-6 py-3.5">
            <MapPin className="w-4 h-4 text-[#D2AF6C]" />
            <span className="text-sm font-medium">White House Hotel, Sri Lanka</span>
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-[#D2AF6C] hover:bg-[#DFC186] text-[#0E1B2A] font-semibold px-9 py-4 rounded-full text-xs uppercase tracking-[0.18em] transition-colors"
        >
          Book Your Reservation Now
        </Link>
      </div>
    </section>
  );
}
