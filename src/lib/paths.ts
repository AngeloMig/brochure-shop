/**
 * Prefix a root-relative path ("/images/x.jpg") with the site's base path, so
 * links work at the Netlify domain root or any configured base path.
 * Full URLs pass through untouched.
 */
export function withBase(path: string): string {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return path.startsWith(`${base}/`) && base ? path : `${base}${path}`;
}
