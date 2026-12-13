import { Link } from 'react-router';
import { ArrowRight, Eye, Phone } from 'lucide-react';
import { about, missionHighlights } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PreFooterCta } from './components/Footer';
import { ApproachSection, CoreValuesGrid, ServiceGrid } from './components/blocks';
import { CaseStudiesSection, ChallengesSection, IndustriesSection, StatsCard, TestimonialsSection } from './components/OptionalSections';
import { Button, Container, Eyebrow, SectionHeading } from './components/ui';
import { HeroBackdrop, Metal, PingDot, Reveal, ScrollMouse, WordReveal } from './components/effects';
import { features } from '@/shared/features';

export function HomePage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-d1-night">
        <HeroBackdrop />
        <div className="relative mx-auto max-w-5xl px-5 pb-32 pt-16 text-center md:px-8 md:pb-40 md:pt-24">
          <span className="d1-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur">
            <PingDot /> {site.legalName} · Your technology partner
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl">
            <WordReveal text="Innovate. Transform." start={150} />{' '}
            <span className="d1-word" style={{ ['--d' as string]: '330ms' }}>
              <span className="d1-metal-light">Excel.</span>
            </span>
          </h1>

          <p className="d1-fade-up mx-auto mt-6 max-w-2xl text-base text-white/70 md:text-xl" style={{ ['--d' as string]: '700ms' }}>
            {site.subline}
          </p>
          <div className="d1-fade-up mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={{ ['--d' as string]: '850ms' }}>
            <Button href={link(BASE, '/contact')}>Discuss your project <ArrowRight size={16} /></Button>
            <Button href={site.phoneHref} variant="ghost-light"><Phone size={16} /> {site.phone}</Button>
          </div>

          <p className="d1-fade-up d1-text-shine mt-12 text-sm font-bold uppercase tracking-[0.32em] md:text-lg" style={{ ['--d' as string]: '1050ms' }}>
            Technology · Innovation · Excellence
          </p>
          <div className="d1-fade-up mt-8" style={{ ['--d' as string]: '1250ms' }}><ScrollMouse /></div>
        </div>
      </section>

      {/* ───────── Mission highlights (card overlapping the hero edge) ───────── */}
      {features.stats ? (
        <StatsCard />
      ) : (
        <section className="relative z-10" /* no background: the card overlaps the hero edge */>
          <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-5 pb-6 md:px-8">
            <Reveal variant="scale">
              <ul className="grid divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white shadow-xl shadow-neutral-200/60 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {missionHighlights.map((m) => {
                  const Icon = icons[m.icon];
                  return (
                    <li key={m.title} className="group flex items-start gap-4 p-6">
                      <span className="d1-icon grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-50 text-d1-brand group-hover:bg-d1-brand group-hover:text-white"><Icon size={20} /></span>
                      <span>
                        <span className="block font-bold text-d1-ink">{m.title}</span>
                        <span className="mt-0.5 block text-sm">{m.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      {/* ───────── Welcome ───────── */}
      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title={<>Welcome to <Metal>Xcel Tech</Metal></>} />
            <Reveal delay={120}>
              <p className="mt-5 text-lg text-d1-ink">{about.paragraphs[0]}</p>
              <p className="mt-4">{about.paragraphs[1]}</p>
              <Link to={link(BASE, '/about')} className="mt-7 inline-flex items-center gap-1 font-semibold text-d1-brand transition-all hover:gap-2">More about us <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
          <Reveal variant="right">
            <div className="relative overflow-hidden rounded-3xl bg-d1-ink p-8 text-neutral-300 md:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-d1-brand/40 blur-[90px]" aria-hidden />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-d1-brand text-white"><Eye size={22} /></span>
                <div className="mt-6"><Eyebrow light>Our vision</Eyebrow></div>
                <p className="mt-3 text-xl font-semibold leading-relaxed text-white md:text-2xl">{about.vision}</p>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <Eyebrow light>Our mission</Eyebrow>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {about.mission.map((m) => (
                      <li key={m} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-d1-brand" />{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <ChallengesSection />

      {/* ───────── Services ───────── */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Our services" title={<>Technology solutions that <Metal>move businesses forward</Metal></>} />
            <Reveal><Link to={link(BASE, '/services')} className="inline-flex items-center gap-1 text-sm font-semibold text-d1-brand transition-all hover:gap-2">Explore all services <ArrowRight size={15} /></Link></Reveal>
          </div>
          <div className="mt-12"><ServiceGrid /></div>
        </Container>
      </section>

      <IndustriesSection />
      <CaseStudiesSection />

      <ApproachSection />

      {/* ───────── Core values (dark) ───────── */}
      <section className="d1-red-glow relative overflow-hidden bg-d1-ink py-16 md:py-24">
        <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-d1-brand/25 blur-[120px]" aria-hidden />
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <SectionHeading light eyebrow="Core values" title={<>What we <Metal light>stand for</Metal></>} intro="The principles behind every project, every team decision and every client relationship." />
          <CoreValuesGrid dark />
        </Container>
      </section>

      <TestimonialsSection />

      <div className="pt-16 md:pt-24"><PreFooterCta /></div>
    </>
  );
}
