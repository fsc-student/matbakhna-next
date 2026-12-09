import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

// The data module: pages and actions only talk to these functions.

export type RecipeCard = Awaited<ReturnType<typeof getRecipes>>[number];

export async function getRecipes(options: { category?: string } = {}) {
  "use cache";
  cacheLife("hours");
  cacheTag("recipes");
  const recipes = await db.recipe.findMany({
    where: options.category ? { category: { slug: options.category } } : undefined,
    orderBy: { id: "asc" },
    select: {
      id: true,
      title: true,
      titleEn: true,
      minutes: true,
      servings: true,
      image: true,
      category: { select: { name: true, nameEn: true, slug: true } },
    },
  });
  return recipes;
}

export async function getRecipe(id: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("recipes");
  if (!Number.isInteger(id) || id < 1) return null;
  return db.recipe.findUnique({
    where: { id },
    include: { category: true, author: { select: { name: true } } },
  });
}

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return db.category.findMany({ orderBy: { id: "asc" } });
}

export async function getReviews(recipeId: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("reviews");
  return db.review.findMany({
    where: { recipeId },
    orderBy: { createdAt: "desc" },
    select: { id: true, rating: true, comment: true, createdAt: true, userId: true, user: { select: { name: true } } },
  });
}

export async function getLatestReviews(limit = 20) {
  "use cache";
  cacheLife("minutes");
  cacheTag("reviews");
  return db.review.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    select: {
      id: true,
      rating: true,
      comment: true,
      createdAt: true,
      user: { select: { name: true } },
      recipe: { select: { id: true, title: true, titleEn: true } },
    },
  });
}

// Never cached: it belongs to one user.
export async function getUserReviews(userId: string) {
  return db.review.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { id: true, rating: true, comment: true, createdAt: true, recipe: { select: { id: true, title: true, titleEn: true } } },
  });
}

export async function addReview(input: { recipeId: number; userId: string; rating: number; comment?: string }) {
  return db.review.create({ data: input });
}

export async function deleteReview(id: number) {
  return db.review.delete({ where: { id } });
}

export async function addSuggestion(input: { name: string; dish: string; note?: string }) {
  return db.suggestion.create({ data: input });
}
