import { Users } from 'lucide-react';
import { careers, team } from '@/shared/data/content';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PreFooterCta } from './components/Footer';
import { PageHero } from './components/blocks';
import { Button, Container, SectionHeading } from './components/ui';
import { Metal, Reveal } from './components/effects';

export function TeamPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'Who we are', to: '/about' }, { label: 'Our team' }]} eyebrow="Our team" title="Our strength lies in" metal="our people." intro={team.paragraphs[0]} />

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="How we work" title={<>Collaboration, learning and <Metal>ownership</Metal></>} />
          <div className="space-y-5 text-lg leading-relaxed" data-stagger>
            {team.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
          </div>
        </Container>
      </section>

      {/* Leadership — the grid appears automatically once profiles are added in data/content.ts */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="Leadership" title={<>The people <Metal>leading Xcel Tech</Metal></>} />
          {team.members.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.members.map((m, i) => (
                <Reveal key={m.name} delay={(i % 4) * 100}>
                  <div className="fx-lift fx-glow-border h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} className="aspect-square w-full object-cover" loading="lazy" />
                    ) : (
                      <div className="grid aspect-square place-items-center bg-gradient-to-br from-d1-tint to-white text-4xl font-extrabold text-d1-brand">
                        {m.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                    )}
                    <div className="p-5">
                      <div className="font-bold text-d1-ink">{m.name}</div>
                      <div className="text-sm text-d1-brand">{m.role}</div>
                      <p className="mt-2 text-sm">{m.bio}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-red-50 text-d1-brand"><Users size={26} /></span>
                <p className="mt-4 font-semibold text-d1-ink">Leadership profiles coming soon.</p>
                <p className="mt-1 text-sm">We&apos;re putting faces to the names — check back shortly.</p>
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      {/* Join us */}
      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-neutral-200 p-8 md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-d1-ink md:text-3xl">{careers.title}</h2>
                <p className="mt-2">{careers.paragraphs[0]}</p>
              </div>
              <Button href={link(BASE, '/careers')}>View careers</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <PreFooterCta />
    </>
  );
}
