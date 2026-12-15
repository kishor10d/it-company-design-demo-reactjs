import { ArrowRight, Camera, MapPin, Mail } from 'lucide-react';
import { Link } from 'react-router';
import { culturePhotos, life, lifeCategories, lifePillars, openings, type LifePhoto } from '@/shared/data/life';
import { site } from '@/shared/data/site';
import { useLifeGallery } from '@/shared/hooks/useLifeGallery';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PreFooterCta } from './components/Footer';
import { PageHero } from './components/blocks';
import { Button, Container, SectionHeading } from './components/ui';
import { Marquee, Metal, Reveal } from './components/effects';

const categoryIcon = (p: LifePhoto) => icons[lifeCategories.find((c) => c.id === p.category)?.icon ?? 'sparkles'];

/** A photo, or a branded placeholder until the client's photos are added (see data/life.ts). */
function Photo({ photo, className = '' }: { photo: LifePhoto; className?: string }) {
  const Icon = categoryIcon(photo);
  return (
    <figure className={`group relative overflow-hidden rounded-2xl ${photo.src ? '' : 'border border-red-100'} ${className}`}>
      {photo.src ? (
        <img src={photo.src} alt={photo.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-d1-tint via-white to-red-100 text-d1-brand">
          <div className="fx-dot-pan absolute inset-0 opacity-50" aria-hidden />
          <span className="fx-icon relative grid h-14 w-14 place-items-center rounded-2xl bg-white text-d1-brand shadow-lg shadow-red-200/60 transition group-hover:scale-110">
            <Icon size={24} />
          </span>
          <span className="relative flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-d1-brand/70"><Camera size={12} /> Photo coming soon</span>
        </div>
      )}
      <figcaption
        className={`absolute inset-x-0 bottom-0 px-4 pb-3 text-sm font-semibold ${
          photo.src ? 'bg-gradient-to-t from-d1-night/80 to-transparent pt-10 text-white' : 'border-t border-red-100 bg-white/85 pt-3 text-d1-ink backdrop-blur'
        }`}
      >
        {photo.caption}
      </figcaption>
    </figure>
  );
}

export function LifePage() {
  const g = useLifeGallery();
  const half = Math.ceil(culturePhotos.length / 2);

  return (
    <>
      <PageHero crumbs={[{ label: 'Who we are', to: '/about' }, { label: 'Life at Xcel Tech' }]} eyebrow="Life at Xcel Tech" title="Learn, innovate and" metal="grow — together." intro={life.heroIntro}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={link(BASE, '/careers')}>Explore careers <ArrowRight size={16} /></Button>
          <Button href={link(BASE, '/team')} variant="ghost-light">Meet the team</Button>
        </div>
      </PageHero>

      {/* ───────── Culture + photo strip ───────── */}
      <section className="overflow-hidden py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="Our culture" title={<>Where great work and <Metal>good people meet</Metal></>} intro={life.cultureIntro} />
        </Container>
        <div className="mt-12 space-y-5">
          {[culturePhotos.slice(0, half), culturePhotos.slice(half)].map((row, r) => (
            <Marquee key={r} reverse={r === 1} duration={r === 1 ? 52 : 46}>
              {row.map((p) => <Photo key={p.caption} photo={p} className="h-48 w-72 shrink-0 md:h-56 md:w-80" />)}
            </Marquee>
          ))}
        </div>
      </section>

      {/* ───────── Pillars ───────── */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="What it's like" title={<>The things that shape <Metal>how we work</Metal></>} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lifePillars.map((p, i) => {
              const Icon = icons[p.icon];
              return (
                <Reveal key={p.title} delay={i * 110}>
                  <div className="fx-lift fx-glow-border group relative h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white p-7">
                    <span className="pointer-events-none absolute right-5 top-3 select-none text-6xl font-extrabold text-neutral-100 transition-colors duration-500 group-hover:text-red-50">0{i + 1}</span>
                    <span className="fx-icon relative grid h-12 w-12 place-items-center rounded-xl bg-d1-brand text-white shadow-lg shadow-red-600/30"><Icon size={22} /></span>
                    <h3 className="relative mt-5 text-lg font-bold text-d1-ink">{p.title}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed">{p.text}</p>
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
          <SectionHeading center eyebrow="Moments & milestones" title={<>Life at Xcel Tech, <Metal>off the clock too</Metal></>} intro={life.offClockIntro} />
          <Reveal className="mt-10">
            <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Photo categories">
              {g.tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={g.active === t.id}
                  onClick={() => g.setActive(t.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    g.active === t.id ? 'border-d1-brand bg-d1-brand text-white shadow-lg shadow-red-600/25' : 'border-neutral-200 bg-white text-d1-ink hover:border-d1-brand hover:text-d1-brand'
                  }`}
                >
                  {t.label} <span className={g.active === t.id ? 'text-red-100' : 'text-neutral-400'}>{t.count}</span>
                </button>
              ))}
            </div>
          </Reveal>
          {/* masonry: CSS columns, so tiles of different heights pack without gaps */}
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3" role="tabpanel">
            {g.items.map((p, i) => (
              <div key={`${g.active}-${p.caption}`} className="fx-fade-up mb-4 break-inside-avoid" style={{ ['--d' as string]: `${(i % 6) * 60}ms` }}>
                <Photo photo={p} className={i % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── Join us ───────── */}
      <section className="pb-16 md:pb-24">
        <Container>
          <Reveal>
            <div className="fx-glow relative overflow-hidden rounded-3xl bg-d1-ink p-8 text-neutral-300 md:p-12">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-d1-brand/30 blur-[100px]" aria-hidden />
              <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[.2em] text-red-300">Careers</div>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                    Want to <Metal light>build with us?</Metal>
                  </h2>
                  <p className="mt-4 max-w-md">{life.joinText}</p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button href={link(BASE, '/careers')}>Explore careers <ArrowRight size={16} /></Button>
                    <Button href={link(BASE, '/team')} variant="ghost-light">Meet the team</Button>
                  </div>
                </div>
                <div>
                  {openings.length > 0 ? (
                    <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
                      {openings.map((o) => (
                        <li key={o.title}>
                          <Link to={link(BASE, '/careers')} className="group flex items-center justify-between gap-4 p-5 transition hover:bg-white/5">
                            <span>
                              <span className="block font-bold text-white">{o.title}</span>
                              <span className="flex items-center gap-1 text-sm"><MapPin size={13} /> {o.team} · {o.location}</span>
                            </span>
                            <ArrowRight size={18} className="text-red-300 transition group-hover:translate-x-1" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
                      <div className="font-bold text-white">No openings listed right now</div>
                      <p className="mt-2 text-sm">We&apos;re always happy to hear from talented people. Send your resume and a brief introduction:</p>
                      <a href={`mailto:${site.careersEmail}`} className="mt-4 inline-flex items-center gap-2 text-lg font-bold text-white hover:text-red-300"><Mail size={18} /> {site.careersEmail}</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <PreFooterCta />
    </>
  );
}
