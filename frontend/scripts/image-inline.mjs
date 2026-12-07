/**
 * List image URLs hard-coded outside src/lib/photos.ts (these can't be replaced by images:apply).
 *   node scripts/image-inline.mjs
 * Move each one into photos.ts as a named key, then add it to the plan (npm run images:plan) so it is sourced too.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "../src");
const re = /https:\/\/images\.(?:unsplash|pexels)\.com[^"'`\s)]+/g;
const hits = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?)$/.test(f) && !p.endsWith(join("lib", "photos.ts")))
      readFileSync(p, "utf8").split("\n").forEach((l, i) => { for (const m of l.matchAll(re)) hits.push(`${relative(root, p)}:${i + 1}  ${m[0].split("?")[0]}`); });
  }
})(root);
console.log(hits.length ? hits.join("\n") : "no inline image URLs");
console.log(`\n${hits.length} inline URL(s)`);
