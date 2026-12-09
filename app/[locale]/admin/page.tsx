import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { getLatestReviews } from "@/lib/data";
import { requireAdmin } from "@/lib/dal";
import { deleteReviewAction } from "./actions";

async function AdminReviews({ locale }: { locale: string }) {
  await requireAdmin(`/${locale}/admin`); // the real check: ADMIN only, else 403
  const [reviews, t] = await Promise.all([getLatestReviews(), getTranslations({ locale, namespace: "admin" })]);
  if (reviews.length === 0) return <p className="text-muted">{t("empty")}</p>;
  return (
    <ul className="space-y-3">
      {reviews.map((r) => (
        <li key={r.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-surface p-4">
          <strong>{locale === "en" ? r.recipe.titleEn : r.recipe.title}</strong>
          <span>{r.user.name}</span>
          <span dir="ltr" className="font-[system-ui] tracking-wider text-warn">{"★".repeat(r.rating)}</span>
          {r.comment && <span className="text-muted">{r.comment}</span>}
          <form action={deleteReviewAction} className="ms-auto">
            <input type="hidden" name="id" value={r.id} />
            <button type="submit" className="rounded-lg border border-bad/60 px-3 py-1 text-bad hover:bg-bad/10">
              {t("delete")}
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default async function AdminPage({ params }: PageProps<"/[locale]/admin">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "admin" });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{t("title")}</h1>
        <p className="text-muted">{t("subtitle")}</p>
      </div>
      <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-surface" />}>
        <AdminReviews locale={locale} />
      </Suspense>
    </div>
  );
}
