import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { FavoriteButton } from "@/components/FavoriteButton";
import { routing } from "@/i18n/routing";
import { getRecipe, getRecipes } from "@/lib/data";
import { Reviews, ReviewsSkeleton } from "./Reviews";

export async function generateStaticParams() {
  const recipes = await getRecipes();
  return recipes.map((r) => ({ id: String(r.id) }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/recipes/[id]">): Promise<Metadata> {
  const { locale, id } = await params;
  const recipe = await getRecipe(Number(id));
  if (!recipe) return {};
  const t = await getTranslations({ locale, namespace: "recipes" });
  const en = locale === "en";
  const title = en ? recipe.titleEn : recipe.title;
  const category = en ? recipe.category.nameEn : recipe.category.name;
  return {
    title,
    description: `${title} - ${category} - ${t("minutes", { count: recipe.minutes })}`,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/recipes/${recipe.id}`])),
    },
    openGraph: { title, images: [{ url: `/og/${recipe.id}-${locale}.png`, width: 1200, height: 630 }] },
  };
}

export default async function RecipePage({ params }: PageProps<"/[locale]/recipes/[id]">) {
  const { locale, id } = await params;
  const recipe = await getRecipe(Number(id));
  if (!recipe) notFound();

  const [t, tr] = await Promise.all([
    getTranslations({ locale, namespace: "recipe" }),
    getTranslations({ locale, namespace: "recipes" }),
  ]);
  const en = locale === "en";
  const title = en ? recipe.titleEn : recipe.title;

  return (
    <article className="space-y-8">
      {recipe.image && (
        <Image
          src={recipe.image}
          alt={title}
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 900px"
          preload
          className="aspect-[5/2] w-full rounded-2xl object-cover"
        />
      )}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">{title}</h1>
          <div className="flex flex-wrap gap-3 text-muted">
            <span className="rounded-full border border-line px-3 py-1">{en ? recipe.category.nameEn : recipe.category.name}</span>
            <span>{tr("minutes", { count: recipe.minutes })}</span>
            <span>{tr("servings", { count: recipe.servings })}</span>
            {recipe.author && <span>{t("by", { name: recipe.author.name })}</span>}
          </div>
        </div>
        <FavoriteButton recipeId={recipe.id} />
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section className="rounded-xl border border-line bg-surface p-6">
          <h2 className="mb-3 text-xl font-bold">{t("ingredients")}</h2>
          <ul className="list-disc space-y-1 ps-6">
            {(en ? recipe.ingredientsEn : recipe.ingredients).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section className="rounded-xl border border-line bg-surface p-6">
          <h2 className="mb-3 text-xl font-bold">{t("steps")}</h2>
          <ol className="list-decimal space-y-1 ps-6">
            {(en ? recipe.stepsEn : recipe.steps).map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>
      </div>

      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews recipeId={recipe.id} locale={locale} />
      </Suspense>
    </article>
  );
}
