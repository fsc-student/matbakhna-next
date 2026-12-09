"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { authClient } from "@/lib/auth-client";

// Only local paths are allowed after login (no open redirect).
function safeCallback(value: string | null) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : null;
}

export function AuthForm({ mode, showTestGoogle }: { mode: "login" | "signup"; showTestGoogle: boolean }) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const result =
      mode === "signup"
        ? await authClient.signUp.email({ name: String(form.get("name")), email, password })
        : await authClient.signIn.email({ email, password });
    setPending(false);

    if (result.error) {
      const code = result.error.code ?? "";
      setError(
        code.includes("INVALID_EMAIL_OR_PASSWORD")
          ? t("errors.invalid")
          : code.includes("USER_ALREADY_EXISTS")
            ? t("errors.exists")
            : code.includes("PASSWORD_TOO_SHORT")
              ? t("errors.short")
              : t("errors.unknown"),
      );
      return;
    }

    const callback = safeCallback(new URLSearchParams(window.location.search).get("callbackUrl"));
    if (callback) window.location.assign(callback);
    else {
      router.push("/");
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{mode === "login" ? t("loginTitle") : t("signupTitle")}</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        {mode === "signup" && (
          <label className="block space-y-1">
            <span className="text-sm text-muted">{t("name")}</span>
            <input name="name" required minLength={2} className="w-full rounded-lg border border-line bg-bg px-3 py-2" />
          </label>
        )}
        <label className="block space-y-1">
          <span className="text-sm text-muted">{t("email")}</span>
          <input name="email" type="email" required dir="ltr" className="w-full rounded-lg border border-line bg-bg px-3 py-2" />
        </label>
        <label className="block space-y-1">
          <span className="text-sm text-muted">{t("password")}</span>
          <input name="password" type="password" required minLength={8} dir="ltr" className="w-full rounded-lg border border-line bg-bg px-3 py-2" />
        </label>
        {error && <p role="alert" className="text-sm text-bad">{error}</p>}
        <button type="submit" disabled={pending} className="w-full rounded-lg bg-accent py-2 font-medium text-bg disabled:opacity-60">
          {pending ? t("pending") : mode === "login" ? t("loginButton") : t("signupButton")}
        </button>
      </form>
      {showTestGoogle && (
        <button
          type="button"
          onClick={() => authClient.signIn.social({ provider: "test-google", callbackURL: "/" })}
          className="w-full rounded-lg border border-line py-2 hover:bg-bg"
        >
          {t("testGoogle")}
        </button>
      )}
      <p className="text-sm text-muted">
        {mode === "login" ? t("noAccount") : t("haveAccount")}{" "}
        <Link href={mode === "login" ? "/signup" : "/login"} className="text-accent hover:underline">
          {mode === "login" ? t("signupButton") : t("loginButton")}
        </Link>
      </p>
    </div>
  );
}
