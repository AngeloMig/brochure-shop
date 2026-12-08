import type { Product } from '../lib/types';
import catalog from '../../belora-assets/catalog.json';

/** Category chips, in display order. Must match `category` in catalog.json. */
export const categories = ['Makeup', 'Skincare', 'Body Care', 'Personal Care', 'Fragrance'];

/**
 * BÉLORA — The Beauty Ritual, Vol. 01.
 *
 * Two sources, merged by product id:
 * 1. belora-assets/catalog.json — name, category, PHP price, TikTok affiliate
 *    URL, image, offer and affiliate-variant check. To change a price or link,
 *    edit that file only. Paste affiliate URLs exactly as TikTok gives them.
 * 2. `details` below — shopper-facing copy paraphrased from the approved
 *    brochure (descriptions, benefits, directions, sizes), plus site-only
 *    settings such as featured order. null = not stated in the brochure, and
 *    the quick view simply omits that row.
 *    - ingredients: only ingredients the brochure copy or product name states.
 *    - goodFor: only concerns printed on the product label. Never inferred.
 *    - pairsWith: a curated suggestion (another find's id + a short reason).
 *
 * Product photos are public/images/products/<id>.webp, prepared from the
 * supplied cutouts by scripts/prepare-belora-assets.mjs.
 */
type Details = Omit<Product, 'id' | 'name' | 'category' | 'pricePhp' | 'image' | 'affiliateUrl' | 'offer' | 'affiliateVariantVerified'>;

const details: Record<string, Details> = {
  'jmcy-solid-lip-gloss': {
    brand: 'JMCY',
    type: 'Lips',
    description: 'A smooth push-type lip gloss with a buildable tint and a glossy finish.',
    benefits: [
      { icon: 'lips', label: 'Smooth application' },
      { icon: 'layers', label: 'Buildable color' },
      { icon: 'sparkle', label: 'Glossy finish' },
    ],
    howToUse: null,
    whenToUse: null,
    size: null,
    variant: null,
    ingredients: null,
    goodFor: null,
    pairsWith: { id: 'jmcy-brow-mascara-03', note: 'Same brand · finish the look' },
    imageAlt: 'JMCY Push-Type Solid Lip Gloss in a pink tube with a sculpted applicator tip',
    featured: true,
    featuredOrder: 1,
  },
  'jmcy-velvet-matte-lip-color': {
    brand: 'JMCY',
    type: 'Lips',
    description: 'A soft, velvety matte lip color with rich pigment and a comfortable, non-drying finish.',
    benefits: [
      { icon: 'lips', label: 'Velvet matte finish' },
      { icon: 'feather', label: 'Lightweight & comfortable' },
      { icon: 'sparkle', label: 'Rich color payoff' },
    ],
    howToUse: null,
    whenToUse: null,
    size: null,
    variant: null,
    ingredients: null,
    goodFor: null,
    pairsWith: { id: 'dazzle-me-hydro-fix', note: 'Set your look so it lasts' },
    imageAlt: 'JMCY Velvet Matte Lip Color in a silver tube with its doe-foot applicator and a terracotta swatch',
  },
  'dazzle-me-hydro-fix': {
    brand: 'DAZZLE ME',
    type: 'Setting spray',
    description: 'A hydrating setting spray that helps keep makeup in place with a fresh finish.',
    benefits: [
      { icon: 'clock', label: 'Long-lasting makeup' },
      { icon: 'sparkle', label: 'Hydrating formula' },
      { icon: 'shield', label: 'Water, sweat & transfer resistant' },
    ],
    howToUse: [
      { icon: 'spray', text: 'Shake well before use.' },
      { icon: 'face', text: 'Hold 20–30 cm from your face and spray evenly.' },
      { icon: 'sparkle', text: 'Let dry naturally.' },
    ],
    whenToUse: [
      { when: 'AM', text: 'Set your makeup for the day.' },
      { when: 'PM', text: 'Refresh and keep your look in place.' },
    ],
    size: null,
    variant: 'Get a Grip! Hydro Fix',
    ingredients: null,
    goodFor: null,
    pairsWith: { id: 'jmcy-velvet-matte-lip-color', note: 'A long-wear lip to go with it' },
    imageAlt: 'DAZZLE ME Get a Grip! Hydro Fix setting spray in a clear teal bottle with a lilac cap',
  },
  'jmcy-brow-mascara-03': {
    brand: 'JMCY',
    type: 'Brows',
    description: 'A tinted brow mascara for a naturally defined, polished look in a few simple strokes.',
    benefits: [
      { icon: 'brow', label: 'Natural-looking definition' },
      { icon: 'brush', label: 'Precision applicator' },
      { icon: 'sparkle', label: 'Everyday brow styling' },
    ],
    howToUse: [
      { icon: 'check', text: 'Start with clean, dry brows.' },
      { icon: 'brush', text: 'Brush in the direction of hair growth.' },
      { icon: 'layers', text: 'Build color gradually to your preference.' },
    ],
    whenToUse: null,
    size: null,
    variant: 'Shade 03',
    ingredients: null,
    goodFor: null,
    pairsWith: { id: 'jmcy-solid-lip-gloss', note: 'Same brand · finish the look' },
    imageAlt: 'JMCY Velvet Long Wear Brow Mascara shade 03 in a taupe tube beside its spoolie brush',
  },
  'teashell-brightening-cream': {
    brand: 'Teashell',
    type: 'Moisturizer',
    description: 'An everyday essence cream with niacinamide, pro-vitamin B5 and ceramide NP.',
    benefits: [
      { icon: 'sparkle', label: 'Brightens' },
      { icon: 'drop', label: 'Hydrates' },
      { icon: 'shield', label: 'Barrier support' },
    ],
    howToUse: null,
    whenToUse: [{ when: 'AM / PM', text: 'After serum, apply to skin. Follow with sunscreen in the AM.' }],
    size: '50 ml', // "1 BOTTLE / 50ML" on the supplied listing photo.
    variant: 'Niacinamide Brightening Skin Essence Cream',
    gallery: ['/images/products/teashell-brightening-cream-2.webp'],
    ingredients: ['Niacinamide', 'Pro-Vitamin B5', 'Ceramide NP'],
    goodFor: ['Dullness', 'Dark spots', 'Uneven tone'], // From the jar label: fades dullness and dark spots, leaves skin even-toned.
    pairsWith: { id: 'barefaced-sunkissed-sunscreen', note: 'Your AM sunscreen step' },
    imageAlt: 'Teashell Niacinamide Brightening Skin Essence Cream in an amber jar with a black lid and a white cream swatch',
    featured: true,
    featuredOrder: 2,
  },
  'cosrx-hydrogel-eye-patch': {
    brand: 'COSRX',
    type: 'Eye care',
    description: 'Refreshing under-eye care with peptides, collagen, caffeine and niacinamide.',
    benefits: [
      { icon: 'eye', label: 'De-puffs' },
      { icon: 'drop', label: 'Hydrates' },
      { icon: 'sparkle', label: 'Brightens' },
    ],
    howToUse: null,
    whenToUse: [{ when: 'AM / PM', text: 'After cleansing, apply for 10–20 minutes. Remove and pat in the essence.' }],
    size: null,
    variant: 'The Peptide Collagen Hydrogel Eye Patch',
    ingredients: ['Peptides', 'Collagen', 'Caffeine', 'Niacinamide'],
    goodFor: null,
    pairsWith: { id: 'teashell-brightening-cream', note: 'Your next skincare step' },
    imageAlt: 'COSRX Peptide Collagen Hydrogel Eye Patch jar, open, with pink hydrogel patches and a spatula',
  },
  'barefaced-sunkissed-sunscreen': {
    brand: 'Barefaced',
    type: 'Sunscreen',
    description: 'Daily sun protection with a luminous finish for your makeup base.',
    benefits: [
      { icon: 'sun', label: 'UV protection' },
      { icon: 'drop', label: 'Hydrates' },
      { icon: 'sparkle', label: 'Glowy finish' },
    ],
    howToUse: null,
    whenToUse: [{ when: 'AM', text: 'After moisturizer, before makeup. Reapply as directed.' }],
    size: null,
    variant: 'Sunkissed Illuminating Sunscreen',
    gallery: ['/images/products/barefaced-sunkissed-sunscreen-2.webp'],
    ingredients: null,
    goodFor: null,
    pairsWith: { id: 'dazzle-me-hydro-fix', note: 'Set your makeup on top' },
    imageAlt: 'Barefaced Sunkissed Illuminating Sunscreen tube in a mint-to-peach gradient with a cream swatch',
  },
  'skin1004-centella-ampoule': {
    brand: 'SKIN1004',
    type: 'Serum & ampoule',
    description: 'A lightweight ampoule to help soothe and hydrate skin and support the moisture barrier.',
    benefits: [
      { icon: 'shield', label: 'Barrier support' },
      { icon: 'drop', label: 'Hydrates' },
      { icon: 'leaf', label: 'Soothes' },
    ],
    howToUse: null,
    whenToUse: [{ when: 'AM / PM', text: 'After toner, before moisturizer. Follow with SPF in the AM.' }],
    size: null,
    variant: 'Madagascar Centella Ampoule (original)',
    gallery: ['/images/products/skin1004-centella-ampoule-2.webp'],
    ingredients: ['Centella Asiatica'],
    goodFor: null,
    pairsWith: { id: 'barefaced-sunkissed-sunscreen', note: 'Your AM SPF step' },
    imageAlt: 'SKIN1004 Madagascar Centella Ampoule in an amber dropper bottle with a clear serum texture',
  },
  'organic-skin-collagen-peptide-duo': {
    brand: 'Organic Skin Japan',
    type: 'Body oil',
    description: 'A topical beauty oil with tsubaki, elastin and vitamin E — a two-bottle set for your personal care routine.',
    benefits: [
      { icon: 'drop', label: 'Topical beauty oil' },
      { icon: 'leaf', label: 'Botanical extracts' },
      { icon: 'bottle', label: 'Two 60 ml bottles' },
    ],
    howToUse: [
      { icon: 'check', text: 'Check the product label before use.' },
      { icon: 'drop', text: 'Apply externally as directed.' },
      { icon: 'alert', text: 'Discontinue use if irritation occurs.' },
    ],
    whenToUse: null,
    size: '2 × 60 ml',
    variant: 'Intimate Topical Collagen Peptide Beauty Oil',
    priceNote: 'For both 60 ml bottles',
    ingredients: ['Tsubaki', 'Elastin', 'Vitamin E', 'Collagen Peptide'],
    goodFor: null,
    pairsWith: null,
    imageAlt: 'Two Organic Skin Japan Intimate Topical Collagen Peptide Beauty Oil 60 ml bottles',
    gallery: ['/images/belora/promotions/organic-skin-buy-1-get-1.webp'],
  },
  'fresh-sanrio-milk-marshmallow': {
    brand: 'Fresh',
    type: 'Body mist',
    // Scent and directions from the brand's listing (Watsons PH, FRESH Sanrio Milk and Marshmallow 88 mL).
    description: 'A sweet, cozy fragrance mist of frothy milk and creamy chocolate, sprinkled with coconut and fluffy marshmallows.',
    benefits: [
      { icon: 'drop', label: 'Milky & creamy' },
      { icon: 'cloud', label: 'Sweet & cozy' },
      { icon: 'spray', label: 'Hand & body mist' },
    ],
    howToUse: [
      { icon: 'spray', text: 'Spray generously on hands and body.' },
      { icon: 'check', text: 'Avoid the eyes and irritated skin.' },
      { icon: 'clock', text: 'Reapply as often as you like.' },
    ],
    whenToUse: null,
    size: '88 ml',
    variant: 'Sanrio Cinnamoroll Milk & Marshmallow',
    gallery: ['/images/products/fresh-sanrio-milk-marshmallow-2.webp'],
    priceNote: 'One 88 ml bottle',
    ingredients: null,
    scentNotes: ['Frothy milk', 'Creamy chocolate', 'Coconut', 'Fluffy marshmallow'],
    goodFor: null,
    pairsWith: null,
    imageAlt: 'Fresh Sanrio Cinnamoroll Milk & Marshmallow Fragrance Mist 88 ml bottle with cloud and Cinnamoroll artwork',
    featured: true,
    featuredOrder: 3,
  },
};

export const products: Product[] = catalog.products.map((entry) => {
  const extra = details[entry.id];
  if (!extra) throw new Error(`Add brochure details for "${entry.id}" in src/data/products.ts`);
  if (!categories.includes(entry.category)) throw new Error(`Unknown category "${entry.category}" for ${entry.id}`);
  return {
    ...extra,
    id: entry.id,
    name: entry.name,
    category: entry.category,
    pricePhp: entry.price_php,
    image: `/images/products/${entry.id}.webp`,
    affiliateUrl: entry.affiliate_url,
    offer: entry.offer,
    // The offer's short form ("Buy 1 Get 1") doubles as the card badge.
    badge: extra.badge ?? (entry.offer ? entry.offer.replace(/\s*\(.*\)$/, '') : undefined),
    affiliateVariantVerified: entry.affiliate_variant_verified,
  };
});

// Surface links that still need checking every time the site is built (once per build).
const g = globalThis as { __beloraVariantWarned?: boolean };
for (const p of g.__beloraVariantWarned ? [] : products) {
  g.__beloraVariantWarned = true;
  if (p.affiliateVariantVerified === false) {
    console.warn(`[catalog] VERIFY BEFORE PUBLISHING: ${p.name} — confirm ${p.affiliateUrl} opens this exact variant.`);
  }
}
