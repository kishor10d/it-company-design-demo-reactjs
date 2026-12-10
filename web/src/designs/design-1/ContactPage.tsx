import { Link } from 'react-router';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { engagementSteps } from '@/shared/data/home';
import { clientMix, offices, site, stats } from '@/shared/data/site';
import { BASE } from './config';
import { HeroBackdrop } from './components/effects';
import { ContactForm } from './components/ContactForm';
import { Button, Container, SectionHeading } from './components/ui';

export function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-d1-night">
        <HeroBackdrop particles={10} />
        <Container className="relative py-16 md:py-20">
          <nav className="d1-fade-up text-xs text-white/50" aria-label="Breadcrumb"><Link to={BASE} className="hover:text-d1-brand">Home</Link> / <span className="text-white/90">Contact</span></nav>
          <h1 style={{ ['--d' as string]: '120ms' }} className="d1-fade-up mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">Talk to us about your next <span className="d1-metal-light">technology project.</span></h1>
          <p style={{ ['--d' as string]: '260ms' }} className="d1-fade-up mt-6 max-w-2xl text-lg text-white/70">Tell us what you are trying to achieve. A specialist — not a salesperson — will reply within one business day.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#schedule">Schedule a free consultation</Button>
            <Button href={site.phoneHref} variant="ghost-light"><Phone size={16} /> {site.phone}</Button>
          </div>
        </Container>
      </section>

      {/* Form + side panel */}
      <section id="schedule" className="scroll-mt-24 py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Free consultation" title="Help us understand you quickly" intro="Four short steps. Takes about two minutes." />
            <div className="mt-8"><ContactForm /></div>
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl bg-d1-ink p-7 text-neutral-300">
              <div className="text-xs font-bold uppercase tracking-[.2em] text-red-300">Why teams choose us</div>
              <dl className="mt-5 grid grid-cols-2 gap-5">
                {stats.map((s) => <div key={s.label}><dd className="text-2xl font-extrabold text-white">{s.value}{s.suffix}</dd><dt className="text-xs">{s.label}</dt></div>)}
              </dl>
              <div className="mt-6 border-t border-white/10 pt-5 text-sm">
                {clientMix.map((m) => <div key={m.label} className="flex justify-between py-1"><span>{m.label}</span><span className="font-bold text-white">{m.value}</span></div>)}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">{site.certifications.map((c) => <span key={c} className="rounded bg-white/10 px-3 py-1.5 text-xs">{c}</span>)}</div>
            </div>
            <div className="d1-lift rounded-2xl border border-neutral-200 p-7">
              <div className="text-xs font-bold uppercase tracking-[.2em] text-d1-brand">Prefer email?</div>
              <a href={`mailto:${site.email}`} className="mt-3 flex items-center gap-2 font-semibold text-d1-ink hover:text-d1-brand"><Mail size={16} /> {site.email}</a>
              <a href={`mailto:${site.businessEmail}`} className="mt-2 flex items-center gap-2 font-semibold text-d1-ink hover:text-d1-brand"><Mail size={16} /> {site.businessEmail}</a>
            </div>
          </aside>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-d1-mist py-16 md:py-20">
        <Container>
          <SectionHeading center eyebrow="Getting started" title="A clear path from first conversation to live system" />
          <ol data-stagger className="mt-12 grid gap-5 md:grid-cols-5">
            {engagementSteps.map((s, i) => (
              <li key={s.title} className="d1-lift rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="flex items-center justify-between"><span className="grid h-9 w-9 place-items-center rounded-full bg-d1-brand text-sm font-bold text-white">{i + 1}</span><span className="text-xs font-semibold text-d1-brand">{s.when}</span></div>
                <h3 className="mt-4 font-bold text-d1-ink">{s.title}</h3>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Offices */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="Let's meet" title="Our offices" />
          <div data-stagger className="mt-10 grid gap-6 md:grid-cols-2">
            {offices.map((o) => (
              <div key={o.id} className="d1-lift rounded-2xl border border-neutral-200 p-8">
                <div className="text-xs font-bold uppercase tracking-[.2em] text-d1-brand">{o.label}</div>
                <h3 className="mt-2 text-2xl font-bold text-d1-ink">{o.city}</h3>
                <ul className="mt-5 space-y-3 text-sm">
                  <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-d1-brand" />{o.address}</li>
                  <li className="flex gap-3"><Clock size={18} className="shrink-0 text-d1-brand" />{o.hours}</li>
                  <li className="flex gap-3"><Phone size={18} className="shrink-0 text-d1-brand" /><a href={o.phoneHref} className="hover:text-d1-brand">{o.phone}</a></li>
                  <li className="flex gap-3"><Mail size={18} className="shrink-0 text-d1-brand" /><a href={`mailto:${o.email}`} className="hover:text-d1-brand">{o.email}</a></li>
                </ul>
                <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm font-semibold text-d1-brand hover:underline">View on map →</a>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
