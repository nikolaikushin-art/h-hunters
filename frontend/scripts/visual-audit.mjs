// One-command visual audit of every route. Run: npm run build && npm run preview (port 4173), then
//   BASE=http://localhost:4173 node scripts/visual-audit.mjs
// Output: audit/visual/<route>-<w>.png (full-page) and audit/visual-report.json / .csv
import pw from '@playwright/test';
import fs from 'fs'; import path from 'path';
const { chromium } = pw;
const BASE = process.env.BASE || 'http://localhost:4173';
const routes = fs.readFileSync('scripts/routes.txt', 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
const widths = [1440, 820, 390];
const stem = (u) => (u.split('?')[0].match(/photo-[a-z0-9-]+|\/photos\/\d+\//i) || [u.split('?')[0]])[0].toLowerCase();
fs.mkdirSync('audit/visual', { recursive: true });
const browser = await chromium.launch();
const rows = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  for (const r of routes) {
    await page.goto(BASE + r, { waitUntil: 'networkidle' }).catch(() => {});
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(400);
    const res = await page.evaluate(() => {
      const out = { broken: [], crop: [], dup: [], dead: [], overflowX: document.documentElement.scrollWidth > innerWidth + 2 };
      const seen = new Map();
      document.querySelectorAll('main img').forEach((im) => {
        const b = im.getBoundingClientRect(); if (b.width < 40) return;
        if (!im.complete || !im.naturalWidth) { out.broken.push(im.src); return; }
        const nat = im.naturalWidth / im.naturalHeight, box = b.width / b.height;
        const cover = getComputedStyle(im).objectFit === 'cover';
        if (cover && Math.abs(Math.log(nat / box)) > 0.6) out.crop.push({ src: im.currentSrc || im.src, natural: nat.toFixed(2), box: box.toFixed(2), pos: getComputedStyle(im).objectPosition });
        const k = (im.currentSrc || im.src).split('?')[0]; seen.set(k, (seen.get(k) || 0) + 1);
      });
      seen.forEach((n, k) => n > 1 && out.dup.push(k));
      document.querySelectorAll('main section').forEach((s, i) => {
        const b = s.getBoundingClientRect(); if (b.height < 200) return;
        let minX = Infinity, maxX = 0, ink = 0;
        s.querySelectorAll('h1,h2,h3,p,li,img,figure,dt,dd,a,button,svg').forEach((e) => { const q = e.getBoundingClientRect(); if (q.width > 0 && q.height > 0) { minX = Math.min(minX, q.left); maxX = Math.max(maxX, q.right); ink += q.width * q.height; } });
        const fill = ink / (b.width * b.height), span = (maxX - minX) / innerWidth;
        if (span < 0.55 && innerWidth >= 1024) out.dead.push({ section: i, reason: 'content spans ' + Math.round(span * 100) + '% of width', h: Math.round(b.height) });
        else if (fill < 0.12 && b.height > 520) out.dead.push({ section: i, reason: 'low fill ' + Math.round(fill * 100) + '%', h: Math.round(b.height) });
      });
      return out;
    });
    res.route = r; res.w = w; rows.push(res);
    if (res.broken.length || res.crop.length || res.dead.length || res.overflowX) await page.screenshot({ path: `audit/visual/${r.replace(/\W+/g, '_') || 'home'}-${w}.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync('audit/visual-report.json', JSON.stringify(rows, null, 1));
const csv = ['route,width,issue,detail'];
for (const x of rows) {
  x.broken.forEach(s => csv.push(`${x.route},${x.w},broken-image,${s}`));
  x.crop.forEach(c => csv.push(`${x.route},${x.w},heavy-crop,${c.src} nat=${c.natural} box=${c.box} pos=${c.pos}`));
  x.dead.forEach(d => csv.push(`${x.route},${x.w},dead-area,section ${d.section} ${d.reason} h=${d.h}`));
  if (x.overflowX) csv.push(`${x.route},${x.w},horizontal-overflow,`);
}
fs.writeFileSync('audit/visual-report.csv', csv.join('\n'));
console.log(csv.length - 1, 'issues -> audit/visual-report.csv; screenshots in audit/visual/');
