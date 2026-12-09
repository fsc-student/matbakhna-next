import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { NavLink } from "./NavLink";
import { UserArea } from "./UserArea";

export async function Header({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "nav" });
  return (
    <header className="border-b border-line bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-accent">
          {locale === "ar" ? "مطبخنا" : "Matbakhna"}
        </Link>
        <nav className="flex gap-2">
          <NavLink href="/">{t("home")}</NavLink>
          <NavLink href="/recipes">{t("recipes")}</NavLink>
        </nav>
        <div className="ms-auto flex items-center gap-3">
          {/* The greeting belongs to one user: read per request, never cached. */}
          <Suspense fallback={<div className="h-9 w-40 animate-pulse rounded-lg bg-surface" />}>
            <UserArea locale={locale} />
          </Suspense>
          <LocaleSwitcher label={t("switchLocale")} />
        </div>
      </div>
    </header>
  );
}
