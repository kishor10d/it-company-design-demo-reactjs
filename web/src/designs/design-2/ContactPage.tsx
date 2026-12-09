import { Link } from 'react-router';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { engagementSteps } from '@/shared/data/home';
import { clientMix, offices, site, stats } from '@/shared/data/site';
import { BASE } from './config';
import { ContactForm } from './components/ContactForm';
import { Backdrop, Container, Kicker } from './components/ui';

export function ContactPage() {
  return (
    <>
      <section id="schedule" className="relative -mt-24 scroll-mt-24 overflow-hidden pt-24">
        <Backdrop />
        <Container className="relative grid gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-2">
          <div>
            <div className="font-mono text-xs text-slate-500"><Link to={BASE} className="hover:text-white">~</Link> / contact</div>
            <h1 className="mt-5 font-grotesk text-5xl font-bold leading-[1.02] tracking-tight text-white md:text-7xl">Let&apos;s build <span className="text-grad">what&apos;s next.</span></h1>
            <p className="mt-6 max-w-lg text-lg">Four quick steps. A specialist replies within one business day with next steps — not a sales script.</p>
            <dl className="mt-10 grid max-w-md grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[.03] p-4">
                  <dd className="font-grotesk text-2xl font-bold text-white">{s.value}{s.suffix}</dd><dt className="text-xs">{s.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-8 space-y-3 font-mono text-sm">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white"><Mail size={15} /> {site.email}</a>
              <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone size={15} /> {site.phone}</a>
            </div>
          </div>
          <div className="lg:pt-10"><ContactForm /></div>
        </Container>
      </section>

      <section className="border-t border-white/5 py-20">
        <Container>
          <Kicker no="01">What happens next</Kicker>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {engagementSteps.map((s, i) => (
              <li key={s.title} className={`rounded-[20px] border p-5 ${i === 0 ? 'border-d2-indigo/50 bg-d2-indigo/10' : 'border-white/10 bg-white/[.02]'}`}>
                <div className="font-mono text-[11px] uppercase text-d2-lilac">{s.when}</div>
                <h3 className="mt-2 font-grotesk text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="grid gap-4 md:grid-cols-3">
          {offices.map((o) => (
            <div key={o.id} className="rounded-[24px] border border-white/10 bg-white/[.03] p-7">
              <div className="font-mono text-[11px] uppercase text-d2-lilac">{o.label}</div>
              <h3 className="mt-2 font-grotesk text-2xl font-bold text-white">{o.city}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li className="flex gap-2"><MapPin size={16} className="shrink-0 text-d2-lilac" />{o.address}</li>
                <li className="flex gap-2"><Clock size={16} className="shrink-0 text-d2-lilac" />{o.hours}</li>
                <li className="flex gap-2"><Phone size={16} className="shrink-0 text-d2-lilac" /><a href={o.phoneHref} className="hover:text-white">{o.phone}</a></li>
              </ul>
              <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-white hover:underline">Open in Maps ↗</a>
            </div>
          ))}
          <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-d2-indigo/25 to-transparent p-7">
            <div className="font-mono text-[11px] uppercase text-d2-lilac">trusted by</div>
            <ul className="mt-4 space-y-3">
              {clientMix.map((m) => <li key={m.label} className="flex items-baseline justify-between"><span>{m.label}</span><span className="font-grotesk text-2xl font-bold text-white">{m.value}</span></li>)}
            </ul>
            <div className="mt-5 font-mono text-xs text-slate-400">{site.certifications.join(' · ')}</div>
          </div>
        </Container>
      </section>
    </>
  );
}
