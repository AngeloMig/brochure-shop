# BÉLORA — The Beauty Ritual Vol. 01 update

Production: https://bea-tiktok-broucher.netlify.app/ (not yet deployed; awaiting approval)

## What changed

- **Catalog:** the ten products in `belora-assets/catalog.json`, with confirmed PHP prices and the exact TikTok affiliate URLs. Midnight Siren, the Tone Brightening Capsule Ampoule placeholder, the old JMCY Push-Type Lipstick entry and all pending/placeholder states were removed.
- **Single source of truth:** `src/data/products.ts` imports catalog.json (name, category, price, link, offer, variant check) and adds brochure copy (description, benefits, how/when to use, size, variant). Categories: Makeup (4), Skincare (4), Personal Care (1), Fragrance (1).
- **Product photos:** prepared from the supplied full-resolution cutouts by `scripts/prepare-belora-assets.mjs` — trimmed to visible pixels and centred on a square transparent WebP canvas (product ≤ 80% width / 86% height). No upscaling, repainting or AI generation. Cards use `object-fit: contain` inside fixed-ratio frames, so there is no layout shift.
- **Hero:** the approved cover arrangement (SKIN1004 Centella Ampoule, Teashell cream, JMCY Velvet Matte Lip Color, Barefaced Sunkissed Sunscreen on the beige stone platform with the pencil sampaguita). The layout stays the same (copy on the left, products on the right on desktop; stacked on phones), and the image is always shown whole on white. Copy follows the brochure cover: "BÉLORA · Beauty Guide · Vol. 01 / The Beauty Ritual".
- **Promotions:** Organic Skin Japan shows a "Buy 1 Get 1" badge, "For both 60 ml bottles" under ₱259, an Offer row, and the supplied Buy 1 Get 1 artwork as its second photo. Fresh Sanrio shows "One 88 ml bottle" under ₱161 with no promotion. The audit fails if any other product gets an offer.
- **Disclosures:** affiliate and pricing notices appear under the product grid, in the footer and in the quick view ("Affiliate link · Prices and availability may change").
- **Textures:** the brochure's lip-color, white-cream and clear-gel textures plus the sampaguita illustration replace the product tiles in the About section.
- **SEO:** page title and description now name BÉLORA The Beauty Ritual; the share image is the cover arrangement.

## Before publishing

1. **SKIN1004 Centella Ampoule — verify the affiliate variant.** catalog.json marks `affiliate_variant_verified: false`. Open https://vt.tiktok.com/ZS954DF3aab5F-LtwKL/ and confirm it is the original amber Madagascar Centella Ampoule (100 ml), then set the flag to `true`. Until then the build logs a warning and the quick view asks shoppers to confirm the variant.
2. Prices and the Buy 1 Get 1 promotion were supplied by the user and are not live-verified.
3. Video slots remain pending until real TikTok video URLs and thumbnails are supplied.

## Known asset notes

- Several native sources are small (brow mascara 146 × 465 px, lip products ~300 × 500 px, Hydro Fix 210 × 736 px). They look fine at card size but can look soft when enlarged in the quick view; higher-resolution originals would help.
- The Fresh Sanrio image is the user-approved AI-enhanced reconstruction listed in catalog.json; its alpha peaks at 254 (visually opaque).
- The hero arrangement's platform shadow touches the asset's left edge; a 5% CSS fade blends it into the white page. No pixels were edited.
- The header/footer wordmark is still "bea" (the creator brand). BÉLORA appears in the hero eyebrow, page title and metadata.

## Verification

- `npm run build` and `node scripts/check-catalog.mjs` pass (10 products match catalog.json; prices, URLs, offers and variant flag checked).
- Browser checks at 390, 768, 1024 and 1280 px: no horizontal overflow, no broken images, all 14 shopping links open the catalog URL in a new tab with `rel="noopener sponsored"`, category counts 4 / 4 / 1 / 1, quick view verified for Organic Skin and SKIN1004.
