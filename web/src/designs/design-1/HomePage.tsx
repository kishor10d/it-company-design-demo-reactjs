import { Link } from 'react-router';
import { ArrowRight, Phone, Star } from 'lucide-react';
import { CountUp } from '@/shared/components/CountUp';
import { caseStudies } from '@/shared/data/caseStudies';
import { deliveryProcess, pillars } from '@/shared/data/home';
import { industries } from '@/shared/data/industries';
import { services } from '@/shared/data/services';
import { clientLogos, clientMix, offices, site, stats, testimonials } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { CaseCarousel } from './components/CaseCarousel';
import { PreFooterCta } from './components/Footer';
import { Button, Container, SectionHeading, Tag } from './components/ui';

export function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-d1-sky to-white">
        <div className="dot-bg absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-16 text-center md:px-8 md:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-d1-blue shadow-sm">
            ● Trusted technology partner since {site.foundedYear}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-d1-navy md:text-6xl">
            Technology consulting &amp; product engineering for businesses that need to <span className="text-d1-blue">move forward.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg">
            We advise, build, automate and sustain the software your operations run on — for enterprises, startups and government.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={link(BASE, '/contact#schedule')}>Schedule a free consultation</Button>
            <Button href={site.phoneHref} variant="outline"><Phone size={16} /> Talk with an expert</Button>
          </div>
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <dl className="grid grid-cols-2 divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 md:grid-cols-4 md:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="p-6 text-center md:p-8">
                <dd className="text-3xl font-extrabold text-d1-navy md:text-4xl"><CountUp value={s.value} suffix={s.suffix} /></dd>
                <dt className="mt-1 text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="What we do" title="One partner across the whole technology lifecycle" />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {pillars.map((p, i) => {
              const Icon = icons[p.icon];
              const featured = i === 2;
              return (
                <Link
                  key={p.no}
                  to={link(BASE, `/solutions/${p.serviceSlug}`)}
                  className={`group rounded-2xl p-7 transition hover:-translate-y-1 ${featured ? 'bg-d1-blue text-blue-100 shadow-xl shadow-blue-600/25' : 'border border-slate-200 bg-slate-50 hover:border-d1-blue/40 hover:bg-white hover:shadow-lg'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-extrabold ${featured ? 'text-white' : 'text-d1-blue'}`}>{p.no}</span>
                    <Icon size={22} className={featured ? 'text-white' : 'text-d1-blue'} />
                  </div>
                  <h3 className={`mt-3 text-xl font-bold ${featured ? 'text-white' : 'text-d1-navy'}`}>{p.title}</h3>
                  <p className="mt-2 text-sm">{p.text}</p>
                  <div className={`mt-5 text-sm font-semibold ${featured ? 'text-white' : 'text-d1-blue'}`}>Learn more →</div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Our services" title="Services built around your problems" />
            <Link to={link(BASE, '/solutions')} className="text-sm font-semibold text-d1-blue hover:underline">Explore all services →</Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = icons[s.icon];
              return (
                <Link key={s.slug} to={link(BASE, `/solutions/${s.slug}`)} className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-d1-blue/40 hover:shadow-lg">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-d1-blue transition group-hover:bg-d1-blue group-hover:text-white"><Icon size={22} /></div>
                  <h3 className="mt-5 text-lg font-bold text-d1-navy">{s.name}</h3>
                  <p className="mt-2 text-sm">{s.short}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{s.tags.slice(0, 2).map((t) => <Tag key={t}>{t}</Tag>)}</div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="Industries" title={`Domain depth across ${industries.length} sectors`} />
          <div className="mt-12 grid grid-cols-2 gap-4 text-center md:grid-cols-5">
            {industries.map((ind) => {
              const Icon = icons[ind.icon];
              return (
                <Link key={ind.slug} to={link(BASE, '/industries')} className="rounded-xl border border-slate-200 p-5 transition hover:border-d1-blue/40 hover:bg-d1-sky">
                  <Icon size={26} className="mx-auto text-d1-blue" strokeWidth={1.6} />
                  <div className="mt-2 text-sm font-semibold text-d1-navy">{ind.short}</div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Case studies */}
      <section className="bg-d1-navy py-16 text-slate-300 md:py-24">
        <Container>
          <CaseCarousel items={caseStudies} allHref={link(BASE, '/impact')} />
        </Container>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="How we deliver" title="From first call to live system" />
          <ol className="relative mt-14 grid gap-8 md:grid-cols-6 md:gap-4">
            <div className="absolute left-[8%] right-[8%] top-6 hidden h-0.5 bg-blue-100 md:block" aria-hidden />
            {deliveryProcess.map((s, i) => (
              <li key={s.no} className="relative text-center">
                <div className={`mx-auto grid h-12 w-12 place-items-center rounded-full font-bold ring-8 ring-white ${i === 0 ? 'bg-d1-blue text-white' : 'border-2 border-d1-blue bg-white text-d1-blue'}`}>{s.no}</div>
                <h4 className="mt-4 font-bold text-d1-navy">{s.title}</h4>
                <p className="mt-1 text-xs">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center"><Button href={link(BASE, '/how-we-deliver')} variant="outline">See how we deliver <ArrowRight size={16} /></Button></div>
        </Container>
      </section>

      {/* Trust + testimonials */}
      <section className="bg-slate-50 py-16 md:py-24">
        <Container>
          <p className="text-center text-sm font-semibold text-slate-500">
            Trusted by {clientMix.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(', ')}
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 md:grid-cols-7">
            {clientLogos.map((l) => (
              <div key={l} className="grid h-14 place-items-center rounded-lg border border-slate-200 bg-white font-bold text-slate-400">{l}</div>
            ))}
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-7">
                <div className="flex gap-0.5 text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
                <blockquote className="mt-4 text-d1-navy">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 text-sm font-bold text-d1-blue">{t.name.split(' ').map((n) => n[0]).join('')}</div>
                  <div><div className="text-sm font-bold text-d1-navy">{t.name}</div><div className="text-xs">{t.role}, {t.company}</div></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Offices */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {offices.map((o) => (
            <div key={o.id} className="rounded-2xl border border-slate-200 p-8">
              <div className="text-xs font-bold uppercase tracking-[.2em] text-d1-blue">{o.label}</div>
              <h3 className="mt-2 text-2xl font-bold text-d1-navy">{o.city}</h3>
              <p className="mt-2 text-sm">{o.address}<br />{o.hours}</p>
              <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-d1-blue hover:underline">Get directions →</a>
            </div>
          ))}
        </Container>
      </section>

      <PreFooterCta />
    </>
  );
}
