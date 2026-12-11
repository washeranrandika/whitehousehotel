import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Reservations",
  description:
    "Contact White House Hotel & Family Restaurant in Sri Lanka to book a table, enquire about a stay, or plan a wedding or event.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
