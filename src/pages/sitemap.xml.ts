import type { APIRoute } from 'astro';
import { collections } from '../data/collections';

/**
 * sitemap.xml — the public pages only (preview pages are left out and carry
 * noindex). Add new public pages to `paths`.
 */
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const paths = ['/', '/collections/', ...collections.map((c) => `/collections/${c.slug}/`), '/skin-quiz/', '/disclosure/'];
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((p) => `  <url><loc>${new URL(base + p, site).href}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
