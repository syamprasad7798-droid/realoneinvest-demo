import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const out = path.resolve(process.env.OUT || "out"),
  folder = "test-results/home-lock";
const base = "http://localhost/realoneinvest-demo/";
const capture = process.argv.includes("--baseline");
fs.mkdirSync(folder, { recursive: true });
const browser = await chromium.launch({
  args: ["--disable-gpu", "--disable-lcd-text", "--disable-font-subpixel-positioning", "--font-render-hinting=none"],
  channel: process.env.CHANNEL || "chrome",
});
try {
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (!url.href.startsWith(base)) return route.abort();
      const file = path.resolve(out, decodeURIComponent(url.pathname.slice(new URL(base).pathname.length)) || "index.html");
      if (!file.startsWith(out + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return route.abort();
      return route.fulfill({ path: file });
    });
    await page.goto(base);
    await page.locator(".scenery img.current").waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images]
          .filter((i) => i.src.startsWith(location.origin) && !i.closest("dialog"))
          .map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
      );
      if (document.querySelector(".scenery img.current") !== document.querySelector(".scenery img")) throw Error("Not first slide");
    });
    await page.waitForTimeout(800);
    const file = folder + "/" + width + ".png";
    const shot = await page.screenshot({ fullPage: true, animations: "disabled" });
    if (capture) fs.writeFileSync(file, shot, { flag: "wx" });
    else {
      const pixels = async (img) => sharp(img).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const [a, b] = await Promise.all([pixels(file), pixels(shot)]);
      if (a.info.width !== b.info.width || a.info.height !== b.info.height || !a.data.equals(b.data)) {
        fs.writeFileSync(folder + "/" + width + "-changed.png", shot);
        process.exitCode = 1;
        console.error(width, "homepage changed");
        continue;
      }
    }
    console.log(width, capture ? "saved" : "pixel match");
    await page.close();
  }
} finally {
  await browser.close();
}
