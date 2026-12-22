// The home page keeps realoneinvest.com's section order. Saves full-page shots.
// URL=https://host/ OUT=dir node scripts/qa/home-order.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
const url = process.env.URL ?? "http://localhost:3000/";
const out = process.env.OUT ?? "test-results/home";
fs.mkdirSync(out, { recursive: true });
const order = [
  "Secure Steady Returns",
  "Portfolio Under Management",
  "Who We Are",
  "What We Do",
  "Our Investment Properties",
  "Network With All Things Growth",
  "Latest news updates",
  "What they’re saying",
  "Video testimonials from our happy clients",
];
const browser = await chromium.launch({ channel: process.env.CHANNEL });
try {
  await Promise.all(
    [1440, 390].map(async (width) => {
      const p = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      await p.goto(url, { waitUntil: "load" });
      await p.waitForTimeout(1000);
      const tops = await p.evaluate(
        (order) =>
          order.map((t) => {
            const e = [...document.querySelectorAll("main h2, main h3, main dt, main .lux-eyebrow, main a .font-serif")].find(
              (e) => e.offsetHeight && e.textContent.trim().toLowerCase().startsWith(t.toLowerCase()),
            );
            return e ? e.getBoundingClientRect().top + scrollY : null;
          }),
        order,
      );
      tops.forEach((y, i) => assert.ok(y !== null && (i === 0 || y > tops[i - 1]), order[i] + " out of order at " + width));
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, "sideways scroll");
      const height = await p.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 600) {
        await p.evaluate((y) => scrollTo(0, y), y);
        await p.waitForTimeout(90);
      }
      await p.evaluate(() => scrollTo(0, 0));
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${out}/home-${width}.jpg`, fullPage: true, type: "jpeg", quality: 60 });
      console.log("ok home order", width);
    }),
  );
} finally {
  await browser.close();
}
