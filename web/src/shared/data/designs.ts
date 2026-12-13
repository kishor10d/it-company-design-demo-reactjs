/** The design proposals and where each one lives. Design 1 is the live site at "/". */
export const designs = [
  { id: 'design-1', base: '', label: 'Corporate' },
  { id: 'design-2', base: '/design-2', label: 'Dark Tech' },
  { id: 'design-3', base: '/design-3', label: 'Editorial' },
] as const;

export type DesignId = (typeof designs)[number]['id'];

/** Which design a pathname belongs to, and the page path inside it. */
export function splitDesignPath(pathname: string) {
  const alt = designs.find((d) => d.base && (pathname === d.base || pathname.startsWith(`${d.base}/`)));
  const design = alt ?? designs[0];
  const rest = pathname.slice(design.base.length) || '/';
  return { design, rest };
}
