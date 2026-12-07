/**
 * Fill scripts/photo-replacements.json with relevant, never-used, working photos.
 *
 *   PEXELS_API_KEY=xxx   node scripts/image-source.mjs     (recommended: 200 requests/hour)
 *   UNSPLASH_ACCESS_KEY=xxx node scripts/image-source.mjs  (demo keys: only 50 requests/hour)
 *
 * Flags:
 *   --wait         sleep through rate-limit windows instead of stopping (progress is saved either way)
 *   --no-verify    skip the check that each chosen image URL actually loads
 *   --loose        accept weaker matches (default is strict: a wrong photo is worse than a gap)
 *   --redo-low     re-source entries previously marked low/unscored confidence
 *   --dry-run      search and report, but do not write photo-replacements.json
 *
 * Accuracy rules:
 *   - Query per photo = query-overrides.json entry, else its photos.ts key words + section title.
 *   - Each result's own description (Pexels alt / Unsplash alt_description) is scored against the query;
 *     'must' words from overrides are required; black & white photos and Unsplash+ (paid) photos are rejected.
 *   - Landscape and at least 1800px wide (the site requests up to 2000px).
 *   - Never a photo already used anywhere in src/, and never the same photo twice in one run.
 *   - Each chosen URL is fetched to confirm it loads (unless --no-verify).
 * Output: photo-replacements.json (+ query/confidence/alt/link per entry) and audit/image-source-report.csv.
 * Then: npm run images:apply
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const planPath = join(here, "photo-replacements.json");
const plan = JSON.parse(readFileSync(planPath, "utf8"));
const overridesRaw = existsSync(join(here, "query-overrides.json")) ? JSON.parse(readFileSync(join(here, "query-overrides.json"), "utf8")) : {};
const args = new Set(process.argv.slice(2));
const PEX = process.env.PEXELS_API_KEY, UNS = process.env.UNSPLASH_ACCESS_KEY;
if (!PEX && !UNS) { console.error("Set PEXELS_API_KEY or UNSPLASH_ACCESS_KEY"); process.exit(1); }
const PEX_BASE = process.env.PEXELS_BASE || "https://api.pexels.com", UNS_BASE = process.env.UNSPLASH_BASE || "https://api.unsplash.com";
const UNS_IMG = process.env.UNSPLASH_IMG_BASE || "https://images.unsplash.com", PEX_IMG = process.env.PEXELS_IMG_BASE || "https://images.pexels.com";
const STRICT = !args.has("--loose"), MIN_W = 1800, HIGH = 0.5, OK = STRICT ? 0.34 : 0.2;
let verify = !args.has("--no-verify");

// ---- everything already on the site --------------------------------------------------------
const norm = (s) => s.toLowerCase().replace(/^pexels-photo-|^pex\(|^pex:/, "pex:");
const used = new Set();
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f); const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?|css|json|md|html)$/.test(f)) {
      const t = readFileSync(p, "utf8");
      for (const m of t.matchAll(/photo-[0-9]+-[0-9a-f]+|pex\((\d+)|\/photos\/(\d+)\//gi)) used.add(m[1] ? `pex:${m[1]}` : m[2] ? `pex:${m[2]}` : m[0].toLowerCase());
    }
  }
})(join(here, "../src"));

// ---- query building --------------------------------------------------------------------------
const words = (k) => k.replace(/([a-z])([A-Z0-9])/g, "$1 $2").toLowerCase().split(/\s+/)
  .map((w) => ({ nv: "", re: "real estate", rec: "recruitment", dom: "household", hr: "human resources", au: "training", hosp: "hotel", log: "logistics", exec: "executive", rsv: "" })[w] ?? w)
  .filter((w) => w && !/^\d+$/.test(w) && w.length > 1).join(" ");
const clean = (s = "") => s.replace(/[^\w\s]/g, " ").replace(/\b(expansion|set|audited|library|de[-\s]?duplication|fresh|additional|unique|extended|editorial|capability|service|pages?|2026|audit|one|image|placement|distinct|section|specific|human|hybrid|never|generic|office loops|field|institutional)\b/gi, "").replace(/\s+/g, " ").trim();
const STOP = new Set("a an the of and in on with at for to from by close up view".split(" "));
const CANON = { women: "woman", men: "man", businessman: "man", businesswoman: "woman", businesspeople: "people", colleagues: "colleague", females: "woman", female: "woman", male: "man", lady: "woman", ladies: "woman", gentleman: "man" };
const tok = (s) => (s.toLowerCase().match(/[a-z]+/g) || []).map((w) => CANON[w] || w.replace(/(ies|es|s)$/, (m) => (m === "ies" ? "y" : ""))).filter((w) => w.length > 1 && !STOP.has(w));
const BAD_ALT = /black and white|black & white|grayscale|greyscale|monochrome|b&w|\bbw\b/i;

function spec(key, p) {
  const o = overridesRaw[key];
  const ov = typeof o === "string" ? { q: o } : o || {};
  const base = words(key), sec = clean(p.section);
  const queries = [ov.q, `${base} ${sec}`.trim(), base, sec].filter(Boolean).filter((q, i, a) => a.indexOf(q) === i).slice(0, ov.q ? 3 : 2);
  return { queries, must: (ov.must || []).map((m) => m.toLowerCase()), avoid: (ov.avoid || []).map((m) => m.toLowerCase()) };
}

// ---- API (rate-limit aware) --------------------------------------------------------------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let stopped = false;
async function call(url, headers, label) {
  for (;;) {
    const r = await fetch(url, { headers });
    const remaining = Number(r.headers.get("x-ratelimit-remaining") ?? NaN);
    const reset = Number(r.headers.get("x-ratelimit-reset") ?? NaN);
    if (r.status === 429 || (r.status === 403 && /rate/i.test(await r.clone().text()))) {
      if (!args.has("--wait")) throw Object.assign(new Error(`${label} rate limit reached`), { rate: true });
      const ms = Number.isFinite(reset) && reset * 1000 > Date.now() ? reset * 1000 - Date.now() + 5000 : 3600_000;
      console.log(`rate limit: waiting ${Math.round(ms / 60000)} min ...`); await sleep(ms); continue;
    }
    if (!r.ok) throw new Error(`${label} ${r.status}`);
    if (Number.isFinite(remaining) && remaining <= 1 && !args.has("--wait")) stopped = true; // finish this key, then stop cleanly
    return r.json();
  }
}
const cache = new Map();
async function search(q) {
  if (cache.has(q)) return cache.get(q);
  let out;
  if (PEX) {
    const j = await call(`${PEX_BASE}/v1/search?query=${encodeURIComponent(q)}&per_page=80&orientation=landscape`, { Authorization: PEX }, "Pexels");
    out = j.photos.map((p, i) => ({ v: String(p.id), norm: `pex:${p.id}`, alt: p.alt || "", w: p.width, h: p.height, rank: i, link: p.url || `https://www.pexels.com/photo/${p.id}/`, source: "pexels" }));
  } else {
    const j = await call(`${UNS_BASE}/search/photos?query=${encodeURIComponent(q)}&per_page=30&orientation=landscape&content_filter=high`, { Authorization: `Client-ID ${UNS}` }, "Unsplash");
    out = j.results.map((p, i) => {
      const raw = p.urls?.raw || "";
      const m = raw.match(/photo-[0-9]+-[0-9a-f]+/i);
      const paid = p.premium || p.plus || /plus\.unsplash\.com|premium_photo/i.test(raw);
      if (!m || paid) return null; // Unsplash+ ids do not load from images.unsplash.com
      return { v: m[0], norm: m[0].toLowerCase(), alt: [p.alt_description, p.description].filter(Boolean).join(". "), w: p.width, h: p.height, rank: i, link: p.links?.html || `https://unsplash.com/photos/${p.id}`, source: "unsplash" };
    }).filter(Boolean);
  }
  cache.set(q, out); return out;
}

function score(c, q, must, avoid) {
  if (used.has(c.norm)) return null;
  if (c.w && c.w < MIN_W) return null;
  if (c.w && c.h && c.w / c.h < 1.25) return null;
  const alt = c.alt.toLowerCase();
  if (BAD_ALT.test(alt)) return null;
  if (avoid.some((a) => alt.includes(a))) return null;
  if (must.length && !must.every((m) => alt.includes(m))) return null;
  if (!alt.trim()) return { c, s: null };
  const want = [...new Set(tok(q))], have = new Set(tok(alt));
  return { c, s: want.length ? want.filter((w) => have.has(w)).length / want.length : 0 };
}

async function urlWorks(c) {
  if (!verify) return true;
  const u = c.source === "pexels" ? `${PEX_IMG}/photos/${c.v}/pexels-photo-${c.v}.jpeg?auto=compress&w=200` : `${UNS_IMG}/${c.v}?auto=format&fit=crop&w=200&q=60`;
  try { const r = await fetch(u, { method: "HEAD" }); return ![404, 410].includes(r.status); }
  catch { console.warn("cannot reach image host to verify URLs - continuing without verification"); verify = false; return true; }
}

// ---- main ------------------------------------------------------------------------------------------
const save = () => { if (!args.has("--dry-run")) writeFileSync(planPath, JSON.stringify(plan, null, 2)); };
let filled = 0; const missed = [], review = [];
try {
  for (const [key, p] of Object.entries(plan)) {
    if (stopped) break;
    if (p.replace_with && !(args.has("--redo-low") && ["low", "unscored"].includes(p.confidence))) continue;
    const { queries, must, avoid } = spec(key, p);
    let best = null;
    for (const q of queries) {
      const scored = (await search(q)).map((c) => score(c, q, must, avoid)).filter(Boolean);
      const scoredOnly = scored.filter((x) => x.s !== null).sort((a, b) => b.s - a.s || a.c.rank - b.c.rank);
      const top = scoredOnly[0] || scored.find((x) => x.c.rank < 8); // no description: trust search rank only for the first hits
      if (top && (top.s ?? 0) > (best?.s ?? -1) && (top.s === null ? !best : true)) best = { ...top, q };
      if (best && (best.s ?? 0) >= HIGH) break;
    }
    if (!best || (best.s !== null && best.s < OK)) { missed.push(key); continue; }
    if (!(await urlWorks(best.c))) { used.add(best.c.norm); missed.push(key); continue; }
    used.add(best.c.norm);
    const confidence = best.s === null ? "unscored" : best.s >= HIGH ? "high" : best.s >= OK + 0.1 ? "medium" : "low";
    Object.assign(p, { replace_with: best.c.v, query: best.q, confidence, alt: best.c.alt.slice(0, 140), link: best.c.link });
    if (confidence !== "high") review.push(key);
    filled++; save();
    console.log(`${key} -> ${best.c.v}  [${confidence}] ${best.q}`);
  }
} catch (e) {
  if (!e.rate) { console.error(e.message); }
  else console.log(`\n${e.message}. Progress is saved - re-run later (or add --wait) to continue.`);
}
if (stopped) console.log("\nAlmost out of API requests for this hour. Progress is saved - re-run later (or add --wait).");
save();

const rows = Object.entries(plan).filter(([, p]) => p.replace_with).map(([k, p]) => [k, p.current, p.replace_with, p.confidence || "", p.query || "", (p.alt || "").replace(/"/g, "'"), p.link || ""]);
mkdirSync(join(here, "../audit"), { recursive: true });
if (!args.has("--dry-run")) writeFileSync(join(here, "../audit/image-source-report.csv"), ["key,old,new,confidence,query,description,link", ...rows.map((r) => r.map((v) => `"${v}"`).join(","))].join("\n"));
const total = Object.keys(plan).length, done = Object.values(plan).filter((p) => p.replace_with).length;
console.log(`\nfilled ${filled} this run; ${done}/${total} have a replacement.`);
if (missed.length) {
  if (!args.has("--dry-run")) writeFileSync(join(here, "../audit/image-source-missed.txt"), missed.join("\n"));
  console.log(`No confident match for ${missed.length}${missed.length > 12 ? " (full list: audit/image-source-missed.txt)" : ""}: ${missed.slice(0, 12).join(", ")}${missed.length > 12 ? ", ..." : ""}\n -> add a phrase in scripts/query-overrides.json and re-run.`);
}
if (review.length) console.log(`Eyeball these in audit/image-source-report.csv (not high confidence): ${review.join(", ")}`);
