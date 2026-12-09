import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { RecipeCard as RecipeCardData } from "@/lib/data";

export async function RecipeCard({ recipe, locale }: { recipe: RecipeCardData; locale: string }) {
  const t = await getTranslations({ locale, namespace: "recipes" });
  const en = locale === "en";
  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group block overflow-hidden rounded-xl border border-line bg-surface transition hover:border-accent"
    >
      {recipe.image && (
        <Image
          src={recipe.image}
          alt={en ? recipe.titleEn : recipe.title}
          width={600}
          height={400}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="aspect-[3/2] w-full object-cover"
        />
      )}
      <div className="space-y-2 p-4">
        <h3 className="text-xl font-bold group-hover:text-accent">{en ? recipe.titleEn : recipe.title}</h3>
        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="rounded-full border border-line px-2 py-0.5">{en ? recipe.category.nameEn : recipe.category.name}</span>
          <span>{t("minutes", { count: recipe.minutes })}</span>
        </div>
      </div>
    </Link>
  );
}
