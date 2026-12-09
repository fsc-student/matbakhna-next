"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { deleteReview } from "@/lib/data";
import { requireAdminForAction } from "@/lib/dal";

export async function deleteReviewAction(formData: FormData) {
  await requireAdminForAction(); // first line: only ADMIN may delete
  const id = z.coerce.number().int().positive().parse(formData.get("id"));
  await deleteReview(id);
  updateTag("reviews");
}
