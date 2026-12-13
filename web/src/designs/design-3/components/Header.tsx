import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { navGroups } from '@/shared/data/nav';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { delay } from '@/shared/motion';
import { BASE } from '../config';
import { Logo } from './ui';

/** Big serif links in the full-screen menu. */
const primary = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Team', path: '/team' },
  { label: 'Careers', path: '/careers' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // close the menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-d3-cream/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between border-b border-d3-ink/15 px-5 md:px-10">
          <Logo />
          <div className="hidden items-center gap-10 text-sm lg:flex">
            <a href={`mailto:${site.email}`} className="fx-underline">{site.email}</a>
            <span className="flex items-center gap-2">Taking on new projects <span className="h-2 w-2 rounded-full bg-d3-sage motion-safe:animate-pulse" /></span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Link to={link(BASE, '/contact')} className="fx-btn-shine hidden rounded-full bg-d3-ink px-5 py-2.5 text-sm text-d3-cream transition hover:bg-d3-rust md:inline-block">
              Let&apos;s connect
            </Link>
            <button onClick={() => setOpen(true)} className="shrink-0 whitespace-nowrap rounded-full border border-d3-ink px-4 py-2.5 text-sm min-[360px]:px-5 transition hover:bg-d3-ink hover:text-d3-cream" aria-expanded={open} aria-controls="d3-menu">
              Menu ＋
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu */}
      <div
        id="d3-menu"
        className={`fixed inset-0 z-[70] overflow-y-auto bg-d3-ink text-d3-cream transition-[opacity,visibility] duration-300 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between border-b border-d3-cream/15 px-5 md:px-10">
          <Logo light />
          <button onClick={() => setOpen(false)} className="rounded-full border border-d3-cream px-5 py-2.5 text-sm hover:bg-d3-cream hover:text-d3-ink">Close ✕</button>
        </div>
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-12 md:grid-cols-12 md:px-10 md:py-16">
          <nav className="md:col-span-8" aria-label="Main">
            {[...primary, { label: 'Contact', path: '/contact' }].map((i, idx) => (
              <Link
                key={i.label}
                to={link(BASE, i.path)}
                className={`block font-fraunces text-5xl leading-tight transition hover:italic hover:text-d3-rust md:text-7xl ${i.label === 'Contact' ? 'italic text-d3-rust' : ''}`}
              >
                <span key={String(open)} className={open ? 'fx-word' : ''} style={delay(80 + idx * 60)}>
                  {i.label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="space-y-10 text-sm md:col-span-4">
            {navGroups.map((g) => (
              <div key={g.label}>
                <div className="text-xs uppercase tracking-[.25em] opacity-60">{g.label}</div>
                <ul className="mt-3 space-y-1.5">
                  {g.items.map((i) => (
                    <li key={i.label}><Link to={link(BASE, i.path)} className="hover:text-d3-rust">{i.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <div className="text-xs uppercase tracking-[.25em] opacity-60">Say hello</div>
              <a href={`mailto:${site.email}`} className="mt-3 block hover:text-d3-rust">{site.email}</a>
              <a href={site.phoneHref} className="block hover:text-d3-rust">{site.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
