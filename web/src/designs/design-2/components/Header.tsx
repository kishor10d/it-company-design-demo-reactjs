import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navGroups } from '@/shared/data/nav';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Logo } from './ui';

export function Header() {
  const [open, setOpen] = useState(false);
  // close the menu whenever the route changes
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="sticky top-0 z-50 px-4 pt-4">
      <header className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/10 bg-d2-bg/70 px-5 backdrop-blur-xl md:h-16 md:px-6">
        <Logo />
        <nav className="hidden gap-1 text-sm text-slate-300 lg:flex">
          {navGroups.map((g) => (
            <div key={g.label} className="group relative">
              <button className="rounded-full px-4 py-2 transition group-hover:bg-white/10 group-hover:text-white">{g.label}</button>
              {/* mega panel */}
              <div className="invisible absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="grid grid-cols-2 gap-1 rounded-3xl border border-white/10 bg-d2-panel/95 p-3 glow backdrop-blur-xl">
                  {g.items.map((i) => (
                    <Link key={i.label} to={link(BASE, i.path)} className={`rounded-2xl p-3 hover:bg-white/5 ${i.sub ? 'border border-d2-indigo/30 bg-d2-indigo/10' : ''}`}>
                      <div className="text-sm font-medium text-white">{i.label}</div>
                      <div className="mt-0.5 font-mono text-[11px] text-slate-500">{i.sub ? 'service detail' : i.description}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link to={link(BASE, '/careers')} className="rounded-full px-4 py-2 hover:bg-white/10 hover:text-white">Careers</Link>
        </nav>
        <Link to={link(BASE, '/contact')} className="hidden items-center gap-1 rounded-full bg-white px-5 py-2 text-sm font-semibold text-d2-bg hover:bg-slate-200 lg:inline-flex">
          Start a project <ArrowUpRight size={15} />
        </Link>
        <button className="text-white lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={24} /></button>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-d2-bg/95 p-6 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between"><Logo /><button onClick={() => setOpen(false)} aria-label="Close menu" className="text-white"><X size={26} /></button></div>
          {navGroups.map((g) => (
            <div key={g.label} className="mt-8">
              <div className="font-mono text-xs uppercase text-d2-lilac">{`// ${g.label}`}</div>
              {g.items.map((i) => (
                <Link key={i.label} to={link(BASE, i.path)} onClick={() => setOpen(false)} className={`block py-2 font-grotesk text-xl text-white ${i.sub ? 'pl-4 text-base text-slate-400' : ''}`}>{i.label}</Link>
              ))}
            </div>
          ))}
          <Link to={link(BASE, '/contact')} onClick={() => setOpen(false)} className="mt-10 block rounded-full bg-white py-3.5 text-center font-semibold text-d2-bg">Start a project ↗</Link>
        </div>
      )}
    </div>
  );
}
