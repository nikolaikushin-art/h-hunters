/**
 * Apply scripts/photo-replacements.json to src/lib/photos.ts.
 * Refuses a replacement whose photo is already used anywhere in src/ (not just photos.ts).
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const file = join(here, "../src/lib/photos.ts");
let src = readFileSync(file, "utf8");
const plan = JSON.parse(readFileSync(join(here, "photo-replacements.json"), "utf8"));
const used = new Set();
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?|css|json|md|html)$/.test(f))
      for (const m of readFileSync(p, "utf8").matchAll(/photo-[0-9]+-[0-9a-f]+|pex\((\d+)|\/photos\/(\d+)\//gi)) used.add(m[1] ? `pex:${m[1]}` : m[2] ? `pex:${m[2]}` : m[0].toLowerCase());
  }
})(join(here, "../src"));
let done = 0;
for (const [key, p] of Object.entries(plan)) {
  const v = String(p.replace_with || "").trim(); if (!v) continue;
  const isPex = /^\d+$/.test(v); const norm = isPex ? `pex:${v}` : v.toLowerCase();
  if (used.has(norm)) { console.warn(`SKIP ${key}: ${v} already used`); continue; }
  const re = new RegExp(`^(\\s{2}${key}:\\s*)(?:img\\("[^"]+"|pex\\(\\d+)`, "m");
  if (!re.test(src)) { console.warn(`SKIP ${key}: not found`); continue; }
  src = src.replace(re, (_, a) => `${a}${isPex ? `pex(${v}` : `img("${v}"`}`);
  used.add(norm); done++;
}
writeFileSync(file, src);
console.log(`applied ${done} replacements`);
