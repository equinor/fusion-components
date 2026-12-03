const rawBase = import.meta.env.BASE_URL ?? '/';
const normalizedBase = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

/**
 * Prefixes an app-internal absolute path (such as `/components/button`, `/`,
 * `/#directory`, or `/favicon.svg`) with Astro's configured `BASE_URL`.
 */
export function withBase(path: string): string {
  if (!path || path === '/') {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }
  if (path.startsWith('/#')) {
    return normalizedBase ? `${normalizedBase}/${path.slice(1)}` : path;
  }
  if (path.startsWith('/')) {
    return `${normalizedBase}${path}`;
  }
  return path;
}

/**
 * Strips Astro's configured `BASE_URL` prefix from a runtime pathname so active
 * navigation matching works identically under `/` and `/fusion-components/`.
 */
export function stripBase(pathname: string): string {
  let stripped = pathname;
  if (normalizedBase && stripped.startsWith(normalizedBase)) {
    stripped = stripped.slice(normalizedBase.length) || '/';
  }
  return stripped === '/' ? '/' : stripped.replace(/\/+$/, '');
}
