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
| Products (name, category, description, image, affiliate link, featured order, badge, related videos) | `src/data/products.ts` |
| Category chips and their order | `categories` in `src/data/products.ts` |
| Videos (caption, thumbnail, TikTok URL, related products) | `src/data/videos.ts` |
| Colours, type, radii, spacing | `src/styles/tokens.css` |
| Hero photo | `public/images/beauty-ritual-hero.webp` (supplied composition, unchanged) |
| Product photos | `public/images/products/` (square transparent WebP canvases, original packaging) |

### Links

- Paste affiliate links into `affiliateUrl` exactly as TikTok gives them — tracking parameters are kept as-is. They open in a new tab with `rel="noopener sponsored"`.
- An empty `affiliateUrl`, `tiktokUrl` or `tiktokProfileUrl` shows a "coming soon" state instead of a broken link.
- Full video URLs (`https://www.tiktok.com/@handle/video/123…`) play TikTok's official embed after a tap; nothing loads from TikTok before that. Short `vm.tiktok.com` links open TikTok instead.
- A single find can be shared as `https://your-site/#find-<product id>`.

### Beauty Ritual catalog

The live catalog contains the 10 requested beauty products. All PHP prices and affiliate links are pending. Three product photos and several specifications also need confirmation; see [the complete handoff](docs/catalog-update.md).

Edit all product fields in `src/data/products.ts`; use `null` for pending details and an empty string for pending photos or links. The existing card and quick-view unavailable states handle these values. The brochure's estimated prices and sample QR codes are not retail prices or affiliate links.

Seven product photos were extracted directly from brochure pages. `scripts/import-beauty-assets.py BROCHURE.pdf HERO.png` reproduces the import using Pillow and pypdf. It removes only backgrounds, protects white packaging and reflective highlights, pads without stretching on transparent canvases, and encodes lossless WebP with alpha. The original PDF, PNG and complete hero composition remain untouched. Responsive WebP sizes retain transparency; `node scripts/check-catalog.mjs` verifies transparent and opaque pixels in every available product photo.

The old menu, quick-view and design-ideas experiment routes redirect to the homepage because they depend on the retired demo catalog; their source files are retained. No navigation, typography, branding or animation system was redesigned.
