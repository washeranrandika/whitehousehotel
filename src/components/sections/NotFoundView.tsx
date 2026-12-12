import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";

const recoveryLinks = [
  {
    index: "01",
    title: "Dine & Menu",
    desc: "200+ natural, 100% Halal dishes",
    href: "/menu",
  },
  {
    index: "02",
    title: "Weddings & Ballroom",
    desc: "Receptions up to 250 guests",
    href: "/wedding",
  },
  {
    index: "03",
    title: "Stay & Precinct",
    desc: "Boutique suites & garden lawn",
    href: "/services",
  },
  {
    index: "04",
    title: "Estate Lookbook",
    desc: "Architecture & culinary archive",
    href: "/gallery",
  },
];

export function NotFoundView() {
  return (
    <section className="relative bg-primary text-secondary min-h-[80vh] sm:min-h-[85vh] flex items-center pt-24 pb-12 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden">
      <Image
        src="/images/main-1.PNG"
        alt="White House Hotel & Family Restaurant"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/85 to-primary/65" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center max-w-2xl mx-auto space-y-4 sm:space-y-6">
          <p className="text-[11px] uppercase tracking-[0.32em] text-secondary/70 font-semibold">
            Error 404 · Page Not Found
          </p>

          <p
            className="font-serif italic text-secondary/15 leading-none select-none -mb-6 sm:-mb-10"
            style={{ fontSize: "clamp(5.5rem, 15vw, 10rem)" }}
            aria-hidden="true"
          >
            404
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-secondary leading-[1.04]">
            This page couldn&apos;t be{" "}
            <span className="italic">found.</span>
          </h1>

          <p className="text-secondary/70 text-base sm:text-lg font-light leading-relaxed">
            The link you followed may have moved or no longer exists. Return to the
            White House lobby or jump directly to dining, boutique stays, or our
            250-guest wedding ballroom.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <LinkButton href="/" variant="secondary" size="lg" className="gap-2.5">
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </LinkButton>
            <LinkButton
              href="/contact#booking-form"
              variant="outlineInverse"
              size="lg"
              className="gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Contact Concierge</span>
            </LinkButton>
          </div>
        </div>

        {/* Helpful Precinct Recovery Directory */}
        <div className="mt-10 sm:mt-16 pt-7 sm:pt-10 border-t border-secondary/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {recoveryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-secondary/15 bg-secondary/5 hover:bg-secondary/10 p-4 sm:p-5 transition-all flex flex-col justify-between gap-3 sm:gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] uppercase tracking-[0.22em] text-secondary/60 font-semibold">
                  {item.index}
                </span>
                <ArrowUpRight className="w-4 h-4 text-secondary/60 group-hover:text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-secondary font-normal">
                  {item.title}
                </h2>
                <p className="text-xs text-secondary/65 font-light mt-1">
                  {item.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
