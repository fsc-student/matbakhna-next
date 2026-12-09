"use client";

import { useActionState, useOptimistic, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { addReviewAction, type ReviewState } from "./actions";

export type ReviewItem = {
  id: number;
  name: string;
  rating: number;
  comment: string | null;
  date: string;
  pending?: boolean;
};

const initialState: ReviewState = {};

function Stars({ value }: { value: number }) {
  return (
    <span dir="ltr" className="font-[system-ui] tracking-wider text-warn" aria-label={`${value}/5`}>
      {"★".repeat(value)}
      <span className="text-line">{"★".repeat(5 - value)}</span>
    </span>
  );
}

export function ReviewsClient({
  recipeId,
  reviews,
  userName,
  canReview,
}: {
  recipeId: number;
  reviews: ReviewItem[];
  userName: string | null;
  canReview: boolean;
}) {
  const t = useTranslations("recipe");
  const tf = useTranslations("reviewForm");
  const locale = useLocale();
  const formRef = useRef<HTMLFormElement>(null);

  const [optimistic, addOptimistic] = useOptimistic(reviews, (list, item: ReviewItem) => [item, ...list]);

  const [state, formAction, pending] = useActionState(async (prev: ReviewState, formData: FormData) => {
    const rating = Number(formData.get("rating"));
    if (rating >= 1 && rating <= 5 && userName) {
      addOptimistic({
        id: -1,
        name: userName,
        rating,
        comment: String(formData.get("comment") ?? "") || null,
        date: new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en", { day: "numeric", month: "long", year: "numeric" }).format(new Date()),
        pending: true,
      });
    }
    const result = await addReviewAction(prev, formData);
    if (result.ok) formRef.current?.reset();
    return result;
  }, initialState);

  const count = optimistic.length;
  const avg = count ? (optimistic.reduce((s, r) => s + r.rating, 0) / count).toFixed(1) : null;

  return (
    <div className="space-y-6">
      {avg && <p className="text-muted">{t("average", { avg, count })}</p>}

      {count === 0 ? (
        <p className="text-muted">{t("noReviews")}</p>
      ) : (
        <ul className="space-y-3">
          {optimistic.map((r) => (
            <li
              key={r.id}
              className={`rounded-xl border border-line bg-surface p-4 transition ${r.pending ? "opacity-50" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <strong>{r.name}</strong>
                <Stars value={r.rating} />
                <span className="text-sm text-muted">{r.date}</span>
                {r.pending && <span className="text-sm text-accent">{tf("saving")}</span>}
              </div>
              {r.comment && <p className="mt-2">{r.comment}</p>}
            </li>
          ))}
        </ul>
      )}

      {canReview && !state.ok && (
        <form ref={formRef} action={formAction} className="space-y-4 rounded-xl border border-line bg-surface p-6">
          <h3 className="text-lg font-bold">{tf("title")}</h3>
          <input type="hidden" name="recipeId" value={recipeId} />
          <fieldset>
            <legend className="mb-2 text-sm text-muted">{tf("rating")}</legend>
            <div className="flex gap-2" dir="ltr">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="flex cursor-pointer items-center gap-1 rounded-lg border border-line px-3 py-1 has-checked:border-warn has-checked:text-warn">
                  <input type="radio" name="rating" value={n} className="sr-only" />
                  {n} ★
                </label>
              ))}
            </div>
            {state.errors?.rating && <p className="mt-2 text-sm text-bad">{tf(`errors.${state.errors.rating}`)}</p>}
          </fieldset>
          <label className="block space-y-2">
            <span className="text-sm text-muted">{tf("comment")}</span>
            <textarea name="comment" rows={3} maxLength={400} className="w-full rounded-lg border border-line bg-bg p-3" />
            {state.errors?.comment && <span className="text-sm text-bad">{tf(`errors.${state.errors.comment}`)}</span>}
          </label>
          {state.errors?.form && <p className="text-sm text-bad">{tf(`errors.${state.errors.form}`)}</p>}
          <button type="submit" disabled={pending} className="rounded-lg bg-accent px-5 py-2 font-medium text-bg disabled:opacity-60">
            {pending ? tf("pending") : tf("submit")}
          </button>
        </form>
      )}
      {state.ok && <p className="text-ok">{tf("done")}</p>}
    </div>
  );
}
