import { chromium } from 'playwright';
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
for (const u of process.argv.slice(2)) { const p = await ctx.newPage(); await p.goto(u, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500);
  const r = await p.evaluate(() => { const W = document.documentElement.clientWidth; const wide = [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > W + 2 && getComputedStyle(e).position !== 'fixed').slice(0, 3).map(e => e.tagName + '.' + (e.className || '').toString().split(' ').slice(0, 2).join('.')); return { scrollW: document.documentElement.scrollWidth, clientW: W, wide }; });
  console.log(u, JSON.stringify(r)); await p.close(); }
await b.close();
