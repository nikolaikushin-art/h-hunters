"""Analyze hero background-only screenshots (hero copy hidden via visibility:hidden)
and compute the WCAG contrast ratio of white text against that background.

Boxes are in CSS px at a 1920x900 viewport.
"""
from PIL import Image

BOXES = {
    "eyebrow": (278, 186, 550, 206),
    "headline": (278, 225, 880, 345),
    "sub": (278, 396, 795, 466),
}


def lum(rgb):
    def c(v):
        v = v / 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4

    r, g, b = rgb
    return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b)


def ratio(L):
    return 1.05 / (L + 0.05)


for name in ("v8bg_nohover", "v8bg_hover"):
    path = f"/root/.emergent/.screenshots/{name}.jpeg"
    im = Image.open(path).convert("RGB")
    scale = im.width / 1920
    print(f"--- {name} size={im.size}")
    for label, box in BOXES.items():
        crop = im.crop(tuple(int(v * scale) for v in box))
        ls = sorted(lum(p) for p in crop.getdata())
        avg = sum(ls) / len(ls)
        p95 = ls[int(len(ls) * 0.95)]
        worst = ls[-1]
        print(
            f"  {label:9s} avg={ratio(avg):.2f}:1  p95={ratio(p95):.2f}:1  "
            f"max_lum_pixel={ratio(worst):.2f}:1"
        )
