/**
 * The client's official Xcel Tech logo (source: /branding/Xcel Tech Corporate Logo.png).
 * Images in /public/brand, all 775 × 240:
 *   xceltech-logo(-light).webp          mark + wordmark + tagline
 *   xceltech-logo-compact(-light).webp  mark + wordmark (tagline too small at header size)
 * "-light" = navy text turned white for dark backgrounds; the mark itself is unchanged.
 */
const RATIO = 775 / 240;

export function BrandLogo({
  onDark = false,
  tagline = false,
  className = 'h-12',
}: {
  /** true when the logo sits on a dark background */
  onDark?: boolean;
  /** include "Innovate. Transform. Excel." — use only where the logo is ≥ 72px tall */
  tagline?: boolean;
  /** size with a height class (e.g. "h-12"); width follows the logo's proportions */
  className?: string;
}) {
  const file = `xceltech-logo${tagline ? '' : '-compact'}${onDark ? '-light' : ''}.webp`;
  return (
    <img
      src={`/brand/${file}`}
      alt={tagline ? 'Xcel Tech — Innovate. Transform. Excel.' : 'Xcel Tech'}
      width={Math.round(48 * RATIO)}
      height={48}
      decoding="async"
      draggable={false}
      className={`w-auto select-none ${className}`}
    />
  );
}
