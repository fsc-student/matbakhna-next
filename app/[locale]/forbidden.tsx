import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function Forbidden() {
  const t = await getTranslations("forbidden");
  return (
    <div className="space-y-4 py-16 text-center">
      <p className="font-mono text-5xl text-bad">403</p>
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <Link href="/" className="text-accent hover:underline">{t("back")}</Link>
    </div>
  );
}
