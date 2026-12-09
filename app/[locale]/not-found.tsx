import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <div className="space-y-4 py-16 text-center">
      <p className="font-mono text-5xl text-muted">404</p>
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <Link href="/recipes" className="text-accent hover:underline">{t("link")}</Link>
    </div>
  );
}
