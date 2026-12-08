import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Two sites in one app: games.<domain> serves only /games (as "/"), and the main
 * domain never serves /games. "games." is matched by prefix so games.localhost:3000 works in dev.
 */
export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const host = request.headers.get("host") ?? "";
  const path = nextUrl.pathname;

  if (host.startsWith("games.")) {
    if (path === "/") return NextResponse.rewrite(new URL("/games", request.url));
    if (path === "/games" || path.startsWith("/games/")) {
      const url = nextUrl.clone();
      url.host = host;
      url.pathname = "/";
      return NextResponse.redirect(url, 308);
    }
    // Static files (public/), the contact form's API, and the image optimizer stay reachable.
    const isAsset = /\.[a-z0-9]+$/i.test(path) && path !== "/sitemap.xml";
    if (isAsset || path === "/api/contact" || path.startsWith("/_next/")) return NextResponse.next();
    return new NextResponse("Not found", { status: 404 });
  }

  if (path === "/games" || path.startsWith("/games/")) {
    const url = nextUrl.clone();
    url.host = `games.${host.replace(/^www\./, "")}`;
    url.pathname = path.replace(/^\/games/, "") || "/";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
