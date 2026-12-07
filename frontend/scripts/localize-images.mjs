// Makes the site fully self-contained: downloads every Unsplash/Pexels photo used by
// src/lib/photos.ts (+ other src files) into public/images/remote/ and rewrites the URL
// helpers so the pages load images from your own server.  Run once, with internet:
//   node scripts/localize-images.mjs && npm run build
import fs from "node:fs"; import path from "node:path";
const root = process.cwd(), out = path.join(root, "public/images/remote");
fs.mkdirSync(out, { recursive: true });
const files = [];
(function walk(d){ for (const f of fs.readdirSync(d,{withFileTypes:true})) { const p=path.join(d,f.name);
  if (f.isDirectory()) walk(p); else if (/\.(ts|tsx)$/.test(f.name)) files.push(p); } })(path.join(root,"src"));
const jobs = new Map(); // local name -> remote url
const add = (name, url) => jobs.set(name, url);
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  for (const m of s.matchAll(/img\("((?:flagged\/)?photo-[\w-]+)"/g)) add(m[1].replace("/","_")+".jpg", `https://images.unsplash.com/${m[1]}?auto=format&fit=crop&w=1600&q=75`);
  for (const m of s.matchAll(/pex\((\d+)/g)) add(`pexels-${m[1]}.jpg`, `https://images.pexels.com/photos/${m[1]}/pexels-photo-${m[1]}.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=1600`);
  for (const m of s.matchAll(/https:\/\/images\.unsplash\.com\/((?:flagged\/)?photo-[\w-]+)[^"'`\s]*/g)) add(m[1].replace("/","_")+".jpg", `https://images.unsplash.com/${m[1]}?auto=format&fit=crop&w=1600&q=75`);
  for (const m of s.matchAll(/https:\/\/images\.pexels\.com\/photos\/(\d+)\/[^"'`\s]*/g)) add(`pexels-${m[1]}.jpg`, `https://images.pexels.com/photos/${m[1]}/pexels-photo-${m[1]}.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=1600`);
}
let ok = 0, fail = [];
const queue = [...jobs]; 
await Promise.all(Array.from({length: 8}, async () => { for (let j; (j = queue.shift()); ) {
  const [name, url] = j, dest = path.join(out, name);
  if (fs.existsSync(dest)) { ok++; continue; }
  try { const r = await fetch(url); if (!r.ok) throw new Error(r.status); fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer())); ok++; }
  catch (e) { fail.push(name+" "+e.message); } } }));
console.log(`downloaded ${ok}/${jobs.size}`); if (fail.length) console.log("FAILED:\n"+fail.join("\n"));
// rewrite helpers + literal URLs only if everything downloaded
if (!fail.length) {
  for (const f of files) { let s = fs.readFileSync(f,"utf8"), o = s;
    s = s.replace(/https:\/\/images\.unsplash\.com\/((?:flagged\/)?photo-[\w-]+)[^"'`\s]*/g, (_,id)=>`/images/remote/${id.replace("/","_")}.jpg`)
         .replace(/https:\/\/images\.pexels\.com\/photos\/(\d+)\/[^"'`\s]*/g, (_,id)=>`/images/remote/pexels-${id}.jpg`);
    if (f.endsWith("photos.ts")) {
      s = s.replace(/`https:\/\/images\.unsplash\.com\/\$\{id\}\?[^`]*`/, "`/images/remote/${id.replace(\"/\",\"_\")}.jpg`")
           .replace(/`https:\/\/images\.pexels\.com\/photos\/\$\{id\}\/[^`]*`/, "`/images/remote/pexels-${id}.jpg`"); }
    if (s !== o) fs.writeFileSync(f, s); }
  console.log("URL helpers rewritten to /images/remote/. Now run: npm run build");
}
