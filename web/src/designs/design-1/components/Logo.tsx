import { Link } from 'react-router';
import { site } from '@/shared/data/site';
import { BASE } from '../config';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to={BASE} className="flex items-center gap-2" aria-label={`${site.name} home`}>
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-d1-brand font-jakarta text-base font-extrabold text-white">
        {site.name[0]}
      </span>
      <span className={`font-jakarta text-lg font-extrabold ${light ? 'text-white' : 'text-d1-ink'}`}>
        {site.name}
        <span className="text-d1-brand">.</span>
      </span>
    </Link>
  );
}
