// Run axe-core (WCAG 2.2 AA) on each path at 1440 and 390. Usage: node scripts/qa/axe.mjs /path ...
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const base = process.env.BASE ?? "http://localhost:3100";
const b = await chromium.launch();
let total = 0;
for (const path of process.argv.slice(2)) {
  for (const width of [1440, 390]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(base + path, { waitUntil: "load" });
    const r = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).exclude("iframe").analyze();
    for (const v of r.violations) {
      total++;
      console.log(`${path} @${width} [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}) e.g. ${v.nodes[0].target.join(" ")}`);
    }
    await ctx.close();
  }
}
console.log(`${total} violation groups`);
await b.close();
