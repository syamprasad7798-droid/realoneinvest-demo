// Opens every header menu on desktop and phone, checks it fits, and saves a screenshot.
// URL=https://host/ OUT=dir node scripts/qa/nav.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
const url = process.env.URL ?? "http://localhost:3000/";
const out = process.env.OUT ?? "test-results/nav";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CHANNEL });
async function desktop(width) {
  const p = await browser.newPage({ viewport: { width, height: 800 } });
  await p.goto(url, { waitUntil: "load" });
  const nav = p.getByRole("navigation", { name: "Main" });
  for (const t of await nav.locator("button[aria-expanded]").all()) {
    const name = (await t.innerText()).trim().toLowerCase();
    await t.hover();
    await p.waitForTimeout(900);
    assert.equal(await t.getAttribute("aria-expanded"), "true", name);
    await p.screenshot({ path: `${out}/${name}-${width}.jpg`, quality: 85 });
    const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    assert.equal(wide, false, name + ": sideways scroll at " + width);
  }
  console.log("ok desktop", width);
}
async function use() {
  const p = await browser.newPage({ viewport: { width: 1440, height: 800 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(url, { waitUntil: "load" });
  const nav = p.getByRole("navigation", { name: "Main" });
  const invest = nav.getByRole("button", { name: "Invest" });
  // Keyboard: open, move into the links, close with Escape and return to the trigger.
  await invest.focus();
  await p.keyboard.press("Enter");
  await p.keyboard.press("Tab");
  await p.waitForTimeout(300);
  assert.match(await p.evaluate(() => document.activeElement.getAttribute("href") ?? ""), /\/invest/, "Tab enters the panel");
  await p.keyboard.press("Escape");
  await p.waitForTimeout(400);
  assert.equal(await invest.getAttribute("aria-expanded"), "false", "Escape closes");
  // Pointer: the preview follows the hovered link, and the link works.
  await p.mouse.move(700, 700);
  await invest.hover();
  await p.waitForTimeout(500);
  await nav.getByRole("link", { name: /^EB-5/ }).hover();
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${out}/hover-1440.jpg`, quality: 85 });
  await nav.getByRole("link", { name: /^EB-5/ }).click();
  await p.waitForURL(/invest\/eb5/);
  await p.mouse.move(700, 700);
  await p.waitForTimeout(700);
  assert.equal(await invest.getAttribute("aria-expanded"), "false", "closes after navigating");
  await p.screenshot({ path: `${out}/current-1440.jpg`, quality: 85 });
  assert.deepEqual(errors, []);
  console.log("ok keyboard, preview and links");
}
async function phone(width) {
  const p = await browser.newPage({ viewport: { width, height: 844 }, hasTouch: true });
  await p.goto(url, { waitUntil: "load" });
  await p.getByRole("button", { name: "Open menu" }).tap();
  const menu = p.getByRole("navigation", { name: "Mobile" });
  await p.waitForTimeout(500);
  const bar = await p.getByRole("dialog").getByRole("link", { name: "Invest Now" }).boundingBox();
  assert.ok(bar.y + bar.height <= 844, "Invest Now is on screen at " + width);
  await p.waitForFunction(() => document.querySelector("chat-widget"), null, { timeout: 15000 }).catch(() => {});
  await p.screenshot({ path: `${out}/phone-${width}.jpg` });
  for (const name of ["About", "Properties", "Services", "Invest"]) {
    await menu.getByRole("button", { name }).tap();
    await p.waitForTimeout(450);
    await p.screenshot({ path: `${out}/phone-${name.toLowerCase()}-${width}.jpg` });
  }
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, "sideways scroll at " + width);
  await menu.getByRole("button", { name: "About" }).tap();
  await menu.getByRole("link", { name: /^Testimonials/ }).tap();
  await p.waitForURL(/about\/testimonials/);
  await menu.waitFor({ state: "hidden" });
  console.log("ok phone", width);
}
try {
  await Promise.all([desktop(1440), desktop(1280), desktop(1024), use(), phone(390), phone(768)]);
} finally {
  await browser.close();
}
