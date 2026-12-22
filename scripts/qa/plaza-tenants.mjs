// Visits every tenant viewpoint and checks that its label is on screen.
// Set PHASE=1, 2 or 3 to check one phase, so the three can run side by side.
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
  const phases = process.env.PHASE ? ["Phase " + process.env.PHASE] : ["Phase 1", "Phase 2", "Phase 3"];
  const expected = { "Phase 1": 13, "Phase 2": 9, "Phase 3": 11 };
  let visited = 0;
  // Names must not cover each other, or the view buttons, in the opening view.
  await p.waitForTimeout(600);
  const overlaps = await p.evaluate(() => {
    const boxes = [...document.querySelectorAll("[data-tenant], [data-pin]")].filter((e) => e.offsetWidth).map((e) => [e, e.getBoundingClientRect()]);
    return boxes.flatMap(([a, r], i) =>
      a.dataset.tenant === undefined
        ? []
        : boxes
            .filter(([b, o], j) => (b.dataset.tenant === undefined || j > i) && r.left < o.right && o.left < r.right && r.top < o.bottom && o.top < r.bottom)
            .map(([b]) => a.textContent + " / " + b.textContent),
    );
  });
  assert.deepEqual(overlaps, []);
  for (const phase of phases) {
    const tab = p.getByRole("group", { name: "Viewpoints by phase" }).getByRole("button", { name: phase });
    const items = p.getByRole("group", { name: phase + " tenants" }).getByRole("button");
    await menu.click();
    await tab.click();
    await p.waitForTimeout(300);
    const covered = await items.evaluateAll((list) =>
      list
        .filter((e) => {
          const r = e.getBoundingClientRect();
          const box = e.closest('[class*="list"]').getBoundingClientRect();
          if (r.bottom > box.bottom) return false;
          return [0.1, 0.3, 0.5, 0.7, 0.9].some((k) => document.elementsFromPoint(r.left + r.width * k, r.top + r.height / 2).indexOf(e) > 1);
        })
        .map((e) => e.textContent),
    );
    assert.deepEqual(covered, [], phase + ": menu covered");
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
    assert.equal(count, expected[phase], phase);
  }
  assert.deepEqual(errors, []);
  console.log("ok", visited, "tenant viewpoints at", width);
} finally {
  await browser.close();
}
