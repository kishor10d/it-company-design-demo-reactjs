import { about } from '@/shared/data/content';
import { Reveal } from '@/shared/motion';
import { NumberedList, PageHero, ValuesLine } from './components/blocks';
import { ArtBlock, Container, Em, Label, SectionHead } from './components/ui';

export function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'About' }]} label="Who we are" title="Welcome to" em="Xcel Tech." intro={about.paragraphs[0]} />

      <Container><ArtBlock variant={0} label="Studio photography — our office" className="h-56 md:h-[420px]" /></Container>

      <Container className="grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <SectionHead label="About us" title={<>An opportunity to <Em>innovate and grow.</Em></>} />
        </div>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-6 md:col-start-7" data-stagger>
          {about.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
        </div>
      </Container>

      <section className="bg-d3-ink py-20 text-d3-cream md:py-28">
        <Reveal as="figure" className="mx-auto max-w-[1100px] px-5 md:px-10">
          <Label className="opacity-70">Our vision</Label>
          <blockquote className="mt-6 font-fraunces text-3xl leading-[1.2] md:text-5xl">“{about.vision}”</blockquote>
        </Reveal>
      </section>

      <Container className="grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28"><SectionHead label="Our mission" title={<>Four <Em>commitments.</Em></>} /></div>
        </div>
        <div className="md:col-span-7 md:col-start-6"><NumberedList items={about.mission} /></div>
      </Container>

      <Container className="border-t border-d3-ink/15 py-20 md:py-28">
        <Label>Our core values</Label>
        <Reveal><ValuesLine className="mt-6" /></Reveal>
      </Container>
    </>
  );
}
