/**
 * Resolves a public asset path cleanly across root hosting (AI Studio / custom domain)
 * and subpath hosting (GitHub Pages at https://<user>.github.io/<repo>/).
 */
export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Strips the configured Vite base path from window.location.pathname so client routes
 * ('/', '/about', '/services', '/portfolio', '/contact') work identically on GitHub Pages.
 */
export function getAppRelativePath(pathname: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  let relative = pathname;
  if (base && base !== '/' && relative.startsWith(base)) {
    relative = relative.slice(base.length) || '/';
  }
  return relative.replace(/\/+$/, '') || '/';
}

/**
 * Builds a full browser path including Vite's configured BASE_URL for history.pushState.
 */
export function buildFullRoutePath(route: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanRoute = route === '/' ? '/' : `/${route.replace(/^\/+/, '')}`;
  if (!base || base === '/') return cleanRoute;
  return cleanRoute === '/' ? `${base}/` : `${base}${cleanRoute}`;
}
