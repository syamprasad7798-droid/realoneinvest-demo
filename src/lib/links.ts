import redirectMap from "@/lib/redirect-map.json";

const OLD_HOSTS = ["https://realoneinvest.com", "http://realoneinvest.com", "https://www.realoneinvest.com", "http://www.realoneinvest.com"];
const redirects = redirectMap.redirects as Record<string, string>;

// Legacy links embedded in article copy that weren't in the WordPress URL inventory.
const articleLinks: Record<string, string> = {
  "/property-seller-services": "/services/seller",
  "/property-buyer-services": "/services/buyer",
  "/property-investment-advice": "/services/investment-advice",
  "/property-management-services": "/insights/24-7-access-how-tech-revolutionized-property-management",
  "/properties-for-sale-dallas-tx": "/properties/for-sale",
  "/properties-for-investment-dallas-tx": "/invest/offerings",
  "/success-stories": "/about/testimonials",
  "/blog/maximize-returns-proven-strategies-for-property-investment": "/insights/maximize-returns-proven-strategies-for-property-investment",
  "/blog/leasing-vs-buying-commercial-property-little-elm": "/insights/leasing-vs-buying-commercial-property-little-elm",
};

function norm(path: string) {
  let p = path;
  try {
    p = decodeURIComponent(p);
  } catch {}
  return (
    p
      .toLowerCase()
      .replace(/\/{2,}/g, "/")
      .replace(/\/+$/, "") || "/"
  );
}

/** Rewrite a link that points at the old WordPress site to its new path (same map as proxy.ts). External links pass through. */
export function mapHref(href: string): string {
  if (!href) return href;
  let path = href;
  for (const h of OLD_HOSTS) {
    if (href.startsWith(h)) {
      path = href.slice(h.length) || "/";
      break;
    }
  }
  if (path === href && /^(https?:|mailto:|tel:)/.test(href)) return href;
  const [p, hash] = path.split("#");
  if (!p) return hash ? `#${hash}` : "/";
  const [pathname, query] = p.split("?");
  if (pathname.startsWith("/wp-content/uploads/")) return pathname.replace("/wp-content/uploads/", "/media/");
  const key = norm(pathname);
  const target = redirects[key] ?? articleLinks[key];
  if (target) return target;
  return (pathname.replace(/\/+$/, "") || "/") + (query ? `?${query}` : "") + (hash ? `#${hash}` : "");
}

/** Only images we host ourselves are rendered; old-site images that 404 are skipped. */
export function localImage(src?: string | null): string | null {
  return src && src.startsWith("/media/") ? src : null;
}

export function youTubeId(url: string) {
  return url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? null;
}
