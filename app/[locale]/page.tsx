import { getTranslations } from "next-intl/server";
import { RecipeCard } from "@/components/RecipeCard";
import { Link } from "@/i18n/navigation";
import { getRecipes } from "@/lib/data";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const recipes = await getRecipes();
  const latest = [...recipes].reverse().slice(0, 6);

  return (
    <div className="space-y-10">
      <div className="rounded-xl border border-warn/50 bg-warn/10 px-6 py-4 text-center text-lg font-bold text-warn">
        {locale === "ar" ? "🌙 وصفات رمضان صارت جاهزة" : "🌙 Ramadan recipes are here"}
      </div>
      <section className="rounded-2xl border border-line bg-surface p-10">
        <h1 className="text-4xl font-bold">{t("title")}</h1>
        <p className="mt-3 text-lg text-muted">{t("subtitle")}</p>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{t("latest")}</h2>
          <Link href="/recipes" className="text-accent hover:underline">{t("all")}</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
