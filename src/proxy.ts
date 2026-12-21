import { NextResponse, type NextRequest } from "next/server";
import map from "@/lib/redirect-map.json";

/**
 * Old WordPress URLs: 301 to the new page, or 410 for the spam and junk URLs the old site
 * accumulated (research/redirects.json). Over 1,000 entries, so they live here rather than
 * in next.config redirects (Vercel caps those at 1,024).
 */
const redirects = map.redirects as Record<string, string>;
const gone = new Set(map.gone);

function norm(path: string) {
  let p = path;
  try {
    p = decodeURIComponent(p);
  } catch {}
  p = p.toLowerCase().replace(/\/{2,}/g, "/");
  return p.replace(/\/+$/, "") || "/";
}

const GONE_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page removed | RealOne Invest</title><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.25rem;color:#14201e"><h1>This page has been removed</h1><p>It is no longer part of realoneinvest.com.</p><p><a href="/" style="color:#1f6f63">Go to the home page</a></p></body></html>`;

const goneResponse = () => new NextResponse(GONE_HTML, { status: 410, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } });

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const key = norm(pathname);
  if (gone.has(key)) return goneResponse();
  let dest = redirects[key];
  // Old pagination and mangled variants (/old-page/2/, /old-page/https:/…) follow their parent page.
  for (let k = key, i = 0; !dest && i < 4 && k.lastIndexOf("/") > 0; i++) {
    k = k.slice(0, k.lastIndexOf("/"));
    dest = redirects[k];
  }
  if (dest) return NextResponse.redirect(new URL(dest, request.url), 301);
  // One hop for old trailing-slash URLs (next.config sets skipTrailingSlashRedirect).
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const canonical = new URL(request.url);
    canonical.pathname = pathname.replace(/\/+$/, "") || "/";
    return NextResponse.redirect(canonical, 308);
  }
  const res = NextResponse.next();
  // Keep preview hosts (*.vercel.app) out of search results; only realoneinvest.com is indexed.
  if (!/(^|\.)realoneinvest\.com$/.test(request.nextUrl.hostname)) res.headers.set("x-robots-tag", "noindex");
  return res;
}

export const config = {
  // Skip Next.js internals, images and files with an extension.
  matcher: ["/((?!_next/|media/|brand/|favicon.ico|robots.txt|sitemap.xml|.*\\.[a-z0-9]{2,5}$).*)"],
};
