/**
 * Turn an audit CSV into a to-do list of photos that need replacing.
 *   node scripts/image-plan.mjs audit/image-audit-by-image.csv [--max-pages 3]
 * Writes scripts/photo-replacements.json: { "<photos.ts key>": { "current", "pages", "section", "replace_with": "" } }
 * Fill "replace_with" with an Unsplash id ("photo-123-abc") or a Pexels number, then run image-apply.mjs.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const csv = process.argv[2];
const max = Number(process.argv[process.argv.indexOf("--max-pages") + 1]) || 3;
const src = readFileSync(join(here, "../src/lib/photos.ts"), "utf8");

const keyRe = /^\s{2}(\w+):\s*(?:img\("([^"]+)"|pex\((\d+))/;
let section = ""; const byId = new Map();
for (const line of src.split("\n")) {
  const c = line.match(/^\s{2}\/\/\s*(.+)/); if (c) section = c[1].replace(/[─—-]{2,}/g, "").trim();
  const m = line.match(keyRe); if (!m) continue;
  const id = m[2] ? `unsplash-${m[2].replace(/^photo-/, "")}` : `pexels-${m[3]}`;
  byId.set(id, { key: m[1], section });
}
const rows = readFileSync(csv, "utf8").trim().split(/\r?\n/).slice(1).map((l) => { const [id, source, n] = l.split(","); return { id, source, n: +n }; });
const plan = {}; let unmapped = 0;
for (const r of rows.filter((r) => r.n > max && r.source !== "local").sort((a, b) => b.n - a.n)) {
  const hit = byId.get(r.id);
  if (!hit) { unmapped++; continue; }
  plan[hit.key] = { current: r.id, pages: r.n, section: hit.section, replace_with: "" };
}
writeFileSync(join(here, "photo-replacements.json"), JSON.stringify(plan, null, 2));
console.log(`${Object.keys(plan).length} photos used on >${max} pages need replacing (${unmapped} not defined in photos.ts, e.g. inline URLs).`);
