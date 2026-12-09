import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AuthForm } from "@/components/AuthForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/login">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });
  return { title: t("loginTitle") };
}

export default function LoginPage() {
  return <AuthForm mode="login" showTestGoogle={Boolean(process.env.TEST_OIDC_ISSUER)} />;
}
