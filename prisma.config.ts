import { config } from "dotenv";
config({ path: ".env.local" });
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Use DIRECT_URL for Prisma CLI (migrations, db push, generate)
    // Use DATABASE_URL (pooled) in the application PrismaClient
    url: process.env.DIRECT_URL || process.env.DATABASE_URL || "postgresql://neondb_owner:npg_lUx0chDbTa6A@ep-wandering-snow-axi2c5xv-pooler.c-4.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  },
  migrations: {
    path: "prisma/migrations",
    seed: "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts",
  },
});
