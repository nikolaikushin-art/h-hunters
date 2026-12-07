/**
 * Audit: every photos.ts key must have a unique stem, and page heroes
 * (custom routes + visual packs) must not share a photograph.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function photoStem(url) {
  const path = url.split("?")[0] ?? url;
  const pexels = path.match(/\/photos\/(\d+)\//);
  if (pexels?.[1]) return `pex:${pexels[1]}`;
  const unsplash = path.match(/photo-[a-z0-9-]+/i);
  if (unsplash?.[0]) return unsplash[0].toLowerCase();
  return path;
}

function extractAssignments(src, objectName) {
  const out = [];
  const re = new RegExp(
    `${objectName}\\.(\\w+)\\s*:\\s*(?:img\\("([^"]+)"|pex\\((\\d+)|"([^"]+)")`,
    "g",
  );
  // photos.ts style: key: img("id") | pex(n) | "url"
  const block = src;
  const keyRe =
    /^\s{2}(\w+):\s*(?:img\("([^"]+)"(?:,\s*\d+)?\)|pex\((\d+)(?:,\s*\d+)?\)|"([^"]+)")/gm;
  let m;
  while ((m = keyRe.exec(block))) {
    const key = m[1];
    const url = m[4]
      ? m[4]
      : m[3]
        ? `https://images.pexels.com/photos/${m[3]}/pexels-photo-${m[3]}.jpeg`
        : `https://images.unsplash.com/${m[2]}`;
    out.push({ key, url, stem: photoStem(url) });
  }
  return out;
}

const photosSrc = readFileSync(join(root, "src/lib/photos.ts"), "utf8");
const keys = extractAssignments(photosSrc, "photos");
const byStem = new Map();
for (const row of keys) {
  const list = byStem.get(row.stem) ?? [];
  list.push(row.key);
  byStem.set(row.stem, list);
}
const aliases = [...byStem.entries()].filter(([, ks]) => ks.length > 1);

console.log(`photos.ts keys: ${keys.length}`);
if (aliases.length) {
  console.log("ALIASED KEYS (same photograph, different names):");
  for (const [stem, ks] of aliases) console.log(`  ${stem} → ${ks.join(", ")}`);
} else {
  console.log("No aliased keys.");
}

const visuals = readFileSync(join(root, "src/lib/page-visuals.ts"), "utf8");
const packHeroes = [];
const heroRe = /(?:^|\n)\s{2,4}(?:hero|heroAlt):/g;
const packHeroAssign = /"([^"]+)":\s*\{[\s\S]*?hero:\s*((?:photos|studio)\.\w+)/g;
let pm;
while ((pm = packHeroAssign.exec(visuals))) {
  packHeroes.push({ slug: pm[1], ref: pm[2] });
}
const fallback = visuals.match(/const fallbackCap[\s\S]*?hero:\s*((?:photos|studio)\.\w+)/);
if (fallback) packHeroes.push({ slug: "_fallback", ref: fallback[1] });

const seenPack = new Map();
const packCollisions = [];
for (const h of packHeroes) {
  const prev = seenPack.get(h.ref);
  if (prev) packCollisions.push(`${h.ref} used by ${prev} and ${h.slug}`);
  else seenPack.set(h.ref, h.slug);
}

console.log(`\npack heroes: ${packHeroes.length}`);
if (packCollisions.length) {
  console.log("PACK HERO COLLISIONS (same key on two packs):");
  for (const line of packCollisions) console.log(`  ${line}`);
} else {
  console.log("No pack-hero key collisions.");
}

process.exit(aliases.length || packCollisions.length ? 1 : 0);
