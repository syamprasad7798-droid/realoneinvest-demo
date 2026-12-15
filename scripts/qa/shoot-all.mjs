// Full-page JPEG screenshots of every URL in /sitemap.xml at 390 and 1440 into research/screens/new/.
import { chromium } from "playwright";
import fs from "node:fs";
const base = process.env.BASE ?? "http://localhost:3100";
const out = "research/screens/new";
fs.mkdirSync(out, { recursive: true });
const xml = await (await fetch(base + "/sitemap.xml")).text();
const paths = [...xml.matchAll(/<loc>https:\/\/realoneinvest\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const b = await chromium.launch();
const only = process.env.ONLY;
const queue = paths.filter((p) => !only || p === only).flatMap((p) => [390, 1440].map((w) => [p, w]));
let done = 0;
const bad = [];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const [path, width] = queue.shift();
      const ctx = await b.newContext({ viewport: { width, height: width === 390 ? 844 : 900 } });
      const p = await ctx.newPage();
      try {
        await p.goto(base + path, { waitUntil: "load", timeout: 30000 });
        await p.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 700) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 40));
          }
          window.scrollTo(0, 0);
        });
        await p.waitForTimeout(600);
        const name = (path === "/" ? "home" : path.slice(1).replace(/\//g, "__")) + `-${width}.jpg`;
        await p.screenshot({ path: `${out}/${name}`, fullPage: true, type: "jpeg", quality: 60, timeout: 60000 });
        const sw = await p.evaluate(() => document.documentElement.scrollWidth);
        if (sw > width) bad.push(`${path} @${width} overflows (${sw}px)`);
      } catch (e) {
        bad.push(`${path} @${width} ${e.message.split("\n")[0]}`);
      }
      await ctx.close();
      done++;
    }
  }),
);
await b.close();
console.log(`${done} screenshots in ${out}`);
if (bad.length) console.log(bad.join("\n"));
