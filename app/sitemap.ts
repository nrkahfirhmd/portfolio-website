import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { GAMES_URL, PROJECTS, SITE_URL, STORY_SLUGS } from "@/content/site";

const PAGES = ["/", "/work", "/about", "/journey", "/side-quests", "/story"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // games.<domain> is one page: its root (nginx maps it to /games).
  if (((await headers()).get("host") ?? "").startsWith("games.")) return [{ url: `${GAMES_URL}/` }];
  const articles = [...PROJECTS.map((p) => p.slug), ...STORY_SLUGS].map((slug) => `/work/article/${slug}`);
  return [...PAGES, ...articles].map((path) => ({ url: `${SITE_URL}${path}` }));
}
