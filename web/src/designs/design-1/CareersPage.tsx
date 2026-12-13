import { Mail } from 'lucide-react';
import { careers } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { CareersForm } from './components/CareersForm';
import { PageHero } from './components/blocks';
import { Button, Container, SectionHeading } from './components/ui';
import { Metal, Reveal } from './components/effects';

export function CareersPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'Who we are', to: '/about' }, { label: 'Careers' }]} eyebrow="Careers" title="Build your future with" metal="Xcel Tech" intro={careers.paragraphs[0]}>
        <Button href="#apply">Apply now</Button>
      </PageHero>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Life at Xcel Tech" title={<>Learn, innovate and <Metal>grow with us</Metal></>} />
            <Reveal delay={120} className="mt-5 space-y-4 text-lg leading-relaxed">
              {careers.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
            </Reveal>
          </div>
          <Reveal variant="right">
            <div className="rounded-3xl bg-d1-ink p-5 sm:p-8 md:p-10">
              <div className="text-xs font-bold uppercase tracking-[.2em] text-red-300">Why join Xcel Tech?</div>
              <ul className="mt-6 space-y-3">
                {careers.whyJoin.map((w) => {
                  const Icon = icons[w.icon];
                  return (
                    <li key={w.text} className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition hover:border-d1-brand/60 sm:gap-4 sm:p-4">
                      <span className="fx-icon grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-d1-brand text-white"><Icon size={19} /></span>
                      <span className="font-medium text-white">{w.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="apply" className="scroll-mt-24 bg-d1-mist py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <SectionHeading eyebrow="Apply" title={<>Interested in <Metal>joining us?</Metal></>} intro="Fill in your details below. Openings are listed here as they come up — you're welcome to apply anytime." />
            <div className="mt-8"><CareersForm /></div>
          </div>
          <aside>
            <Reveal>
              <div className="fx-lift rounded-2xl border border-neutral-200 bg-white p-7">
                <div className="text-xs font-bold uppercase tracking-[.2em] text-d1-brand">Prefer email?</div>
                <p className="mt-3 text-sm">{careers.applyText}</p>
                <a href={`mailto:${site.careersEmail}`} className="mt-3 flex items-center gap-2 text-lg font-bold text-d1-ink hover:text-d1-brand"><Mail size={18} /> {site.careersEmail}</a>
              </div>
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
