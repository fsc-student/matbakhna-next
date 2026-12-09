"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { addReview } from "@/lib/data";
import { getSession } from "@/lib/dal";

export type ReviewState = {
  ok?: boolean;
  errors?: { rating?: "rating"; comment?: "comment"; form?: "auth" | "duplicate" | "unknown" };
};

const schema = z.object({
  recipeId: z.coerce.number().int().positive(),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(300).optional(),
});

// Every Server Action is a public POST endpoint: validate everything,
// and take the user from the session, never from the form.
export async function addReviewAction(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  const session = await getSession();
  if (!session) return { errors: { form: "auth" } };

  const parsed = schema.safeParse({
    recipeId: formData.get("recipeId"),
    rating: formData.get("rating") ?? undefined,
    comment: formData.get("comment") || undefined,
  });
  if (!parsed.success) {
    const fields = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        rating: fields.rating ? "rating" : undefined,
        comment: fields.comment ? "comment" : undefined,
        form: fields.recipeId ? "unknown" : undefined,
      },
    };
  }

  try {
    await addReview({ ...parsed.data, userId: session.user.id });
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") {
      return { errors: { form: "duplicate" } };
    }
    console.error(error);
    return { errors: { form: "unknown" } };
  }

  updateTag("reviews");
  return { ok: true };
}
