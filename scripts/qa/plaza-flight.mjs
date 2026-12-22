// The home page's scroll flight loads its 3D model, follows the scroll and falls back to a photograph.
// URL=https://host/base/ OUT=dir node scripts/qa/plaza-flight.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
const url = (process.env.URL ?? "http://localhost:3000/") + (process.env.V ? `?v=${process.env.V}` : "");
const out = process.env.OUT ?? "test-results/flight";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CHANNEL });
const seek = (p, at) =>
  p.evaluate((at) => {
    const e = document.querySelector("[data-flight]");
    scrollTo({ top: e.getBoundingClientRect().top + scrollY + (e.offsetHeight - innerHeight) * at, behavior: "instant" });
  }, at);
try {
  await Promise.all(
    [1440, 390].map(async (width) => {
      const p = await browser.newPage({ viewport: { width, height: 844 }, hasTouch: width < 500, isMobile: width < 500 });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => /plaza|webgl/i.test(m.text()) && console.log(width, m.type(), m.text().slice(0, 300)));
      await p.goto(url, { waitUntil: "load" });
      await p.waitForTimeout(1500);
      assert.equal(await p.locator("[data-flight] canvas").count(), 0, "3D must wait for scrolling");
      await seek(p, 0.001);
      const t = Date.now();
      await p.waitForSelector('[data-flight="ready"]', { timeout: 45000 });
      console.log("3D ready", width, Date.now() - t, "ms");
      for (const at of [0, 0.14, 0.28, 0.42, 0.56, 0.66, 0.76, 0.86, 0.94, 1]) {
        await seek(p, at);
        await p.waitForTimeout(1700);
        await p.screenshot({ path: `${out}/flight-${width}-${String(Math.round(at * 100)).padStart(3, "0")}.jpg`, type: "jpeg", quality: 65 });
      }
      await p.locator("[data-flight] button", { hasText: /^Phase 1$/ }).click();
      await p.waitForFunction(() => document.querySelector('[data-flight] [aria-current="step"]')?.textContent === "Phase 1", null, { timeout: 8000 });
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, "sideways scroll");
      assert.deepEqual(errors, []);
      console.log("ok flight", width);
    }),
  );
  const q = await browser.newPage({ viewport: { width: 1440, height: 844 }, reducedMotion: "reduce" });
  await q.goto(url, { waitUntil: "load" });
  await seek(q, 0);
  await q.waitForTimeout(2000);
  assert.equal(await q.locator("[data-flight]").getAttribute("data-flight"), "still");
  await q.screenshot({ path: `${out}/flight-still.jpg`, type: "jpeg", quality: 65 });
  console.log("ok reduced motion shows the photograph");
} finally {
  await browser.close();
}
