// Audit the actual built catalog rather than duplicating its implementation.
// Run after npm run build: node scripts/check-catalog.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const html = readFileSync('dist/index.html', 'utf8');
const data = JSON.parse(html.match(/<script type="application\/json" id="qv-data">([\s\S]*?)<\/script>/)[1]);
const items = Object.entries(data);
assert.equal(items.length, 10, 'The live catalog must contain the ten requested products');
assert.deepEqual([...new Set(items.map(([, p]) => p.category))].sort(), ['Bath & Body', 'Fragrance', 'Makeup', 'Skincare']);
const pendingImages = items.filter(([, p]) => p.images.length === 0).map(([id]) => id);
const allowedPendingImages = new Set([
  'fresh-sanrio-milk-marshmallow-fragrance-mist',
  'organic-skin-japan-collagen-peptide-duo',
  'skin1004-tone-brightening-capsule-ampoule',
]);
for (const id of pendingImages) assert.ok(allowedPendingImages.has(id), `${id}: an available photo has gone missing`);
for (const [id, p] of items) {
  assert.ok(p.brand && p.description, `${id}: name, brand and description must be ready`);
  for (const key of ['benefits', 'howToUse', 'whenToUse', 'size', 'variant']) assert.ok(key in p, `${id}: missing ${key}`);
  assert.equal(p.price, null, `${id}: do not reuse demo dollar prices`);
  assert.ok(p.pricePhp === null || (Number.isFinite(p.pricePhp) && p.pricePhp > 0), `${id}: enter a confirmed PHP price or leave it pending`);
  if (p.url) {
    const link = new URL(p.url);
    assert.ok(link.protocol === 'https:' && /(^|\.)tiktok\.com$/.test(link.hostname), `${id}: use the original TikTok affiliate URL`);
    assert.ok(!['/', '/shop', '/shop/'].includes(link.pathname), `${id}: a generic TikTok homepage is not a product link`);
  }
  for (const photo of p.images) {
    const candidates = new Set([photo.src, ...(photo.srcset?.split(',').map(s => s.trim().split(' ')[0]) ?? [])]);
    for (const url of candidates) {
      if (!url.startsWith('/')) continue;
      const file = path.join('dist', url);
      const metadata = await sharp(file).metadata();
      const stats = await sharp(file).stats();
      assert.ok(metadata.hasAlpha && stats.channels[3]?.min === 0 && stats.channels[3]?.max === 255,
        `${id}: product photos must retain real transparent backgrounds and opaque packaging (${url})`);
    }
  }
}
assert.match(html, /rel="canonical" href="https:\/\/bea-tiktok-broucher\.netlify\.app\/"/);
assert.ok(!html.includes('angelomig.github.io') && !html.includes('/brochure-shop/'), 'No old deployment URLs');
for (const retired of ['athena-body-wash', 'stoneware-mug', 'knit-throw', 'grace-glow-rouge-540']) {
  assert.ok(!html.includes(retired), `Retired product is still present: ${retired}`);
}
const images = [...html.matchAll(/<img\b[^>]*>/g)];
let local = 0;
for (const [tag] of images) {
  const urls = [tag.match(/\ssrc="([^"]+)"/)?.[1], ...(tag.match(/\ssrcset="([^"]+)"/)?.[1]?.split(',').map(s => s.trim().split(' ')[0]) ?? [])].filter(Boolean);
  for (const url of urls) {
    if (!url.startsWith('/')) continue;
    assert.ok(existsSync(path.join('dist', url)), `Broken local image: ${url}`);
    local++;
  }
}
console.log(`Catalog audit passed: 10 products, 4 categories, ${10 - pendingImages.length} supplied photos, ${pendingImages.length} pending photos; ${local} local image references verified.`);
