// Screenshot pages at 390 and 1440. Usage: node scripts/qa/shoot.mjs /path1 /path2 ...
import { chromium } from "playwright";
import fs from "node:fs";
const base = process.env.BASE ?? "http://localhost:3100";
const out = process.env.OUT ?? "/tmp/shots";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const path of process.argv.slice(2)) {
  for (const width of [390, 1440]) {
    const p = await b.newPage({ viewport: { width, height: width === 390 ? 844 : 900 }, deviceScaleFactor: 1 });
    const res = await p.goto(base + path, { waitUntil: "load" });
    await p.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await p.waitForTimeout(1500);
    const name = (path.replace(/\//g, "_") || "_") + `-${width}.png`;
    await p.screenshot({ path: `${out}/${name}`, fullPage: true });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(res?.status(), path, width, "scrollWidth", sw, name);
    await p.close();
  }
}
await b.close();
