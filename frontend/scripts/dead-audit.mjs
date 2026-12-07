import fs from 'fs'; import path from 'path';
const dist=path.resolve('dist'); const files=[];
(function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?w(p):f==='index.html'&&files.push(p)}})(dist);
const MAXW=+process.env.W||28; let n=0; const byPage={};const comps={};
for(const f of files){
  const html=fs.readFileSync(f,'utf8'); const main=(html.match(/<main[\s\S]*<\/main>/)||[html])[0];
  main.split(/<section\b/).slice(1).forEach((s,i)=>{
    s=s.split('</section>')[0];
    const words=s.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,' ').replace(/class="[^"]*"/g,'').split(/\s+/).filter(x=>x.length>1).length;
    const img=/<img/.test(s); const pad=/py-(1[6-9]|2\d|3\d)|sm:py-(2\d|3\d)|min-h-\[/.test(s);
    if(words<MAXW&&!img&&pad&&i>0){n++;const k=path.relative(dist,path.dirname(f))||'/';(byPage[k]=byPage[k]||[]).push(i+':'+words+'w:'+((s.match(/data-testid="([^"]+)"/)||[])[1]||(s.replace(/<[^>]+>/g,'\n').split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('class=')&&!x.startsWith('data-'))[0]||'').slice(0,30)))}
  });
}
Object.entries(byPage).slice(0,+process.env.TOP||60).forEach(([k,v])=>console.log(k,'|',v.join(' ; ')));
console.log('DEAD',n,'pages',Object.keys(byPage).length);
