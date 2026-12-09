import { Link } from 'react-router';
import { ArrowRight, Check } from 'lucide-react';
import { moreServices, services, type Service } from '@/shared/data/services';
import { promises } from '@/shared/data/home';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { HeroBackdrop } from './components/effects';
import { PreFooterCta } from './components/Footer';
import { Button, Container, SectionHeading, Tag } from './components/ui';

const stages: Array<{ id: Service['stage']; label: string; text: string }> = [
  { id: 'Consult', label: 'Consult', text: 'Decide what to build and why.' },
  { id: 'Build', label: 'Build', text: 'Engineer platforms, apps and AI.' },
  { id: 'Operate', label: 'Operate', text: 'Run, scale and improve it.' },
];

export function SolutionsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-d1-sky to-white">
        <HeroBackdrop particles={10} />
        <Container className="relative py-16 md:py-24">
          <nav className="d1-fade-up text-xs text-slate-500" aria-label="Breadcrumb"><Link to={BASE} className="hover:text-d1-blue">Home</Link> / <span className="text-d1-navy">Services</span></nav>
          <h1 style={{ ['--d' as string]: '120ms' }} className="d1-fade-up mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-d1-navy md:text-6xl">Start with the problem, <span className="d1-metal">not the service list.</span></h1>
          <p style={{ ['--d' as string]: '260ms' }} className="d1-fade-up mt-6 max-w-2xl text-lg">Every engagement is organised around a stage of the technology lifecycle. Pick the stage you are in — we cover the rest end to end.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {stages.map((s, i) => (
              <a key={s.id} href={`#${s.id.toLowerCase()}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-d1-navy shadow-sm hover:border-d1-blue hover:text-d1-blue">
                <span className="mr-2 text-d1-blue">0{i + 1}</span>{s.label}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {stages.map((stage, si) => {
        const list = services.filter((s) => s.stage === stage.id);
        if (!list.length) return null;
        return (
          <section key={stage.id} id={stage.id.toLowerCase()} className={`scroll-mt-24 py-14 md:py-20 ${si % 2 ? 'bg-slate-50' : ''}`}>
            <Container>
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-extrabold text-blue-100">0{si + 1}</span>
                <div>
                  <h2 className="text-2xl font-extrabold text-d1-navy md:text-3xl">{stage.label}</h2>
                  <p className="text-sm">{stage.text}</p>
                </div>
              </div>
              <div data-stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {list.map((s) => {
                  const Icon = icons[s.icon];
                  return (
                    <article key={s.slug} className="d1-lift flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-d1-blue"><Icon size={22} /></div>
                      <h3 className="mt-5 text-lg font-bold text-d1-navy">{s.name}</h3>
                      <p className="mt-2 text-sm">{s.short}</p>
                      <ul className="mt-4 space-y-1.5 text-sm">
                        {s.benefits.slice(0, 3).map((b) => <li key={b.title} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-d1-blue" />{b.title}</li>)}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">{s.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                      <Link to={link(BASE, `/solutions/${s.slug}`)} className="mt-auto pt-6 text-sm font-semibold text-d1-blue hover:underline">Explore {s.name} →</Link>
                    </article>
                  );
                })}
              </div>
            </Container>
          </section>
        );
      })}

      <section className="py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="Also available" title="More specialist services" intro="Detailed pages for these follow the same template and are added after design sign-off." />
          <div className="mt-8 flex flex-wrap gap-3">
            {moreServices.map((m) => <span key={m} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-d1-navy">{m}</span>)}
          </div>
        </Container>
      </section>

      <section className="bg-d1-navy py-16 md:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <SectionHeading light eyebrow="Why Nexora" title="A partner chosen for judgement, not just delivery." />
          <ul className="space-y-4">
            {promises.map((p) => (
              <li key={p} className="flex gap-3 text-slate-200"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-d1-blue text-white"><Check size={14} /></span>{p}</li>
            ))}
            <li className="pt-4"><Button href={link(BASE, '/contact')} variant="white">Schedule a consultation <ArrowRight size={16} /></Button></li>
          </ul>
        </Container>
      </section>
      <div className="pt-16 md:pt-24" />
      <PreFooterCta />
    </>
  );
}
