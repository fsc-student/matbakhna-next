import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getSession } from "@/lib/dal";
import { SignOutButton } from "./SignOutButton";

export async function UserArea({ locale }: { locale: string }) {
  const [session, t] = await Promise.all([getSession(), getTranslations({ locale, namespace: "nav" })]);

  if (!session) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <Link href="/login" className="rounded-lg px-3 py-2 hover:bg-surface">{t("login")}</Link>
        <Link href="/signup" className="rounded-lg bg-accent px-3 py-2 font-medium text-bg">{t("signup")}</Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted">{t("hello", { name: session.user.name })}</span>
      <Link href="/dashboard" className="rounded-lg px-3 py-2 hover:bg-surface">{t("dashboard")}</Link>
      {session.user.role === "ADMIN" && (
        <Link href="/admin" className="rounded-lg px-3 py-2 text-violet hover:bg-surface">{t("admin")}</Link>
      )}
      <SignOutButton label={t("logout")} />
    </div>
  );
}
