import { ArrowUpRight, Camera, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { culturePhotos, life, lifeCategories, lifePillars, openings, type LifePhoto } from '@/shared/data/life';
import { site } from '@/shared/data/site';
import { useLifeGallery } from '@/shared/hooks/useLifeGallery';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { delay, Marquee, Reveal } from '@/shared/motion';
import { BASE } from './config';
import { PageHero } from './components/blocks';
import { CtaPanel } from './components/Footer';
import { Button, Container, Kicker, SectionHead } from './components/ui';

/** A photo, or a glass placeholder until the client's photos are added (see data/life.ts). */
function Photo({ photo, className = '' }: { photo: LifePhoto; className?: string }) {
  const Icon = icons[lifeCategories.find((c) => c.id === photo.category)?.icon ?? 'sparkles'];
  return (
    <figure className={`group relative overflow-hidden rounded-[22px] border border-white/10 ${className}`}>
      {photo.src ? (
        <img src={photo.src} alt={photo.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-d2-indigo/25 via-d2-panel to-[#1a0f2e]">
          <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
          <span className="fx-icon relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-d2-indigo to-d2-violet text-white glow transition group-hover:scale-110">
            <Icon size={24} />
          </span>
          <span className="relative flex items-center gap-1 font-mono text-[11px] uppercase text-slate-400"><Camera size={12} /> photo coming soon</span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-d2-bg/90 to-transparent px-4 pb-3 pt-10 font-mono text-xs text-white">{photo.caption.toLowerCase()}</figcaption>
    </figure>
  );
}

export function LifePage() {
  const g = useLifeGallery();
  const half = Math.ceil(culturePhotos.length / 2);

  return (
    <>
      <PageHero crumbs={[{ label: 'About', to: '/about' }, { label: 'Life' }]} kicker="Life at Xcel Tech" title="Learn, innovate and" metal="grow — together." intro={life.heroIntro}>
        <div className="flex flex-wrap gap-3">
          <Button href={link(BASE, '/careers')}>Explore careers <ArrowUpRight size={16} /></Button>
          <Button href={link(BASE, '/team')} variant="outline">Meet the team</Button>
        </div>
      </PageHero>

      {/* ───────── Culture + photo strip ───────── */}
      <section className="overflow-hidden pb-16 md:pb-24">
        <Container>
          <SectionHead no="01" kicker="Our culture" title={<>Where great work and <span className="fx-metal-light">good people meet.</span></>} intro={life.cultureIntro} />
        </Container>
        <div className="mt-12 space-y-4">
          {[culturePhotos.slice(0, half), culturePhotos.slice(half)].map((row, r) => (
            <Marquee key={r} reverse={r === 1} duration={r === 1 ? 52 : 46} gap="gap-4">
              {row.map((p) => <Photo key={p.caption} photo={p} className="h-48 w-72 shrink-0 md:h-56 md:w-80" />)}
            </Marquee>
          ))}
        </div>
      </section>

      {/* ───────── Pillars (bento) ───────── */}
      <section className="relative overflow-hidden border-y border-white/5 py-16 md:py-24">
        <div className="fx-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative">
          <SectionHead no="02" kicker="What it's like" title={<>The things that shape <span className="fx-metal-light">how we work</span></>} />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {lifePillars.map((p, i) => {
              const Icon = icons[p.icon];
              return (
                <Reveal key={p.title} delay={(i % 2) * 110}>
                  <div className="fx-lift fx-glow-border group relative flex h-full gap-5 overflow-hidden rounded-[24px] border border-white/10 bg-white/[.03] p-6 hover:bg-white/[.05] md:p-8">
                    <span className="fx-icon grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-d2-indigo/15 text-d2-lilac"><Icon size={22} /></span>
                    <div>
                      <div className="font-mono text-[11px] text-d2-lilac">0{i + 1}</div>
                      <h3 className="mt-1 font-grotesk text-xl font-bold text-white">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── Off the clock: filterable gallery ───────── */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHead no="03" kicker="Moments & milestones" title={<>Life at Xcel Tech, <span className="fx-metal-light">off the clock too.</span></>} intro={life.offClockIntro} />
          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Photo categories">
              {g.tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={g.active === t.id}
                  onClick={() => g.setActive(t.id)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs transition ${
                    g.active === t.id ? 'border-d2-indigo/60 bg-d2-indigo/20 text-white' : 'border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {t.label.toLowerCase()} <span className={g.active === t.id ? 'text-d2-lilac' : 'text-slate-500'}>[{t.count}]</span>
                </button>
              ))}
            </div>
          </Reveal>
          <div className="mt-8 grid grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="tabpanel">
            {g.items.map((p, i) => (
              <div key={`${g.active}-${p.caption}`} className={`fx-fade-up ${i % 7 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''}`} style={delay((i % 6) * 60)}>
                <Photo photo={p} className={i % 7 === 0 ? 'aspect-[4/3] sm:aspect-auto sm:h-full' : 'aspect-[4/3]'} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── Join us ───────── */}
      <section className="pb-8">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[.03] p-7 md:p-12">
              <div className="grid-bg pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_right,#000_20%,transparent_70%)]" aria-hidden />
              <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <Kicker no="04">Careers</Kicker>
                  <h2 className="mt-3 font-grotesk text-4xl font-bold text-white md:text-5xl">
                    Want to <span className="fx-metal-light">build with us?</span>
                  </h2>
                  <p className="mt-4 max-w-md">{life.joinText}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button href={link(BASE, '/careers')}>Explore careers <ArrowUpRight size={16} /></Button>
                    <Button href={link(BASE, '/team')} variant="outline">Meet the team</Button>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-d2-bg/60 p-5 font-mono text-sm backdrop-blur">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>xceltech / open-roles</span>
                    <span>{openings.length} open</span>
                  </div>
                  {openings.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                      {openings.map((o) => (
                        <li key={o.title}>
                          <Link to={link(BASE, '/careers')} className="group flex items-center justify-between gap-3 rounded-xl bg-white/5 px-4 py-3 hover:bg-white/10">
                            <span>
                              <span className="block text-white">{o.title}</span>
                              <span className="flex items-center gap-1 text-[11px] text-slate-400"><MapPin size={11} /> {o.team} · {o.location}</span>
                            </span>
                            <ArrowUpRight size={16} className="text-d2-lilac" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="mt-4 rounded-xl bg-white/5 p-4">
                      <div className="text-white">{'> no openings listed right now'}</div>
                      <p className="mt-2 font-inter text-sm">We&apos;re always happy to hear from talented people — send your resume and a brief introduction.</p>
                      <a href={`mailto:${site.careersEmail}`} className="mt-3 inline-flex items-center gap-2 text-white hover:text-d2-lilac"><Mail size={15} /> {site.careersEmail}</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
