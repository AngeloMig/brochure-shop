// Prepares the supplied BÉLORA asset pack (belora-assets/) for the website.
// Run once after replacing assets: node scripts/prepare-belora-assets.mjs
//
// Product photos: the supplied cutout (source_png, else the catalog WebP) is
// trimmed to its visible pixels and centred on a square transparent canvas so
// every card shows the product at a consistent visual size. Pixels inside the
// product are never resized up, repainted or regenerated — only transparent
// margin is added or removed. Output: public/images/products/<catalog id>.webp
//
// Hero, textures, illustrations and promotions are copied byte-for-byte to
// public/images/belora/. Responsive sizes are made later by optimize-images.mjs.
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('belora-assets');
const OUT_PRODUCTS = path.resolve('public/images/products');
const OUT_BELORA = path.resolve('public/images/belora');

/** Largest share of the canvas the product may use, per axis. */
const FILL_W = 0.8;
const FILL_H = 0.86;

const catalog = JSON.parse(await readFile(path.join(SRC, 'catalog.json'), 'utf8'));
await mkdir(OUT_PRODUCTS, { recursive: true });

/** Bounding box of pixels with meaningful alpha. */
async function visibleBox(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 8) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) throw new Error(`${file}: no visible pixels`);
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

for (const p of catalog.products) {
  const source = [p.source_png, p.image].map((f) => f && path.join(SRC, f)).find((f) => f && existsSync(f));
  if (!source) throw new Error(`${p.id}: no supplied image found`);
  const meta = await sharp(source).metadata();
  if (!meta.hasAlpha) throw new Error(`${p.id}: supplied image has no transparency`);

  const box = await visibleBox(source);
  const size = Math.ceil(Math.max(box.width / FILL_W, box.height / FILL_H));
  const cut = await sharp(source).extract(box).png().toBuffer();
  const out = path.join(OUT_PRODUCTS, `${p.id}.webp`);
  await sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: cut, left: Math.round((size - box.width) / 2), top: Math.round((size - box.height) / 2) }])
    .webp({ quality: 90, alphaQuality: 100, effort: 6, smartSubsample: true })
    .toFile(out);
  console.log(`${p.id}: ${path.relative(SRC, source)} ${box.width}×${box.height} → ${size}×${size}`);
}

const copies = [
  ['hero/approved-product-arrangement.webp', 'hero/approved-product-arrangement.webp'],
  ['promotions/organic-skin-buy-1-get-1.webp', 'promotions/organic-skin-buy-1-get-1.webp'],
  ['illustrations/sampaguita-pencil.webp', 'illustrations/sampaguita-pencil.webp'],
  ['textures/lip-color.webp', 'textures/lip-color.webp'],
  ['textures/white-cream.webp', 'textures/white-cream.webp'],
  ['textures/clear-gel.webp', 'textures/clear-gel.webp'],
];
for (const [from, to] of copies) {
  await mkdir(path.dirname(path.join(OUT_BELORA, to)), { recursive: true });
  await copyFile(path.join(SRC, from), path.join(OUT_BELORA, to));
}
console.log(`Copied ${copies.length} design assets to public/images/belora/`);

/**
 * Cut a product photographed on pure white out to transparency. Only the white
 * backdrop connected to the image border is removed (white label text inside
 * the packaging is untouched); anti-aliased edge pixels are un-matted from
 * white so no halo remains. Packaging pixels are not repainted or resized.
 */
async function cutOutWhite(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const n = W * H;
  const min = (i) => Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);

  // 1. Background = near-white pixels flood-filled from the border.
  const bg = new Uint8Array(n);
  const stack = [];
  const push = (i) => { if (!bg[i] && min(i) >= 248) { bg[i] = 1; stack.push(i); } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (stack.length) {
    const i = stack.pop(), x = i % W;
    if (x > 0) push(i - 1);
    if (x < W - 1) push(i + 1);
    if (i >= W) push(i - W);
    if (i < n - W) push(i + W);
  }

  // 2. Keep only the largest foreground component (drops stray specks/seams).
  const label = new Int32Array(n).fill(-1);
  let best = -1, bestSize = 0;
  for (let s = 0, id = 0; s < n; s++) {
    if (bg[s] || label[s] >= 0) continue;
    let size = 0;
    label[s] = id; stack.push(s);
    while (stack.length) {
      const i = stack.pop(), x = i % W; size++;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j >= 0 && j < n && !bg[j] && label[j] < 0) { label[j] = id; stack.push(j); }
      }
    }
    if (size > bestSize) { bestSize = size; best = id; }
    id++;
  }

  // 3. Alpha + un-matting. Pixels touching the background are blends of the
  //    product colour and white: estimate the product colour from the darkest
  //    nearby product pixel and solve c = a·f + (1 − a)·255 for a and f.
  const out = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    const keep = label[i] === best;
    const x = i % W, y = (i / W) | 0;
    let alpha = keep ? 1 : 0;
    let rgb = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
    if (keep) {
      let edge = false, ref = null, refMin = 256;
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const j = yy * W + xx;
        if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1 && bg[j]) edge = true;
        if (label[j] === best && min(j) < refMin) { refMin = min(j); ref = j; }
      }
      if (edge && ref !== null) {
        const f = [data[ref * 3], data[ref * 3 + 1], data[ref * 3 + 2]];
        alpha = Math.max(0, Math.min(1, Math.max(...rgb.map((c, k) => (255 - c) / Math.max(1, 255 - f[k])))));
        if (alpha > 0) rgb = rgb.map((c) => Math.max(0, Math.min(255, Math.round((c - 255 * (1 - alpha)) / alpha))));
      }
    }
    out.set([...rgb, Math.round(alpha * 255)], i * 4);
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}

// Find of the Month photo: single Teashell jar, on a 4:5 transparent canvas
// with the jar in the upper half so the spotlight heading never covers it.
{
  const cut = await cutOutWhite(path.join(SRC, 'originals/teashell-single-jar-white.png'));
  const box = await visibleBox(cut);
  const jar = await sharp(cut).extract(box).png().toBuffer();
  const width = Math.ceil(box.width / 0.58);
  const height = Math.round((width * 5) / 4);
  const out = path.join(OUT_BELORA, 'spotlight/teashell-single-jar.webp');
  await mkdir(path.dirname(out), { recursive: true });
  await sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: jar, left: Math.round((width - box.width) / 2), top: Math.round(height * 0.22) }])
    .webp({ lossless: true })
    .toFile(out);
  console.log(`teashell spotlight: ${box.width}×${box.height} jar → ${width}×${height} transparent canvas`);
}

// About section photo: the serum-dropper photograph from brochure page 2,
// cropped from the approved PDF's page raster (no retouching).
{
  const out = path.join(OUT_BELORA, 'about/serum-dropper.webp');
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(path.join(SRC, 'originals/brochure-p2-serum-dropper.png')).webp({ quality: 86 }).toFile(out);
  console.log('about: brochure page 2 serum dropper photo');
}

// Extra product photos for hover / quick-view galleries, from the supplied
// pack. Same square transparent framing as the main photos.
// Output: public/images/products/<id>-<n>.webp
async function squareFrame(input) {
  const box = await visibleBox(input);
  const size = Math.ceil(Math.max(box.width / FILL_W, box.height / FILL_H));
  const cut = await sharp(input).extract(box).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: cut, left: Math.round((size - box.width) / 2), top: Math.round((size - box.height) / 2) }])
    .webp({ quality: 90, alphaQuality: 100, effort: 6, smartSubsample: true });
}
// Not used: cosrx-patch-reference (different jar and label from the listed
// product) and fresh-sanrio-original-cloud-cutout (clouds cropped at the edges).
const gallery = [
  // [product id, n, source, background: 'white' = cut out | 'alpha' = already transparent]
  ['teashell-brightening-cream', 2, 'originals/teashell-single-jar-white.png', 'white'],
  ['skin1004-centella-ampoule', 2, 'originals/skin1004-centella-ampoule.png', 'white'],
  ['barefaced-sunkissed-sunscreen', 2, 'originals/barefaced-sunkissed-sunscreen.png', 'white'],
  ['fresh-sanrio-milk-marshmallow', 2, 'products/fresh-sanrio-bottle-only-ai.png', 'alpha'],
];
for (const [id, n, file, bg] of gallery) {
  const src = path.join(SRC, file);
  const input = bg === 'white' ? await cutOutWhite(src) : await sharp(src).png().toBuffer();
  await (await squareFrame(input)).toFile(path.join(OUT_PRODUCTS, `${id}-${n}.webp`));
  console.log(`gallery: ${id}-${n} ← ${file}`);
}

// Pencil sampaguita with the paper made transparent: graphite becomes alpha,
// measured against the paper's own tone, so the drawing sits cleanly on any
// background. Source: illustrations/sampaguita-pencil.png (full resolution).
{
  const src = path.join(SRC, 'illustrations/sampaguita-pencil.png');
  const { data, info } = await sharp(src).removeAlpha().greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const border = [];
  for (let x = 0; x < W; x += 4) border.push(data[x], data[(H - 1) * W + x]);
  for (let y = 0; y < H; y += 4) border.push(data[y * W], data[y * W + W - 1]);
  border.sort((a, b) => a - b);
  const paper = border[Math.floor(border.length * 0.1)] - 2; // just under the paper's darkest tone
  const ink = 38; // graphite colour, close to the brochure's pencil grey
  const out = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const a = Math.max(0, Math.min(1, (paper - data[i]) / (paper - ink)));
    out.set([ink, ink, ink, Math.round(a * 255)], i * 4);
  }
  const file = path.join(OUT_BELORA, 'illustrations/sampaguita-pencil-transparent.webp');
  await sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 88, alphaQuality: 90 }).toFile(file);
  console.log(`illustration: sampaguita pencil, paper ${paper} → transparent`);
}
