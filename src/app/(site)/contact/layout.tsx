import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservations & Contact",
  description:
    "Contact White House Hotel & Family Restaurant in Sri Lanka (071 600 9100) to book a dining table, enquire about a boutique stay, or schedule a tour of our 250-guest wedding ballroom.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Reservations & Concierge Desk | White House Hotel",
    description:
      "Reserve a garden dining table, book a boutique suite, or tour our 250-guest wedding ballroom in Sri Lanka.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
