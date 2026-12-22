// BASE=http://localhost:3000 CHANNEL=chrome node scripts/qa/plaza.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
const north = process.env.PLAZA === "north";
const original = (process.env.BASE ?? "http://localhost:3000") + "/showcase/realone-plaza";
const url = original + (north ? "/phases-2-3" : "");
const out = process.env.OUT ?? (north ? "test-results/plaza-north" : "test-results/plaza");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CHANNEL });
try {
  for (const width of [1440, 390]) {
    const mobile = width === 390;
    const p = await browser.newPage({ viewport: { width, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
    const errors = [];
    p.on("console", (msg) => {
      if (/Shader Error|GL_INVALID|feedback loop|WebGL: INVALID/i.test(msg.text())) errors.push(msg.text());
    });
    p.on("pageerror", (error) => errors.push(error.message));
    const button = (name) => p.getByRole("button", { name, exact: true });
    const shot = async (name) => {
      await p.waitForTimeout(320);
      await p.screenshot({ path: out + "/" + name + "-" + width + ".jpg", quality: 94 });
    };
    await p.goto(url, { waitUntil: "load" });
    assert.equal(await p.locator("#photos:visible li").count(), 15);
    await p.locator("h1:visible").waitFor();
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator("canvas").count(), 0);
    await shot("cover");
    const start = Date.now();
    await button("Explore in 3D").click();
    await button("Skip intro").waitFor();
    const ready = Date.now() - start;
    // Count animation callbacks during the continuous fly-in, excluding setup and capture.
    const measure = () =>
      p.evaluate(async () => {
        const gl = document.querySelector("canvas").getContext("webgl2");
        const gpu = gl.getExtension("WEBGL_debug_renderer_info");
        const samples = [];
        await new Promise((resolve) =>
          requestAnimationFrame(function tick(t) {
            samples.push(t);
            if (t - samples[0] >= 5000) resolve();
            else requestAnimationFrame(tick);
          }),
        );
        const gaps = samples
          .slice(1)
          .map((v, i) => v - samples[i])
          .sort((a, b) => a - b);
        return {
          gpu: gpu && gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL),
          fps: Math.round((gaps.length * 10000) / (samples.at(-1) - samples[0])) / 10,
          p95ms: gaps[Math.floor(0.95 * gaps.length)],
        };
      });
    console.log({ width, ready, stage: "intro", ...(await measure()) });
    await button("Skip intro").click();
    await shot("overview");
    await p.emulateMedia({ reducedMotion: "reduce" });
    if (north) {
      await button("Overview").click();
      await button("Whole site").click();
      await button("Go to North aerial").click();
      await shot("north-overview");
    }
    for (const name of north
      ? [
          "frontage",
          "drive",
          "phase-2",
          "corner",
          "shop",
          "crossings",
          "north-court",
          "rear",
          "basin",
          "south-court",
          "phase-3",
          "south-corner",
          "courts",
          "axis",
          "plan",
        ]
      : ["frontage", "entrance", "corner", "paseo", "storefronts", "9984", "rear", "10050", "towers", "curbside", "rear-path", "parking", "plan"]) {
      await button("Next view").click();
      await shot(name);
      if (north && ["frontage", "crossings", "courts", "axis", "plan"].includes(name)) {
        await button("Compare photograph").click();
        const frame = p.locator('section[aria-label*="interactive tour"]:visible img[src*="north-"]');
        await frame.evaluate(async (img) => img.decode());
        assert.ok((await frame.getAttribute("src")).includes("north-"));
        await button("Return to 3D").click();
      }
    }
    await button("Reset view").click();
    if (north) {
      await button("Overview").click();
      await button("Whole site").click();
      await button("Go to North aerial").click();
    }
    await shot("labels");
    await button(north ? "Phase 2" : "Corner tower").click();
    await button("Walk").click();
    await button("Step forward").click();
    await button("Viewpoints").waitFor({ timeout: 3000 });
    // Check an actual short step while the HUD stays unchanged.
    const ground = p.locator("canvas");
    const beforeStep = await ground.screenshot();
    if (mobile) await button("Step forward").tap();
    else await button("Step forward").click();
    await p.waitForTimeout(160);
    assert.ok(!beforeStep.equals(await ground.screenshot()), "Short press should move the view");
    await button("Viewpoints").click();
    await button(north ? "Phase 3" : "Phase 1")
      .last()
      .click();
    await button(north ? "Go to Phase 3" : "Go to Paseo").click();
    await button(north ? "Phase 3" : "Paseo").waitFor();
    await button("Aerial").click();
    await button("Reset view").click();
    await button("Labels").click();
    await button("Settings").click();
    await p.getByLabel("Lighting").selectOption("Evening");
    await p.getByLabel("Quality").selectOption("Balanced");
    await button("Settings").click();
    await shot("evening");
    await button("Compare photograph").click();
    await shot("compare");
    await button("Return to 3D").click();
    await button("Fullscreen").click();
    await button("Exit fullscreen").click();
    await button("Guided tour").click();
    await button("Pause tour").click();
    const canvas = p.locator("canvas");
    await canvas.press("ArrowLeft");
    await canvas.press("Home");
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
    await button("Exit tour").click();
    assert.equal(await canvas.count(), 0);
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await button("Explore in 3D").click();
    await button("Next view").waitFor({ timeout: 5000 });
    assert.equal(await button("Skip intro").count(), 0);
    await button("Exit tour").click();
    await button("Start walking").click();
    await button("Step forward").waitFor();
    await p.waitForTimeout(150);
    const bounds = await canvas.boundingBox();
    console.log("walk canvas", bounds);
    assert.ok(bounds.y >= 0 && bounds.y + bounds.height <= p.viewportSize().height + 1);
    const x = bounds.x + bounds.width / 2,
      y = bounds.y + bounds.height * 0.77;
    if (mobile) await p.touchscreen.tap(x, y);
    else await p.mouse.click(x, y);
    await button("Viewpoints").waitFor({ timeout: 3000 });
    await p.waitForTimeout(1200);
    await shot("walk");
    await canvas.focus();
    const beforeMove = await canvas.screenshot();
    await p.keyboard.down("w");
    await p.waitForTimeout(950);
    await p.keyboard.up("w");
    await shot("along");
    assert.ok(!beforeMove.equals(await canvas.screenshot()), "Held movement should move the camera");
    await p.keyboard.down("w");
    console.log({ width, stage: "walk", ...(await measure()) });
    await p.keyboard.up("w");
    await p.waitForTimeout(500);
    await shot("passage");
    await p.mouse.move(x, y - 130);
    await p.mouse.down();
    await p.mouse.move(x + width * 0.21, y - 130, { steps: 12 });
    await p.mouse.up();
    await p.waitForTimeout(390);
    await shot("glass");
    const still = await canvas.screenshot();
    await p.waitForTimeout(200);
    assert.ok(still.equals(await canvas.screenshot()), "Camera should settle after the drag");
    await button("Viewpoints").click();
    await button(north ? "Phase 3" : "Phase 1")
      .last()
      .click();
    await button(north ? "Go to South corner" : "Go to Curbside").click();
    await p.waitForTimeout(800);
    assert.equal(await canvas.evaluate((c) => getComputedStyle(c).opacity), "1");
    await button("Aerial").click();
    await button("Zoom in").waitFor();
    await p.emulateMedia({ reducedMotion: "reduce" });
    await button("All phases").click();
    const originalCanvas = await canvas.elementHandle();
    await shot("all-phases");
    for (const name of ["Phase 1", "Phase 2", "Phase 3"]) {
      await button(name).waitFor();
    }
    await button("Phase 1").click();
    for (const number of [2, 3, 1]) {
      await button("Walk to Phase " + number).click();
      await button("Phase " + number).waitFor();
      assert.equal(p.url(), url);
      assert.ok(await originalCanvas.evaluate((el) => el === document.querySelector("canvas")));
    }
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await button("Walk to Phase 2").click();
    await button("Stop walking").waitFor({ timeout: 3000 });
    await button("Slow pace").click();
    assert.equal(await button("Slow pace").getAttribute("aria-pressed"), "true");
    await p.waitForTimeout(1400);
    await button("Stop walking").click();
    await button("Walk to Phase 2").waitFor();
    await button("Walk to Phase 2").click();
    await p.waitForTimeout(800);
    await canvas.press("w");
    await button("Walk to Phase 2").waitFor();
    await button("Exit tour").click();
    assert.equal(await canvas.count(), 0);
    assert.deepEqual(errors, []);
    await p.close();
  }
  const page = await browser.newPage();
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : get.call(this, type, ...args);
    };
  });
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("button", { name: "Explore in 3D" }).click();
  await page.getByText("Retry 3D").waitFor();
  console.log("WebGL fallback passed");
} finally {
  await browser.close();
}
