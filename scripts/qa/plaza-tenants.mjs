// Visits every tenant viewpoint and checks that its label is on screen.
// URL=https://host/properties/realone-plaza/ OUT=dir WIDTH=1440 node scripts/qa/plaza-tenants.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
const out = process.env.OUT ?? "test-results/plaza-tenants";
const width = Number(process.env.WIDTH ?? 1440);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CHANNEL });
try {
  const p = await browser.newPage({ viewport: { width, height: width < 700 ? 844 : 900 }, reducedMotion: "reduce" });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.URL ?? "http://localhost:3000/properties/realone-plaza");
  await p.getByRole("button", { name: "Explore in 3D" }).click();
  const menu = p.locator('[aria-expanded][class*="switcher"]');
  await menu.waitFor({ timeout: 120000 });
  let visited = 0;
  for (const phase of ["Phase 1", "Phase 2", "Phase 3"]) {
    const tab = p.getByRole("group", { name: "Viewpoints by phase" }).getByRole("button", { name: phase });
    const items = p.getByRole("group", { name: phase + " tenants" }).getByRole("button");
    await menu.click();
    await tab.click();
    await p.screenshot({ path: `${out}/menu-${phase.at(-1)}-${width}.jpg` });
    const count = await items.count();
    for (let i = 0; i < count; i++) {
      if (i) {
        await menu.click();
        await tab.click();
      }
      const name = (await items.nth(i).innerText()).trim();
      await items.nth(i).click();
      await p.waitForTimeout(500);
      const active = p.locator("[data-tenant][data-active]:visible");
      assert.equal(await active.count(), 1, name + ": label missing");
      assert.equal((await active.innerText()).trim(), name);
      await p.screenshot({ path: `${out}/${phase.at(-1)}-${String(i + 1).padStart(2, "0")}-${width}.jpg`, quality: 70 });
      visited++;
    }
    console.log(phase, count);
  }
  assert.equal(visited, 33);
  assert.deepEqual(errors, []);
  console.log("ok", visited, "tenant viewpoints at", width);
} finally {
  await browser.close();
}
