// Fails the build when any page, property or post in the Phase 1 inventory has no destination on the new site.
// A destination is a page this app renders, reached directly or through the redirect map; spam URLs must be 410.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const inv = JSON.parse(fs.readFileSync("research/content-inventory.json", "utf8"));
const map = JSON.parse(fs.readFileSync("src/lib/redirect-map.json", "utf8"));
const gone = new Set(map.gone);

// Static routes: every page.tsx under src/app without a [dynamic] segment.
const pages = new Set();
const walk = (dir, url) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) walk(path.join(dir, e.name), e.name.startsWith("(") ? url : `${url}/${e.name}`);
    else if (e.name === "page.tsx" && !url.includes("[")) pages.add(url || "/");
  }
};
walk(path.join(root, "src/app"), "");
// Dynamic routes, from the content files that feed generateStaticParams.
const json = (d) =>
  fs
    .readdirSync(d)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(d, f), "utf8")));
for (const o of json("content/offerings")) pages.add(`/invest/offerings/${o.slug}`);
for (const k of ["lease", "sale"]) for (const l of json(`content/listings/${k}`)) pages.add(`/properties/for-${k}/${l.slug}`);
for (const p of json("content/posts")) pages.add(`/${p.section}/${p.slug}`);

const norm = (p) => {
  try {
    p = decodeURIComponent(p);
  } catch {}
  return (
    p
      .toLowerCase()
      .replace(/\/{2,}/g, "/")
      .replace(/\/+$/, "") || "/"
  );
};
function resolve(url) {
  const key = norm(new URL(url).pathname);
  if (gone.has(key)) return "410";
  if (pages.has(key)) return key;
  for (let k = key; k; k = k.lastIndexOf("/") > 0 ? k.slice(0, k.lastIndexOf("/")) : "") {
    const d = map.redirects[k];
    if (d) return pages.has(d.split("?")[0]) ? d : null;
  }
  return null;
}

const missing = [];
const check = (kind, url) => {
  if (!url || !/realoneinvest\.com/.test(url)) return;
  if (!resolve(url)) missing.push(`${kind}: ${url}`);
};
inv.pages.forEach((p) => check("page", p.url));
inv.properties.forEach((p) => check("property", p.sourceUrl));
inv.news.forEach((n) => check("post", n.sourceUrl));

if (missing.length) {
  console.error(`check-content: ${missing.length} inventory items have no destination on the new site:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-content: ${inv.pages.length} pages, ${inv.properties.length} properties and ${inv.news.length} posts all resolve (${pages.size} routes).`);
