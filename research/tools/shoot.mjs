// usage: node shoot.mjs <url> <outdir> <name>  -> <name>-1440.png, <name>-390.png, <name>.txt, <name>.links.json
// Plain Playwright Chromium, no bot-detection evasion. If a site serves a challenge page, record it and move on.
import { chromium } from 'playwright';
import fs from 'fs';
const [,, url, outdir, name] = process.argv;
fs.mkdirSync(outdir, { recursive: true });
const b = await chromium.launch();
for (const [w, h, mob] of [[1440, 900, false], [390, 844, true]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob });
  const p = await ctx.newPage();
  let status = 'ERR';
  try { const r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); status = r ? r.status() : 'none'; } catch (e) { status = 'ERR ' + e.message.slice(0, 100); }
  await p.waitForTimeout(4000);
  try { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } window.scrollTo(0, 0); }); } catch {}
  await p.waitForTimeout(1500);
  try { await p.screenshot({ path: `${outdir}/${name}-${w}.png`, fullPage: true, timeout: 60000 }); } catch { await p.screenshot({ path: `${outdir}/${name}-${w}.png` }).catch(()=>{}); }
  if (w === 1440) {
    const title = await p.title().catch(()=> '');
    const text = await p.evaluate(() => document.body ? document.body.innerText : '').catch(() => '');
    const links = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => [a.innerText.trim().slice(0, 80), a.href])).catch(() => []);
    fs.writeFileSync(`${outdir}/${name}.txt`, `URL: ${url}\nFINAL: ${p.url()}\nSTATUS: ${status}\nTITLE: ${title}\n\n${text}`);
    fs.writeFileSync(`${outdir}/${name}.links.json`, JSON.stringify(links, null, 1));
  }
  console.log(name, w, status, p.url());
  await ctx.close();
}
await b.close();
