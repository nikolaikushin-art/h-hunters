import re,sys,os,collections
pat=re.compile(r"\b(not|no|never|don[’']t|doesn[’']t|isn[’']t|aren[’']t|won[’']t|cannot|can[’']t|couldn[’']t|without|nor|neither|none|nothing|nobody|n[’']t)\b|n[’']t\b",re.I)
strpat=re.compile(r'"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`|>([^<>{}\n]+)<|^\s+([A-Z][^<>{}"=;\n]{20,})$',re.M)
cnt=collections.Counter();hits=[]
for root,_,fs in os.walk('.'):
  for f in fs:
    if not f.endswith(('.ts','.tsx')) or f.endswith('.gen.ts'):continue
    p=os.path.join(root,f);t=open(p,encoding='utf8').read()
    for m in strpat.finditer(t):
      s=next(g for g in m.groups() if g is not None)
      if ' ' not in s.strip() or re.search(r'(className|import|=>|\bfrom\b)',s) :continue
      if re.fullmatch(r'[\w\s:/\[\]\-\.\(\)%#,]*(flex|grid|px-|py-|text-|bg-|border)[\w\s:/\[\]\-\.\(\)%#,]*',s):continue
      if pat.search(s):
        cnt[p]+=1;hits.append((p,t[:m.start()].count('\n')+1,s))
print(sum(cnt.values()))
for p,c in cnt.most_common(40):print(c,p)
import json;json.dump(hits,open('/tmp/hits.json','w'))
