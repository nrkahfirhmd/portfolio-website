import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Two sites in one app: games.<domain> serves only /games (nginx maps its "/" to /games), and the
 * main domain never serves /games. "games." is matched by prefix so games.localhost:3000/games works in dev.
 */
/**
 * AI crawlers and AI fetchers by user-agent token; they get llms.txt instead of the HTML page.
 * Search crawlers (Googlebot, Bingbot, Applebot) are left out on purpose: serving them other content is cloaking.
 * Google-Extended and Applebot-Extended are robots.txt tokens only, never sent as a user-agent.
 */
const AI_BOTS = /GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|PerplexityBot|Perplexity-User|CCBot|Bytespider|Meta-ExternalAgent|Meta-ExternalFetcher|cohere-ai|MistralAI-User|DuckAssistBot|YouBot/i;

export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const host = request.headers.get("host") ?? "";
  const path = nextUrl.pathname;
  // Behind nginx, request.url is the internal address (localhost:3000), so build public URLs from the headers.
  const proto = request.headers.get("x-forwarded-proto") ?? nextUrl.protocol.replace(":", "");
  const redirectTo = (h: string, p: string) => NextResponse.redirect(`${proto}://${h}${p}${nextUrl.search}`, 308);

  if (host.startsWith("games.")) {
    // Agents that ask for Markdown (Accept: text/markdown), and known AI crawlers, get llms.txt instead of the HTML page.
    // A redirect, not a rewrite: rewrites fail behind nginx (see DEPLOY.md).
    const page = path === "/games" || path === "/";
    // 307, not 308: a cache must not keep sending browsers (Accept: text/html) to the Markdown.
    const agent = request.headers.get("accept")?.includes("text/markdown") || AI_BOTS.test(request.headers.get("user-agent") ?? "");
    if (page && agent) return NextResponse.redirect(`${proto}://${host}/llms.txt`, 307);
    // nginx maps games.<domain>/ to /games (a rewrite from here fails behind nginx, see DEPLOY.md);
    // the page itself is /games, so nothing else under it, and not "/" itself, is served.
    if (path === "/games") return NextResponse.next();
    // Local dev has no nginx: games.localhost:3000/ shows the page itself (a rewrite is fine without the proxy).
    if (path === "/" && /^games\.localhost(:\d+)?$/.test(host)) return NextResponse.rewrite(new URL("/games", request.url));
    if (path === "/" || path.startsWith("/games/")) return new NextResponse("Not found", { status: 404 });
    // Static files (public/), the contact form's API, and the image optimizer stay reachable.
    // robots.txt and sitemap.xml answer per host (app/robots.ts, app/sitemap.ts).
    const isAsset = /\.[a-z0-9]+$/i.test(path);
    if (isAsset || path === "/api/contact" || path.startsWith("/_next/")) return NextResponse.next();
    return new NextResponse("Not found", { status: 404 });
  }

  if (path === "/games" || path.startsWith("/games/")) {
    return redirectTo(`games.${host.replace(/^www\./, "")}`, path.replace(/^\/games/, "") || "/");
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
