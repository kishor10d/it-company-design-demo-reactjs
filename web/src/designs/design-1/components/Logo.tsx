import { Link } from 'react-router';
import { site } from '@/shared/data/site';
import { LogoMark } from '@/shared/components/LogoMark';
import { BASE } from '../config';

export { LogoMark };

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
