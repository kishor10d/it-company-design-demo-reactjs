import { Eye, Target } from 'lucide-react';
import { about } from '@/shared/data/content';
import { PreFooterCta } from './components/Footer';
import { CoreValuesGrid, PageHero } from './components/blocks';
import { Container, Eyebrow, SectionHeading } from './components/ui';
import { Metal, Reveal } from './components/effects';

export function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'About us' }]} eyebrow="Who we are" title="Welcome to" metal="Xcel Tech" intro={about.paragraphs[0]} />

      {/* Story */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="About us" title={<>Technology is an opportunity to <Metal>innovate and grow</Metal></>} />
          <div className="space-y-5 text-lg leading-relaxed" data-stagger>
            {about.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
          </div>
        </Container>
      </section>

      {/* Vision & mission */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal variant="left">
            <div className="relative h-full overflow-hidden rounded-3xl bg-d1-ink p-8 text-neutral-300 md:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-d1-brand/40 blur-[90px]" aria-hidden />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-d1-brand text-white"><Eye size={22} /></span>
                <div className="mt-6"><Eyebrow light>Our vision</Eyebrow></div>
                <p className="mt-3 text-2xl font-semibold leading-relaxed text-white md:text-3xl">{about.vision}</p>
              </div>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="d1-glow-border h-full rounded-3xl border border-neutral-200 bg-white p-8 md:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-red-50 text-d1-brand"><Target size={22} /></span>
              <div className="mt-6"><Eyebrow>Our mission</Eyebrow></div>
              <ol className="mt-5 space-y-4">
                {about.mission.map((m, i) => (
                  <li key={m} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-d1-brand text-sm font-bold text-white">{i + 1}</span>
                    <span className="pt-1 font-medium text-d1-ink">{m}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Core values */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="Core values" title={<>The principles we <Metal>work by</Metal></>} />
          <div className="mx-auto mt-12 max-w-5xl"><CoreValuesGrid /></div>
        </Container>
      </section>

      <PreFooterCta />
    </>
  );
}
