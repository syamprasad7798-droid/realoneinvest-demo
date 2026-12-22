// The 3D card in the home banner is clickable (chat bubble open) and starts the tour.
// URL=https://host/base/ OUT=dir node scripts/qa/banner-3d.mjs

import assert from "node:assert/strict";
import { chromium } from "playwright";
const B = process.env.URL ?? "http://localhost:3000/";
const S = process.env.OUT ?? "test-results";
const b = await chromium.launch({ channel: process.env.CHANNEL });
await Promise.all(
  [1440, 1024, 390].map(async (w) => {
    const p = await b.newPage({ viewport: { width: w, height: w === 1440 ? 760 : 860 } });
    await p.goto(B + (process.env.V ? `?v=${process.env.V}` : ""), { waitUntil: "load" });
    await p.waitForTimeout(9000);
    if (w === 390) await p.evaluate(() => scrollTo({ top: 330, behavior: "instant" }));
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${S}/b-${w}.jpg`, type: "jpeg", quality: 65 });
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await p.getByRole("link", { name: /Walk it in 3D/ }).click();
    await p.waitForSelector('button[aria-label="Exit tour"]', { timeout: 45000 });
    await p.waitForTimeout(3000);
    await p.screenshot({ path: `${S}/b-tour-${w}.jpg`, type: "jpeg", quality: 60 });
    console.log("ok banner opens tour", w, p.url());
  }),
);
await b.close();
