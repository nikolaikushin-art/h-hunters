/**
 * Crawl the running site and write the two image-audit CSVs.
 *   1. npm run build && npm run preview   (or npm run dev)  -> http://localhost:3000
 *   2. node scripts/image-audit.mjs [--base http://localhost:3000] [--routes routes.txt] [--out ./audit]
 * Routes default to the list in scripts/routes.txt (one path per line).
 * Needs: npm i -D @playwright/test && npx playwright install chromium
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = dirname(fileURLToPath(import.meta.url));
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const BASE = arg("base", "http://localhost:3000");
const OUT = arg("out", join(here, "..", "audit"));
const routes = readFileSync(arg("routes", join(here, "routes.txt")), "utf8").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
mkdirSync(OUT, { recursive: true });

function stem(url) {
  const path = url.split("?")[0] || url;
  const pex = path.match(/\/photos\/(\d+)\//);
  if (pex) return `pexels-${pex[1]}`;
  const un = path.match(/photo-[a-z0-9-]+/i);
  if (un) return `unsplash-${un[0].toLowerCase().replace(/^photo-/, "")}`;
  if (path.includes("/images/") || path.startsWith("/")) return `local:${path.split("/").pop()}`;
  return path;
}
const source = (id) => (id.startsWith("unsplash") ? "unsplash" : id.startsWith("pexels") ? "pexels" : id.startsWith("local") ? "local" : "other");
const q = (s) => `"${String(s).replace(/"/g, '""')}"`;

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const perPage = [];
const byImage = new Map();

for (const r of routes) {
  try {
    await page.goto(BASE + r, { waitUntil: "networkidle", timeout: 30000 }).catch(() => page.goto(BASE + r, { waitUntil: "domcontentloaded" }));
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight + 1200; y += 900) { window.scrollBy(0, 900); await new Promise((s) => setTimeout(s, 90)); }
    });
    await page.waitForTimeout(1500);
    const srcs = await page.evaluate(() =>
      [...document.querySelectorAll("main img, section img, article img")]
        .filter((i) => !i.closest("header,footer,nav") && !i.classList.contains("brand-logo") && i.offsetParent !== null)
        .map((i) => i.currentSrc || i.getAttribute("src") || "").filter(Boolean));
    const ids = srcs.map(stem);
    const uniq = [...new Set(ids)];
    uniq.forEach((id) => { if (!byImage.has(id)) byImage.set(id, []); byImage.get(id).push(r); });
    perPage.push({ r, slots: ids.length, uniq: uniq.length, rep: ids.length - uniq.length });
    console.log(r, ids.length, uniq.length);
  } catch (e) { console.error("ERROR", r, e.message); perPage.push({ r, slots: 0, uniq: 0, rep: 0 }); }
}
await browser.close();

const pageRows = perPage.map((p) => {
  const also = [...byImage.entries()].filter(([, rs]) => rs.includes(p.r) && rs.length > 1).length;
  return [p.r, p.slots, p.uniq, p.rep, also].join(",");
});
writeFileSync(join(OUT, "image-audit-by-page.csv"),
  ["route,image_slots,unique_images,repeats_within_page,images_also_used_on_other_pages", ...pageRows].join("\r\n") + "\r\n");
const imgRows = [...byImage.entries()].sort((a, b) => b[1].length - a[1].length)
  .map(([id, rs]) => [id, source(id), rs.length, q(rs.join(" | ")).slice(1, -1)].join(","));
writeFileSync(join(OUT, "image-audit-by-image.csv"),
  ["image_id,source,pages_using_it,routes", ...imgRows].join("\r\n") + "\r\n");

const rep = perPage.reduce((a, p) => a + p.rep, 0);
const shared = [...byImage.values()].filter((rs) => rs.length > 1).length;
console.log(`\nslots ${perPage.reduce((a, p) => a + p.slots, 0)} | unique photos ${byImage.size} | shared across pages ${shared} | same-page repeats ${rep}`);
