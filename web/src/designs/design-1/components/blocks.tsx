/** Reusable page sections shared by several Xcel Tech pages. */
import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { approach, coreValues } from '@/shared/data/content';
import { services, type Service } from '@/shared/data/services';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { Container, SectionHeading } from './ui';
import { HeroBackdrop, Metal, Reveal, WordReveal } from './effects';

/** Dark inner-page hero with breadcrumb, word-by-word title and an optional metallic tail. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  metal,
  intro,
  children,
}: {
  crumbs: Array<{ label: string; to?: string }>;
  eyebrow: string;
  title: string;
  metal?: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  const words = title.split(' ').length;
  return (
    <section className="relative overflow-hidden bg-d1-night">
      <HeroBackdrop particles={10} />
      <Container className="relative py-20 md:py-28">
        <nav className="fx-fade-up text-xs text-white/50" aria-label="Breadcrumb">
          <Link to={BASE || '/'} className="hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <Fragment key={c.label}>
              {' / '}
              {c.to ? <Link to={link(BASE, c.to)} className="hover:text-white">{c.label}</Link> : <span className="text-white/90">{c.label}</span>}
            </Fragment>
          ))}
        </nav>
        <div className="fx-fade-up mt-6 text-xs font-bold uppercase tracking-[.2em] text-red-300" style={{ ['--d' as string]: '80ms' }}>{eyebrow}</div>
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl">
          <WordReveal text={title} start={120} />
          {metal && (
            <>
              {' '}
              <span className="fx-word" style={{ ['--d' as string]: `${120 + words * 70}ms` }}>
                <span className="fx-metal-light">{metal}</span>
              </span>
            </>
          )}
        </h1>
        {intro && (
          <div className="fx-fade-up mt-6 max-w-2xl text-base text-white/70 md:text-lg" style={{ ['--d' as string]: '700ms' }}>{intro}</div>
        )}
        {children && <div className="fx-fade-up mt-8" style={{ ['--d' as string]: '850ms' }}>{children}</div>}
      </Container>
    </section>
  );
}

/** Numbered service cards. */
export function ServiceGrid({ items = services }: { items?: Service[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <Reveal key={s.slug} delay={(i % 3) * 110}>
            <Link
              to={link(BASE, `/services/${s.slug}`)}
              className="fx-lift fx-glow-border group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm"
            >
              <span className="pointer-events-none absolute right-5 top-3 select-none text-6xl font-extrabold text-neutral-100 transition-colors duration-500 group-hover:text-red-50">{s.no}</span>
              <div className="fx-icon relative grid h-12 w-12 place-items-center rounded-xl bg-red-50 text-d1-brand group-hover:bg-d1-brand group-hover:text-white"><Icon size={22} /></div>
              <h3 className="relative mt-5 text-lg font-bold text-d1-ink">{s.name}</h3>
              <p className="relative mt-2 flex-1 text-sm leading-relaxed">{s.text}</p>
              <div className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-d1-brand transition-all group-hover:gap-2">Learn more <ArrowRight size={15} /></div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

/** "Our Approach" — five-step stepper with a sweeping red line. */
export function ApproachSection({ className = 'py-16 md:py-24' }: { className?: string }) {
  return (
    <section className={className}>
      <Container>
        <SectionHeading center eyebrow="Our approach" title={<>From understanding to <Metal>ongoing support</Metal></>} />
        <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-0.5 overflow-hidden bg-red-100 md:block" aria-hidden>
            <div className="fx-sweep-line h-full w-1/3 bg-gradient-to-r from-transparent via-d1-brand to-transparent" />
          </div>
          {approach.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal as="li" key={s.title} delay={i * 120} className="relative text-center">
                <div className={`mx-auto grid h-14 w-14 place-items-center rounded-full ring-8 ring-white transition-transform duration-300 hover:scale-110 ${i === 0 ? 'bg-d1-brand text-white' : 'border-2 border-d1-brand bg-white text-d1-brand'}`}>
                  <Icon size={22} />
                </div>
                <div className="mt-4 text-xs font-bold text-d1-brand">0{i + 1}</div>
                <h3 className="mt-1 text-lg font-bold text-d1-ink">{s.title}</h3>
                <p className="mx-auto mt-1 max-w-[16rem] text-sm">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/** Six core values in a grid (light or dark). */
export function CoreValuesGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
      {coreValues.map((v, i) => {
        const Icon = icons[v.icon];
        return (
          <Reveal key={v.title} delay={(i % 3) * 100}>
            <div
              className={`fx-lift group flex h-full items-center gap-4 rounded-2xl p-5 md:p-6 ${
                dark ? 'border border-white/10 bg-white/[0.04] hover:border-d1-brand/60 hover:bg-white/[0.07]' : 'fx-glow-border border border-neutral-200 bg-white'
              }`}
            >
              <span className="fx-icon grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-d1-brand text-white shadow-lg shadow-red-600/30"><Icon size={20} /></span>
              <span className={`font-bold ${dark ? 'text-white' : 'text-d1-ink'}`}>{v.title}</span>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
