"""Analyze hero screenshots: estimate background luminance behind the headline
and the WCAG contrast ratio against white text."""
from PIL import Image

# headline bbox observed at 1920x900 CSS px viewport (screenshot is 1x)
BOX = (280, 230, 900, 350)


def lum(rgb):
    def c(v):
        v = v / 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = rgb
    return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b)


for name in ("hero_nohover", "hero_hover"):
    path = f"/root/.emergent/.screenshots/{name}.jpeg"
    im = Image.open(path).convert("RGB")
    scale = im.width / 1920
    box = tuple(int(v * scale) for v in BOX)
    crop = im.crop(box)
    px = list(crop.getdata())
    ls = sorted(lum(p) for p in px)
    avg = sum(ls) / len(ls)
    p90 = ls[int(len(ls) * 0.9)]
    ratio = lambda L: (1.05) / (L + 0.05)
    print(f"{name}: size={im.size} avg_lum={avg:.3f} p90_lum={p90:.3f} "
          f"contrast_avg={ratio(avg):.2f}:1 contrast_worst(p90)={ratio(p90):.2f}:1")
