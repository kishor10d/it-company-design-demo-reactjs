/** Prefix a site-relative path with a design root: link('/design-1', '/contact') → '/design-1/contact'. */
export function link(base: string, path = '/') {
  if (!path || path === '/') return base || '/';
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Static params for the "coming soon" catch-all route in each design. */
export { upcomingPages } from '../data/nav';
