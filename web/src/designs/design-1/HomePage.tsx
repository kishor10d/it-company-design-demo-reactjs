import { Link } from 'react-router';
import { ArrowRight, Phone, Star } from 'lucide-react';
import { CountUp } from '@/shared/components/CountUp';
import { caseStudies } from '@/shared/data/caseStudies';
import { challenges, deliveryProcess, pillars } from '@/shared/data/home';
import { industries } from '@/shared/data/industries';
import { services } from '@/shared/data/services';
import { clientLogos, clientMix, offices, site, stats, testimonials } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { CaseCarousel } from './components/CaseCarousel';
import { PreFooterCta } from './components/Footer';
import { Button, Container, Eyebrow, SectionHeading, Tag } from './components/ui';
import { ChallengeScene, FlowLines, HeroBackdrop, Marquee, Metal, PingDot, Reveal, ScrollMouse, WordReveal } from './components/effects';

export function HomePage() {
  const half = Math.ceil(industries.length / 2);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-d1-night">
        <HeroBackdrop />
        <div className="relative mx-auto max-w-5xl px-5 pb-28 pt-16 text-center md:px-8 md:pt-24">
          <span className="d1-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur">
            <PingDot /> Trusted technology partner since {site.foundedYear}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl">
            <WordReveal text="Technology consulting & product engineering" start={150} />
            <br className="hidden md:block" />{' '}
            {/* the metallic phrase reveals as one unit so its light sweep stays continuous */}
            <span className="d1-word" style={{ ['--d' as string]: '620ms' }}>
              <span className="d1-metal-light">for businesses that need to move forward.</span>
            </span>
          </h1>

          <p className="d1-fade-up mx-auto mt-6 max-w-2xl text-base text-white/70 md:text-lg" style={{ ['--d' as string]: '1150ms' }}>
            We advise, build, automate and sustain the software your operations run on — for enterprises, startups and government.
          </p>
          <div className="d1-fade-up mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={{ ['--d' as string]: '1300ms' }}>
            <Button href={link(BASE, '/contact#schedule')}>Schedule a free consultation</Button>
            <Button href={site.phoneHref} variant="ghost-light"><Phone size={16} /> Talk with an expert</Button>
          </div>

          <p className="d1-fade-up d1-text-shine mt-12 text-sm font-bold uppercase tracking-[0.32em] md:text-lg" style={{ ['--d' as string]: '1500ms' }}>
            Technology · Development · Consulting
          </p>
          <div className="d1-fade-up mt-8" style={{ ['--d' as string]: '1700ms' }}><ScrollMouse /></div>
        </div>

      </section>

      {/* ───────── Stats (card overlapping the dark hero edge) ───────── */}
      <section className="relative bg-white">
        <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-5 pb-8 md:px-8">
          <Reveal variant="scale">
            <dl className="grid grid-cols-2 divide-neutral-200 rounded-2xl border border-neutral-200 bg-white/90 shadow-xl shadow-neutral-200/60 backdrop-blur md:grid-cols-4 md:divide-x">
              {stats.map((s) => (
                <div key={s.label} className="p-6 text-center md:p-8">
                  <dd className="d1-metal-ink text-4xl font-extrabold tracking-tight md:text-5xl"><CountUp value={s.value} suffix={s.suffix} /></dd>
                  <dt className="mt-1 text-sm">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ───────── What we do ───────── */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="What we do" title={<>One team owns <Metal>the entire journey.</Metal></>} />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {pillars.map((p, i) => {
              const Icon = icons[p.icon];
              const featured = i === 2;
              return (
                <Reveal key={p.no} delay={i * 110}>
                  <Link
                    to={link(BASE, `/solutions/${p.serviceSlug}`)}
                    className={`d1-lift d1-glow-border group block h-full rounded-2xl p-7 ${featured ? 'bg-d1-brand text-red-100 shadow-xl shadow-red-600/25' : 'border border-neutral-200 bg-d1-mist hover:bg-white'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-extrabold ${featured ? 'text-white' : 'text-d1-brand'}`}>{p.no}</span>
                      <Icon size={22} className={`d1-icon ${featured ? 'text-white' : 'text-d1-brand'}`} />
                    </div>
                    <h3 className={`mt-3 text-xl font-bold ${featured ? 'text-white' : 'text-d1-ink'}`}>{p.title}</h3>
                    <p className="mt-2 text-sm">{p.text}</p>
                    <div className={`mt-5 inline-flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2 ${featured ? 'text-white' : 'text-d1-brand'}`}>Learn more <ArrowRight size={15} /></div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── Challenges (pinned fly-in scene) ───────── */}
      <section className="relative bg-gradient-to-b from-neutral-50 to-white">
        <div className="d1-dot-pan pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <ChallengeScene
          items={challenges}
          heading={
            <>
              <Eyebrow>Challenges we solve</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-d1-ink md:text-5xl">
                We start with your business problem — <Metal>not the technology.</Metal>
              </h2>
              <p className="mt-4">Every engagement begins with your goals, then the solution that moves the numbers that matter.</p>
            </>
          }
        />
      </section>

      {/* ───────── Services ───────── */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Our services" title={<>Services built around <Metal>your problems</Metal></>} />
            <Reveal><Link to={link(BASE, '/solutions')} className="inline-flex items-center gap-1 text-sm font-semibold text-d1-brand transition-all hover:gap-2">Explore all services <ArrowRight size={15} /></Link></Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <Reveal key={s.slug} delay={(i % 3) * 110}>
                  <Link to={link(BASE, `/solutions/${s.slug}`)} className="d1-lift d1-glow-border group block h-full rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
                    <div className="d1-icon grid h-12 w-12 place-items-center rounded-xl bg-red-50 text-d1-brand group-hover:bg-d1-brand group-hover:text-white"><Icon size={22} /></div>
                    <h3 className="mt-5 text-lg font-bold text-d1-ink">{s.name}</h3>
                    <p className="mt-2 text-sm">{s.short}</p>
                    <div className="mt-4 flex flex-wrap gap-2">{s.tags.slice(0, 2).map((t) => <Tag key={t}>{t}</Tag>)}</div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ───────── Industries (two-way marquee) ───────── */}
      <section className="overflow-hidden py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="Industries" title={<>Domain depth across <Metal>{industries.length} sectors</Metal></>} />
        </Container>
        <div className="mt-12 space-y-5">
          {[industries.slice(0, half), industries.slice(half)].map((row, r) => (
            <Marquee key={r} reverse={r === 1} duration={r === 1 ? 46 : 40}>
              {row.map((ind) => {
                const Icon = icons[ind.icon];
                return (
                  <Link
                    key={ind.slug}
                    to={link(BASE, '/industries')}
                    className="d1-lift group relative flex h-36 w-72 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-d1-tint p-5"
                  >
                    <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-d1-brand/10 transition-transform duration-700 group-hover:scale-150" />
                    <span className="d1-icon relative grid h-11 w-11 place-items-center rounded-xl bg-d1-brand text-white shadow-lg shadow-red-600/30"><Icon size={20} /></span>
                    <span className="relative flex items-center justify-between font-bold text-d1-ink">
                      {ind.name}
                      <ArrowRight size={16} className="text-d1-brand opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                    </span>
                  </Link>
                );
              })}
            </Marquee>
          ))}
        </div>
      </section>

      {/* ───────── Case studies (dark, animated lines) ───────── */}
      <section className="d1-red-glow relative overflow-hidden bg-d1-ink py-16 text-neutral-300 md:py-24">
        <FlowLines />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-d1-brand/30 blur-[120px]" aria-hidden />
        <Container className="relative">
          <Reveal>
            <CaseCarousel items={caseStudies} allHref={link(BASE, '/impact')} />
          </Reveal>
        </Container>
      </section>

      {/* ───────── Process ───────── */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="How we deliver" title={<>From first call to <Metal>live system</Metal></>} />
          <ol className="relative mt-14 grid gap-8 md:grid-cols-6 md:gap-4">
            <div className="absolute left-[8%] right-[8%] top-6 hidden h-0.5 overflow-hidden bg-red-100 md:block" aria-hidden>
              <div className="d1-sweep-line h-full w-1/3 bg-gradient-to-r from-transparent via-d1-brand to-transparent" />
            </div>
            {deliveryProcess.map((s, i) => (
              <Reveal as="li" key={s.no} delay={i * 120} className="relative text-center">
                <div className={`mx-auto grid h-12 w-12 place-items-center rounded-full font-bold ring-8 ring-white transition-transform duration-300 hover:scale-110 ${i === 0 ? 'bg-d1-brand text-white' : 'border-2 border-d1-brand bg-white text-d1-brand'}`}>{s.no}</div>
                <h4 className="mt-4 font-bold text-d1-ink">{s.title}</h4>
                <p className="mt-1 text-xs">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12 text-center"><Button href={link(BASE, '/how-we-deliver')} variant="outline">See how we deliver <ArrowRight size={16} /></Button></Reveal>
        </Container>
      </section>

      {/* ───────── Trust + testimonials ───────── */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container>
          <Reveal>
            <p className="text-center text-sm font-semibold text-neutral-500">
              Trusted by {clientMix.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(', ')}
            </p>
          </Reveal>
        </Container>
        <div className="mt-8">
          <Marquee duration={30}>
            {clientLogos.map((l) => (
              <div key={l} className="grid h-16 w-44 shrink-0 place-items-center rounded-lg border border-neutral-200 bg-white text-lg font-bold text-neutral-400 transition-colors hover:text-d1-ink">{l}</div>
            ))}
          </Marquee>
        </div>
        <Container>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <figure className="d1-lift h-full rounded-2xl border border-neutral-200 bg-white p-7">
                  <div className="flex gap-0.5 text-amber-400">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={16} fill="currentColor" />)}</div>
                  <blockquote className="mt-4 text-d1-ink">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-red-100 text-sm font-bold text-d1-brand">{t.name.split(' ').map((n) => n[0]).join('')}</div>
                    <div><div className="text-sm font-bold text-d1-ink">{t.name}</div><div className="text-xs">{t.role}, {t.company}</div></div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────── Offices ───────── */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {offices.map((o, i) => (
            <Reveal key={o.id} variant={i === 0 ? 'left' : 'right'}>
              <div className="d1-lift d1-glow-border h-full rounded-2xl border border-neutral-200 p-8">
                <div className="text-xs font-bold uppercase tracking-[.2em] text-d1-brand">{o.label}</div>
                <h3 className="mt-2 text-2xl font-bold text-d1-ink">{o.city}</h3>
                <p className="mt-2 text-sm">{o.address}<br />{o.hours}</p>
                <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-d1-brand transition-all hover:gap-2">Get directions <ArrowRight size={15} /></a>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <PreFooterCta />
    </>
  );
}
