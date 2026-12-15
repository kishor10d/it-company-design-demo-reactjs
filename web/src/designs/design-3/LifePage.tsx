import { Link } from 'react-router';
import { culturePhotos, life, lifeCategories, lifePillars, openings, type LifePhoto } from '@/shared/data/life';
import { site } from '@/shared/data/site';
import { useLifeGallery } from '@/shared/hooks/useLifeGallery';
import { link } from '@/shared/lib/paths';
import { delay, Marquee, Reveal } from '@/shared/motion';
import { BASE } from './config';
import { PageHero, roman } from './components/blocks';
import { ArtBlock, Container, Em, Label, PillButton, UnderlineLink } from './components/ui';

/** A photo with an editorial caption, or an art placeholder until the client's photos are added. */
function Photo({ photo, index, className = '', frame = '' }: { photo: LifePhoto; index: number; className?: string; frame?: string }) {
  const cat = lifeCategories.find((c) => c.id === photo.category);
  return (
    <figure className={`group ${className}`}>
      <div className={`overflow-hidden rounded-[4px] ${frame}`}>
        {photo.src ? (
          <img src={photo.src} alt={photo.caption} loading="lazy" className="h-full w-full object-cover grayscale-[30%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <ArtBlock variant={index} label="Photo coming soon" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
        )}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-d3-ink/15 pt-2 text-sm">
        <span className="font-fraunces text-lg transition group-hover:italic group-hover:text-d3-rust">{photo.caption}</span>
        {cat && <span className="shrink-0 text-[11px] uppercase tracking-[.2em] opacity-60">{cat.label.split(' ')[0]}</span>}
      </figcaption>
    </figure>
  );
}

export function LifePage() {
  const g = useLifeGallery();

  return (
    <>
      <PageHero crumbs={[{ label: 'About', to: '/about' }, { label: 'Life at Xcel Tech' }]} label="Life at Xcel Tech" title="Learn, innovate and grow —" em="together." intro={life.heroIntro}>
        <PillButton href={link(BASE, '/careers')}>Explore careers →</PillButton>
        <PillButton href={link(BASE, '/team')} dark={false}>Meet the team</PillButton>
      </PageHero>

      {/* ───────── Culture + photo strip ───────── */}
      <section className="overflow-hidden pb-20 md:pb-28">
        <Container className="grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <Label>Our culture</Label>
            <h2 className="mt-4 font-fraunces text-4xl leading-[1.02] md:text-6xl">Where great work and good people <Em>meet.</Em></h2>
          </Reveal>
          <Reveal delay={120} className="text-lg leading-relaxed opacity-80 md:col-span-5 md:col-start-8 md:pt-10">{life.cultureIntro}</Reveal>
        </Container>
        <div className="mt-12">
          <Marquee duration={60} gap="gap-6">
            {culturePhotos.map((p, i) => (
              <Photo key={p.caption} photo={p} index={i} className="w-64 shrink-0 md:w-80" frame={i % 2 ? 'h-64 md:h-80' : 'h-52 md:h-64'} />
            ))}
          </Marquee>
        </div>
      </section>

      {/* ───────── Pillars ───────── */}
      <section className="bg-d3-sand py-20 md:py-28">
        <Container className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Label>What it&apos;s like</Label>
              <h2 className="mt-4 font-fraunces text-4xl leading-none md:text-6xl">The things that shape how we <Em>work.</Em></h2>
            </div>
          </div>
          <ol className="divide-y divide-d3-ink/20 border-t border-d3-ink md:col-span-7 md:col-start-6">
            {lifePillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80} className="group grid grid-cols-6 gap-4 py-8">
                <span className="fx-metal font-fraunces text-4xl italic">{roman[i]}.</span>
                <div className="col-span-5">
                  <h3 className="font-fraunces text-2xl transition group-hover:italic md:text-3xl">{p.title}</h3>
                  <p className="mt-2 opacity-80">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ───────── Off the clock: filterable gallery ───────── */}
      <Container className="py-20 md:py-28">
        <div className="grid gap-8 border-b border-d3-ink pb-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <Label>Moments & milestones</Label>
            <h2 className="mt-4 font-fraunces text-4xl leading-none md:text-6xl">Off the clock, <Em>too.</Em></h2>
            <p className="mt-5 max-w-lg text-lg opacity-80">{life.offClockIntro}</p>
          </Reveal>
          <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-5 md:justify-end" role="tablist" aria-label="Photo categories">
            {g.tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={g.active === t.id}
                onClick={() => g.setActive(t.id)}
                className={`fx-underline pb-1 text-sm transition ${g.active === t.id ? 'text-d3-rust !bg-[length:100%_2px]' : 'hover:text-d3-rust'}`}
              >
                {t.label}
                <sup className="ml-0.5 text-[11px] opacity-70">{String(t.count).padStart(2, '0')}</sup>
              </button>
            ))}
          </div>
        </div>
        {/* masonry: CSS columns, so frames of different heights pack without gaps */}
        <div className="mt-10 columns-1 gap-8 sm:columns-2 lg:columns-3" role="tabpanel">
          {g.items.map((p, i) => (
            <div key={`${g.active}-${p.caption}`} className="fx-fade-up mb-12 break-inside-avoid" style={delay((i % 6) * 60)}>
              <Photo photo={p} index={i + Math.floor(i / 3) + 1} frame={i % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'} />
            </div>
          ))}
        </div>
      </Container>

      {/* ───────── Join us ───────── */}
      <section className="bg-d3-ink py-20 text-d3-cream md:py-28">
        <Container className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <Label className="opacity-70">Careers</Label>
            <h2 className="mt-4 font-fraunces text-5xl leading-[.95] md:text-7xl">Want to build <Em light>with us?</Em></h2>
            <p className="mt-6 max-w-md text-lg opacity-80">{life.joinText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={link(BASE, '/careers')} className="fx-btn-shine rounded-full bg-d3-cream px-7 py-4 text-d3-ink transition hover:bg-d3-rust hover:text-d3-cream">Explore careers →</Link>
              <Link to={link(BASE, '/team')} className="rounded-full border border-d3-cream px-7 py-4 transition hover:bg-d3-cream hover:text-d3-ink">Meet the team</Link>
            </div>
          </Reveal>
          <div className="md:col-span-5 md:col-start-8">
            <Label className="opacity-70">Open roles</Label>
            {openings.length > 0 ? (
              <ul className="mt-6 divide-y divide-d3-cream/20 border-t border-d3-cream">
                {openings.map((o) => (
                  <li key={o.title}>
                    <Link to={link(BASE, '/careers')} className="group flex items-baseline justify-between gap-4 py-5">
                      <span className="font-fraunces text-2xl transition group-hover:italic group-hover:text-d3-rust">{o.title}</span>
                      <span className="shrink-0 text-xs uppercase tracking-[.2em] opacity-70">{o.location}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <Reveal className="mt-6 border-t border-d3-cream pt-6">
                <p className="font-fraunces text-3xl leading-tight">No openings listed right now — but we&apos;d <Em light>love to hear from you.</Em></p>
                <p className="mt-4 opacity-80">Send your resume and a brief introduction to</p>
                <div className="mt-1 font-fraunces text-2xl text-d3-cream"><UnderlineLink href={`mailto:${site.careersEmail}`}>{site.careersEmail}</UnderlineLink></div>
              </Reveal>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
