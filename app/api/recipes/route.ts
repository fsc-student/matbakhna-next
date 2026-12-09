import type { NextRequest } from "next/server";
import { getRecipes } from "@/lib/data";

// GET /api/recipes?q=...
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  const recipes = await getRecipes();
  const data = recipes
    .filter((r) => r.title.includes(q) || r.titleEn.toLowerCase().includes(q.toLowerCase()))
    .map((r) => ({ id: r.id, title: r.title, category: r.category.name, minutes: r.minutes }));
  return Response.json({ data });
}
