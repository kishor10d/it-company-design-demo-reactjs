/**
 * Design 2 sections that are built but HIDDEN until the client supplies content.
 * Each renders only when its switch in `shared/features.ts` is true.
 */
import { useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { CountUp } from '@/shared/components/CountUp';
import { caseStudies } from '@/shared/data/caseStudies';
import { challenges } from '@/shared/data/content';
import { industries } from '@/shared/data/industries';
import { clientLogos, stats, testimonials } from '@/shared/data/site';
import { features } from '@/shared/features';
import { ChallengeScene, Marquee, Reveal } from '@/shared/motion';
import { Chip, Container, H2, Kicker, SectionHead } from './ui';

export function StatsStrip() {
  if (!features.stats) return null;
  return (
    <Container className="pb-16">
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <div className="rounded-2xl border border-white/10 bg-white/[.03] p-5">
              <dd className="fx-metal-ink font-grotesk text-4xl font-bold"><CountUp value={s.value} suffix={s.suffix} /></dd>
              <dt className="mt-1 font-mono text-[11px] uppercase">{s.label}</dt>
            </div>
          </Reveal>
        ))}
      </dl>
    </Container>
  );
}

export function ChallengesSection() {
  if (!features.challengesScene) return null;
  return (
    <section className="relative border-y border-white/5 bg-d2-panel/40">
      <ChallengeScene
        light
        items={challenges}
        heading={
          <>
            <Kicker>Challenges we solve</Kicker>
            <H2 className="mt-3">We start with your problem — <span className="fx-metal-light">not the technology.</span></H2>
          </>
        }
      />
    </section>
  );
}

export function IndustriesSection() {
  if (!features.industries) return null;
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHead kicker="Industries we serve" title={<>Built for <span className="fx-metal-light">your industry.</span></>} />
        <div className="mt-10 flex flex-wrap gap-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} delay={i * 40}>
              <span className="fx-lift inline-block rounded-full border border-white/10 bg-white/[.03] px-4 py-2.5 text-slate-200 hover:border-d2-indigo/50">{ind.name}</span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** List on the left switches the featured case study on the right. */
export function CaseStudiesSection() {
  const [active, setActive] = useState(0);
  if (!features.caseStudies) return null;
  const c = caseStudies[active];
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHead kicker="Proof" title="Shipped, live, and earning." />
        <div className="mt-12 grid gap-6 md:grid-cols-5">
          <div className="space-y-3 md:col-span-2" role="tablist" aria-label="Case studies">
            {caseStudies.map((it, i) => (
              <button
                key={it.slug}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`block w-full rounded-2xl border p-5 text-left transition ${i === active ? 'border-d2-indigo/50 bg-d2-indigo/10' : 'border-white/10 hover:border-white/20'}`}
              >
                <div className={`font-mono text-[11px] uppercase ${i === active ? 'text-d2-lilac' : ''}`}>{it.industry} · {it.category}</div>
                <div className={`mt-1 font-grotesk text-lg ${i === active ? 'font-semibold text-white' : 'text-slate-300'}`}>{it.shortTitle}</div>
              </button>
            ))}
          </div>
          <div role="tabpanel" className="rounded-[28px] border border-white/10 bg-gradient-to-br from-[#14173A] to-[#0B0C16] p-7 glow md:col-span-3 md:p-10">
            <h3 className="font-grotesk text-2xl font-bold text-white md:text-3xl">{c.title}</h3>
            <p className="mt-3">{c.summary}</p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {c.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-white/10 bg-white/[.03] p-3">
                  <div className="font-grotesk text-xl font-bold text-white">{m.value}</div>
                  <div className="font-mono text-[11px] uppercase">{m.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">{c.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            <span className="mt-7 inline-flex items-center gap-1 font-semibold text-white">Case study <ArrowUpRight size={16} /></span>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection() {
  if (!features.testimonials) return null;
  return (
    <section className="border-t border-white/5 py-16 md:py-24">
      <Marquee duration={30} gap="gap-14">
        {clientLogos.map((l) => (
          <span key={l} className="whitespace-nowrap font-grotesk text-xl font-bold uppercase text-slate-600">{l}</span>
        ))}
      </Marquee>
      <Container className="mt-12 grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 110}>
            <figure className="fx-lift h-full rounded-2xl border border-white/10 bg-white/[.03] p-6">
              <div className="flex gap-0.5 text-d2-lilac">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}</div>
              <blockquote className="mt-4 text-white">“{t.quote}”</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 text-sm">
                <span className="h-9 w-9 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#A78BFA]" />
                <span><span className="text-white">{t.name}</span> · {t.role}, {t.company}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
