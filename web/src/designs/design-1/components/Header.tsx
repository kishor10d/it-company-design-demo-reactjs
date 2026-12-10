import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { navGroups } from '@/shared/data/nav';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Logo } from './Logo';

export function Header() {
  const [open, setOpen] = useState(false);
  // close the menu whenever the route changes
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-d1-ink text-xs text-neutral-300 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-8">
          <div className="flex gap-6">
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white"><Mail size={13} /> {site.email}</a>
            <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white"><Phone size={13} /> {site.phone}</a>
          </div>
          <div className="flex gap-6">
            {site.certifications.map((c) => <span key={c}>{c}</span>)}
            <a href={site.partnerUrl} className="hover:text-white">Become a partner →</a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 text-sm font-semibold text-d1-ink lg:flex">
            {navGroups.map((g) => (
              <div key={g.label} className="group relative">
                <button className="flex items-center gap-1 rounded-lg px-4 py-2.5 hover:bg-d1-mist" aria-haspopup="true">
                  {g.label} <ChevronDown size={15} className="transition group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full w-80 translate-y-2 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl shadow-neutral-200/70">
                    {g.items.map((item) => (
                      <Link
                        key={item.label}
                        to={link(BASE, item.path)}
                        className={`block rounded-xl px-4 py-3 hover:bg-d1-tint ${item.sub ? 'ml-4 border-l-2 border-red-100 py-2' : ''}`}
                      >
                        <div className={item.sub ? 'text-[13px] font-medium text-neutral-600' : 'text-d1-ink'}>{item.label}</div>
                        {item.description && <div className="mt-0.5 text-xs font-normal text-neutral-500">{item.description}</div>}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link to={link(BASE, '/blog')} className="rounded-lg px-4 py-2.5 hover:bg-d1-mist">Blog</Link>
            <Link to={link(BASE, '/careers')} className="rounded-lg px-4 py-2.5 hover:bg-d1-mist">Careers</Link>
          </nav>

          <Link
            to={link(BASE, '/contact')}
            className="hidden rounded-lg bg-d1-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-d1-brand-dark lg:inline-block"
          >
            Let&apos;s Connect
          </Link>
          <button className="text-d1-ink lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={26} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-d1-ink/40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-d1-ink"><X size={26} /></button>
            </div>
            {navGroups.map((g) => (
              <div key={g.label} className="mt-7">
                <div className="text-xs font-bold tracking-[.18em] text-d1-brand uppercase">{g.label}</div>
                <ul className="mt-3 space-y-1">
                  {g.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={link(BASE, item.path)}
                        onClick={() => setOpen(false)}
                        className={`block rounded-lg py-2 font-semibold text-d1-ink ${item.sub ? 'pl-4 text-sm font-medium text-neutral-600' : ''}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link to={link(BASE, '/contact')} onClick={() => setOpen(false)} className="mt-8 block rounded-lg bg-d1-brand py-3 text-center font-semibold text-white">
              Let&apos;s Connect
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
