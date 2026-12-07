import fs from 'fs'; import path from 'path';
const dist = path.resolve('dist');
const files=[]; (function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?walk(p):f==='index.html'&&files.push(p)}})(dist);
const norm=s=>s.replace(/\s+/g,' ').trim().toLowerCase();
let total=0;
for(const f of files){
  const html=fs.readFileSync(f,'utf8');
  const main=(html.match(/<main[\s\S]*<\/main>/)||[html])[0];
  const secs=main.split(/<section\b/).slice(1);
  const seen=new Map();
  secs.forEach((s,i)=>{
    const lines=new Set();
    s.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'\n').split('\n').map(norm).filter(l=>l.length>=20&&/[.?!]$/.test(l)&&!l.startsWith('class=')&&!l.startsWith('data-')).forEach(l=>lines.add(l));
    for(const l of lines){ if(seen.has(l)&&seen.get(l)!==i){console.log(path.relative(dist,f)||'/', '|', l.slice(0,110));total++} else seen.set(l,i)}
  });
}
console.log('TOTAL',total);
