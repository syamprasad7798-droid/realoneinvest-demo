import { chromium } from '/home/user/realoneinvest-web/research/tools/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('https://realoneinvest.com/', { waitUntil: 'load' }); await p.waitForTimeout(3000);
const r = await p.evaluate(() => { const c = {}; const add = (k, v) => c[k] = (c[k] || 0) + 1;
  for (const e of document.querySelectorAll('a,button,h1,h2,h3,p,div,section')) { const s = getComputedStyle(e); if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') add('bg ' + s.backgroundColor); add('fg ' + s.color); }
  const f = {}; for (const t of ['body', 'h1', 'h2', 'p', 'a']) { const e = document.querySelector(t); if (e) f[t] = getComputedStyle(e).fontFamily + ' ' + getComputedStyle(e).fontSize; }
  return { top: Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 16), fonts: f, vars: getComputedStyle(document.documentElement).getPropertyValue('--e-global-color-primary') + ' ' + getComputedStyle(document.documentElement).getPropertyValue('--e-global-color-secondary') + ' ' + getComputedStyle(document.documentElement).getPropertyValue('--e-global-color-accent') };
}); console.log(JSON.stringify(r)); await b.close();
