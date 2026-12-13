import { useId } from 'react';

/**
 * Xcel Tech mark: an "X" whose rising stroke becomes an up-right arrow ("excel" / growth),
 * on a gradient tile. Default colours = brand red (same artwork as /public/logo-mark.svg);
 * each design may pass its own palette.
 */
export function LogoMark({
  size = 40,
  className = '',
  from = '#EF4A4E',
  to = '#A81E22',
  stroke = '#fff',
  radius = 10,
}: {
  size?: number;
  className?: string;
  from?: string;
  to?: string;
  stroke?: string;
  radius?: number;
}) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx={radius} fill={`url(#${id})`} />
      <g fill="none" stroke={stroke} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.5 12.5 L27.5 27.5" strokeOpacity=".55" />
        <path d="M12.5 27.5 L27.5 12.5" />
        <path d="M20 12.5 H27.5 V20" />
      </g>
    </svg>
  );
}
