import type { MetadataRoute } from "next";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/ar/admin", "/en/admin", "/ar/dashboard", "/en/dashboard"] },
    sitemap: `${site}/sitemap.xml`,
  };
}
