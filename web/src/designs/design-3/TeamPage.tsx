import { careers, team } from '@/shared/data/content';
import { link } from '@/shared/lib/paths';
import { Reveal } from '@/shared/motion';
import { BASE } from './config';
import { PageHero } from './components/blocks';
import { ArtBlock, Container, Em, Label, PillButton, SectionHead } from './components/ui';

export function TeamPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'About', to: '/about' }, { label: 'Team' }]} label="Our team" title="Our strength lies in" em="our people." intro={team.paragraphs[0]} />

      <Container className="grid gap-12 pb-20 md:grid-cols-12 md:pb-28">
        <div className="md:col-span-5">
          <SectionHead label="How we work" title={<>Collaboration, learning and <Em>ownership.</Em></>} />
        </div>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-6 md:col-start-7" data-stagger>
          {team.paragraphs.slice(1).map((p) => <p key={p}>{p}</p>)}
        </div>
      </Container>

      {/* Leadership — the grid appears automatically once profiles are added in data/content.ts */}
      <section className="bg-d3-sand py-20 md:py-28">
        <Container>
          <div className="flex items-end justify-between border-b border-d3-ink pb-6">
            <h2 className="font-fraunces text-4xl md:text-6xl">Leadership</h2>
            <Label>{team.members.length ? `(${String(team.members.length).padStart(2, '0')})` : 'Coming soon'}</Label>
          </div>
          {team.members.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.members.map((m, i) => (
                <Reveal key={m.name} delay={(i % 4) * 100}>
                  <figure className="group">
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:grayscale-0" loading="lazy" />
                    ) : (
                      <ArtBlock variant={i} className="aspect-[4/5]" />
                    )}
                    <figcaption className="mt-4">
                      <div className="font-fraunces text-2xl group-hover:italic">{m.name}</div>
                      <Label className="mt-1 opacity-60">{m.role}</Label>
                      <p className="mt-2 text-sm opacity-80">{m.bio}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <p className="mt-10 max-w-2xl font-fraunces text-3xl leading-tight md:text-4xl">
                Leadership profiles are <Em>coming soon</Em> — we&apos;re putting faces to the names.
              </p>
            </Reveal>
          )}
        </Container>
      </section>

      <Container className="py-20 md:py-28">
        <Reveal className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <Label>Careers</Label>
            <h2 className="mt-4 font-fraunces text-4xl leading-none md:text-6xl">{careers.title}</h2>
            <p className="mt-4 text-lg opacity-80">{careers.paragraphs[0]}</p>
          </div>
          <div className="md:col-span-4 md:text-right"><PillButton href={link(BASE, '/careers')}>View careers →</PillButton></div>
        </Reveal>
      </Container>
    </>
  );
}
