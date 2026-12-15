// Check every old URL in research/05-url-mapping.csv against the running site.
// Expect: 301/308 chain ending in a 200, or 410 for removed URLs. Usage: node scripts/qa/redirects.mjs
import fs from "node:fs";
const base = process.env.BASE ?? "http://localhost:3100";
const rows = fs.readFileSync("research/05-url-mapping.csv", "utf8").trim().split("\n").slice(1);
const parse = (line) => {
  const out = [];
  let cur = "",
    q = false;
  for (const c of line) {
    if (c === '"') q = !q;
    else if (c === "," && !q) {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  out.push(cur);
  return out;
};
let ok = 0;
const bad = [];
const check = async (oldUrl, expectGone) => {
  const u = new URL(oldUrl);
  if (!/^(www\.)?realoneinvest\.com$/.test(u.hostname)) {
    ok++;
    return;
  } // external (booking site etc.)
  let path = u.pathname + u.search,
    hops = 0,
    status = 0;
  for (;;) {
    const r = await fetch(base + path, { redirect: "manual" });
    status = r.status;
    if ([301, 302, 307, 308].includes(status) && hops < 4) {
      path = new URL(r.headers.get("location"), base).pathname + new URL(r.headers.get("location"), base).search;
      hops++;
      continue;
    }
    break;
  }
  const good = expectGone ? status === 410 : status === 200 && hops <= 2;
  if (good) ok++;
  else bad.push(`${status} hops=${hops} ${oldUrl} -> ${path}`);
};
const queue = rows.map(parse);
const workers = Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const [old, , , , http] = queue.shift();
    await check(old, http === "410");
  }
});
await Promise.all(workers);
console.log(`${ok} ok, ${bad.length} bad`);
console.log(bad.slice(0, 60).join("\n"));
process.exit(bad.length ? 1 : 0);
