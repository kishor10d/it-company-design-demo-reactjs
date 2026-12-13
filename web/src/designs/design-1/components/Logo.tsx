import { Link } from 'react-router';
import { BrandLogo } from '@/shared/components/BrandLogo';
import { site } from '@/shared/data/site';
import { BASE } from '../config';

/** Official Xcel Tech logo, linked to the home page. `light` = on a dark background. */
export function Logo({ light = false, tagline = false }: { light?: boolean; tagline?: boolean }) {
  return (
    <Link to={BASE || '/'} className="group flex shrink-0 items-center" aria-label={`${site.name} home`}>
      <BrandLogo
        onDark={light}
        tagline={tagline}
        className={`transition-transform duration-500 group-hover:scale-[1.03] ${tagline ? 'h-20 md:h-24' : 'h-11 md:h-[54px]'}`}
      />
    </Link>
  );
}
