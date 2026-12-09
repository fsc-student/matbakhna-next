import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { genericOAuth } from "better-auth/plugins";
import { db } from "./db";

// The local "Google (تجريبي)" provider exists only on our machine (video 161).
// In production TEST_OIDC_ISSUER is not set, so the plugin and its button are off.
const testIssuer = process.env.TEST_OIDC_ISSUER;

// On Vercel preview deployments, BETTER_AUTH_URL is not set: use the deployment's own URL.
const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined;

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL ?? vercelUrl,
  trustedOrigins: vercelUrl ? [vercelUrl] : [],
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "USER", input: false },
    },
  },
  plugins: [
    ...(testIssuer
      ? [
          genericOAuth({
            config: [
              {
                providerId: "test-google",
                discoveryUrl: `${testIssuer}/.well-known/openid-configuration`,
                clientId: process.env.TEST_OIDC_CLIENT_ID ?? "",
                clientSecret: process.env.TEST_OIDC_CLIENT_SECRET ?? "",
                scopes: ["openid", "email", "profile"],
                pkce: true,
              },
            ],
          }),
        ]
      : []),
    nextCookies(), // keep last
  ],
});

export const testSignInEnabled = Boolean(testIssuer);
