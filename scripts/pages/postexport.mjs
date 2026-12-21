// GitHub Pages demo: finish the static export in out/.
// - .nojekyll so Pages serves the _next/ folder
// - robots.txt that blocks indexing of the demo
// - one tiny redirect page per old WordPress URL (Pages cannot run src/proxy.ts)
// Usage: PAGES_BASE_PATH=/realoneinvest-demo node scripts/pages/postexport.mjs
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
const base = process.env.PAGES_BASE_PATH ?? "";
const map = JSON.parse(fs.readFileSync("src/lib/redirect-map.json", "utf8"));

fs.writeFileSync(path.join(out, ".nojekyll"), "");
// A demo copy must not compete with realoneinvest.com in search results.
fs.writeFileSync(path.join(out, "robots.txt"), "User-agent: *\nDisallow: /\n");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
let made = 0,
  skipped = 0;
for (const [from, to] of Object.entries(map.redirects)) {
  // Skip odd keys (encoded junk, protocol fragments) and anything that would overwrite a real page.
  if (!/^\/[a-z0-9\-_/.%]*$/i.test(from) || from.includes("..")) {
    skipped++;
    continue;
  }
  const dir = path.join(out, from);
  const file = path.join(dir, "index.html");
  if (fs.existsSync(file)) {
    skipped++;
    continue;
  }
  const dest = esc(to.startsWith("/") ? base + (to.endsWith("/") || to.includes("#") || to.includes("?") ? to : `${to}/`) : to);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    file,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Moved | RealOne Invest</title><link rel="canonical" href="${dest}"><meta http-equiv="refresh" content="0; url=${dest}"></head><body><p>This page has moved: <a href="${dest}">${dest}</a></p></body></html>`,
  );
  made++;
}
console.log(`postexport: .nojekyll written; ${made} redirect pages, ${skipped} skipped`);
