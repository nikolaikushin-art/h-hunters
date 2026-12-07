import sys
from PIL import Image
import numpy as np
for f in sys.argv[1:]:
    im=Image.open(f).convert('RGBA'); a=np.array(im); al=a[...,3]>40
    H,W=al.shape
    x0=int(W*0.34)  # right of icon
    rows=al[:,x0:].any(axis=1)
    # find row bands
    bands=[];s=None
    for y,v in enumerate(rows):
        if v and s is None: s=y
        if not v and s is not None: bands.append((s,y));s=None
    if s is not None: bands.append((s,H))
    bands=[b for b in bands if b[1]-b[0]>3]
    print(f,im.size,bands)
    (w0,w1),(t0,t1)=bands[0],bands[-1]
    def xr(y0,y1):
        c=np.where(al[y0:y1,x0:].any(axis=0))[0]; return c.min()+x0,c.max()+x0
    wa,wb=xr(w0,w1); ta,tb=xr(t0,t1)
    shift=round(((wa+wb)-(ta+tb))/2)
    print('word',wa,wb,'tag',ta,tb,'shift',shift)
    out=a.copy(); out[t0:t1,x0:]=0
    seg=a[t0:t1,ta:tb+1]
    out[t0:t1,ta+shift:tb+1+shift]=seg
    Image.fromarray(out).save(f)
