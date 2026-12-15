import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto("http://localhost:3100" + process.argv[2], { waitUntil: "networkidle" });
const r = await p.evaluate(() =>
  [...document.querySelectorAll("body *")]
    .filter((e) => e.getBoundingClientRect().right > 392)
    .slice(0, 8)
    .map((e) => e.tagName + "." + String(e.className).slice(0, 80) + " " + Math.round(e.getBoundingClientRect().right)),
);
console.log(r.join("\n"));
await b.close();
