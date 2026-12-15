import redirectsData from "../../content/redirects.json";

const OLD_HOSTS = ["https://realoneinvest.com", "http://realoneinvest.com", "https://www.realoneinvest.com"];
const map = new Map<string, string>();
for (const r of redirectsData.redirects) {
  map.set(r.source.toLowerCase(), r.destination);
  map.set(r.source.toLowerCase().replace(/\/$/, ""), r.destination);
}

/** Rewrite a link that points at the old WordPress site to its new path. External links pass through. */
export function mapHref(href: string): string {
  if (!href) return href;
  let path = href;
  for (const h of OLD_HOSTS) {
    if (href.startsWith(h)) {
      path = href.slice(h.length) || "/";
      break;
    }
  }
  if (path === href && /^https?:/.test(href)) return href;
  const [p, hash] = path.split("#");
  if (!p) return hash ? `#${hash}` : "/";
  const target = map.get(p.toLowerCase()) ?? map.get(p.toLowerCase().replace(/\/$/, ""));
  if (target) return target;
  return p.replace(/\/$/, "") || "/";
}

/** Only images we host ourselves are rendered; old-site images that 404 are skipped. */
export function localImage(src?: string | null): string | null {
  return src && src.startsWith("/media/") ? src : null;
}

export function youTubeId(url: string) {
  return url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? null;
}
