# Beauty Ritual catalog update

Production: https://bea-tiktok-broucher.netlify.app/

## What changed

The existing bea design is retained: wordmark, fonts, navigation, hero heading/description/buttons, catalog section layouts, product cards, quick-view drawer and animation system. Product details appear inside the existing drawer. On 9 December, the user explicitly requested a hero layout change: text now overlays the left of the image on desktop, and the image fills the banner frame. On smaller screens, left-aligned copy and a close product crop share one rounded banner.

The supplied banner was encoded as WebP at its original 1672 × 941 dimensions (about 97 KB versus the roughly 946 KB PNG). The current hero uses `object-fit: cover` with the product arrangement anchored right, filling the frame without stretching. Desktop height follows viewport width to keep products clear of the copy. The original image bytes and product packaging remain unchanged; only the displayed crop and text placement change.

Seven product images were extracted from the brochure's raster pages, with transparent square padding and background-only masks. White packaging, labels, reflective highlights and the COSRX spatula are preserved. Source photos use lossless WebP with alpha, and responsive versions retain that transparency. No packaging, labels, logos or product colors were generated or repainted. Original source files in Downloads were not changed. These are brochure-resolution photographs; standalone originals would be welcome for future higher-resolution replacements.

The supplied banner itself depicts the original golden Centella Ampoule and Grace and Glow Vanilla Velvet, rather than the catalog's Tone Brightening Capsule Ampoule and Midnight Siren. It is preserved exactly as requested and is not used as evidence for those catalog variants. Midnight Siren uses its own matching brochure photo; the correct SKIN1004 photo remains pending.

## Centralized content and pending items

All live product fields are in `src/data/products.ts`. Add confirmed prices as `pricePhp` and paste the original affiliate URLs into `affiliateUrl` without changing their tracking parameters. `null` means a pending detail; an empty image/link string triggers the existing unavailable state. The brochure's estimated prices and sample QR codes were not imported. No ratings or reviews were added.

| Product | Category | Photo | Size | Other pending information |
| --- | --- | --- | --- | --- |
| JMCY Push-Type Lipstick | Makeup | Brochure page 4 | Pending | Shade, directions and usage timing |
| JMCY Velvet Matte Lip Color | Makeup | Brochure page 4 | Pending | Shade, directions and usage timing |
| DAZZLE ME Get a Grip! Makeup Setting Spray | Makeup | Brochure page 5 | 60 ml, visible label | Confirm retail listing |
| Teashell 4-in-1 Niacinamide Brightening Skin Essence Cream | Skincare | Brochure page 6 | Pending | Confirm retail size |
| COSRX The Peptide Collagen Hydrogel Eye Patch | Skincare | Brochure page 6 | Pending | Pack weight / patch count |
| Barefaced Sunkissed Illuminating Sunscreen | Skincare | Brochure page 7 | 30 g, visible label | Confirm retail listing |
| SKIN1004 Madagascar Centella Tone Brightening Capsule Ampoule | Skincare | **Pending: brochure photo shows the wrong golden variant** | Pending | Correct variant photograph and retail size |
| Organic Skin Japan Collagen Peptide Duo — Buy 1 Take 1 | Bath & Body | **Pending: brochure only shows one topical serum** | Pending | Exact duo contents, sizes, benefits and usage directions |
| Fresh Sanrio Milk & Marshmallow Fragrance Mist | Fragrance | **Pending: absent from supplied assets** | Pending | Original photograph, benefits and usage directions |
| Grace and Glow Midnight Siren Body Mist | Fragrance | Brochure page 10, Midnight Siren photo | 100 ml, visible label | Confirm retail listing |

**PHP prices and TikTok affiliate links are pending for all ten products.** Buttons remain unavailable until each actual product link is supplied. A generic TikTok Shop homepage is not substituted for a product link.

Descriptions, benefits and usage directions are paraphrased from the brochure where the matching product is documented. The product name identifies the requested variant; it does not establish an unlisted shade or pack size. The single Organic Skin Japan serum's specifications have not been assigned to the unconfirmed duo.

Featured priority is JMCY Push-Type Lipstick, Teashell cream, then Fresh Sanrio mist, based on the supplied TikTok sales priorities. No sales figures were invented.

`src/data/videos.ts` retains three clearly labeled pending video slots for these featured finds. Confirmed TikTok video URLs and original thumbnails are still needed. Existing tap-to-load playback code is unchanged. Unrelated demo videos and their old product associations were removed.

## Hosting

Astro now uses the Netlify domain and `/` base. Canonical URLs and Open Graph URLs/images derive from that configuration; individual finds share through `/#find-<id>`. `netlify.toml` declares the existing static build convention (`npm run build`, `dist`, Node 20). The existing Netlify site deploys from this repository's `main` branch. `public/_redirects` also works for optional manual ZIP deployments and redirects old `/brochure-shop/*` paths.

The old design-ideas, menu-options and quickview-options experiment routes depend on the retired demo products. They now redirect to the homepage; their source remains untouched, including the existing untracked design-ideas file. Footer/logo experiment sources are also unchanged. GitHub Actions validates the build and catalog instead of deploying to the former GitHub Pages host.

## Changed files

| File | Change |
| --- | --- |
| `src/data/products.ts` | Ten requested products, four categories, featured order, supported details and explicit pending values |
| `src/data/videos.ts` | Replace unrelated demo clips with pending slots associated with featured beauty products |
| `src/lib/types.ts` | Typed brand, benefits, directions, usage timing, size and variant |
| `src/config/site.ts` | Hero/share image, beauty spotlight, matching About tiles/copy, pending-video copy and removal of demo notice |
| `src/components/Hero.astro` | Preserve copy and animation, place text on the left of a filled desktop banner, and stack copy with a product crop on mobile |
| `src/components/ProductCard.astro` | Contain original product photos, retain original colors with normal blending, label pending images and omit nonexistent video thumbnails |
| `src/components/QuickView.astro` | Render product details and pending values, contain photographs, preserve the neutral decorative blur with alpha photos, avoid empty-gallery modulo and remove sample-price wording |
| `src/components/Price.astro` | Show “Price pending (PHP)” for unconfirmed prices |
| `src/components/Spotlight.astro` | Preserve layout while containing the matching Teashell photographs |
| `src/lib/images.ts` | Use accurate responsive image width descriptors and include native-resolution candidates |
| `src/lib/paths.ts` | Update hosting documentation |
| `scripts/optimize-images.mjs` | Avoid creating upscaled files with incorrect width descriptors |
| `scripts/import-beauty-assets.py` | Reproducible non-generative extraction, background-only alpha masks, transparent padding and lossless WebP encoding |
| `scripts/check-catalog.mjs` | Audit built catalog fields, categories, alpha transparency, image paths, pending states and deployment URLs |
| `astro.config.mjs` | Netlify canonical origin, root base and archived experiment redirects |
| `netlify.toml` | Static Netlify build settings |
| `public/_redirects` | Old base-path and retired experiment redirects |
| `.github/workflows/deploy.yml` | Validate the build and catalog instead of publishing to GitHub Pages |
| `README.md` | Current Netlify deployment and content-maintenance instructions |
| `docs/catalog-update.md` | This handoff, sources, file summary and pending list |
| `public/images/beauty-ritual-hero.webp` | Supplied hero composition encoded as WebP |
| `public/images/products/jmcy-push-type-lipstick.webp` | Matching brochure photo |
| `public/images/products/jmcy-velvet-matte-lip-color.webp` | Matching brochure photo |
| `public/images/products/dazzle-me-get-a-grip-setting-spray.webp` | Matching brochure photo |
| `public/images/products/teashell-brightening-skin-essence-cream.webp` | Matching brochure photo |
| `public/images/products/cosrx-peptide-collagen-hydrogel-eye-patch.webp` | Matching brochure photo |
| `public/images/products/barefaced-sunkissed-illuminating-sunscreen.webp` | Matching brochure photo |
| `public/images/products/grace-glow-midnight-siren-body-mist.webp` | Matching Midnight Siren photograph, not Vanilla Velvet |

Generated responsive WebP sizes in `public/images/sized/` and `dist/` are ignored build outputs. Older unused image files are retained for the preserved prototype sources, but are not referenced by the live catalog. The pre-existing untracked spreadsheet was untouched.

## Verification

- `npm run build` passed.
- `node scripts/check-catalog.mjs` passed: ten products, four collections, seven matching photographs, three pending photographs and 65 local image references verified.
- Browser checks at desktop (1280 px), tablet (768 px), and mobile (390 px) found no horizontal page overflow or loaded broken images.
- Verified full hero composition, mobile menu open/close, search, category counts (3 / 4 / 1 / 2), empty-search recovery, quick-view open/close, shared product hashes, pending-image and pending-link states, and mobile featured-carousel navigation.
- No browser console warnings/errors observed during local checks.
- Real affiliate destinations and video playback remain pending validation until actual URLs are supplied.

## Publication status

The code is committed locally. Publication has not succeeded and the live website is unchanged: `git push origin main` was rejected with HTTP 403 because Git is authenticated as Grant-Rivyl, which cannot write to AngeloMig/brochure-shop. The connected GitHub account also reports `push: false`. The saved Netlify login can read the public project metadata but cannot create a deployment (HTTP 404).

The existing Netlify dashboard confirms automatic deployments from `AngeloMig/brochure-shop`, branch `main`. Once Git is authenticated with an account that can push, run `git push origin main` and verify the Netlify production build. Alternatively, upload the prepared `Beauty_Ritual_Netlify_Update.zip` through the existing project's manual deployment area using an account with project deployment access. The archive contains the complete tested `dist` output including `_redirects`; no credentials or unrelated local files are included.

The subsequent transparency follow-up is documented in `docs/design-alignment-review.md`. Its latest ready-to-upload archive is `Beauty_Ritual_Netlify_Transparent_Update.zip`; use this newer archive to include the transparent product photos and design-fidelity corrections.

The 9 December hero request supersedes that archive: `Beauty_Ritual_Netlify_Hero_Overlay_Update.zip` includes the latest left-side text and filled image layout. Verified at 320, 390, 768, 1024 and 1280 CSS pixels; the primary CTA still scrolls to Featured, and no horizontal overflow or console errors were observed.
