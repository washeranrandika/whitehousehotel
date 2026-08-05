import Link from "next/link";
import { Phone, Mail, MapPin, CalendarCheck } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-24 bg-[#0F2942] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F] via-[#1E3A8A]/50 to-[#0F2942]" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-lg-lg mb-6 text-gold text-xs font-semibold uppercase tracking-widest">
          <CalendarCheck className="w-4 h-4 text-gold" />
          <span>Reservations &amp; Event Bookings</span>
        </div>

        <h2 className="font-serif text-4xl md:text-6xl text-white font-bold mb-4 drop-shadow-sm">
          Ready for an Unforgettable Experience?
        </h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Whether planning your dream wedding, reserving a table for dinner, or arranging a stay, our hospitality team is at your service.
        </p>

        {/* Contact Info Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="tel:+94XXXXXXXXX"
            className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md hover:bg-gold/20 border border-white/20 hover:border-gold text-white rounded-lg-lg px-6 py-3.5 transition-all shadow-md"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium">+94 XX XXX XXXX</span>
          </a>
          <a
            href="mailto:info@whitehousehotel.lk"
            className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md hover:bg-gold/20 border border-white/20 hover:border-gold text-white rounded-lg-lg px-6 py-3.5 transition-all shadow-md"
          >
            <Mail className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium">info@whitehousehotel.lk</span>
          </a>
          <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg-lg px-6 py-3.5 shadow-md">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium">White House Hotel, Sri Lanka</span>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold px-10 py-5 rounded-lg-lg text-lg transition-all duration-300 shadow-gold hover:scale-105"
        >
          Book Your Reservation Now
        </Link>
      </div>
    </section>
  );
}
