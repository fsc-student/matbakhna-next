// Seed for مطبخنا.
// Production (the default): categories, the eight recipes and ONE admin user (سارة).
// Local demo data (all five users and their reviews): SEED_DEMO_DATA=1 npx prisma db seed
// Safe to run on every deploy: existing rows are left as they are.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { hashPassword } from "better-auth/crypto";
import { PrismaClient } from "../generated/prisma/client";
import { categories, recipes, reviews, users } from "./seed-data";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL }),
});

const DEMO_PASSWORD = "demo-pass-2026"; // fictional, for the course demo only
const demo = process.env.SEED_DEMO_DATA === "1";

async function main() {
  const people = demo ? users : users.filter((u) => u.role === "ADMIN");
  const hash = await hashPassword(DEMO_PASSWORD);

  for (const u of people) {
    await db.user.upsert({
      where: { id: u.id },
      update: {},
      create: { ...u, emailVerified: true },
    });
    await db.account.upsert({
      where: { id: `acc_${u.id}` },
      update: {},
      create: { id: `acc_${u.id}`, accountId: u.id, providerId: "credential", userId: u.id, password: hash },
    });
  }

  for (const c of categories) {
    await db.category.upsert({ where: { id: c.id }, update: {}, create: c });
  }

  const ids = new Set(people.map((u) => u.id));
  for (const r of recipes) {
    const authorId = r.authorId && ids.has(r.authorId) ? r.authorId : null;
    await db.recipe.upsert({
      where: { id: r.id },
      update: {},
      create: { ...r, authorId, image: `/images/recipes/${r.id}.jpg` },
    });
  }

  if (demo) {
    for (const [recipeId, userId, rating, comment, daysAgo] of reviews) {
      await db.review.upsert({
        where: { recipeId_userId: { recipeId, userId } },
        update: {},
        create: { recipeId, userId, rating, comment, createdAt: new Date(Date.now() - daysAgo * 86_400_000) },
      });
    }
  }

  // Keep the id counters after the fixed ids above.
  await db.$executeRawUnsafe(`SELECT setval(pg_get_serial_sequence('categories','id'), (SELECT MAX(id) FROM categories))`);
  await db.$executeRawUnsafe(`SELECT setval(pg_get_serial_sequence('recipes','id'), (SELECT MAX(id) FROM recipes))`);

  const counts = { users: await db.user.count(), categories: await db.category.count(), recipes: await db.recipe.count() };
  console.log(`Seed done (${demo ? "demo" : "production"}):`, counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
