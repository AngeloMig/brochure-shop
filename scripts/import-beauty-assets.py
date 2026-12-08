"""Extract supplied brochure photos without generating or retouching packaging.

Usage: python3 scripts/import-beauty-assets.py BROCHURE.pdf HERO.png
Requires pypdf and Pillow. Page coordinates refer to the supplied raster pages.
Transparent margins normalize card proportions; masks only remove backgrounds.
"""
from io import BytesIO
from pathlib import Path
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1] / "public/images"
products = root / "products"
products.mkdir(parents=True, exist_ok=True)
pages = PdfReader(sys.argv[1]).pages


def photo(page, box, name, polygons=None, preserve_rows=None):
    source = Image.open(BytesIO(pages[page - 1].images[0].data)).convert("RGB")
    subject = Image.new("L", source.size, 255)
    if polygons:
        subject = Image.new("L", source.size, 0)
        draw = ImageDraw.Draw(subject)
        for polygon in polygons:
            draw.polygon(polygon, fill=255)
    cutout = source.crop(box).convert("RGBA")
    subject = subject.crop(box)

    # Remove only near-white pixels connected to the outside of the photo.
    # Interior whites (labels, caps, highlights and the COSRX spatula) stay
    # opaque behind their photographed outlines. RGB channels are never painted.
    rgb = cutout.convert("RGB")
    lowest = ImageChops.darker(ImageChops.darker(*rgb.split()[:2]), rgb.split()[2])
    candidates = lowest.point(lambda v: 255 if v >= 248 else 0)
    candidates = ImageChops.lighter(candidates, ImageOps.invert(subject))
    flood = Image.new("L", (cutout.width + 2, cutout.height + 2), 255)
    flood.paste(candidates, (1, 1))
    ImageDraw.floodfill(flood, (0, 0), 128, thresh=0)
    alpha = flood.crop((1, 1, cutout.width + 1, cutout.height + 1)).point(lambda v: 0 if v == 128 else 255)
    if polygons:
        # Their explicit background masks already separate the tubes/swatches.
        # Do not key out bright silver highlights or the white applicator stem.
        alpha = subject
    else:
        # Seal narrow breaks in very pale photographed outlines, then fill the
        # enclosed label/cap whites. This derives a matte from the real contour;
        # it does not paint product pixels or replace their original RGB values.
        padded = ImageOps.expand(alpha, border=20, fill=0)
        closed = padded.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.MinFilter(17)).crop((20, 20, alpha.width + 20, alpha.height + 20))
        outside = ImageOps.invert(closed)
        ImageDraw.floodfill(outside, (0, 0), 128, thresh=0)
        filled = outside.point(lambda v: 0 if v == 128 else 255)
        alpha = ImageChops.lighter(alpha, filled)
    if preserve_rows:
        # Recover the white cap interior between its two photographed edges;
        # a bright highlight connects it to the white background at the top.
        # Only alpha is filled, using the actual edge positions in each row.
        x0, y0, x1, y1 = preserve_rows
        px = alpha.load()
        for source_y in range(y0, y1):
            y = source_y - box[1]
            edges = [x - box[0] for x in range(x0, x1) if px[x - box[0], y] > 0]
            if len(edges) > 1:
                for x in range(edges[0], edges[-1] + 1):
                    px[x, y] = 255
    cutout.putalpha(alpha)

    fitted = ImageOps.contain(cutout, (800, 800), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (1000, 1000), (0, 0, 0, 0))
    canvas.paste(fitted, ((1000 - fitted.width) // 2, (1000 - fitted.height) // 2))
    canvas.save(products / f"{name}.webp", "WEBP", lossless=True, exact=True, method=6)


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
photo(10, (167, 790, 351, 1310), "grace-glow-midnight-siren-body-mist", preserve_rows=(226, 798, 294, 856))

# Preserve the complete hero composition and packaging; only encode as WebP.
Image.open(sys.argv[2]).convert("RGB").save(root / "beauty-ritual-hero.webp", "WEBP", quality=92, method=6)
print("Imported seven brochure product photos and the supplied hero banner.")
