import { Mail } from 'lucide-react';
import { careers } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { Reveal } from '@/shared/motion';
import { PageHero } from './components/blocks';
import { CareersForm } from './components/forms';
import { Button, Container, Kicker, SectionHead } from './components/ui';

export function CareersPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'About', to: '/about' }, { label: 'Careers' }]} kicker="Careers" title="Build your future with" metal="Xcel Tech" intro={careers.paragraphs[0]}>
        <Button href="#apply">Apply now</Button>
      </PageHero>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <SectionHead no="01" kicker="Life at Xcel Tech" title={<>Learn, innovate and <span className="fx-metal-light">grow with us.</span></>} />
            <Reveal delay={120} className="mt-5 space-y-4 text-lg leading-relaxed">
              {careers.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
            </Reveal>
          </div>
          <Reveal variant="right">
            <div className="rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[.06] to-white/[.01] p-4 glow sm:p-6 md:p-8">
              <Kicker>Why join Xcel Tech?</Kicker>
              <ul className="mt-5 space-y-2.5">
                {careers.whyJoin.map((w, i) => {
                  const Icon = icons[w.icon];
                  return (
                    <li key={w.text} className="fx-lift flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-3 hover:border-d2-indigo/50 sm:gap-4 sm:p-4">
                      <span className="fx-icon grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-d2-indigo to-d2-violet text-white"><Icon size={18} /></span>
                      <span className="text-slate-200">{w.text}</span>
                      <span className="ml-auto font-mono text-[11px] text-slate-600">0{i + 1}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="apply" className="scroll-mt-28 border-t border-white/5 py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <SectionHead no="02" kicker="Apply" title={<>Interested in <span className="fx-metal-light">joining us?</span></>} intro="Fill in your details below. Openings are listed here as they come up — you're welcome to apply anytime." />
            <div className="mt-8"><CareersForm /></div>
          </div>
          <aside>
            <Reveal>
              <div className="fx-lift rounded-[24px] border border-white/10 bg-white/[.03] p-6">
                <Kicker>Prefer email?</Kicker>
                <p className="mt-3 text-sm">{careers.applyText}</p>
                <a href={`mailto:${site.careersEmail}`} className="mt-3 flex items-center gap-2 font-grotesk text-lg font-bold text-white hover:text-d2-lilac"><Mail size={18} /> {site.careersEmail}</a>
              </div>
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
