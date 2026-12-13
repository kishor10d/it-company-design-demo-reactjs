import { careers } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { Reveal } from '@/shared/motion';
import { PageHero, roman } from './components/blocks';
import { CareersForm } from './components/forms';
import { Container, Em, Label, PillButton, SectionHead, UnderlineLink } from './components/ui';

export function CareersPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'About', to: '/about' }, { label: 'Careers' }]} label="Careers" title="Build your future with" em="Xcel Tech." intro={careers.paragraphs[0]}>
        <PillButton href="#apply">Apply now ↓</PillButton>
      </PageHero>

      <Container className="grid gap-12 pb-20 md:grid-cols-12 md:pb-28">
        <div className="space-y-6 text-lg leading-relaxed md:col-span-5" data-stagger>
          {careers.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Label>Why join Xcel Tech?</Label>
          <ol className="mt-6 divide-y divide-d3-ink/20 border-t border-d3-ink">
            {careers.whyJoin.map((w, i) => (
              <Reveal as="li" key={w.text} delay={i * 70} className="group grid grid-cols-6 gap-4 py-5">
                <span className="fx-metal font-fraunces text-3xl italic">{roman[i]}.</span>
                <span className="col-span-5 pt-1.5 text-lg transition group-hover:translate-x-1">{w.text}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>

      <section id="apply" className="scroll-mt-24 bg-d3-sand py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <SectionHead label="Apply" title={<>Interested in <Em>joining us?</Em></>} intro="Openings are listed here as they come up — you're welcome to apply anytime." />
              <div className="mt-8 text-sm">
                <Label className="opacity-60">Prefer email?</Label>
                <p className="mt-2">{careers.applyText}</p>
                <div className="mt-1 font-fraunces text-2xl"><UnderlineLink href={`mailto:${site.careersEmail}`}>{site.careersEmail}</UnderlineLink></div>
              </div>
            </div>
          </div>
          <div className="min-w-0 md:col-span-7 md:col-start-6"><CareersForm /></div>
        </Container>
      </section>
    </>
  );
}
