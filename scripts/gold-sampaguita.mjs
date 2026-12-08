/**
 * Adds a subtle touch of gold to the pencil sampaguita in both places it
 * appears: the About illustration (transparent) and the hero product
 * arrangement (where the flower is part of the photo).
 *
 *   node scripts/gold-sampaguita.mjs         → the chosen style (gold stamens + gold leaf pattern):
 *       public/images/belora/hero/approved-product-arrangement-gold.webp
 *       public/images/belora/illustrations/sampaguita-pencil-gold.webp
 *   node scripts/gold-sampaguita.mjs --all   → every style, for comparing, in public/images/belora/gold/
 *
 * Tune the look with the LEAF_* values and the gold ramp below. The originals
 * are never changed. Only grey pencil pixels are tinted: in the hero, the
 * products and white background stay exactly as they are.
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/images/belora/gold';
const ALL = process.argv.includes('--all');
const CHOSEN = 'stamens-leaves';
const FINAL = {
  about: 'public/images/belora/illustrations/sampaguita-pencil-gold.webp',
  hero: 'public/images/belora/hero/approved-product-arrangement-gold.webp',
};
if (ALL) mkdirSync(OUT, { recursive: true });

// Brand gold (#a88347) as a ramp: deep gold for the darkest pencil, pale champagne for the lightest.
const DARK = [92, 66, 30];
const MID = [168, 131, 71];
const LIGHT = [228, 204, 156];
// Leaf pattern: where a leaf starts (local lightness), and how much gold it takes.
const LEAF_LIGHT = 232;
const LEAF_DARK = 210;
const LEAF_BASE = 0.7; // share of gold on the leaf shading; veins get the full amount
const LEAF_AMOUNT = 0.95;
const lerp = (a, b, t) => a + (b - a) * t;
const ramp = (L) => {
  const t = L / 255;
  const [a, b, u] = t < 0.5 ? [DARK, MID, t / 0.5] : [MID, LIGHT, (t - 0.5) / 0.5];
  return [0, 1, 2].map((i) => lerp(a[i], b[i], u));
};
const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/**
 * Where each image's features are, in its own pixels.
 * stamens: flower centres (x, y, radius). stem → tip: direction of the "dipped" fade.
 * region: the only area that may change (the hero's flower sits above the products).
 */
const sources = {
  about: {
    file: 'public/images/belora/illustrations/sampaguita-pencil-transparent.webp',
    stamens: [
      [786, 344, 62],
      [566, 624, 62],
    ],
    stem: [360, 1160],
    tip: [1060, 80],
    leafBlur: 14,
    veinBlur: 3,
  },
  hero: {
    file: 'public/images/belora/hero/approved-product-arrangement.webp',
    region: { x0: 860, y0: 0, x1: 1200, y1: 345 },
    stamens: [
      [1067, 117, 22],
      [1000, 200, 22],
    ],
    stem: [945, 350],
    tip: [1160, 20],
    leafBlur: 5,
    veinBlur: 1.2,
  },
};

/** How much gold (0–1) a pixel gets, per style. L = its lightness. */
const styles = {
  // Gold ink: the darker pencil lines (outlines, veins, leaf shading) turn gold; pale petals stay silver.
  ink: (L) => 0.9 * smooth(215, 95, L),
  // Gold stamens: only the flower centres glow gold, like a jewellery detail.
  stamens: (L, x, y, src) => {
    const near = Math.max(...src.stamens.map(([cx, cy, r]) => 1 - smooth(r * 0.55, r, Math.hypot(x - cx, y - cy))));
    return 0.95 * near * smooth(240, 140, L);
  },
  // Gold stamens + gold leaf pattern: flower centres and the leaf veins/texture turn gold.
  'stamens-leaves': (L, x, y, src) => {
    const { wide, fine, width } = src.ctx;
    const k = y * width + x;
    const leaf = smooth(LEAF_LIGHT, LEAF_DARK, wide[k]); // 1 inside leaves
    const vein = smooth(4, 22, L - fine[k] + 8); // lighter-than-surroundings strokes = vein lines
    const leafGold = leaf * (LEAF_BASE + (1 - LEAF_BASE) * vein) * smooth(250, 150, Math.min(L, 249));
    return Math.max(styles.stamens(L, x, y, src), LEAF_AMOUNT * leafGold);
  },
  // Dipped in gold: gold at the stem, fading to silver towards the blooms.
  dipped: (L, x, y, src) => {
    const [sx, sy] = src.stem;
    const [tx, ty] = src.tip;
    const dx = tx - sx;
    const dy = ty - sy;
    const t = ((x - sx) * dx + (y - sy) * dy) / (dx * dx + dy * dy); // 0 at stem, 1 at tip
    return 0.9 * (1 - smooth(0.05, 0.75, t)) * smooth(235, 110, L);
  },
};

for (const [name, src] of Object.entries(sources)) {
  const { data, info } = await sharp(src.file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const r = src.region ?? { x0: 0, y0: 0, x1: width, y1: height };
  // Local lightness, to tell leaves (densely shaded) from petals (mostly white).
  const grey = sharp(src.file).flatten({ background: '#ffffff' }).greyscale();
  const wide = (await grey.clone().blur(src.leafBlur).raw().toBuffer());
  const fine = (await grey.clone().blur(src.veinBlur).raw().toBuffer());
  src.ctx = { wide, fine, width };

  for (const [style, amount] of Object.entries(styles)) {
    if (!ALL && style !== CHOSEN) continue;
    const out = Buffer.from(data);
    for (let y = r.y0; y < r.y1; y++) {
      for (let x = r.x0; x < r.x1; x++) {
        const i = (y * width + x) * 4;
        if (out[i + 3] === 0) continue;
        const R = out[i];
        const G = out[i + 1];
        const B = out[i + 2];
        // Pencil only: skip anything with colour (product packaging, swatches).
        if (Math.max(R, G, B) - Math.min(R, G, B) > 22) continue;
        const L = 0.299 * R + 0.587 * G + 0.114 * B;
        const m = amount(L, x, y, src);
        if (m <= 0) continue;
        const g = ramp(L);
        out[i] = Math.round(lerp(R, g[0], m));
        out[i + 1] = Math.round(lerp(G, g[1], m));
        out[i + 2] = Math.round(lerp(B, g[2], m));
      }
    }
    const img = sharp(out, { raw: { width, height, channels: 4 } });
    const file = ALL ? `${OUT}/${style}-${name}.webp` : FINAL[name];
    await (name === 'hero' ? img.removeAlpha() : img).webp({ quality: 90, alphaQuality: 100 }).toFile(file);
    console.log('wrote', file);
  }
}
