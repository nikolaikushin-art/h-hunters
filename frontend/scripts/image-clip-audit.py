#!/usr/bin/env python3
"""Open-source relevance + face audit of EVERY photo in src/lib/photos.ts.

Uses OpenAI CLIP (via Hugging Face transformers, MIT/Apache) to compare each photo with the
alt text / key name of every slot it is used in, and OpenCV's Haar face detector to find faces.

  pip install torch transformers pillow requests opencv-python-headless
  python3 scripts/image-clip-audit.py            # needs internet, ~10-20 min on CPU

Outputs (audit/):
  image-clip-report.csv   key, uses, best_sim, worst_sim, person_prob, faces, verdict, reason
  photo-focus.json        suggested object-position per photo (keeps faces in frame)
Verdicts: WRONG (low similarity to every slot it is used in), PERSON-IN-NON-PEOPLE-SLOT, CHECK, OK.
"""
import re, io, os, sys, json, csv, glob
import requests, numpy as np, cv2, torch
from PIL import Image
from transformers import CLIPModel, CLIPProcessor

ph = open('src/lib/photos.ts', encoding='utf8').read()
ent = {}
for m in re.finditer(r'^\s{2}(\w+):\s*(?:(img|pex)\(\s*"?([\w-]+)"?(?:\s*,\s*\d+)?\s*\)|\s*"(https?:[^"]+)")', ph, re.M):
    key, fn, i, url = m.groups()
    ent[key] = url or (f'https://images.unsplash.com/{i}?auto=format&fit=crop&w=640&q=60' if fn == 'img'
                       else f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w=640')

# slot text: every alt / caption within 3 lines of a usage of the key
files = [f for f in glob.glob('src/**/*.ts*', recursive=True) if not f.endswith('photos.ts')]
slots = {k: [] for k in ent}
for f in files:
    lines = open(f, encoding='utf8').read().split('\n')
    for n, line in enumerate(lines):
        for k in ent:
            if re.search(r'\b' + k + r'\b', line):
                ctx = ' '.join(lines[max(0, n - 1):n + 4])
                alts = re.findall(r'(?:alt|imageAlt|caption)\s*[:=]\s*[{]?["\'`]([^"\'`]{6,140})', ctx)
                slots[k] += alts[:1] or []
def words(k): return re.sub(r'(?<=[a-z])(?=[A-Z0-9])', ' ', k).lower()
PEOPLE = re.compile(r'portrait|woman|man|team|interview|meeting|candidate|handshake|coach|mentor|trainer|nanny|butler|chef|staff|executive|presenting|consult|signing|crew|doctor|surgery|guard|chauffeur|housekeep|hr', re.I)

dev = 'cuda' if torch.cuda.is_available() else 'cpu'
model = CLIPModel.from_pretrained('openai/clip-vit-base-patch32').to(dev).eval()
proc = CLIPProcessor.from_pretrained('openai/clip-vit-base-patch32')
face = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
os.makedirs('audit', exist_ok=True)
rows, focus = [], {}
for n, (k, url) in enumerate(ent.items(), 1):
    try:
        img = Image.open(io.BytesIO(requests.get(url, timeout=30).content)).convert('RGB')
    except Exception as e:
        rows.append([k, len(slots[k]), '', '', '', '', 'BROKEN', str(e)[:80]]); continue
    texts = [t for t in dict.fromkeys(slots[k])] or [words(k)]
    texts = [words(k)] + texts
    people = ['a photo of a person or people', 'a photo of an empty room, building, city, landscape or object']
    with torch.no_grad():
        inp = proc(text=texts + people, images=img, return_tensors='pt', padding=True).to(dev)
        out = model(**inp)
        sims = (out.logits_per_image[0] / 100).cpu().numpy()  # cosine similarity
    slot_sims = sims[:len(texts)]
    pp = float(torch.softmax(out.logits_per_image[0][len(texts):], 0)[0])
    gray = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2GRAY)
    fs = face.detectMultiScale(gray, 1.1, 5, minSize=(max(24, gray.shape[1] // 25),) * 2)
    h = gray.shape[0]
    if len(fs):
        top = min(f[1] for f in fs); bot = max(f[1] + f[3] for f in fs)
        cy = (top + bot) / 2 / h
        focus[k] = f'50% {int(max(0, min(100, cy * 100 - 8)))}%'
    best, worst = float(slot_sims.max()), float(slot_sims[1:].min()) if len(slot_sims) > 1 else float(slot_sims[0])
    verdict, why = 'OK', ''
    if best < 0.19 or worst < 0.15: verdict, why = 'WRONG', f'low similarity ({best:.2f}/{worst:.2f}) to its slot text: ' + '; '.join(texts[1:3])
    elif pp > 0.65 and not PEOPLE.search(k): verdict, why = 'PERSON-IN-NON-PEOPLE-SLOT', f'person prob {pp:.2f}'
    elif best < 0.22: verdict, why = 'CHECK', 'weak match'
    rows.append([k, len(slots[k]), f'{best:.2f}', f'{worst:.2f}', f'{pp:.2f}', len(fs), verdict, why])
    if n % 25 == 0: print(n, '/', len(ent), file=sys.stderr)
with open('audit/image-clip-report.csv', 'w', newline='', encoding='utf8') as fh:
    w = csv.writer(fh); w.writerow(['key', 'uses', 'best_sim', 'worst_sim', 'person_prob', 'faces', 'verdict', 'reason']); w.writerows(sorted(rows, key=lambda r: ({'BROKEN': 0, 'WRONG': 1, 'PERSON-IN-NON-PEOPLE-SLOT': 2, 'CHECK': 3, 'OK': 4}[r[6]], -int(r[1]))))
json.dump(focus, open('audit/photo-focus.json', 'w'), indent=1)
from collections import Counter
print(Counter(r[6] for r in rows)); print('-> audit/image-clip-report.csv, audit/photo-focus.json')
