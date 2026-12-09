import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { navGroups } from '@/shared/data/nav';
import { offices, site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';

export function Header() {
  const [open, setOpen] = useState(false);
  // close the menu whenever the route changes
  const { pathname } = useLocation();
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
          <Link to={BASE} className="font-fraunces text-2xl font-semibold tracking-tight">
            {site.name}<span className="text-d3-rust">*</span>
          </Link>
          <div className="hidden items-center gap-10 text-sm lg:flex">
            <span>{offices[0].city} — {site.certifications[1]}</span>
            <span className="flex items-center gap-2">Taking on new projects <span className="h-2 w-2 rounded-full bg-d3-sage" /></span>
          </div>
          <div className="flex items-center gap-3">
            <Link to={link(BASE, '/contact')} className="hidden rounded-full bg-d3-ink px-5 py-2.5 text-sm text-d3-cream transition hover:bg-d3-rust md:inline-block">Start a project</Link>
            <button onClick={() => setOpen(true)} className="rounded-full border border-d3-ink px-5 py-2.5 text-sm transition hover:bg-d3-ink hover:text-d3-cream" aria-expanded={open} aria-controls="d3-menu">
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
          <span className="font-fraunces text-2xl font-semibold">{site.name}<span className="text-d3-rust">*</span></span>
          <button onClick={() => setOpen(false)} className="rounded-full border border-d3-cream px-5 py-2.5 text-sm hover:bg-d3-cream hover:text-d3-ink">Close ✕</button>
        </div>
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-12 md:grid-cols-12 md:px-10 md:py-16">
          <nav className="md:col-span-8">
            <Link to={BASE} onClick={() => setOpen(false)} className="block font-fraunces text-5xl leading-tight transition hover:italic hover:text-d3-rust md:text-7xl">Home</Link>
            {navGroups.flatMap((g) => g.items).filter((i) => !i.sub && ['/solutions', '/about', '/impact', '/careers', '/blog'].includes(i.path)).map((i) => (
              <Link key={i.label} to={link(BASE, i.path)} onClick={() => setOpen(false)} className="block font-fraunces text-5xl leading-tight transition hover:italic hover:text-d3-rust md:text-7xl">{i.label}</Link>
            ))}
            <Link to={link(BASE, '/contact')} onClick={() => setOpen(false)} className="block font-fraunces text-5xl italic leading-tight text-d3-rust md:text-7xl">Contact</Link>
          </nav>
          <div className="space-y-10 text-sm md:col-span-4">
            {navGroups.map((g) => (
              <div key={g.label}>
                <div className="text-xs uppercase tracking-[.25em] opacity-60">{g.label}</div>
                <ul className="mt-3 space-y-1.5">
                  {g.items.map((i) => (
                    <li key={i.label}>
                      <Link to={link(BASE, i.path)} onClick={() => setOpen(false)} className={`hover:text-d3-rust ${i.sub ? 'pl-4 italic opacity-80' : ''}`}>{i.sub ? `— ${i.label}` : i.label}</Link>
                    </li>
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
