import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-24 bg-charcoal">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-16 bg-gold" />
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold">
            Get In Touch
          </span>
          <div className="h-px w-16 bg-gold" />
        </div>

        <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
          Ready to Make a Reservation?
        </h2>
        <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">
          Contact us today to reserve your table, book the wedding hall, or enquire 
          about our services.
        </p>

        {/* Contact Info Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="tel:+94XXXXXXXXX"
            className="flex items-center gap-2 bg-white/10 hover:bg-gold/20 border border-white/20 hover:border-gold text-white rounded-full px-5 py-3 transition-all"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span className="text-sm">+94 XX XXX XXXX</span>
          </a>
          <a
            href="mailto:info@whitehousehotel.lk"
            className="flex items-center gap-2 bg-white/10 hover:bg-gold/20 border border-white/20 hover:border-gold text-white rounded-full px-5 py-3 transition-all"
          >
            <Mail className="w-4 h-4 text-gold" />
            <span className="text-sm">info@whitehousehotel.lk</span>
          </a>
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 text-white rounded-full px-5 py-3">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="text-sm">Your City, Sri Lanka</span>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold px-10 py-5 rounded-full text-lg transition-all duration-200 shadow-gold"
        >
          Make a Reservation
        </Link>
      </div>
    </section>
  );
}
