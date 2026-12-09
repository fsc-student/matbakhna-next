import type { Metadata } from "next";
import localFont from "next/font/local";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { routing } from "@/i18n/routing";
import "../globals.css";

// IBM Plex Sans Arabic, served from our own site by next/font (no request to Google).
const plexArabic = localFont({
  variable: "--font-plex-arabic",
  display: "swap",
  src: [
    { path: "../fonts/plex-arabic-400.woff2", weight: "400" },
    { path: "../fonts/plex-arabic-500.woff2", weight: "500" },
    { path: "../fonts/plex-arabic-700.woff2", weight: "700" },
  ],
});
const plexLatin = localFont({
  variable: "--font-plex-latin",
  display: "swap",
  src: [
    { path: "../fonts/plex-latin-400.woff2", weight: "400" },
    { path: "../fonts/plex-latin-500.woff2", weight: "500" },
    { path: "../fonts/plex-latin-700.woff2", weight: "700" },
  ],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { template: `%s | ${t("siteName")}`, default: t("siteName") },
    description: t("description"),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${plexArabic.variable} ${plexLatin.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <Header locale={locale} />
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>
          <footer className="border-t border-line py-6 text-center text-sm text-muted">{t("note")}</footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
