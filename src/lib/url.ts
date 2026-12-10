const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the configured base path. External URLs pass through. */
export function href(path: string): string {
  if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** True when `path` is the page currently being rendered. */
export function isCurrent(path: string, pathname: string): boolean {
  const normalise = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  return normalise(href(path)) === normalise(pathname);
}
