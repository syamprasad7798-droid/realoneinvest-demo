// A tab left open across a deploy must refresh itself once and open the tour,
// and must stop at the retry message if the files are still missing.
// URL=https://host/properties/realone-plaza/ node scripts/qa/plaza-stale.mjs
import assert from "node:assert/strict";
import { chromium } from "playwright";
const url = process.env.URL ?? "http://localhost:3000/properties/realone-plaza";
const browser = await chromium.launch({ channel: process.env.CHANNEL });
const chunks = /_next\/static\/chunks\/.*\.js/;
async function open(name, { gone, forever, button = "Explore in 3D", expected, loads }) {
  const p = await (await browser.newContext({ viewport: { width: 1440, height: 850 } })).newPage();
  let count = 0;
  p.on("load", () => count++);
  await p.goto(url, { waitUntil: "networkidle" });
  if (gone) {
    const known = new Set(await p.evaluate(() => [...document.scripts].map((s) => s.src)));
    // Only the lazy 3D files disappear; the page's own scripts still load.
    await p.route(chunks, (r) => (known.has(r.request().url()) || (count > 1 && !forever) ? r.continue() : r.fulfill({ status: 404, body: "" })));
  }
  await p.getByRole("button", { name: button }).click();
  await p.getByRole("button", { name: expected }).waitFor({ timeout: 45000 });
  await p.waitForTimeout(1000);
  assert.equal(count, loads, name + ": page loads");
  console.log("ok", name);
}
try {
  await Promise.all([
    open("current page", { expected: /Skip intro/, loads: 1 }),
    open("page from before a deploy", { gone: true, expected: /Skip intro/, loads: 2 }),
    open("walking from before a deploy", { gone: true, button: "Start walking", expected: /Step forward/, loads: 2 }),
    open("files missing for good", { gone: true, forever: true, expected: /Retry 3D/, loads: 2 }),
  ]);
} finally {
  await browser.close();
}
