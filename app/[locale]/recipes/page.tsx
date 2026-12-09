import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { RecipeCard } from "@/components/RecipeCard";
import { getRecipes } from "@/lib/data";

export async function generateMetadata({ params }: PageProps<"/[locale]/recipes">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "recipes" });
  return { title: t("title"), alternates: { languages: { ar: "/ar/recipes", en: "/en/recipes" } } };
}

export default async function RecipesPage({ params }: PageProps<"/[locale]/recipes">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "recipes" });
  const recipes = await getRecipes();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} locale={locale} />
        ))}
      </div>
    </div>
  );
}
