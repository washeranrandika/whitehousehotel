import { config } from "dotenv";
config({ path: ".env.local" });
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Use DIRECT_URL for Prisma CLI (migrations, db push, generate)
    // Use DATABASE_URL (pooled) in the application PrismaClient
    url: process.env.DIRECT_URL || process.env.DATABASE_URL || "",
  },
  migrations: {
    path: "prisma/migrations",
    seed: "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts",
  },
});
