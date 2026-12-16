import type { Metadata } from "next";
import Image from "next/image";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  SITE_NAME,
  toAbsoluteUrl,
} from "@/lib/seo";
import { GalleryClient, type LookbookItem } from "./GalleryClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery & Lookbook",
  description:
    "Browse sunlit white colonnades, bougainvillea garden dining, our 250-guest botanical ballroom, and freshly cooked Halal dishes at White House Hotel.",
  path: "/gallery",
  ogTitle: "Estate Visual Lookbook & Gallery | White House Hotel",
  ogDescription:
    "Inspect our sunlit white colonnades, bougainvillea garden lawn, 250-guest ballroom, and natural Halal culinary photography.",
  image: "/images/hero/garden.jpg",
  imageAlt: "White House Hotel Garden Lawn & Patio Lookbook",
});

const lookbookItems: LookbookItem[] = [
  {
    id: "1",
    category: "Architecture & Lawn",
    label: "Sunlit White Colonnades & Pergola",
    caption: "The main architectural facade and dedicated Wedding Hall entrance.",
    src: "/images/main-1.PNG",
  },
  {
    id: "2",
    category: "Architecture & Lawn",
    label: "Bougainvillea & Parasol Garden Lawn",
    caption: "Unhurried open-air lunches and high-tea tables beneath tropical palms.",
    src: "/images/outdoor-patio.jpg",
  },
  {
    id: "3",
    category: "Grand Ballroom",
    label: "Botanical & Marble Grand Ballroom",
    caption: "Biophilic vertical greenery and recessed lighting hosting up to 250 guests.",
    src: "/images/IMG_0998.PNG",
  },
  {
    id: "4",
    category: "Grand Ballroom",
    label: "Chandelier Buffet Promenade",
    caption: "Warm crystal chandeliers illuminating our silver chafing banquet service.",
    src: "/images/buffet-hall.jpg",
  },
  {
    id: "5",
    category: "Grand Ballroom",
    label: "Glass Reception Hall Doors",
    caption: "Welcoming celebratory guests into the main chandelier banquet hall.",
    src: "/images/interior-dining.jpg",
  },
  {
    id: "6",
    category: "Natural Kitchen",
    label: "Cast-Iron Garlic Butter Prawns",
    caption: "Coastal lagoon prawns seared with cultured butter, garlic, and charred lemon.",
    src: "/images/food/garlic_butter_prawns_1785926162414.png",
  },
  {
    id: "7",
    category: "Natural Kitchen",
    label: "Saffron Chicken Dum Biryani",
    caption: "Slow-braised chicken and aged saffron basmati served in traditional brass.",
    src: "/images/food/chicken_biryani_1785926200420.png",
  },
  {
    id: "8",
    category: "Natural Kitchen",
    label: "Lacy Egg Hoppers & Lunu Miris",
    caption: "Morning fermented rice-flour hoppers paired with stone-ground chilli sambol.",
    src: "/images/food/hoppers_1785926180683.png",
  },
  {
    id: "9",
    category: "Natural Kitchen",
    label: "Earthenware Roasted Beef Curry",
    caption: "Dark roasted Ceylon spices simmered slowly in traditional clay pots.",
    src: "/images/food/beef_curry_1785926171528.png",
  },
  {
    id: "10",
    category: "Natural Kitchen",
    label: "Sri Lankan Lagoon Seafood Fried Rice",
    caption: "Wok-tossed basmati with fresh prawns, calamari, and crisp curry leaves.",
    src: "/images/food/seafood_fried_rice_1785926143125.png",
  },
  {
    id: "11",
    category: "Natural Kitchen",
    label: "Spiced Kitul Jaggery Watalappam",
    caption: "Baked coconut custard infused with pure kithul jaggery and roasted cashews.",
    src: "/images/food/watalappam_1785926189768.png",
  },
];

export default function GalleryPage() {
  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${SITE_NAME} Visual Lookbook`,
    url: toAbsoluteUrl("/gallery"),
    associatedMedia: lookbookItems.map((item) => ({
      "@type": "ImageObject",
      name: item.label,
      caption: item.caption,
      contentUrl: toAbsoluteUrl(item.src),
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([galleryJsonLd, breadcrumbJsonLd]),
        }}
      />

      <section className="relative bg-primary text-secondary pt-24 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 short:pt-32 short:pb-14 overflow-hidden border-b border-tertiary/20">
        <Image
          src="/images/hero/garden.jpg"
          alt="White House Hotel & Restaurant Visual Lookbook"
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/50" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 sm:space-y-5">
          <p className="text-secondary uppercase tracking-[0.28em] text-xs font-semibold">
            Visual Archive &amp; Atmosphere
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-secondary leading-[0.98] tracking-[-0.015em]">
            The Estate{" "}
            <span className="italic text-secondary">Lookbook.</span>
          </h1>
          <p className="text-secondary/75 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Click any frame to inspect our sunlit white colonnades, manicured garden
            lawn, 250-guest ballroom, and natural Halal dishes in full detail.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 lg:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <GalleryClient items={lookbookItems} />
        </div>
      </section>
    </>
  );
}
