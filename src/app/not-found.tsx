import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NotFoundView } from "@/components/sections/NotFoundView";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description:
    "The page you requested could not be found. Explore dining, boutique stays, and 250-guest weddings at White House Hotel & Family Restaurant.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <NotFoundView />
      </main>
      <Footer />
    </>
  );
}
