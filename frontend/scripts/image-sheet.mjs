// Contact sheet of EVERY photo with its key, usage count and the files/lines that use it.
// Run: node scripts/image-sheet.mjs  → open audit/image-sheet.html (needs internet for thumbnails).
// Click a card to mark it WRONG (turns red); "Copy wrong keys" copies the list to send back.
import fs from 'fs'; import path from 'path';
const ph = fs.readFileSync('src/lib/photos.ts', 'utf8');
const fit = (w) => (w >= 1900 ? 1400 : 900);
const entries = [];
const re = /^\s{2}(\w+):\s*(?:(img|pex)\(\s*"?([\w-]+)"?(?:\s*,\s*(\d+))?\s*\)|\s*"(https?:[^"]+)")/gm;
let m;
while ((m = re.exec(ph))) {
  const [, key, fn, id, w, url] = m;
  const u = url || (fn === 'img' ? `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=60`
    : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`);
  entries.push({ key, id: id || url, url: url ? url.replace(/w=\d+/, 'w=600') : u });
}
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(f) && !p.endsWith('photos.ts') && files.push(p); } })('src');
const uses = Object.fromEntries(entries.map((e) => [e.key, []]));
for (const f of files) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const e of entries) if (new RegExp('\\b' + e.key + '\\b').test(line)) uses[e.key].push(`${f.replace('src/', '')}:${i + 1}`);
  });
}
const idCount = {}; entries.forEach((e) => (idCount[e.id] = (idCount[e.id] || 0) + 1));
entries.sort((a, b) => uses[b.key].length - uses[a.key].length);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cards = entries.map((e) => `<figure data-key="${e.key}"><img loading="lazy" src="${e.url}"><figcaption><b>${e.key}</b> · ${uses[e.key].length} uses${idCount[e.id] > 1 ? ' · <i>DUPLICATE ID</i>' : ''}${uses[e.key].length === 0 ? ' · UNUSED' : ''}<br><small>${esc(uses[e.key].slice(0, 6).join(' · '))}</small></figcaption></figure>`).join('\n');
fs.mkdirSync('audit', { recursive: true });
fs.writeFileSync('audit/image-sheet.html', `<!doctype html><meta charset=utf-8><title>H-Hunters image sheet</title>
<style>body{font:13px system-ui;margin:0;background:#f4f2f2}header{position:sticky;top:0;background:#4a0d1f;color:#fff;padding:10px 16px;z-index:9}button{margin-left:12px}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;padding:16px}figure{margin:0;background:#fff;border:3px solid transparent;cursor:pointer}figure.bad{border-color:#d00;background:#fee}
img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}figcaption{padding:8px;word-break:break-word}small{color:#666}</style>
<header>${entries.length} photos — click any that is wrong / irrelevant / shows a person who is not on the team <button onclick="navigator.clipboard.writeText([...document.querySelectorAll('.bad')].map(f=>f.dataset.key).join('\\n'));alert('copied')">Copy wrong keys</button></header>
<main>${cards}</main><script>document.querySelectorAll('figure').forEach(f=>f.onclick=()=>f.classList.toggle('bad'))</script>`);
console.log(entries.length, 'photos -> audit/image-sheet.html');
