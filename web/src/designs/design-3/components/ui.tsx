import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { site } from '@/shared/data/site';
import { LogoMark } from '@/shared/components/LogoMark';
import { Reveal, useInView } from '@/shared/motion';
import { BASE } from '../config';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1320px] px-5 md:px-10 ${className}`}>{children}</div>;
}

/** Small spaced uppercase label. */
export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`text-xs uppercase tracking-[.25em] ${className}`}>{children}</div>;
}

/** Italic accent in copper metal (the editorial highlight). */
export function Em({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <em className={`${light ? 'fx-metal-light' : 'fx-metal'} pr-[0.06em]`}>{children}</em>;
}

/** Label + big serif heading, revealed on scroll. */
export function SectionHead({ label, title, intro, className = '' }: { label: string; title: ReactNode; intro?: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <Label>{label}</Label>
      <h2 className="mt-4 font-fraunces text-4xl leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-80">{intro}</p>}
    </Reveal>
  );
}

export function UnderlineLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const cls = `fx-underline font-semibold underline decoration-d3-rust/40 decoration-2 underline-offset-4 transition hover:text-d3-rust ${className}`;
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

export function PillButton({ href, children, dark = true, className = '' }: { href: string; children: ReactNode; dark?: boolean; className?: string }) {
  const cls = `fx-btn-shine inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 transition ${
    dark ? 'bg-d3-ink text-d3-cream hover:bg-d3-rust' : 'border border-d3-ink hover:bg-d3-ink hover:text-d3-cream'
  } ${className}`;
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

/** Copper mark + serif wordmark. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to={BASE} className="group flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <LogoMark size={34} from="#E8774F" to="#9A3414" stroke="#F4EFE6" radius={6} className="shrink-0 transition-transform duration-500 group-hover:-rotate-6" />
      <span className={`font-fraunces text-2xl font-semibold tracking-tight ${light ? 'text-d3-cream' : ''}`}>
        Xcel Tech<span className="text-d3-rust">.</span>
      </span>
    </Link>
  );
}

/** Abstract "photo" placeholder in the editorial palette — swap for real photography. */
export function ArtBlock({ variant = 0, label, className = '' }: { variant?: number; label?: string; className?: string }) {
  const v = variant % 3;
  const [ref, inView] = useInView<HTMLDivElement>();
  // shapes grow up from the baseline once the block scrolls into view
  const rise = inView ? 'fx-art-rise' : 'origin-bottom scale-y-0';
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[4px] ${v === 0 ? 'bg-[#1F1B16]' : v === 1 ? 'bg-d3-sage' : 'bg-d3-rust'} ${className}`} aria-hidden>
      {v === 0 && (
        <>
          <div className="stripes absolute inset-0 opacity-60" />
          <div className={`${rise} absolute bottom-0 left-[8%] h-[78%] w-[38%] bg-d3-rust`} />
          <div className={`${rise} absolute bottom-0 left-[50%] h-[55%] w-[22%] bg-d3-sand`} style={{ animationDelay: '.15s' }} />
          <div className={`${rise} absolute bottom-0 right-[8%] h-[92%] w-[14%] bg-d3-sage`} style={{ animationDelay: '.3s' }} />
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
          {[16, 32, 24, 44, 28, 52, 20, 36, 12].map((h, i) => <i key={i} className={`${rise} w-3 rounded bg-d3-cream`} style={{ height: `${h * 4}px`, maxHeight: '80%', animationDelay: `${i * 0.06}s` }} />)}
        </div>
      )}
      {label && <div className="absolute left-5 top-5 text-[10px] uppercase tracking-[.25em] text-d3-cream/80">[ {label} ]</div>}
    </div>
  );
}
