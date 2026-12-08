// Audit the actual built catalog rather than duplicating its implementation.
// Run after npm run build: node scripts/check-catalog.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const html = readFileSync('dist/index.html', 'utf8');
const data = JSON.parse(html.match(/<script type="application\/json" id="qv-data">([\s\S]*?)<\/script>/)[1]);
const source = JSON.parse(readFileSync('belora-assets/catalog.json', 'utf8')).products;
const items = Object.entries(data);
assert.equal(items.length, source.length, 'Every catalog.json product (and nothing else) must be live');
assert.deepEqual([...new Set(items.map(([, p]) => p.category))].sort(), ['Fragrance', 'Makeup', 'Personal Care', 'Skincare']);
const warnings = [];
for (const entry of source) {
  const p = data[entry.id];
  assert.ok(p, `${entry.id}: missing from the site`);
  const id = entry.id;
  assert.equal(p.name, entry.name, `${id}: name must match catalog.json`);
  assert.equal(p.category, entry.category, `${id}: category must match catalog.json`);
  assert.equal(p.pricePhp, entry.price_php, `${id}: PHP price must match catalog.json`);
  assert.equal(p.price, null, `${id}: do not add USD prices`);
  assert.equal(p.url, entry.affiliate_url, `${id}: affiliate URL must match catalog.json exactly`);
  assert.equal(p.offer, entry.offer ?? '', `${id}: offer must match catalog.json`);
  assert.equal(p.verifyVariant, entry.affiliate_variant_verified === false, `${id}: variant-check flag must match catalog.json`);
  const link = new URL(p.url);
  assert.ok(link.protocol === 'https:' && /(^|\.)tiktok\.com$/.test(link.hostname), `${id}: use the original TikTok affiliate URL`);
  assert.ok(!['/', '/shop', '/shop/'].includes(link.pathname), `${id}: a generic TikTok homepage is not a product link`);
  assert.ok(p.brand && p.description, `${id}: brand and description must be ready`);
  assert.ok(p.images.length > 0, `${id}: product photo missing`);
  if (entry.affiliate_variant_verified === false) warnings.push(`${entry.name}: confirm ${entry.affiliate_url} opens this exact variant before publishing.`);
  for (const photo of p.images.slice(0, 1)) {
    const candidates = new Set([photo.src, ...(photo.srcset?.split(',').map(s => s.trim().split(' ')[0]) ?? [])]);
    for (const url of candidates) {
      if (!url.startsWith('/')) continue;
      const file = path.join('dist', url);
      const metadata = await sharp(file).metadata();
      const stats = await sharp(file).stats();
      assert.ok(metadata.hasAlpha && stats.channels[3]?.min === 0 && stats.channels[3]?.max >= 250,
        `${id}: product photos must retain real transparent backgrounds and opaque packaging (${url})`);
    }
  }
}
// Exactly one promotion, and it belongs to Organic Skin Japan.
assert.deepEqual(items.filter(([, p]) => p.offer).map(([id]) => id), ['organic-skin-collagen-peptide-duo']);
assert.match(html, /rel="canonical" href="https:\/\/bea-tiktok-broucher\.netlify\.app\/"/);
assert.ok(!html.includes('angelomig.github.io') && !html.includes('/brochure-shop/'), 'No old deployment URLs');
for (const retired of ['athena-body-wash', 'stoneware-mug', 'knit-throw', 'grace-glow-rouge-540', 'midnight-siren', 'Midnight Siren', 'grace-glow', 'jmcy-push-type-lipstick', 'tone-brightening']) {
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
for (const w of warnings) console.warn(`WARNING: ${w}`);
console.log(`Catalog audit passed: ${source.length} products match catalog.json; ${local} local image references verified.`);
