import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { site } from '@/shared/data/site';
import { BASE } from '../config';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 md:px-6 ${className}`}>{children}</div>;
}

export function Kicker({ no, children }: { no?: string; children: ReactNode }) {
  return (
    <div className="font-mono text-xs uppercase text-d2-lilac">
      {'// '}{no ? `${no} — ` : ''}{children}
    </div>
  );
}

export function H2({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-grotesk text-4xl font-bold tracking-tight text-white md:text-5xl ${className}`}>{children}</h2>;
}

type BtnProps = { href: string; children: ReactNode; variant?: 'gradient' | 'outline' | 'white'; className?: string };
export function Button({ href, children, variant = 'gradient', className = '' }: BtnProps) {
  const styles = {
    gradient: 'bg-gradient-to-r from-d2-indigo to-d2-violet text-white glow hover:brightness-110',
    outline: 'border border-white/15 text-white hover:bg-white/5',
    white: 'bg-white text-d2-bg hover:bg-slate-200',
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition ${styles} ${className}`;
  return /^(tel:|mailto:|https?:)/.test(href) ? <a href={href} className={cls}>{children}</a> : <Link to={href} className={cls}>{children}</Link>;
}

export function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${active ? 'border-d2-indigo/50 bg-d2-indigo/15 text-white' : 'border-white/10 text-slate-300'}`}>
      {children}
    </span>
  );
}

export function Logo() {
  return (
    <Link to={BASE} className="flex items-center gap-2" aria-label={`${site.name} home`}>
      <span className="h-7 w-7 rounded-md bg-gradient-to-br from-[#60A5FA] to-[#A78BFA]" />
      <span className="font-grotesk text-lg font-bold lowercase text-white">{site.name}</span>
    </Link>
  );
}

/** Glow + grid background used at the top of every page. */
export function Backdrop() {
  return (
    <>
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-d2-indigo opacity-25 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-[#C026D3] opacity-20 blur-[140px]" />
    </>
  );
}
