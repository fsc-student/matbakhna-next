import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getReviews } from "@/lib/data";
import { getSession } from "@/lib/dal";
import { ReviewsClient, type ReviewItem } from "./ReviewsClient";

export async function Reviews({ recipeId, locale }: { recipeId: number; locale: string }) {
  const [reviews, session, t] = await Promise.all([
    getReviews(recipeId),
    getSession(),
    getTranslations({ locale, namespace: "recipe" }),
  ]);

  // Latin digits in Arabic too, like the rest of the course.
  const dateFormat = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en", { day: "numeric", month: "long", year: "numeric" });
  const items: ReviewItem[] = reviews.map((r) => ({
    id: r.id,
    name: r.user.name,
    rating: r.rating,
    comment: r.comment,
    date: dateFormat.format(r.createdAt),
  }));
  const alreadyReviewed = Boolean(session && reviews.some((r) => r.userId === session.user.id));

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{t("reviews")}</h2>
      <ReviewsClient
        recipeId={recipeId}
        reviews={items}
        userName={session?.user.name ?? null}
        canReview={Boolean(session) && !alreadyReviewed}
      />
      {!session && (
        <Link href={`/login?callbackUrl=${encodeURIComponent(`/${locale}/recipes/${recipeId}`)}`} className="inline-block text-accent hover:underline">
          {t("loginToReview")}
        </Link>
      )}
    </section>
  );
}

export function ReviewsSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true">
      <div className="h-7 w-40 animate-pulse rounded bg-surface" />
      <div className="h-20 animate-pulse rounded-xl bg-surface" />
      <div className="h-20 animate-pulse rounded-xl bg-surface" />
    </div>
  );
}
