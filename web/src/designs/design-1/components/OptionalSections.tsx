/**
 * Sections that are fully built but currently HIDDEN because the client has not
 * supplied content for them yet. They render only when the matching switch in
 * `shared/features.ts` is true. Their data lives in shared/data/* (draft placeholders).
 */
import { Link } from 'react-router';
import { ArrowRight, Star } from 'lucide-react';
import { CountUp } from '@/shared/components/CountUp';
import { caseStudies } from '@/shared/data/caseStudies';
import { challenges } from '@/shared/data/content';
import { industries } from '@/shared/data/industries';
import { clientLogos, clientMix, stats, testimonials } from '@/shared/data/site';
import { features } from '@/shared/features';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { CaseCarousel } from './CaseCarousel';
import { Container, Eyebrow, SectionHeading } from './ui';
import { ChallengeScene, FlowLines, Marquee, Metal, Reveal } from './effects';

/** Statistics card that overlaps the dark hero edge. */
export function StatsCard() {
  if (!features.stats) return null;
  return (
    <section className="relative z-10" /* no background: the card overlaps the hero edge */>
      <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-5 pb-8 md:px-8">
        <Reveal variant="scale">
          <dl className="grid grid-cols-2 divide-neutral-200 rounded-2xl border border-neutral-200 bg-white shadow-xl shadow-neutral-200/60 md:grid-cols-4 md:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="p-6 text-center md:p-8">
                <dd className="d1-metal-ink text-4xl font-extrabold tracking-tight md:text-5xl"><CountUp value={s.value} suffix={s.suffix} /></dd>
                <dt className="mt-1 text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/** Pinned "challenges fly in" scroll scene. */
export function ChallengesSection() {
  if (!features.challengesScene) return null;
  return (
    <section className="relative bg-gradient-to-b from-neutral-50 to-white">
      <div className="d1-dot-pan pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <ChallengeScene
        items={challenges}
        heading={
          <>
            <Eyebrow>Challenges we solve</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-d1-ink md:text-5xl">
              We start with your business problem — <Metal>not the technology.</Metal>
            </h2>
          </>
        }
      />
    </section>
  );
}

/** Two-way industries marquee. */
export function IndustriesSection() {
  if (!features.industries) return null;
  const half = Math.ceil(industries.length / 2);
  return (
    <section className="overflow-hidden py-16 md:py-24">
      <Container>
        <SectionHeading center eyebrow="Industries" title={<>Domain depth across <Metal>{industries.length} sectors</Metal></>} />
      </Container>
      <div className="mt-12 space-y-5">
        {[industries.slice(0, half), industries.slice(half)].map((row, r) => (
          <Marquee key={r} reverse={r === 1} duration={r === 1 ? 46 : 40}>
            {row.map((ind) => {
              const Icon = icons[ind.icon];
              return (
                <div key={ind.slug} className="d1-lift group relative flex h-36 w-72 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-d1-tint p-5">
                  <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-d1-brand/10 transition-transform duration-700 group-hover:scale-150" />
                  <span className="d1-icon relative grid h-11 w-11 place-items-center rounded-xl bg-d1-brand text-white shadow-lg shadow-red-600/30"><Icon size={20} /></span>
                  <span className="relative font-bold text-d1-ink">{ind.name}</span>
                </div>
              );
            })}
          </Marquee>
        ))}
      </div>
    </section>
  );
}

/** Dark case-study carousel with animated flow lines. */
export function CaseStudiesSection() {
  if (!features.caseStudies) return null;
  return (
    <section className="d1-red-glow relative overflow-hidden bg-d1-ink py-16 text-neutral-300 md:py-24">
      <FlowLines />
      <Container className="relative">
        <Reveal><CaseCarousel items={caseStudies} allHref={link(BASE, '/contact')} /></Reveal>
      </Container>
    </section>
  );
}

/** Client logo marquee + testimonial cards. */
export function TestimonialsSection() {
  if (!features.testimonials) return null;
  return (
    <section className="bg-d1-mist py-16 md:py-24">
      <Container>
        <Reveal>
          <p className="text-center text-sm font-semibold text-neutral-500">
            Trusted by {clientMix.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(', ')}
          </p>
        </Reveal>
      </Container>
      <div className="mt-8">
        <Marquee duration={30}>
          {clientLogos.map((l) => (
            <div key={l} className="grid h-16 w-44 shrink-0 place-items-center rounded-lg border border-neutral-200 bg-white text-lg font-bold text-neutral-400">{l}</div>
          ))}
        </Marquee>
      </div>
      <Container>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 120}>
              <figure className="d1-lift h-full rounded-2xl border border-neutral-200 bg-white p-7">
                <div className="flex gap-0.5 text-amber-400">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={16} fill="currentColor" />)}</div>
                <blockquote className="mt-4 text-d1-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm font-bold text-d1-ink">{t.name}<span className="block text-xs font-normal">{t.role}, {t.company}</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link to={link(BASE, '/contact')} className="inline-flex items-center gap-1 text-sm font-semibold text-d1-brand">Work with us <ArrowRight size={15} /></Link>
        </Reveal>
      </Container>
    </section>
  );
}
