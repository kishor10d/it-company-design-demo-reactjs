import { servicesIntro } from '@/shared/data/content';
import { link } from '@/shared/lib/paths';
import { Reveal } from '@/shared/motion';
import { BASE } from './config';
import { ApproachSticky, PageHero, ServiceRows } from './components/blocks';
import { Container, Em, PillButton } from './components/ui';

export function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'Services' }]} label="Our services" title="Technology that moves businesses" em="forward." intro={servicesIntro.paragraphs[0]}>
        <PillButton href={link(BASE, '/contact')}>Discuss your requirement →</PillButton>
      </PageHero>

      <Container className="pb-20 md:pb-28">
        <Reveal><p className="mb-12 max-w-3xl font-fraunces text-2xl leading-snug md:text-3xl">{servicesIntro.paragraphs[1]}</p></Reveal>
        <div className="border-t border-d3-ink"><ServiceRows full /></div>
      </Container>

      <section className="bg-d3-sand">
        <ApproachSticky title={<>From understanding to <Em>ongoing support.</Em></>} />
      </section>
    </>
  );
}
