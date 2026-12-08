// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bea-tiktok-broucher.netlify.app',
  base: '/',
  // Archive design experiments that depend on the retired demo catalog.
  // Their source stays untouched; they are not part of the live product site.
  redirects: {
    '/menu-options': '/',
    '/quickview-options': '/',
    '/design-ideas': '/',
  },
  devToolbar: { enabled: false },
  // Inline the (small) CSS so it doesn't block the first paint on phones.
  build: { inlineStylesheets: 'always' },
});
