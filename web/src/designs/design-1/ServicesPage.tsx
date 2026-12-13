import { servicesIntro } from '@/shared/data/content';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PreFooterCta } from './components/Footer';
import { ApproachSection, PageHero, ServiceGrid } from './components/blocks';
import { Button, Container } from './components/ui';

export function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'Services' }]} eyebrow="Our services" title="Technology solutions that" metal="move businesses forward." intro={servicesIntro.paragraphs[0]}>
        <Button href={link(BASE, '/contact')}>Discuss your requirement</Button>
      </PageHero>

      <section className="bg-d1-mist py-16 md:py-24">
        <Container>
          <p className="mx-auto max-w-3xl text-center text-lg">{servicesIntro.paragraphs[1]}</p>
          <div className="mt-12"><ServiceGrid /></div>
        </Container>
      </section>

      <ApproachSection />
      <PreFooterCta />
    </>
  );
}
