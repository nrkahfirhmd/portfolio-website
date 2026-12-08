import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Two sites in one app: games.<domain> serves only /games (nginx maps its "/" to /games), and the
 * main domain never serves /games. "games." is matched by prefix so games.localhost:3000/games works in dev.
 */
export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const host = request.headers.get("host") ?? "";
  const path = nextUrl.pathname;
  // Behind nginx, request.url is the internal address (localhost:3000), so build public URLs from the headers.
  const proto = request.headers.get("x-forwarded-proto") ?? nextUrl.protocol.replace(":", "");
  const redirectTo = (h: string, p: string) => NextResponse.redirect(`${proto}://${h}${p}${nextUrl.search}`, 308);

  if (host.startsWith("games.")) {
    // nginx maps games.<domain>/ to /games (a rewrite from here fails behind nginx, see DEPLOY.md);
    // the page itself is /games, so nothing else under it, and not "/" itself, is served.
    if (path === "/games") return NextResponse.next();
    if (path === "/" || path.startsWith("/games/")) return new NextResponse("Not found", { status: 404 });
    // Static files (public/), the contact form's API, and the image optimizer stay reachable.
    const isAsset = /\.[a-z0-9]+$/i.test(path) && path !== "/sitemap.xml";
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
