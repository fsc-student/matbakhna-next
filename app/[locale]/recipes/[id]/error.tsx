"use client";

import { useTranslations } from "next-intl";

export default function RecipeError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = useTranslations("error");
  return (
    <div className="space-y-4 rounded-xl border border-bad/50 bg-bad/10 p-8">
      <h2 className="text-2xl font-bold">{t("title")}</h2>
      {error.digest && <p className="font-mono text-sm text-muted">{error.digest}</p>}
      <button type="button" onClick={() => retry()} className="rounded-lg bg-accent px-5 py-2 font-medium text-bg">
        {t("retry")}
      </button>
    </div>
  );
}
