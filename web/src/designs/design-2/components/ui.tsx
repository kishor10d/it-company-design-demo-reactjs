import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { site } from '@/shared/data/site';
import { LogoMark } from '@/shared/components/LogoMark';
import { Particles, Reveal } from '@/shared/motion';
import { BASE } from '../config';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 md:px-6 ${className}`}>{children}</div>;
}

/** Mono "// 01 — Label" section marker. */
export function Kicker({ no, children }: { no?: string; children: ReactNode }) {
  return (
    <div className="font-mono text-xs uppercase text-d2-lilac">
      {'// '}
      {no ? `${no} — ` : ''}
      {children}
    </div>
  );
}

export function H2({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-grotesk text-4xl font-bold tracking-tight text-white md:text-5xl ${className}`}>{children}</h2>;
}

/** Kicker + heading (+ intro) that reveal together on scroll. */
export function SectionHead({ no, kicker, title, intro, className = '' }: { no?: string; kicker: string; title: ReactNode; intro?: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <Kicker no={no}>{kicker}</Kicker>
      <H2 className="mt-3">{title}</H2>
      {intro && <p className="mt-4 max-w-2xl text-lg">{intro}</p>}
    </Reveal>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: 'gradient' | 'outline' | 'white'; className?: string };
export function Button({ href, children, variant = 'gradient', className = '' }: BtnProps) {
  const styles = {
    gradient: 'bg-gradient-to-r from-d2-indigo to-d2-violet text-white glow hover:brightness-110',
    outline: 'border border-white/15 text-white hover:border-white/30 hover:bg-white/5',
    white: 'bg-white text-d2-bg hover:bg-slate-200',
  }[variant];
  const cls = `fx-btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition ${styles} ${className}`;
  return /^(tel:|mailto:|https?:|#)/.test(href) ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link to={href} className={cls}>
      {children}
    </Link>
  );
}

export function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${active ? 'border-d2-indigo/50 bg-d2-indigo/15 text-white' : 'border-white/10 text-slate-300'}`}>
      {children}
    </span>
  );
}

/** Mark in the Dark Tech blue → violet + lowercase grotesk wordmark. */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <Link to={BASE} className="group flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <LogoMark size={size} from="#60A5FA" to="#8B5CF6" radius={9} className="shrink-0 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="font-grotesk text-lg font-bold lowercase tracking-tight text-white">
        xcel<span className="text-grad">tech</span>
      </span>
    </Link>
  );
}

/** Animated grid + glow + starfield background used at the top of every page. */
export function Backdrop({ particles = 12 }: { particles?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="grid-bg fx-grid-drift absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_30%,transparent_75%)]" />
      <div className="fx-stars absolute inset-0 opacity-70" />
      <div className="fx-blob -top-40 left-[calc(50%-410px)] h-[520px] w-[820px] bg-d2-indigo/25" style={{ filter: 'blur(140px)' }} />
      <div className="fx-blob -right-40 top-40 h-[440px] w-[440px] bg-[#C026D3]/20" style={{ filter: 'blur(140px)', animationDuration: '16s' }} />
      <div className="fx-sweep-line absolute left-0 right-0 top-[42%] mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-d2-lilac/50 to-transparent" />
      <Particles count={particles} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-d2-bg via-d2-bg/70 to-transparent" />
    </div>
  );
}
