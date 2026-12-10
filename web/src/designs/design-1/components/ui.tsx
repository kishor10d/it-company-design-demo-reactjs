import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { Reveal } from './effects';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`text-xs font-bold uppercase tracking-[.2em] ${light ? 'text-red-300' : 'text-d1-brand'}`}>{children}</div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight md:text-4xl ${light ? 'text-white' : 'text-d1-ink'}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base ${light ? 'text-neutral-300' : ''}`}>{intro}</p>}
    </Reveal>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: 'primary' | 'outline' | 'white' | 'ghost-light'; className?: string };

export function Button({ href, children, variant = 'primary', className = '' }: BtnProps) {
  const styles = {
    primary: 'bg-d1-brand text-white shadow-lg shadow-red-600/25 hover:bg-d1-brand-dark',
    outline: 'border border-neutral-300 bg-white text-d1-ink hover:border-d1-brand hover:text-d1-brand',
    white: 'bg-white text-d1-brand hover:bg-red-50',
    'ghost-light': 'border border-white/40 text-white hover:bg-white/10',
  }[variant];
  const cls = `d1-btn-shine inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 font-semibold transition duration-300 hover:-translate-y-0.5 ${styles} ${className}`;
  return /^(tel:|mailto:|https?:)/.test(href) ? (
    <a href={href} className={cls}>{children}</a>
  ) : (
    <Link to={href} className={cls}>{children}</Link>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600">{children}</span>;
}
