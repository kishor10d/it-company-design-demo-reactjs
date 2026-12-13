/**
 * Design 3 sections that are built but HIDDEN until the client supplies content.
 * Each renders only when its switch in `shared/features.ts` is true.
 */
import { caseStudies } from '@/shared/data/caseStudies';
import { challenges } from '@/shared/data/content';
import { industries } from '@/shared/data/industries';
import { stats, testimonials } from '@/shared/data/site';
import { features } from '@/shared/features';
import { ChallengeScene, Reveal } from '@/shared/motion';
import { ArtBlock, Container, Label } from './ui';

/** Stats written as one sentence. */
export function StatsSentence() {
  if (!features.stats) return null;
  const [years, projects, people, clients] = stats;
  return (
    <Container className="py-20 md:py-28">
      <Reveal>
        <p className="max-w-6xl font-fraunces text-3xl leading-[1.15] tracking-tight md:text-[56px]">
          In <span className="text-d3-rust">{years.value} years</span> our <span className="text-d3-rust">{people.value}+</span> specialists have shipped{' '}
          <span className="text-d3-rust">{projects.value}+</span> projects for <span className="text-d3-rust">{clients.value}</span> organisations.
        </p>
      </Reveal>
    </Container>
  );
}

export function ChallengesSection() {
  if (!features.challengesScene) return null;
  return (
    <section className="border-y border-d3-ink/15 bg-d3-sand/50">
      <ChallengeScene
        items={challenges}
        heading={
          <>
            <Label>Challenges we solve</Label>
            <h2 className="mt-4 font-fraunces text-4xl md:text-6xl">We start with your problem — <em className="fx-metal">not the technology.</em></h2>
          </>
        }
      />
    </section>
  );
}

export function CaseStudiesSection() {
  if (!features.caseStudies) return null;
  return (
    <section className="bg-d3-sand py-20 md:py-28">
      <Container>
        <h2 className="font-fraunces text-4xl md:text-6xl">Selected work</h2>
        {caseStudies.slice(0, 2).map((c, i) => (
          <Reveal key={c.slug} className="mt-14 grid items-center gap-8 md:mt-16 md:grid-cols-12">
            <ArtBlock variant={i === 0 ? 1 : 2} className={`h-64 md:col-span-7 md:h-[420px] ${i % 2 ? 'md:order-2' : ''}`} />
            <div className={`md:col-span-5 ${i % 2 ? 'md:order-1' : ''}`}>
              <Label>{c.industry} — {c.category}</Label>
              <h3 className="mt-4 font-fraunces text-3xl leading-tight md:text-5xl">{c.title}</h3>
              <p className="mt-5">{c.summary}</p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

export function TestimonialSection() {
  if (!features.testimonials) return null;
  const t = testimonials[0];
  return (
    <section className="bg-d3-ink py-20 text-d3-cream md:py-32">
      <Reveal as="figure" className="mx-auto max-w-[1100px] px-5 text-center md:px-10">
        <div className="font-fraunces text-8xl leading-none text-d3-rust">“</div>
        <blockquote className="font-fraunces text-3xl leading-[1.2] md:text-5xl">{t.quote}</blockquote>
        <figcaption className="mt-8 text-sm uppercase tracking-[.25em] opacity-70">{t.name} — {t.role}, {t.company}</figcaption>
      </Reveal>
    </section>
  );
}

export function IndustriesSection() {
  if (!features.industries) return null;
  return (
    <Container className="py-20 md:py-28">
      <Label>Industries we know from the inside</Label>
      <Reveal>
        <p className="mt-6 font-fraunces text-3xl leading-[1.3] md:text-5xl">
          {industries.map((ind, i) => (
            <span key={ind.slug}>
              <span className="transition hover:italic hover:text-d3-rust">{ind.name}</span>
              {i < industries.length - 1 && <span className="opacity-30"> / </span>}
            </span>
          ))}
        </p>
      </Reveal>
    </Container>
  );
}
