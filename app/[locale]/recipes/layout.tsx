import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCategories } from "@/lib/data";

export default async function RecipesLayout({ children, params }: LayoutProps<"/[locale]/recipes">) {
  const { locale } = await params;
  const [t, categories] = await Promise.all([getTranslations({ locale, namespace: "recipes" }), getCategories()]);

  return (
    <div className="grid gap-8 md:grid-cols-[220px_1fr]">
      <aside className="space-y-4">
        <input
          type="search"
          placeholder={t("search")}
          aria-label={t("search")}
          className="w-full rounded-lg border border-line bg-surface px-3 py-2 placeholder:text-muted"
        />
        <h2 className="text-sm font-bold text-muted">{t("categories")}</h2>
        <ul className="space-y-1">
          <li>
            <Link href="/recipes" className="block rounded-lg px-3 py-2 hover:bg-surface">{t("allCategories")}</Link>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/categories/${c.slug}`} className="block rounded-lg px-3 py-2 hover:bg-surface">
                {locale === "en" ? c.nameEn : c.name}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
      <div>{children}</div>
    </div>
  );
}
