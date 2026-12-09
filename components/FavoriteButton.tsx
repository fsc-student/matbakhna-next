"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function FavoriteButton({ recipeId }: { recipeId: number }) {
  const [saved, setSaved] = useState(false);
  const t = useTranslations("recipe");
  return (
    <button
      type="button"
      data-recipe={recipeId}
      onClick={() => setSaved((s) => !s)}
      className={`rounded-lg border px-4 py-2 ${saved ? "border-bad text-bad" : "border-line hover:bg-surface"}`}
    >
      {saved ? t("saved") : t("save")}
    </button>
  );
}
