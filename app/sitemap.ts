import type { MetadataRoute } from "next";
import { getRecipes } from "@/lib/data";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const recipes = await getRecipes();
  const paths = ["", "/recipes", ...recipes.map((r) => `/recipes/${r.id}`)];
  return paths.map((path) => ({
    url: `${site}/ar${path}`,
    alternates: { languages: { ar: `${site}/ar${path}`, en: `${site}/en${path}` } },
  }));
}
