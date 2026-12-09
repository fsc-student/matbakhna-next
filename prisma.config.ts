import "dotenv/config";
import { defineConfig } from "prisma/config";

// The CLI (migrate, seed) uses a direct connection when the host gives one
// (Neon on Vercel sets DATABASE_URL_UNPOOLED). The app itself uses DATABASE_URL.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? "",
  },
});
