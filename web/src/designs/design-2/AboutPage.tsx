import { Target } from 'lucide-react';
import { about } from '@/shared/data/content';
import { Reveal } from '@/shared/motion';
import { CoreValues, MonoList, PageHero } from './components/blocks';
import { CtaPanel } from './components/Footer';
import { Container, Kicker, SectionHead } from './components/ui';

export function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'About' }]} kicker="Who we are" title="Welcome to" metal="Xcel Tech" intro={about.paragraphs[0]} />

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <SectionHead no="01" kicker="About us" title={<>Technology is an opportunity to <span className="fx-metal-light">innovate and grow.</span></>} />
          <div className="space-y-5 text-lg leading-relaxed" data-stagger>
            {about.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
          </div>
        </Container>
      </section>

      <section className="border-y border-white/5 py-16 md:py-24">
        <Container className="grid gap-4 md:grid-cols-2">
          <Reveal variant="left">
            <div className="fx-glow-border relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-d2-indigo/25 via-d2-panel to-[#1a0f2e] p-8 md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-d2-violet/30 blur-[90px]" aria-hidden />
              <div className="relative">
                <Kicker no="02">Our vision</Kicker>
                <p className="mt-5 font-grotesk text-3xl font-semibold leading-snug text-white">{about.vision}</p>
              </div>
            </div>
          </Reveal>
          <Reveal variant="right">
            <div className="h-full rounded-[28px] border border-white/10 bg-white/[.03] p-8 md:p-10">
              <div className="flex items-center justify-between"><Kicker no="03">Our mission</Kicker><Target size={18} className="text-d2-lilac" /></div>
              <div className="mt-6"><MonoList items={about.mission} /></div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHead no="04" kicker="Core values" title={<>The principles we <span className="fx-metal-light">work by</span></>} />
          <div className="mt-12"><CoreValues /></div>
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
