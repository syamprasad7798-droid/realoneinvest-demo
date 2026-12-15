import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args:['--no-sandbox'] });
const p = await b.newPage();
const r = await p.goto('https://realoneinvest.com/', {waitUntil:'networkidle', timeout:60000});
console.log(r.status(), await p.title());
const p2 = await b.newPage();
for (const u of ['https://www.hines.com/','https://www.cbre.com/','https://www.crowdstreet.com/']) { try{const r2=await p2.goto(u,{timeout:45000}); await p2.waitForTimeout(4000); console.log(u, r2.status(), await p2.title());}catch(e){console.log(u,'ERR',e.message.slice(0,80))} }
await b.close();
