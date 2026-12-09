import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getUserReviews } from "@/lib/data";
import { requireUser } from "@/lib/dal";

async function MyReviews({ locale }: { locale: string }) {
  const user = await requireUser(`/${locale}/dashboard`); // the real check
  const [reviews, t] = await Promise.all([getUserReviews(user.id), getTranslations({ locale, namespace: "dashboard" })]);
  if (reviews.length === 0) return <p className="text-muted">{t("empty")}</p>;
  return (
    <ul className="space-y-3">
      {reviews.map((r) => (
        <li key={r.id} className="rounded-xl border border-line bg-surface p-4">
          <Link href={`/recipes/${r.recipe.id}`} className="font-bold text-accent">
            {locale === "en" ? r.recipe.titleEn : r.recipe.title}
          </Link>
          <span dir="ltr" className="ms-3 font-[system-ui] tracking-wider text-warn">{"★".repeat(r.rating)}</span>
          {r.comment && <p className="mt-1">{r.comment}</p>}
        </li>
      ))}
    </ul>
  );
}

export default async function DashboardPage({ params }: PageProps<"/[locale]/dashboard">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dashboard" });
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-surface" />}>
        <MyReviews locale={locale} />
      </Suspense>
    </div>
  );
}
