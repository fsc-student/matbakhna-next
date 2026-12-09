import "server-only";
import { headers } from "next/headers";
import { forbidden } from "next/navigation";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { auth } from "./auth";

// The real checks: they read and validate the session on the server.

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireUser(callbackPath?: string) {
  const session = await getSession();
  if (!session) {
    const locale = await getLocale();
    const query = callbackPath ? `?callbackUrl=${encodeURIComponent(callbackPath)}` : "";
    return redirect({ href: `/login${query}`, locale });
  }
  return session.user;
}

export async function requireAdmin(callbackPath?: string) {
  const user = await requireUser(callbackPath);
  if (user.role !== "ADMIN") forbidden(); // 403
  return user;
}

// For Server Actions: no redirects, just a yes or no.
export async function requireAdminForAction() {
  const session = await getSession();
  if (!session || session.user.role !== "ADMIN") throw new Error("FORBIDDEN");
  return session.user;
}
