import fs from 'fs'; import path from 'path';
const dist=path.resolve('dist'); const files=[];
(function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?w(p):f==='index.html'&&files.push(p)}})(dist);
const KEEP=/^(grid|flex|md:grid|lg:grid|sm:grid|md:flex|lg:flex|columns|border-[ytblr]?$|bg-|surface-|aspect|rounded|divide|sticky|snap|overflow-x|text-(center|left|right)|items-|justify-|md:col|lg:col|order)/;
function skel(html){
  // tokenise tags, keep tag + layout classes, collapse consecutive identical siblings
  const toks=[];const re=/<(\/?)([a-z0-9]+)([^>]*)>/gi;let m;
  while((m=re.exec(html))){
    if(['script','style','path','svg','circle','line','rect','g','polyline'].includes(m[2].toLowerCase()))continue;
    if(m[1]){toks.push('/'+m[2]);continue}
    const cls=(m[3].match(/class="([^"]*)"/)||[,''])[1].split(/\s+/).filter(c=>KEEP.test(c)&&!/^(bg-(background|secondary|ink|burgundy|muted|card))$/.test(c)).sort().join('.');
    toks.push(m[2]+(cls?'.'+cls:''));
  }
  const out=[];for(const t of toks){ if(out.length&&out[out.length-1]===t&&!t.startsWith('/'))continue; out.push(t)}
  return out.join('>');
}
function sim(a,b){const A=new Set(a.split('>')),B=new Set(b.split('>'));let i=0;for(const x of A)if(B.has(x))i++;return i/(A.size+B.size-i)}
let pairs=0,pagesBad=0;const rows=[];
for(const f of files){
  const html=fs.readFileSync(f,'utf8');
  const main=(html.match(/<main[\s\S]*<\/main>/)||[html])[0];
  const secs=main.split(/<section\b/).slice(1).map(s=>skel(s.split('</section>')[0]));
  const bad=[];
  for(let i=0;i<secs.length;i++)for(let j=i+1;j<secs.length;j++){
    if(secs[i].split('>').length<8)continue;
    if(secs[i]===secs[j]||sim(secs[i],secs[j])>=(+process.env.T||0.85))bad.push([i,j]);
  }
  if(bad.length){pagesBad++;pairs+=bad.length;rows.push([path.relative(dist,path.dirname(f))||'/',bad.length,bad.slice(0,6).map(b=>b.join('~')).join(' ')]);if(process.env.DETAIL){const raw=main.split(/<section\b/).slice(1);const lab=i=>{const r=raw[i];const tid=(r.match(/data-testid="([^"]+)"/)||[])[1]||'';const t=r.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'\n').split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('class=')&&!x.startsWith('data-'))[0]||'';return i+':'+tid+':'+t.slice(0,30)};for(const [a,b] of bad)console.log('PAIR',path.relative(dist,path.dirname(f))||'/','|',lab(a),'<>',lab(b))}}
}
rows.sort((a,b)=>b[1]-a[1]);rows.slice(0,+process.env.TOP||25).forEach(r=>console.log(r.join(' | ')));
console.log('PAGES',pagesBad,'of',files.length,'PAIRS',pairs);
