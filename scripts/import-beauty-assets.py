"""Extract supplied brochure photos without generating or retouching packaging.

Usage: python3 scripts/import-beauty-assets.py BROCHURE.pdf HERO.png
Requires pypdf and Pillow. Page coordinates refer to the supplied raster pages.
White margins normalize card proportions; masks only remove decorative backgrounds.
"""
from io import BytesIO
from pathlib import Path
import sys

from PIL import Image, ImageDraw, ImageOps
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1] / "public/images"
products = root / "products"
products.mkdir(parents=True, exist_ok=True)
pages = PdfReader(sys.argv[1]).pages


def photo(page, box, name, polygons=None):
    source = Image.open(BytesIO(pages[page - 1].images[0].data)).convert("RGB")
    if polygons:
        mask = Image.new("L", source.size, 0)
        draw = ImageDraw.Draw(mask)
        for polygon in polygons:
            draw.polygon(polygon, fill=255)
        source = Image.composite(source, Image.new("RGB", source.size, "white"), mask)
    cutout = source.crop(box)
    fitted = ImageOps.contain(cutout, (800, 800), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (1000, 1000), "white")
    canvas.paste(fitted, ((1000 - fitted.width) // 2, (1000 - fitted.height) // 2))
    canvas.save(products / f"{name}.webp", "WEBP", quality=94, method=6)


# Exact supplied JMCY pixels; remove only the lipstick swatches behind the tubes.
photo(4, (203, 496, 359, 903), "jmcy-push-type-lipstick", [
    [(218, 523), (224, 516), (265, 516), (275, 523), (276, 881),
     (270, 888), (222, 888), (219, 881)],
    [(316, 536), (322, 520), (344, 504), (349, 506), (344, 568),
     (336, 653), (341, 657), (340, 663), (347, 666), (333, 886),
     (280, 884), (295, 665), (307, 660), (308, 654)],
])
photo(4, (206, 952, 370, 1345), "jmcy-velvet-matte-lip-color", [
    [(216, 969), (225, 961), (266, 961), (277, 969), (280, 1082),
     (279, 1321), (273, 1332), (224, 1333), (215, 1324)],
    [(321, 1002), (326, 989), (336, 982), (341, 985), (348, 1004),
     (350, 1028), (341, 1038), (343, 1202), (362, 1207),
     (364, 1324), (357, 1334), (318, 1335), (310, 1326),
     (310, 1209), (327, 1203), (327, 1039), (317, 1034)],
])
# Keep the full DAZZLE ME bottle, removing the surrounding gel smear and shadow.
photo(5, (450, 151, 690, 949), "dazzle-me-get-a-grip-setting-spray", [
    [(518, 174), (531, 165), (564, 161), (599, 165), (618, 173),
     (624, 187), (623, 286), (640, 300), (646, 319), (647, 393),
     (664, 406), (675, 430), (677, 902), (670, 922), (650, 934),
     (620, 940), (501, 938), (478, 932), (465, 920), (462, 901),
     (462, 434), (467, 415), (487, 399), (493, 393), (493, 317),
     (499, 301), (516, 294)],
])
photo(6, (205, 890, 910, 1490), "teashell-brightening-skin-essence-cream")
photo(6, (290, 2180, 835, 2855), "cosrx-peptide-collagen-hydrogel-eye-patch")
photo(7, (151, 282, 356, 714), "barefaced-sunkissed-illuminating-sunscreen")
photo(10, (167, 790, 351, 1310), "grace-glow-midnight-siren-body-mist")

# Preserve the complete hero composition and packaging; only encode as WebP.
Image.open(sys.argv[2]).convert("RGB").save(root / "beauty-ritual-hero.webp", "WEBP", quality=92, method=6)
print("Imported seven brochure product photos and the supplied hero banner.")
