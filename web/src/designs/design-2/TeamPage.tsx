import { ArrowUpRight, Users } from 'lucide-react';
import { careers, team } from '@/shared/data/content';
import { link } from '@/shared/lib/paths';
import { Reveal } from '@/shared/motion';
import { BASE } from './config';
import { PageHero } from './components/blocks';
import { CtaPanel } from './components/Footer';
import { Button, Container, SectionHead } from './components/ui';

export function TeamPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'About', to: '/about' }, { label: 'Team' }]} kicker="Our team" title="Our strength lies in" metal="our people." intro={team.paragraphs[0]} />

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <SectionHead no="01" kicker="How we work" title={<>Collaboration, learning and <span className="fx-metal-light">ownership.</span></>} />
          <div className="space-y-5 text-lg leading-relaxed" data-stagger>
            {team.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
          </div>
        </Container>
      </section>

      {/* Leadership — the grid appears automatically once profiles are added in data/content.ts */}
      <section className="border-y border-white/5 py-16 md:py-24">
        <Container>
          <SectionHead no="02" kicker="Leadership" title="The people leading Xcel Tech" />
          {team.members.length > 0 ? (
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {team.members.map((m, i) => (
                <Reveal key={m.name} delay={(i % 4) * 100}>
                  <div className="fx-lift fx-glow-border h-full overflow-hidden rounded-[24px] border border-white/10 bg-white/[.03]">
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} className="aspect-square w-full object-cover" loading="lazy" />
                    ) : (
                      <div className="grid aspect-square place-items-center bg-gradient-to-br from-d2-indigo/30 to-d2-violet/20 font-grotesk text-4xl font-bold text-white">
                        {m.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                    )}
                    <div className="p-5">
                      <div className="font-grotesk font-bold text-white">{m.name}</div>
                      <div className="font-mono text-[11px] uppercase text-d2-lilac">{m.role}</div>
                      <p className="mt-2 text-sm">{m.bio}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mt-12 flex flex-col items-center rounded-[24px] border border-dashed border-white/15 bg-white/[.02] p-10 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-d2-indigo/15 text-d2-lilac"><Users size={24} /></span>
                <p className="mt-4 font-grotesk text-lg font-semibold text-white">Leadership profiles coming soon.</p>
                <p className="mt-1 font-mono text-xs">{'// we’re putting faces to the names'}</p>
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/10 bg-white/[.03] p-8 md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="font-grotesk text-2xl font-bold text-white md:text-3xl">{careers.title}</h2>
                <p className="mt-2">{careers.paragraphs[0]}</p>
              </div>
              <Button href={link(BASE, '/careers')}>View careers <ArrowUpRight size={16} /></Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
