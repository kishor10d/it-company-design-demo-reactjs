import { useId } from 'react';
import { Link } from 'react-router';
import { site } from '@/shared/data/site';
import { BASE } from '../config';

/**
 * Xcel Tech mark: an "X" whose rising stroke becomes an up-right arrow
 * ("excel" / growth), on a red gradient tile. Same artwork as /public/logo-mark.svg.
 */
export function LogoMark({ size = 40, className = '' }: { size?: number; className?: string }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EF4A4E" />
          <stop offset="1" stopColor="#A81E22" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#${id})`} />
      <g fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.5 12.5 L27.5 27.5" strokeOpacity=".55" />
        <path d="M12.5 27.5 L27.5 12.5" />
        <path d="M20 12.5 H27.5 V20" />
      </g>
    </svg>
  );
}

/** Full logo: mark + "XcelTech" wordmark (+ optional tagline). */
export function Logo({ light = false, tagline = false }: { light?: boolean; tagline?: boolean }) {
  return (
    <Link to={BASE || '/'} className="group flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <LogoMark size={40} className="shrink-0 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="leading-none">
        <span className={`block font-jakarta text-[22px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-d1-ink'}`}>
          Xcel<span className={light ? 'text-[#ef4a4e]' : 'text-d1-brand'}>Tech</span>
        </span>
        {tagline && (
          <span className={`mt-1 block text-[8.5px] font-semibold uppercase tracking-[0.22em] ${light ? 'text-neutral-400' : 'text-neutral-500'}`}>
            Innovate · Transform · Excel
          </span>
        )}
      </span>
    </Link>
  );
}
