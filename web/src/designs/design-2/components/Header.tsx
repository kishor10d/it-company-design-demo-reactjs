import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { navGroups } from '@/shared/data/nav';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Logo } from './ui';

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
    <div className="sticky top-0 z-50 px-4 pt-4">
      <header className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/10 bg-d2-bg/70 px-5 backdrop-blur-xl md:h-16 md:px-6">
        <Logo />
        <nav className="hidden gap-1 text-sm text-slate-300 lg:flex" aria-label="Main">
          <Link to={BASE} className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">Home</Link>
          {navGroups.map((g, gi) => (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1 rounded-full px-4 py-2 transition group-hover:bg-white/10 group-hover:text-white">
                {g.label} <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>
              {/* mega panel */}
              <div className={`invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${gi === 0 ? 'w-[360px]' : 'w-[560px]'}`}>
                <div className={`grid gap-1 rounded-3xl border border-white/10 bg-d2-panel/95 p-3 glow backdrop-blur-xl ${gi === 0 ? '' : 'grid-cols-2'}`}>
                  {g.items.map((i) => (
                    <Link key={i.label} to={link(BASE, i.path)} className="group/item rounded-2xl p-3 transition hover:bg-white/5">
                      <div className="flex items-center justify-between text-sm font-medium text-white">
                        {i.label}
                        <ArrowUpRight size={14} className="text-slate-600 transition group-hover/item:text-d2-lilac" />
                      </div>
                      {i.description && <div className="mt-0.5 font-mono text-[11px] text-slate-500">{i.description}</div>}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link to={link(BASE, '/careers')} className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">Careers</Link>
        </nav>
        <Link to={link(BASE, '/contact')} className="fx-btn-shine hidden items-center gap-1 rounded-full bg-white px-5 py-2 text-sm font-semibold text-d2-bg transition hover:bg-slate-200 lg:inline-flex">
          Let&apos;s connect <ArrowUpRight size={15} />
        </Link>
        <button className="text-white lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <Menu size={24} />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-d2-bg/95 p-6 backdrop-blur-xl lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between">
            <Logo />
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-white">
              <X size={26} />
            </button>
          </div>
          <Link to={BASE} className="mt-8 block font-grotesk text-xl text-white">Home</Link>
          {navGroups.map((g) => (
            <div key={g.label} className="mt-8">
              <div className="font-mono text-xs uppercase text-d2-lilac">{`// ${g.label}`}</div>
              {g.items.map((i) => (
                <Link key={i.label} to={link(BASE, i.path)} className="block py-2 font-grotesk text-lg text-white">
                  {i.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="mt-8 space-y-2 font-mono text-sm text-slate-400">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2"><Mail size={14} /> {site.email}</a>
            <a href={site.phoneHref} className="flex items-center gap-2"><Phone size={14} /> {site.phone}</a>
          </div>
          <Link to={link(BASE, '/contact')} className="mt-8 block rounded-full bg-white py-3.5 text-center font-semibold text-d2-bg">Let&apos;s connect ↗</Link>
        </div>
      )}
    </div>
  );
}
