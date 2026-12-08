# bea — TikTok finds catalog

A one-page catalog of TikTok Shop affiliate finds and TikTok videos. All purchases happen on TikTok; there is no cart, checkout or account.

Built with [Astro](https://astro.build) (static output, Node 20+). Clicking a product opens a quick-view drawer — there are no product pages.

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # static site in dist/
npm run preview  # serve the built site locally
```

## Publish on Netlify

The production site is **https://bea-tiktok-broucher.netlify.app/**.

`netlify.toml` sets the build command to `npm run build`, the publish directory to `dist`, and Node to 20. The existing Netlify site deploys from this repository's `main` branch. GitHub Actions validates builds and does not publish to GitHub Pages. For optional manual uploads, deploy the complete `dist` folder, including `_redirects`.

The site uses the domain root (`base: '/'`). Canonical and social-sharing URLs derive from `site` in `astro.config.mjs`. Product share links use `/#find-<product id>`. Old `/brochure-shop/*` paths redirect through `public/_redirects`.

## Where to edit

**Step-by-step guide with photo sizes, templates and a worksheet: [`docs/content-guide.md`](docs/content-guide.md).**

| What | File |
| --- | --- |
| Brand name, handle, TikTok profile URL, hero / section copy, about text, disclosure, demo notice | `src/config/site.ts` |
| Product names, categories, PHP prices, TikTok affiliate links, offers | `belora-assets/catalog.json` (single source) |
| Product copy (description, benefits, how/when to use, size), featured order | `src/data/products.ts` |
| Category chips and their order | `categories` in `src/data/products.ts` |
| Videos (caption, thumbnail, TikTok URL, related products) | `src/data/videos.ts` |
| Colours, type, radii, spacing | `src/styles/tokens.css` |
| Hero arrangement | `public/images/belora/hero/approved-product-arrangement-gold.webp`: the approved cover crop (`approved-product-arrangement.webp`, unchanged) with gold stamens and leaves on the sampaguita |
| Gold sampaguita | `node scripts/gold-sampaguita.mjs` remakes both gold copies (hero and `illustrations/sampaguita-pencil-gold.webp`) from the originals |
| Product photos | `public/images/products/<id>.webp`, made by `node scripts/prepare-belora-assets.mjs` |

### Links

- Paste affiliate links into `affiliateUrl` exactly as TikTok gives them — tracking parameters are kept as-is. They open in a new tab with `rel="noopener sponsored"`.
- An empty `affiliateUrl`, `tiktokUrl` or `tiktokProfileUrl` shows a "coming soon" state instead of a broken link.
- Full video URLs (`https://www.tiktok.com/@handle/video/123…`) play TikTok's official embed after a tap; nothing loads from TikTok before that. Short `vm.tiktok.com` links open TikTok instead.
- A single find can be shared as `https://your-site/#find-<product id>`.

### BÉLORA — The Beauty Ritual catalog

The live catalog is the ten products in `belora-assets/catalog.json`. To change a price, link or offer, edit that file and rebuild; `src/data/products.ts` merges it with the brochure copy. Every build warns about links flagged `"affiliate_variant_verified": false`, and `node scripts/check-catalog.mjs` (after `npm run build`) confirms the built site matches catalog.json exactly.

The full asset pack lives in `belora-assets/` (only `catalog.json` and `README.md` are tracked; originals, PNGs and references stay local). `node scripts/prepare-belora-assets.mjs` trims each supplied cutout to its visible pixels and centres it on a square transparent canvas, so cards show products at a consistent size. Packaging pixels are never upscaled, repainted or regenerated. See [the handoff](docs/catalog-update.md).

The old menu, quick-view and design-ideas experiment routes redirect to the homepage because they depend on the retired demo catalog; their source files are retained. No navigation, typography, branding or animation system was redesigned.
