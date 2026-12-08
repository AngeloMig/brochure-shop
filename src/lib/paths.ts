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

/** True on the home page, where section links ("#about") can stay in-page. */
export function isHome(pathname: string): boolean {
  const p = pathname.replace(/index\.html$/, '');
  return p === withBase('/') || p === withBase('/').replace(/\/$/, '');
}

/**
 * Nav link for the current page: "#about" stays in-page on the home page and
 * becomes "/#about" elsewhere; "/collections/" gets the base path.
 */
export function navHref(href: string, pathname: string): string {
  if (href.startsWith('#')) return isHome(pathname) ? href : `${withBase('/')}${href}`;
  return withBase(href);
}
