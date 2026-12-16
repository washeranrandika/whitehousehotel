import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "White House Hotel & Family Restaurant",
    short_name: "White House",
    description:
      "100% natural Halal Sri Lankan dining, sunlit boutique suites, and wedding receptions for up to 250 guests.",
    lang: "en",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#1C1916",
    categories: ["food", "travel", "hospitality"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
