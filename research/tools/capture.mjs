// A3 capture: render each URL, open tabs/accordions, extract everything in DOM order, screenshot 1440 + 390.
// usage: node capture.mjs <queue.txt> <workers>
import { chromium } from 'playwright';
import fs from 'fs'; import path from 'path';
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const RAW = `${R}/raw/pages`, HTML = `${R}/raw/html`, SHOTS = `${R}/screens/current`;
for (const d of [RAW, HTML, SHOTS]) fs.mkdirSync(d, { recursive: true });
const [,, qfile, nw = '2'] = process.argv;
const spam = new Set(JSON.parse(fs.readFileSync(`${R}/raw/spam-urls.json`, 'utf8')));
const queue = fs.readFileSync(qfile, 'utf8').split('\n').filter(Boolean);
const seen = new Set(queue.map(norm));
const discovered = [];
function norm(u) { try { const x = new URL(u); x.hash = ''; if (!x.pathname.endsWith('/') && !/\.\w{2,5}$/.test(x.pathname)) x.pathname += '/'; return x.href; } catch { return u; } }
export function key(u) { const p = new URL(u).pathname.replace(/^\/|\/$/g, ''); return (p || 'home').replace(/[^a-zA-Z0-9_-]+/g, '__').slice(0, 120); }
const b = await chromium.launch();
async function extract(p) {
  return await p.evaluate(() => {
    const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
    const widget = el => { const w = el.closest('[data-widget_type]'); return w ? w.getAttribute('data-widget_type') : null; };
    const region = el => el.closest('header,[data-elementor-type="header"]') ? 'header' : el.closest('footer,[data-elementor-type="footer"]') ? 'footer' : 'main';
    const meta = [...document.querySelectorAll('meta')].map(m => ({ name: m.getAttribute('name') || m.getAttribute('property') || m.getAttribute('http-equiv') || m.getAttribute('charset'), content: m.getAttribute('content') }));
    const links = [...document.querySelectorAll('link[rel]')].filter(l => /canonical|alternate|icon|shortlink|prev|next/.test(l.rel)).map(l => ({ rel: l.rel, href: l.href, type: l.type }));
    const jsonld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent);
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => ({ level: h.tagName, text: h.textContent.replace(/\s+/g, ' ').trim(), visible: vis(h), region: region(h) }));
    // ordered text blocks: elements with their own direct text
    const blocks = []; const skip = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'PATH']);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let last = null;
    while (walker.nextNode()) {
      const t = walker.currentNode; const el = t.parentElement; if (!el || skip.has(el.tagName.toUpperCase()) || el.closest('script,style,noscript,template')) continue;
      const txt = t.textContent.replace(/\s+/g, ' ').trim(); if (!txt) continue;
      const blk = el.closest('h1,h2,h3,h4,h5,h6,p,li,a,button,label,td,th,blockquote,figcaption,dt,dd,summary,option') || el;
      if (last && last.el === blk) { last.text += ' ' + txt; continue; }
      const a = blk.closest('a');
      last = { el: blk, tag: blk.tagName.toLowerCase(), text: txt, visible: vis(blk), widget: widget(blk), region: region(blk), href: a ? a.href : null };
      blocks.push(last);
    }
    const blocksOut = blocks.map(block => { const copy = { ...block }; delete copy.el; return copy; });
    const ctas = [...document.querySelectorAll('a[href],button,input[type=submit]')].map(a => ({ label: (a.innerText || a.value || a.getAttribute('aria-label') || a.title || '').replace(/\s+/g, ' ').trim(), href: a.href || null, tag: a.tagName.toLowerCase(), cls: (a.className && a.className.baseVal === undefined ? a.className : '').toString().slice(0, 120), visible: vis(a), region: region(a), target: a.target || null }));
    const imgs = [...document.querySelectorAll('img')].map(i => ({ src: i.currentSrc || i.src, dataSrc: i.getAttribute('data-src') || i.getAttribute('data-lazy-src'), alt: i.getAttribute('alt'), w: i.naturalWidth, h: i.naturalHeight, attrW: i.getAttribute('width'), attrH: i.getAttribute('height'), visible: vis(i), widget: widget(i), region: region(i) }));
    const bgs = [...document.querySelectorAll('*')].map(e => { const bi = getComputedStyle(e).backgroundImage; return bi && bi.includes('url(') ? { url: bi, widget: widget(e), region: region(e), cls: (e.className || '').toString().slice(0, 80) } : null; }).filter(Boolean);
    const videos = [...document.querySelectorAll('video,iframe,[data-settings*="youtube"],[data-settings*="video"]')].map(v => ({ tag: v.tagName.toLowerCase(), src: v.currentSrc || v.src || null, settings: v.getAttribute('data-settings'), title: v.title || null, widget: widget(v) }));
    const forms = [...document.querySelectorAll('form')].map(f => ({ id: f.id, name: f.getAttribute('name'), cls: f.className.toString().slice(0, 150), action: f.getAttribute('action'), method: f.method, dataAttrs: Object.fromEntries([...f.attributes].filter(a => a.name.startsWith('data-')).map(a => [a.name, a.value.slice(0, 200)])), widget: widget(f), region: region(f), visible: vis(f),
      fields: [...f.querySelectorAll('input,select,textarea,button')].map(x => { const lab = x.id ? document.querySelector(`label[for="${CSS.escape(x.id)}"]`) : x.closest('label'); return { tag: x.tagName.toLowerCase(), type: x.type, name: x.name, id: x.id, required: x.required || x.getAttribute('aria-required') === 'true', placeholder: x.placeholder || null, label: lab ? lab.textContent.replace(/\s+/g, ' ').trim() : null, value: ['submit', 'button', 'hidden'].includes(x.type) || x.tagName === 'BUTTON' ? (x.value || x.innerText) : null, options: x.tagName === 'SELECT' ? [...x.options].map(o => o.text) : undefined }; }) }));
    const iframes = [...document.querySelectorAll('iframe')].map(f => ({ src: f.src, id: f.id, title: f.title, w: f.width, h: f.height, dataAttrs: Object.fromEntries([...f.attributes].filter(a => a.name.startsWith('data-')).map(a => [a.name, a.value.slice(0, 200)])) }));
    const counters = [...document.querySelectorAll('[data-to-value],[data-count],[data-target],[data-number],.elementor-counter-number,.elementskit-funfact-number,.number-percentage,.odometer,[class*="counter"]')].filter(e => e.children.length < 6).map(e => ({ cls: e.className.toString().slice(0, 100), text: e.textContent.replace(/\s+/g, ' ').trim().slice(0, 100), data: Object.fromEntries([...e.attributes].filter(a => a.name.startsWith('data-')).map(a => [a.name, a.value.slice(0, 200)])), widget: widget(e) }));
    const scripts = [...document.querySelectorAll('script')].map(s => s.src ? { src: s.src } : { inline: s.textContent.slice(0, 300) }).filter(s => s.src || /gtag|fbq|googletagmanager|hotjar|clarity|leadconnector|msgsndr|chat|pixel|analytics|tawk|hubspot|intercom|crisp/i.test(s.inline));
    const shortcodes = (document.body.innerText.match(/\[[a-z_\-]+[^\]]*\]/gi) || []).slice(0, 20);
    const phpWarnings = (document.body.innerText.match(/(Warning|Notice|Deprecated|Fatal error)\s*:[^\n]{0,300}/g) || []);
    const anchors = [...document.querySelectorAll('a[href]')].map(a => a.href);
    const modals = [...document.querySelectorAll('[class*="popup"],[class*="modal"],[data-elementor-type="popup"]')].map(m => ({ cls: m.className.toString().slice(0, 100), text: m.textContent.replace(/\s+/g, ' ').trim().slice(0, 2000) }));
    return { title: document.title, lang: document.documentElement.lang, meta, links, jsonld, headings, blocks: blocksOut, ctas, imgs, bgs, videos, forms, iframes, counters, scripts, shortcodes, phpWarnings, anchors, modals, bodyText: document.body.innerText };
  });
}
async function openInteractive(p) {
  // click every tab title and accordion title so lazy panes render; record nothing extra (DOM walk captures hidden text too)
  const sels = ['.elementor-tab-title', '.e-n-tab-title', '.elementor-toggle-title', '.elementor-accordion-title', 'details > summary', '.elementskit-tab-nav a', '.elementskit-card-header a', '.ekit-accordion--toggler', '[role="tab"]'];
  for (const s of sels) { const els = await p.$$(s); for (const e of els.slice(0, 40)) { try { await e.click({ timeout: 1500, force: true }); await p.waitForTimeout(150); } catch {} } }
}
async function scroll(p) { try { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); }); } catch {} }
async function one(url) {
  const k = key(url); if (fs.existsSync(`${RAW}/${k}.json`)) return;
  const out = { url, key: k, fetchedAt: new Date().toISOString() };
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); const net = new Set();
  p.on('request', r => { try { net.add(new URL(r.url()).host); } catch {} });
  try {
    const r = await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500);
    out.status = r ? r.status() : null; out.finalUrl = p.url(); out.redirected = norm(p.url()) !== norm(url);
    out.headers = r ? await r.allHeaders() : null;
    await scroll(p); await p.waitForTimeout(3000);   // counters animate on scroll
    out.countersAfterScroll = await p.$$eval('.elementor-counter-number,.elementskit-funfact-number,[data-to-value]', es => es.map(e => e.textContent.trim())).catch(() => []);
    await openInteractive(p);
    Object.assign(out, await extract(p));
    out.thirdPartyHosts = [...net].filter(h => !h.endsWith('realoneinvest.com')).sort();
    fs.writeFileSync(`${HTML}/${k}.html`, await p.content());
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.screenshot({ path: `${SHOTS}/${k}-1440.png`, fullPage: true, timeout: 90000 }).catch(e => out.shotErr1440 = e.message.slice(0, 100));
  } catch (e) { out.error = e.message.slice(0, 300); }
  await ctx.close();
  try {
    const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const mp = await m.newPage(); await mp.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(() => {}); await mp.waitForTimeout(2000); await scroll(mp); await mp.waitForTimeout(2500);
    await mp.screenshot({ path: `${SHOTS}/${k}-390.png`, fullPage: true, timeout: 90000 }).catch(e => out.shotErr390 = e.message.slice(0, 100));
    await m.close();
  } catch (e) { out.shotErr390 = e.message.slice(0, 100); }
  fs.writeFileSync(`${RAW}/${k}.json`, JSON.stringify(out, null, 1));
  for (const a of out.anchors || []) {
    const n = norm(a); let h; try { h = new URL(n).host; } catch { continue; }
    if (!/(^|\.)realoneinvest\.com$/.test(h) || h.includes('cashflowportal')) continue;
    if (/\/wp-(content|admin|json|login)|\?|\.(pdf|jpg|jpeg|png|webp|gif|mp4|zip|docx?)$/i.test(n) || spam.has(n)) continue;
    if (!seen.has(n)) { seen.add(n); queue.push(n); discovered.push([n, url]); }
  }
  console.log(new Date().toISOString().slice(11, 19), out.status, k, out.error || '');
}
let i = 0;
async function worker() { while (i < queue.length) { const u = queue[i++]; try { await one(u); } catch (e) { console.log('FAIL', u, e.message.slice(0, 100)); } await new Promise(r => setTimeout(r, 1000)); } }
await Promise.all(Array.from({ length: +nw }, worker));
fs.writeFileSync(`${R}/raw/crawl-discovered.json`, JSON.stringify(discovered, null, 1));
await b.close(); console.log('DONE', queue.length);
