// usage: node axe.mjs <out.json> <url>...   axe-core scan (WCAG 2.x A/AA) at 1440 and 390
import { chromium } from 'playwright'; import AxeBuilder from '@axe-core/playwright'; import fs from 'fs';
const [,, out, ...urls] = process.argv; const res = {};
const b = await chromium.launch();
for (const u of urls) for (const [w, h, m] of [[1440, 900, false], [390, 844, true]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: m }); const p = await ctx.newPage();
  await p.goto(u, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(3000);
  const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  res[`${u}@${w}`] = r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, count: v.nodes.length, examples: v.nodes.slice(0, 3).map(n => n.target.join(' ') + ' :: ' + (n.html || '').slice(0, 160)) }));
  console.log(u, w, r.violations.length); await ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1)); await b.close();
