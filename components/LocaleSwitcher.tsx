"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

// Keeps the current page and switches only the language.
export function LocaleSwitcher({ label }: { label: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "ar" ? "en" : "ar";
  return (
    <Link
      href={pathname}
      locale={other}
      lang={other}
      className="rounded-lg border border-line px-3 py-2 text-sm hover:bg-surface"
    >
      {label}
    </Link>
  );
}
