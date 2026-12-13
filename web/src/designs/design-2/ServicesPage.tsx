import { servicesIntro } from '@/shared/data/content';
import { link } from '@/shared/lib/paths';
import { Reveal } from '@/shared/motion';
import { BASE } from './config';
import { ApproachRow, PageHero, ServiceBento } from './components/blocks';
import { CtaPanel } from './components/Footer';
import { Button, Container, SectionHead } from './components/ui';

export function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'Services' }]} kicker="Our services" title="Technology solutions that" metal="move businesses forward." intro={servicesIntro.paragraphs[0]}>
        <Button href={link(BASE, '/contact')}>Discuss your requirement</Button>
      </PageHero>

      <section className="pb-16 md:pb-24">
        <Container>
          <Reveal><p className="max-w-3xl border-l-2 border-d2-indigo pl-5 text-lg text-slate-300">{servicesIntro.paragraphs[1]}</p></Reveal>
          <div className="mt-12"><ServiceBento /></div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-white/5 py-16 md:py-24">
        <div className="fx-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative">
          <SectionHead kicker="Our approach" title={<>From understanding to <span className="fx-metal-light">ongoing support</span></>} />
          <ApproachRow />
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
