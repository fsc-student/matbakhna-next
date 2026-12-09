import { getSessionCookie } from "better-auth/cookies";
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Pages that need a signed-in user (the real check is in lib/dal.ts).
const protectedPath = /^\/(ar|en)\/(dashboard|admin)(\/|$)/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. Quick, optimistic auth check: no session cookie -> log in first.
  const match = pathname.match(protectedPath);
  if (match && !getSessionCookie(request)) {
    const url = new URL(`/${match[1]}/login`, request.url);
    url.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(url);
  }

  // 2. Locale routing (/ -> /ar or /en).
  return intl(request);
}

export const config = {
  // Everything except API routes, Next.js internals and files with a dot.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
