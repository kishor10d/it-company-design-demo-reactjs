import { Link } from 'react-router';
import { navGroups } from '@/shared/data/nav';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Container, Logo } from './ui';

export function Footer() {
  const links = navGroups.flatMap((g) => g.items.filter((i) => !i.sub)).slice(0, 9);
  return (
    <footer className="border-t border-white/5">
      <Container className="py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm">{site.description}</p>
            <div className="mt-4 font-mono text-xs text-slate-500">{site.certifications.join(' · ')}</div>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {links.map((l) => <Link key={l.label} to={link(BASE, l.path)} className="hover:text-white">{l.label}</Link>)}
            <Link to={link(BASE, '/contact')} className="text-white">Contact ↗</Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/5 pt-6 font-mono text-xs text-slate-500 md:flex-row">
          <span>© {site.copyrightYear} {site.legalName}</span>
          <span className="flex gap-4">{site.socials.map((s) => <a key={s.label} href={s.href} className="hover:text-white">{s.label}</a>)}</span>
          <span className="flex gap-4"><Link to={link(BASE, '/terms')}>Terms</Link><Link to={link(BASE, '/privacy')}>Privacy</Link></span>
        </div>
      </Container>
    </footer>
  );
}
