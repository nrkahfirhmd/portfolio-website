import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { GAMES_URL, SITE_URL } from "@/content/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  // The host only picks which site answers; URLs come from SITE_URL, not the request.
  const games = ((await headers()).get("host") ?? "").startsWith("games.");
  return {
    rules: { userAgent: "*", allow: "/", disallow: games ? ["/api/"] : ["/api/", "/work/preview"] },
    sitemap: `${games ? GAMES_URL : SITE_URL}/sitemap.xml`,
  };
}
