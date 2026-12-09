import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AuthForm } from "@/components/AuthForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/signup">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "auth" });
  return { title: t("signupTitle") };
}

export default function SignupPage() {
  return <AuthForm mode="signup" showTestGoogle={Boolean(process.env.TEST_OIDC_ISSUER)} />;
}
