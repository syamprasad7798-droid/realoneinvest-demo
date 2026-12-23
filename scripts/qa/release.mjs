// Run against the built application. Browser traffic stays local to avoid
// submitting analytics, loading chat widgets or touching production services.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:http";
import { promisify } from "node:util";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const main = "/showcase/realone-plaza";
const alias = main + "/phases-2-3";
const host = "127.0.0.1";
const probe = createServer();
probe.listen(0, host);
await once(probe, "listening");
const { port } = probe.address();
await promisify(probe.close.bind(probe))();
const base = "http://" + host + ":" + port;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", host, "--port", String(port)], { stdio: "inherit" });
let browser;
try {
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw Error("Next server exited before tests");
    const res = await fetch(base + main, { method: "HEAD", signal: AbortSignal.timeout(5000) }).catch(() => null);
    if (res) break;
    await delay(150);
  }
  for (const path of ["/", main, alias]) {
    const res = await fetch(base + path, { redirect: "manual" });
    assert.equal(res.status, 200, path);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
    assert.equal(res.headers.get("x-robots-tag"), "noindex");
    assert.equal(res.headers.has("x-powered-by"), false);
    assert.ok((await res.text()).includes("<h1"));
  }
  const redirect = await fetch(base + main + "/?review=1", { redirect: "manual" });
  assert.equal(redirect.status, 308);
  assert.equal(new URL(redirect.headers.get("location"), base).href, base + main + "?review=1");
  const redirects = spawn(process.execPath, ["scripts/qa/redirects.mjs"], { stdio: "inherit", env: { ...process.env, BASE: base } });
  assert.equal((await once(redirects, "exit"))[0], 0, "Legacy redirects failed");

  browser = await chromium.launch({ channel: process.env.CHANNEL });
  for (const mobile of [false, true]) {
    const context = await browser.newContext({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", (r) =>
      r
        .request()
        .url()
        .startsWith(base + "/")
        ? r.continue()
        : r.abort(),
    );
    const button = (name) => page.getByRole("button", { name, exact: true });
    const canvas = page.locator("canvas");
    async function checkAccessibility(label) {
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).exclude("iframe").analyze();
      const issues = result.violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary]);
      assert.deepEqual(issues, [], label);
    }
    await page.goto(base + (mobile ? alias : main));
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator("#photos .ri-wall > a[href] img").count(), 16);
    await checkAccessibility("Tour cover");
    const texture = "**/media/showcase/realone-plaza/gateway.jpg";
    if (!mobile) {
      let resume;
      const hold = new Promise((r) => {
        resume = r;
      });
      await page.route(
        texture,
        async (r) => {
          await hold;
          await r.abort();
        },
        { times: 1 },
      );
      const requested = page.waitForRequest(texture);
      await button("Start walking").click();
      await requested;
      await button("Cancel").click();
      resume();
      await button("Start walking").waitFor();
      await page.route(texture, (r) => r.abort(), { times: 1 });
      await button("Start walking").click();
      await button("Retry 3D").waitFor();
      assert.equal(await canvas.count(), 0);
      await button("Retry 3D").click();
      await button("Walk").click();
    } else await button("Start walking").tap();
    await button("Walk to Phase 2").waitFor();
    const original = await canvas.elementHandle();
    await checkAccessibility("Walking controls");
    for (const phase of [2, 3, 1]) {
      await button("Walk to Phase " + phase).click();
      await button("Phase " + phase).waitFor();
      assert.ok(await original.evaluate((el) => el === document.querySelector("canvas")));
    }
    if (!mobile) {
      await canvas.evaluate((el) => el.dispatchEvent(new Event("webglcontextlost", { cancelable: true })));
      await button("Retry 3D").waitFor();
      assert.equal(await canvas.count(), 0);
      await button("Retry 3D").click();
    }
    await button("Exit tour").click();
    await button("Explore in 3D").waitFor();
    assert.equal(await canvas.count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
    console.log(mobile ? "Touch release checks passed" : "Desktop release checks passed");
  }
} finally {
  server.kill("SIGTERM");
  await browser?.close();
}
