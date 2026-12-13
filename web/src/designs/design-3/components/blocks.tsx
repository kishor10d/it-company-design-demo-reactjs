/** Reusable Design 3 (Editorial) page sections. */
import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';
import { approach, coreValues } from '@/shared/data/content';
import { services, type Service } from '@/shared/data/services';
import { link } from '@/shared/lib/paths';
import { delay, Reveal, WordBlock, WordReveal } from '@/shared/motion';
import { BASE } from '../config';
import { Container, Label } from './ui';

export const roman = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'];

/** Inner-page hero: label breadcrumb, giant serif title with a copper italic tail, intro under a rule. */
export function PageHero({
  crumbs,
  label,
  title,
  em,
  intro,
  children,
}: {
  crumbs: Array<{ label: string; to?: string }>;
  label: string;
  title: string;
  em?: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  const words = title.split(' ').length;
  return (
    <Container className="pb-12 pt-12 md:pb-16 md:pt-16">
      <nav className="fx-fade-up text-xs uppercase tracking-[.25em] opacity-60" aria-label="Breadcrumb">
        <Link to={BASE} className="hover:text-d3-rust">Home</Link>
        {crumbs.map((c) => (
          <Fragment key={c.label}>
            {' — '}
            {c.to ? <Link to={link(BASE, c.to)} className="hover:text-d3-rust">{c.label}</Link> : <span>{c.label}</span>}
          </Fragment>
        ))}
      </nav>
      <div className="fx-fade-up mt-8" style={delay(80)}><Label className="text-d3-rust">{label}</Label></div>
      <h1 className="mt-5 max-w-5xl font-fraunces text-[min(12.5vw,46px)] leading-[.95] tracking-[-0.03em] sm:text-[min(9vw,64px)] md:text-[min(11vw,104px)]">
        <WordReveal text={title} start={120} step={80} />
        {em && (
          <>
            {' '}
            <WordBlock at={120 + words * 80}><em className="fx-metal pr-[0.06em]">{em}</em></WordBlock>
          </>
        )}
      </h1>
      {(intro || children) && (
        <div className="fx-fade-up mt-10 grid gap-8 border-t border-d3-ink/15 pt-8 md:grid-cols-12" style={delay(700)}>
          {intro && <div className="text-lg leading-relaxed md:col-span-6">{intro}</div>}
          {children && <div className="flex flex-wrap items-start gap-3 md:col-span-5 md:col-start-8 md:justify-end">{children}</div>}
        </div>
      )}
    </Container>
  );
}

/** Numbered service rows that invert on hover. */
export function ServiceRows({ items = services, full = false }: { items?: Service[]; full?: boolean }) {
  return (
    <div className="divide-y divide-d3-ink/20 border-b border-d3-ink/20">
      {items.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 3) * 70}>
          <Link
            to={link(BASE, `/services/${s.slug}`)}
            className="group -mx-5 grid grid-cols-12 items-center gap-4 px-5 py-7 transition-colors duration-500 hover:bg-d3-ink hover:text-d3-cream md:-mx-10 md:px-10"
          >
            <span className="col-span-2 text-sm opacity-60 transition group-hover:text-d3-rust group-hover:opacity-100 md:col-span-1">{s.no}</span>
            <h3 className="col-span-10 font-fraunces text-2xl transition-all duration-500 group-hover:translate-x-2 group-hover:italic md:col-span-5 md:text-4xl">{s.name}</h3>
            <p className="col-span-12 text-sm opacity-80 md:col-span-5">{full ? s.text : s.short}</p>
            <span className="col-span-1 hidden text-right text-2xl transition group-hover:-translate-y-1 group-hover:text-d3-rust md:block">↗</span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/** Sticky heading + roman-numeral list of the approach steps. */
export function ApproachSticky({ title }: { title: ReactNode }) {
  return (
    <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
      <div className="md:col-span-4">
        <div className="md:sticky md:top-28">
          <Label>Our approach</Label>
          <h2 className="mt-4 font-fraunces text-4xl leading-none md:text-6xl">{title}</h2>
        </div>
      </div>
      <ol className="divide-y divide-d3-ink/20 border-t border-d3-ink md:col-span-7 md:col-start-6">
        {approach.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 80} className="grid grid-cols-6 gap-4 py-7">
            <span className="fx-metal font-fraunces text-4xl italic">{roman[i]}.</span>
            <div className="col-span-5">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-1 opacity-80">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Container>
  );
}

/** Core values set as one large serif line, separated by slashes. */
export function ValuesLine({ className = '' }: { className?: string }) {
  return (
    <p className={`font-fraunces text-3xl leading-[1.3] md:text-5xl ${className}`}>
      {coreValues.map((v, i) => (
        <span key={v.title}>
          <span className={`transition hover:italic hover:text-d3-rust ${i === 0 ? 'italic text-d3-rust' : ''}`}>{v.title}</span>
          {i < coreValues.length - 1 && <span className="opacity-30"> / </span>}
        </span>
      ))}
    </p>
  );
}

/** Numbered list with large serif numerals. */
export function NumberedList({ items }: { items: readonly string[] }) {
  return (
    <ol className="divide-y divide-d3-ink/20 border-t border-d3-ink">
      {items.map((m, i) => (
        <li key={m} className="flex gap-6 py-5">
          <span className="font-fraunces text-3xl italic text-d3-rust">{String(i + 1).padStart(2, '0')}</span>
          <span className="pt-2 text-lg">{m}</span>
        </li>
      ))}
    </ol>
  );
}
