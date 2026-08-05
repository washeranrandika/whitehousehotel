// Shared TypeScript types across the project

export interface CloudinaryImage {
  publicId: string;
  secureUrl: string;
  width?: number;
  height?: number;
}

export interface MenuItemWithRelations {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  basePrice: number;
  spiceLevel: string;
  prepTime?: number | null;
  isAvailable: boolean;
  isFeatured: boolean;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  images: {
    id: string;
    secureUrl: string;
    publicId: string;
    isPrimary: boolean;
  }[];
  variations: {
    id: string;
    name: string;
    price: number;
    isDefault: boolean;
  }[];
  dietaryTags: {
    id: string;
    name: string;
    slug: string;
    color: string;
  }[];
}

export interface BlogPostWithRelations {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  coverImage?: string | null;
  author: string;
  publishedAt?: Date | null;
  isPublished: boolean;
  isFeatured: boolean;
  category?: {
    id: string;
    name: string;
    slug: string;
  } | null;
  tags: {
    id: string;
    name: string;
    slug: string;
  }[];
}

export interface WeddingPackageWithImages {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  capacity: number;
  includedServices: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  images: {
    id: string;
    secureUrl: string;
    publicId: string;
    isPrimary: boolean;
  }[];
}

export interface TestimonialType {
  id: string;
  author: string;
  role?: string | null;
  content: string;
  rating: number;
  avatar?: string | null;
}

export interface ServiceType {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  features: string[];
  image?: string | null;
  ctaLabel: string;
  ctaHref: string;
}

export interface GalleryImageType {
  id: string;
  publicId: string;
  secureUrl: string;
  title?: string | null;
  category: string;
  width?: number | null;
  height?: number | null;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  eventDate?: string;
  eventType?: string;
}
