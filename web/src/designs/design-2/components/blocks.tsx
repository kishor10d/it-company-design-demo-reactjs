/** Reusable Design 2 (Dark Tech) page sections. */
import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { approach, coreValues } from '@/shared/data/content';
import { services, type Service } from '@/shared/data/services';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { delay, Reveal, WordBlock, WordReveal } from '@/shared/motion';
import { BASE } from '../config';
import { Backdrop, Container, Kicker } from './ui';

/** Inner-page hero: breadcrumb, mono kicker, word-by-word title with a chrome tail. */
export function PageHero({
  crumbs,
  kicker,
  title,
  metal,
  intro,
  children,
}: {
  crumbs: Array<{ label: string; to?: string }>;
  kicker: string;
  title: string;
  metal?: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  const words = title.split(' ').length;
  return (
    <section className="relative -mt-24 overflow-hidden pt-24">
      <Backdrop particles={8} />
      <Container className="relative pb-16 pt-14 md:pb-24 md:pt-20">
        <nav className="fx-fade-up font-mono text-xs text-slate-500" aria-label="Breadcrumb">
          <Link to={BASE} className="hover:text-white">~</Link>
          {crumbs.map((c) => (
            <Fragment key={c.label}>
              {' / '}
              {c.to ? <Link to={link(BASE, c.to)} className="hover:text-white">{c.label.toLowerCase()}</Link> : <span className="text-d2-lilac">{c.label.toLowerCase()}</span>}
            </Fragment>
          ))}
        </nav>
        <div className="fx-fade-up mt-6" style={delay(80)}><Kicker>{kicker}</Kicker></div>
        <h1 className="mt-4 max-w-4xl font-grotesk text-[42px] font-bold leading-[1.04] tracking-tight text-white md:text-[64px]">
          <WordReveal text={title} start={120} />
          {metal && (
            <>
              {' '}
              <WordBlock at={120 + words * 70}><span className="fx-metal-light">{metal}</span></WordBlock>
            </>
          )}
        </h1>
        {intro && <div className="fx-fade-up mt-6 max-w-2xl text-lg" style={delay(700)}>{intro}</div>}
        {children && <div className="fx-fade-up mt-9" style={delay(850)}>{children}</div>}
      </Container>
    </section>
  );
}

/** Bento grid of services: first one large, the last one wide. */
export function ServiceBento({ items = services, numbered = true }: { items?: Service[]; numbered?: boolean }) {
  const n = items.length;
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {items.map((s, i) => {
        const Icon = icons[s.icon];
        const big = n >= 5 && i === 0;
        const wide = n === 6 && i === n - 1;
        return (
          <Reveal key={s.slug} delay={(i % 3) * 100} className={big ? 'md:col-span-2 md:row-span-2' : wide ? 'md:col-span-4' : n < 5 ? 'md:col-span-2' : ''}>
            <Link
              to={link(BASE, `/services/${s.slug}`)}
              className={`fx-lift fx-glow-border group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 p-6 ${
                big ? 'bg-gradient-to-br from-d2-indigo/25 to-[#0B0C16] md:p-8' : 'bg-white/[.03] hover:bg-white/[.05]'
              } ${wide ? 'md:flex-row md:items-center md:gap-8' : ''}`}
            >
              {big && (
                <>
                  <div className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full border border-[#A78BFA]/30 transition duration-700 group-hover:scale-110" aria-hidden />
                  <div className="absolute -bottom-2 -right-2 h-52 w-52 rounded-full border border-[#A78BFA]/40 transition duration-700 group-hover:scale-90" aria-hidden />
                </>
              )}
              <div className={`relative flex items-start justify-between ${wide ? 'md:shrink-0' : ''}`}>
                <span className={`fx-icon grid place-items-center rounded-xl bg-d2-indigo/15 text-d2-lilac ${big ? 'h-14 w-14' : 'h-11 w-11'}`}><Icon size={big ? 26 : 21} /></span>
                {!wide && <ArrowUpRight size={18} className="text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />}
              </div>
              <div className={`relative ${big ? 'mt-auto pt-16' : wide ? 'mt-4 md:mt-0 md:flex-1' : 'mt-5'}`}>
                {numbered && <div className="font-mono text-[11px] text-d2-lilac">{big ? `${s.no} · FLAGSHIP` : s.no}</div>}
                <h3 className={`mt-1 font-grotesk font-bold text-white ${big ? 'text-3xl' : 'text-xl'}`}>{s.name}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${big ? 'max-w-sm text-base' : ''}`}>{big || wide ? s.text : s.short}</p>
              </div>
              {wide && <ArrowUpRight size={20} className="relative mt-4 shrink-0 text-slate-600 transition group-hover:text-white md:mt-0" />}
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

/** "Our approach" as a gradient pipeline timeline. */
export function ApproachTimeline() {
  return (
    <ol className="relative mt-10 pl-12">
      <span className="absolute bottom-3 left-[15px] top-3 w-0.5 bg-gradient-to-b from-d2-indigo via-d2-violet to-white/5" aria-hidden />
      {approach.map((p, i) => {
        const Icon = icons[p.icon];
        return (
          <Reveal as="li" key={p.title} delay={i * 110} className="relative pb-8 last:pb-0">
            <span className={`absolute -left-12 top-0 grid h-8 w-8 place-items-center rounded-full ${i === approach.length - 1 ? 'border-2 border-d2-violet bg-d2-bg text-d2-lilac' : 'bg-d2-indigo text-white ring-4 ring-d2-indigo/20'}`}>
              <Icon size={15} />
            </span>
            <div className="font-mono text-[11px] uppercase text-d2-lilac">step 0{i + 1}</div>
            <h4 className="font-grotesk text-xl font-semibold text-white">{p.title}</h4>
            <p className="mt-0.5 text-sm">{p.text}</p>
          </Reveal>
        );
      })}
    </ol>
  );
}

/** "Our approach" as a horizontal pipeline of five cards. */
export function ApproachRow() {
  return (
    <div className="relative mt-12 grid gap-4 md:grid-cols-5">
      <div className="absolute left-[10%] right-[10%] top-10 hidden h-px overflow-hidden bg-white/10 md:block" aria-hidden>
        <div className="fx-sweep-line h-full w-1/3 bg-gradient-to-r from-transparent via-d2-lilac to-transparent" />
      </div>
      {approach.map((p, i) => {
        const Icon = icons[p.icon];
        return (
          <Reveal key={p.title} delay={i * 110}>
            <div className="fx-lift relative h-full rounded-2xl border border-white/10 bg-d2-panel/80 p-5 text-center">
              <span className="fx-icon mx-auto grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-d2-indigo to-d2-violet text-white glow"><Icon size={19} /></span>
              <div className="mt-4 font-mono text-[11px] text-d2-lilac">0{i + 1}</div>
              <h3 className="font-grotesk text-lg font-bold text-white">{p.title}</h3>
              <p className="mt-1 text-sm">{p.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Six core values as glass tiles. */
export function CoreValues({ cols = 3 }: { cols?: 2 | 3 }) {
  return (
    <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${cols === 3 ? 'md:grid-cols-3' : ''}`}>
      {coreValues.map((v, i) => {
        const Icon = icons[v.icon];
        return (
          <Reveal key={v.title} delay={(i % 3) * 90}>
            <div className="fx-lift fx-glow-border flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-4 md:p-5">
              <span className="fx-icon grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-d2-indigo/15 text-d2-lilac"><Icon size={19} /></span>
              <span className="font-grotesk font-semibold text-white">{v.title}</span>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Numbered mono list. */
export function MonoList({ items }: { items: readonly string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((m, i) => (
        <li key={m} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-4">
          <span className="font-mono text-sm text-d2-lilac">0{i + 1}</span>
          <span className="text-slate-200">{m}</span>
        </li>
      ))}
    </ol>
  );
}
