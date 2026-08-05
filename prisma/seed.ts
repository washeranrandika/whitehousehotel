import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const databaseUrl = "postgresql://neondb_owner:npg_lUx0chDbTa6A@ep-wandering-snow-axi2c5xv.c-4.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require";
const pool = new Pool({ connectionString: databaseUrl });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding White House Hotel database...");

  // ─── Admin User ────────────────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash("Admin@2025!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@whitehousehotel.lk" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@whitehousehotel.lk",
      password: passwordHash,
      role: "ADMIN",
    },
  });
  console.log("✅ Admin user:", admin.email);

  // ─── Menu Categories ───────────────────────────────────────────────────────
  const categoryData = [
    { name: "Rice", slug: "rice", sortOrder: 1 },
    { name: "Seafood", slug: "seafood", sortOrder: 2 },
    { name: "Chicken", slug: "chicken", sortOrder: 3 },
    { name: "Beef & Mutton", slug: "beef-mutton", sortOrder: 4 },
    { name: "Desserts", slug: "desserts", sortOrder: 5 },
    { name: "Beverages", slug: "beverages", sortOrder: 6 },
    { name: "Breakfast", slug: "breakfast", sortOrder: 7 },
    { name: "Wedding Packages", slug: "wedding-packages", sortOrder: 8 },
  ];

  for (const cat of categoryData) {
    await prisma.menuCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log("✅ Menu categories seeded");

  // ─── Dietary Tags ──────────────────────────────────────────────────────────
  const tags = [
    { name: "Halal", slug: "halal", color: "#10B981" },
    { name: "Vegetarian", slug: "vegetarian", color: "#8B5CF6" },
    { name: "Vegan", slug: "vegan", color: "#22C55E" },
    { name: "Gluten-Free", slug: "gluten-free", color: "#F59E0B" },
  ];

  for (const tag of tags) {
    await prisma.dietaryTag.upsert({
      where: { slug: tag.slug },
      update: {},
      create: tag,
    });
  }
  console.log("✅ Dietary tags seeded");

  // ─── Wedding Packages ──────────────────────────────────────────────────────
  const weddingPackages = [
    {
      name: "Pearl Package",
      slug: "pearl-package",
      description: "An intimate and elegant package for smaller celebrations.",
      price: 85000,
      capacity: 100,
      includedServices: ["Buffet dinner", "Floral decoration", "Sound system", "Bridal room", "2 hours hall booking"],
      sortOrder: 1,
    },
    {
      name: "Diamond Package",
      slug: "diamond-package",
      description: "Our most popular mid-tier package with premium inclusions.",
      price: 165000,
      capacity: 200,
      includedServices: ["Premium buffet", "Full decoration", "Sound & lighting", "Bridal room", "Photography support", "3 hours booking", "Parking"],
      isFeatured: true,
      sortOrder: 2,
    },
    {
      name: "Royal Package",
      slug: "royal-package",
      description: "The ultimate luxury wedding experience for grand celebrations.",
      price: 295000,
      capacity: 500,
      includedServices: ["Grand buffet", "Premium decoration", "Professional sound & lights", "Bridal suite", "Photography team", "Full-day booking", "Valet parking", "Wedding coordinator", "Cake"],
      sortOrder: 3,
    },
  ];

  for (const pkg of weddingPackages) {
    await prisma.weddingPackage.upsert({
      where: { slug: pkg.slug },
      update: {},
      create: pkg,
    });
  }
  console.log("✅ Wedding packages seeded");

  // ─── Testimonials ──────────────────────────────────────────────────────────
  const testimonials = [
    { author: "Priya Jayawardena", role: "Wedding Client", content: "Our wedding at White House was absolutely magical. Every detail was perfection!", rating: 5, sortOrder: 1 },
    { author: "Chamara Perera", role: "Regular Diner", content: "The dining experience here is unmatched. The seafood platter is extraordinary.", rating: 5, sortOrder: 2 },
    { author: "Amara Silva", role: "Corporate Event", content: "White House handled our annual corporate dinner flawlessly. Highly recommended!", rating: 5, sortOrder: 3 },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t }).catch(() => {});
  }
  console.log("✅ Testimonials seeded");

  // ─── Services ──────────────────────────────────────────────────────────────
  const services = [
    { name: "Restaurant Dining", slug: "restaurant-dining", description: "Elevated dining with 200+ menu items.", features: ["200+ menu items", "Private dining rooms", "Halal certified", "Kids menu"], ctaLabel: "View Menu", ctaHref: "/menu", sortOrder: 1 },
    { name: "Hotel Accommodation", slug: "hotel-accommodation", description: "Luxuriously appointed rooms and suites.", features: ["Deluxe and suite rooms", "Room service 24/7", "High-speed Wi-Fi", "Concierge"], ctaLabel: "Book a Room", ctaHref: "/contact", sortOrder: 2 },
    { name: "Wedding Hall", slug: "wedding-hall", description: "Breathtaking halls for up to 500 guests.", features: ["Hall for 500 guests", "Dedicated coordinator", "Custom décor", "In-house catering"], ctaLabel: "Explore", ctaHref: "/wedding", sortOrder: 3 },
  ];

  for (const svc of services) {
    await prisma.service.upsert({
      where: { slug: svc.slug },
      update: {},
      create: svc,
    });
  }
  console.log("✅ Services seeded");

  // ─── Menu Items ────────────────────────────────────────────────────────────
  const categories = await prisma.menuCategory.findMany();
  const getCatId = (slug: string) => categories.find(c => c.slug === slug)?.id;

  const menuItems = [
    {
      name: "Sri Lankan Seafood Fried Rice",
      slug: "seafood-fried-rice",
      description: "A highly appetizing Sri Lankan Seafood Fried Rice with prawns and calamari.",
      categoryId: getCatId("rice")!,
      basePrice: 1500,
      spiceLevel: "MEDIUM" as const,
      isFeatured: true,
      images: {
        create: [{ publicId: "local", secureUrl: "/images/food/seafood_fried_rice_1785926143125.png", isPrimary: true }]
      }
    },
    {
      name: "Spicy Devilled Chicken",
      slug: "spicy-devilled-chicken",
      description: "Spicy Devilled Chicken with bell peppers and onions, glossy sauce.",
      categoryId: getCatId("chicken")!,
      basePrice: 1200,
      spiceLevel: "HOT" as const,
      isFeatured: true,
      images: {
        create: [{ publicId: "local", secureUrl: "/images/food/devilled_chicken_1785926153812.png", isPrimary: true }]
      }
    },
    {
      name: "Garlic Butter Prawns",
      slug: "garlic-butter-prawns",
      description: "Garlic Butter Prawns garnished with parsley and lemon wedges.",
      categoryId: getCatId("seafood")!,
      basePrice: 1800,
      spiceLevel: "MILD" as const,
      isFeatured: true,
      images: {
        create: [{ publicId: "local", secureUrl: "/images/food/garlic_butter_prawns_1785926162414.png", isPrimary: true }]
      }
    },
    {
      name: "Sri Lankan Beef Curry",
      slug: "beef-curry",
      description: "Dark, rich Sri Lankan Beef Curry in a clay pot, garnished with curry leaves.",
      categoryId: getCatId("beef-mutton")!,
      basePrice: 1400,
      spiceLevel: "HOT" as const,
      images: {
        create: [{ publicId: "local", secureUrl: "/images/food/beef_curry_1785926171528.png", isPrimary: true }]
      }
    },
    {
      name: "Crispy Hoppers with Luni Miris",
      slug: "hoppers",
      description: "Crispy Sri Lankan Hoppers (Appam) served with bright red spicy Luni Miris.",
      categoryId: getCatId("breakfast")!,
      basePrice: 400,
      spiceLevel: "MEDIUM" as const,
      isFeatured: true,
      images: {
        create: [{ publicId: "local", secureUrl: "/images/food/hoppers_1785926180683.png", isPrimary: true }]
      }
    },
    {
      name: "Watalappam",
      slug: "watalappam",
      description: "Rich brown coconut custard garnished with cashew nuts.",
      categoryId: getCatId("desserts")!,
      basePrice: 600,
      spiceLevel: "NONE" as const,
      images: {
        create: [{ publicId: "local", secureUrl: "/images/food/watalappam_1785926189768.png", isPrimary: true }]
      }
    },
    {
      name: "Chicken Biryani",
      slug: "chicken-biryani",
      description: "Aromatic Chicken Biryani with saffron rice, topped with fried onions and boiled egg.",
      categoryId: getCatId("rice")!,
      basePrice: 1600,
      spiceLevel: "MEDIUM" as const,
      isFeatured: true,
      images: {
        create: [{ publicId: "local", secureUrl: "/images/food/chicken_biryani_1785926200420.png", isPrimary: true }]
      }
    },
    {
      name: "Fish Ambul Thiyal",
      slug: "fish-ambul-thiyal",
      description: "Sour fish curry coated in dark spices, served in a clay pot.",
      categoryId: getCatId("seafood")!,
      basePrice: 1300,
      spiceLevel: "HOT" as const,
    },
    {
      name: "Mutton Korma",
      slug: "mutton-korma",
      description: "Creamy Mutton Korma with rich gravy, garnished with coriander.",
      categoryId: getCatId("beef-mutton")!,
      basePrice: 1900,
      spiceLevel: "MILD" as const,
    },
    {
      name: "Chicken Kottu Roti",
      slug: "chicken-kottu",
      description: "Sri Lankan Chicken Kottu Roti, mixed with vegetables and egg.",
      categoryId: getCatId("chicken")!,
      basePrice: 1100,
      spiceLevel: "MEDIUM" as const,
      isFeatured: true,
    }
  ];

  for (const item of menuItems) {
    if (!item.categoryId) continue;
    await prisma.menuItem.upsert({
      where: { slug: item.slug },
      update: {},
      create: item,
    });
  }
  console.log("✅ Menu Items seeded");

  console.log("\n🎉 Database seeded successfully!");
  console.log("Admin login: admin@whitehousehotel.lk / Admin@2025!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
