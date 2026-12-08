# Transparent product photos and live design alignment

Reviewed 8 December 2026 against https://bea-tiktok-broucher.netlify.app/ and the updated local build.

Follow-up, 9 December: the user subsequently requested a hero layout change. The hero now places existing text over the image on the left on desktop and fills the banner with a right-anchored product crop. Mobile uses left-aligned copy above the image within the same banner. The comparison below records the earlier transparency pass; the later hero changes are intentional. All catalog styles remain preserved.

## Result

All seven available catalog product photographs now use genuine alpha transparency on lossless WebP master files. White labels, caps, applicators, the COSRX spatula, and reflective silver highlights remain part of the products. Background removal uses masks derived from supplied pixels; no product packaging or text was generated. The full hero composition and the existing About lifestyle photograph retain their original backgrounds.

The three unavailable product photographs remain explicitly pending: Fresh Sanrio Milk & Marshmallow, the correct SKIN1004 Tone Brightening Capsule Ampoule, and the exact Organic Skin Japan duo.

## Design comparison

| Check | Result |
| --- | --- |
| Desktop, 1280 px | All 104 sampled computed style values matched the live baseline |
| Design tokens | All 11 sampled color, typography, radius, spacing and header tokens matched |
| Mobile, 390 px | All 50 sampled computed style values matched at the same actual viewport width |
| Tablet, 768 px | All 50 sampled computed style values matched at the same actual viewport width |
| Core source files | Header, wordmark, footer, carousel, global CSS and token files remain unchanged from the deployed source commit |
| Product cards | Existing shapes, typography, grid, spacing, quick-view affordance and interactions retained |
| Photo integrity | Labels and proportions preserved; photographs contained without stretching; backgrounds transparent |
| Runtime checks | No loaded broken images, horizontal overflow, console warnings or console errors observed in the updated build |

The comparison sampled font family, size, weight, line height, tracking, colors, radii, spacing, grid columns and transition duration. Content changes such as product names, beauty categories, pending prices, added product details and removal of the demo notice are intentional requirements from the catalog update.

Two small presentation corrections support the original design: the hero frame again uses `--color-panel` instead of a forced white backdrop, and product photos use normal blending so transparent packaging colors are not darkened. The existing decorative quick-view blur receives the panel backdrop behind the transparent source; its layout and motion stay intact.

## Issues observed on the public website

1. **The updated catalog has not been published.** The live page still shows 13 unrelated demo products and their sample prices, rather than the requested ten-product catalog. This is an outstanding deployment issue, not evidence that the updated build changed the design.
2. **Local images fail on the live site.** Requests still include the old `/brochure-shop/` prefix, including the hero, product images and fallback images. The root-path configuration and redirect fixes are included in the prepared build.
3. **The canonical URL still points at GitHub Pages.** The updated build correctly uses the Netlify domain for canonical and social-sharing metadata.

Existing source decoration is retained, including the neutral About lifestyle photo. A creator portrait or beauty-specific lifestyle photograph would make that content more relevant, but replacing it is a separate content choice and was not part of this image-background edit.

## Automated scan and limits

The Impeccable source detector reported five existing signals: two font warnings, two quick-view image elements with runtime-populated sources, and one wordmark spring-easing advisory. These are not new regressions: the fonts and motion belong to the pinned existing design; quick-view sources are populated on open, and the rendered products loaded successfully. No detector-driven typography or animation redesign was applied.

This is a scoped design-fidelity review with desktop and emulated mobile/tablet layout checks. Physical-device gestures, a complete accessibility certification, and real TikTok purchases/video playback were not tested; confirmed product links and video URLs are still pending.

## Files changed in this follow-up

- Seven matching product WebP master images in `public/images/products/`.
- `scripts/import-beauty-assets.py`: reproducible alpha masks, protection for pale packaging and highlights, transparent padding and lossless encoding.
- `scripts/check-catalog.mjs`: verify actual alpha transparency and opaque product pixels in original and responsive image candidates.
- `src/components/ProductCard.astro` and `Spotlight.astro`: normal image blending.
- `src/components/Hero.astro`: restore the existing panel background token.
- `src/components/QuickView.astro`: neutral background behind the existing decorative blur.
- `README.md`, `docs/catalog-update.md`, and this review: updated handoff notes.

## Delivery

`Beauty_Ritual_Transparent_Product_Photos.zip` contains the seven transparent WebP master photos. `Beauty_Ritual_Netlify_Transparent_Update.zip` contains the full tested static website, including redirects. Both archives are in Downloads.

Publication still requires an account with write access to AngeloMig/brochure-shop or deployment access to the existing Netlify project. No new deployment was claimed or performed during this review.
