"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";

/**
 * Drop-in replacement for next/image.
 *
 * Remote images hosted on Cloudinary or Unsplash are resized by those
 * services' own CDNs, so they don't consume Vercel Image Optimization
 * transformations. Local images (/public, static imports) still use the
 * default Next.js optimizer.
 */

const cloudinaryLoader: ImageLoader = ({ src, width, quality }) => {
  const transform = `f_auto,c_limit,w_${width},q_${quality ?? "auto"}`;
  return src.replace("/upload/", `/upload/${transform}/`);
};

const unsplashLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.toString();
};

function pickLoader(src: ImageProps["src"]): ImageLoader | undefined {
  if (typeof src !== "string") return undefined;
  if (src.includes("res.cloudinary.com") && src.includes("/upload/")) {
    return cloudinaryLoader;
  }
  if (src.includes("images.unsplash.com")) return unsplashLoader;
  return undefined;
}

export type { ImageProps, StaticImageData } from "next/image";

export default function SmartImage({ alt, ...props }: ImageProps) {
  const loader = props.loader ?? pickLoader(props.src);
  return loader ? (
    <Image alt={alt} {...props} loader={loader} />
  ) : (
    <Image alt={alt} {...props} />
  );
}
