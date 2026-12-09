import { Link } from 'react-router';
import { caseStudies } from '@/shared/data/caseStudies';
import { engagementSteps } from '@/shared/data/home';
import { industries } from '@/shared/data/industries';
import { services } from '@/shared/data/services';
import { site, stats, testimonials } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { ArtBlock, Container, Label, UnderlineLink } from './components/ui';

const roman = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];

export function HomePage() {
  const [years, projects, people, clients] = stats;
  const t = testimonials[0];

  return (
    <>
      {/* Oversized hero */}
      <Container className="pb-12 pt-14 md:pt-20">
        <Label>{site.tagline} — since {site.foundedYear}</Label>
        <h1 className="mt-6 font-fraunces text-[54px] leading-[.92] tracking-[-0.03em] md:text-[132px]">
          We build the<br />software your<br />business <em className="text-d3-rust">runs on.</em>
        </h1>
        <div className="mt-12 grid gap-8 border-t border-d3-ink/15 pt-8 md:grid-cols-12">
          <p className="text-lg leading-relaxed md:col-span-5">Strategy, design, engineering and applied AI — under one roof, for enterprises, founders and governments that need it done properly.</p>
          <div className="space-y-1 text-sm md:col-span-3 md:col-start-8">
            <Label className="opacity-60">Certified</Label>
            {site.certifications.map((c) => <div key={c}>{c}</div>)}
          </div>
          <div className="text-sm md:col-span-2"><UnderlineLink href={link(BASE, '/contact')}>Book a discovery call →</UnderlineLink></div>
        </div>
      </Container>

      <Container><ArtBlock variant={0} label="Studio photography — team at work" className="h-64 md:h-[520px]" /></Container>

      {/* Ticker */}
      <div className="mt-16 overflow-hidden border-y border-d3-ink py-5" aria-hidden>
        <div className="animate-marquee flex w-max gap-6 whitespace-nowrap font-fraunces text-3xl italic md:text-5xl">
          {Array.from({ length: 4 }).flatMap((_, k) => ['Advise', 'Build', 'Automate', 'Sustain'].map((w) => (
            <span key={`${k}-${w}`} className="flex items-center gap-6">{w} <span className="not-italic text-d3-rust">✺</span></span>
          )))}
        </div>
      </div>

      {/* Stats as a sentence */}
      <Container className="py-20 md:py-28">
        <p className="max-w-6xl font-fraunces text-3xl leading-[1.15] tracking-tight md:text-[56px]">
          In <span className="text-d3-rust">{years.value} years</span> our <span className="text-d3-rust">{people.value}+</span> specialists have shipped{' '}
          <span className="text-d3-rust">{projects.value}+</span> projects for <span className="text-d3-rust">{clients.value}</span> organisations — from city governments to two-person startups.
        </p>
      </Container>

      {/* Services list */}
      <Container className="pb-20 md:pb-28">
        <div className="flex items-end justify-between border-b border-d3-ink pb-6">
          <h2 className="font-fraunces text-4xl md:text-6xl">Services</h2>
          <Link to={link(BASE, '/solutions')} className="text-sm hover:text-d3-rust">({String(services.length).padStart(2, '0')}) — view all →</Link>
        </div>
        <div className="divide-y divide-d3-ink/20">
          {services.map((s, i) => (
            <Link key={s.slug} to={link(BASE, `/solutions/${s.slug}`)} className="group -mx-5 grid grid-cols-12 items-center gap-4 px-5 py-7 transition-colors hover:bg-d3-ink hover:text-d3-cream md:-mx-10 md:px-10">
              <span className="col-span-2 text-sm opacity-60 group-hover:text-d3-rust group-hover:opacity-100 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="col-span-10 font-fraunces text-2xl group-hover:italic md:col-span-5 md:text-4xl">{s.name.replace(' Engineering', '')}</h3>
              <p className="col-span-5 hidden text-sm opacity-80 md:block">{s.short}</p>
              <span className="col-span-1 hidden text-right text-2xl group-hover:text-d3-rust md:block">↗</span>
            </Link>
          ))}
        </div>
      </Container>

      {/* Selected work */}
      <section className="bg-d3-sand py-20 md:py-28">
        <Container>
          <div className="flex items-end justify-between"><h2 className="font-fraunces text-4xl md:text-6xl">Selected work</h2><Link to={link(BASE, '/impact')} className="text-sm hover:text-d3-rust">All stories →</Link></div>
          {caseStudies.slice(0, 2).map((c, i) => (
            <article key={c.slug} className="mt-14 grid items-center gap-8 md:mt-16 md:grid-cols-12">
              <ArtBlock variant={i === 0 ? 1 : 2} className={`h-64 md:col-span-7 md:h-[420px] ${i % 2 ? 'md:order-2' : ''}`} />
              <div className={`md:col-span-5 ${i % 2 ? 'md:order-1' : ''}`}>
                <Label>{c.industry} — {c.category}</Label>
                <h3 className="mt-4 font-fraunces text-3xl leading-tight md:text-5xl">{c.title}</h3>
                <p className="mt-5">{c.summary}</p>
                <div className="mt-6"><UnderlineLink href={link(BASE, '/impact')}>Read the story</UnderlineLink></div>
              </div>
            </article>
          ))}
        </Container>
      </section>

      {/* Sticky process */}
      <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Label>Process</Label>
            <h2 className="mt-4 font-fraunces text-4xl leading-none md:text-6xl">What happens after you say <em className="text-d3-rust">yes.</em></h2>
          </div>
        </div>
        <ol className="divide-y divide-d3-ink/20 border-t border-d3-ink md:col-span-7 md:col-start-6">
          {engagementSteps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-6 gap-4 py-7">
              <span className="font-fraunces text-4xl text-d3-rust">{roman[i]}.</span>
              <div className="col-span-5">
                <div className="flex items-baseline justify-between gap-4"><h3 className="text-xl font-semibold">{s.title}</h3><span className="text-xs uppercase tracking-[.2em] opacity-60">{s.when}</span></div>
                <p className="mt-1 text-sm opacity-80">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      {/* Big quote */}
      <section className="bg-d3-ink py-20 text-d3-cream md:py-32">
        <figure className="mx-auto max-w-[1100px] px-5 text-center md:px-10">
          <div className="font-fraunces text-8xl leading-none text-d3-rust">“</div>
          <blockquote className="font-fraunces text-3xl leading-[1.2] md:text-5xl">{t.quote}</blockquote>
          <figcaption className="mt-8 text-sm uppercase tracking-[.25em] opacity-70">{t.name} — {t.role}, {t.company}</figcaption>
        </figure>
      </section>

      {/* Industries */}
      <Container className="py-20 md:py-28">
        <Label>Industries we know from the inside</Label>
        <p className="mt-6 font-fraunces text-3xl leading-[1.3] md:text-5xl">
          {industries.map((ind, i) => (
            <span key={ind.slug}>
              <Link to={link(BASE, '/industries')} className={`transition hover:italic hover:text-d3-rust ${i === 2 ? 'italic text-d3-rust' : ''}`}>{ind.short.replace(' Svcs', ' Services').replace(' & E-com', '')}</Link>
              {i < industries.length - 1 && <span className="opacity-30"> / </span>}
            </span>
          ))}
        </p>
      </Container>
    </>
  );
}
