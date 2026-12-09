import { Link } from 'react-router';
import type { ReactNode } from 'react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1320px] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`text-xs uppercase tracking-[.25em] ${className}`}>{children}</div>;
}

export function UnderlineLink({ href, children }: { href: string; children: ReactNode }) {
  const cls = 'font-semibold underline decoration-d3-rust decoration-2 underline-offset-4 transition hover:text-d3-rust';
  return /^(tel:|mailto:|https?:)/.test(href) ? <a href={href} className={cls}>{children}</a> : <Link to={href} className={cls}>{children}</Link>;
}

export function PillButton({ href, children, dark = true }: { href: string; children: ReactNode; dark?: boolean }) {
  const cls = `inline-block rounded-full px-7 py-4 transition ${dark ? 'bg-d3-ink text-d3-cream hover:bg-d3-rust' : 'border border-d3-ink hover:bg-d3-ink hover:text-d3-cream'}`;
  return /^(tel:|mailto:|https?:)/.test(href) ? <a href={href} className={cls}>{children}</a> : <Link to={href} className={cls}>{children}</Link>;
}

/** Abstract "photo" placeholder in the editorial palette — swap for real photography. */
export function ArtBlock({ variant = 0, label, className = '' }: { variant?: number; label?: string; className?: string }) {
  const v = variant % 3;
  return (
    <div className={`relative overflow-hidden rounded-[4px] ${v === 0 ? 'bg-[#1F1B16]' : v === 1 ? 'bg-d3-sage' : 'bg-d3-rust'} ${className}`} aria-hidden>
      {v === 0 && (
        <>
          <div className="stripes absolute inset-0 opacity-60" />
          <div className="absolute bottom-0 left-[8%] h-[78%] w-[38%] bg-d3-rust" />
          <div className="absolute bottom-0 left-[50%] h-[55%] w-[22%] bg-d3-sand" />
          <div className="absolute bottom-0 right-[8%] h-[92%] w-[14%] bg-d3-sage" />
        </>
      )}
      {v === 1 && (
        <div className="absolute inset-8 rounded-[2px] bg-d3-cream p-5 md:inset-10">
          <div className="h-3 w-1/3 bg-d3-ink/20" />
          <div className="mt-4 grid grid-cols-3 gap-3"><div className="h-20 bg-d3-rust/70 md:h-24" /><div className="h-20 bg-d3-ink/10 md:h-24" /><div className="h-20 bg-d3-ink/10 md:h-24" /></div>
          <div className="mt-3 h-20 bg-d3-ink/10 md:h-28" />
        </div>
      )}
      {v === 2 && (
        <div className="absolute inset-0 flex items-center justify-center gap-2">
          {[16, 32, 24, 44, 28, 52, 20, 36, 12].map((h, i) => <i key={i} className="w-3 rounded bg-d3-cream" style={{ height: `${h * 4}px`, maxHeight: '80%' }} />)}
        </div>
      )}
      {label && <div className="absolute left-5 top-5 text-[10px] uppercase tracking-[.25em] text-d3-cream/80">[ {label} ]</div>}
    </div>
  );
}
