// Let's Connect band and footer on every kind of page, plus the newsletter panel.
// URL=https://host/base/ OUT=dir node scripts/qa/footer.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
const base = (process.env.URL ?? "http://localhost:3000/").replace(/\?.*$/, "");
const v = process.env.V ? `?v=${process.env.V}` : "";
const out = process.env.OUT ?? "test-results/footer";
fs.mkdirSync(out, { recursive: true });
const root = new URL(base).pathname;
// Static HTML check of every page, found by following the site's own links
const seen = new Set(["", "privacy", "terms", "disclosures"]);
const fails = [];
let connect = 0;
let wave = [...seen];
while (wave.length) {
  const found = new Set();
  const queue = [...wave];
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let p; (p = queue.shift()) !== undefined;) {
        const res = await fetch(base + (p ? p + "/" : "") + v);
        const html = await res.text();
        const foot = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
        if (!res.ok || !foot.includes("Newsletter") || /Mupparaju|Srini/.test(foot)) fails.push(`${p} (${res.status})`);
        if (html.includes("data-connect")) connect++;
        else console.log("no connect band:", p);
        for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
          if (!href.startsWith(root)) continue;
          const path = href
            .slice(root.length)
            .replace(/[?#].*$/, "")
            .replace(/\/$/, "");
          if (!/\.\w{2,4}$/.test(path) && !seen.has(path)) found.add(path);
        }
      }
    }),
  );
  wave = [...found].filter((p) => !seen.has(p));
  wave.forEach((p) => seen.add(p));
}
assert.deepEqual(fails, []);
console.log(`ok footer on ${seen.size} pages, connect band on ${connect}`);
const browser = await chromium.launch({ channel: process.env.CHANNEL });
try {
  await Promise.all(
    [1440, 1024, 390].map(async (width) => {
      const p = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      for (const path of ["", "invest/eb5/", "services/investment-advice/"]) {
        await p.goto(base + path + v, { waitUntil: "load" });
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `sideways scroll ${path} ${width}`);
        await p.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
        await p.waitForTimeout(900);
        const y = await p.evaluate(() => document.querySelector("[data-connect]").getBoundingClientRect().top + scrollY);
        const h = await p.evaluate(() => document.body.scrollHeight);
        await p.addStyleTag({ content: "header{position:static!important}chat-widget{display:none!important}" });
        await p.screenshot({
          path: `${out}/foot-${width}-${path.replace(/\W/g, "") || "home"}.jpg`,
          fullPage: true,
          type: "jpeg",
          quality: 65,
          clip: { x: 0, y, width, height: h - y },
        });
      }
      await p.getByRole("button", { name: "Newsletter" }).click();
      const email = p.frameLocator('iframe[title="Newsletter"]').getByPlaceholder("Email");
      await email.waitFor({ timeout: 20000 });
      await p.waitForTimeout(600);
      await p.screenshot({ path: `${out}/newsletter-${width}.jpg`, type: "jpeg", quality: 65 });
      await p.keyboard.press("Escape");
      await p.getByRole("dialog").waitFor({ state: "hidden" });
      console.log("ok footer and newsletter", width);
    }),
  );
} finally {
  await browser.close();
}
