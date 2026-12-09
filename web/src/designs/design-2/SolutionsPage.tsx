import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { moreServices, services } from '@/shared/data/services';
import { promises } from '@/shared/data/home';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { ContactPanel } from './components/ContactPanel';
import { Backdrop, Chip, Container, H2, Kicker } from './components/ui';

export function SolutionsPage() {
  return (
    <>
      <section className="relative -mt-24 overflow-hidden pt-24">
        <Backdrop />
        <Container className="relative pb-16 pt-14 md:pt-20">
          <div className="font-mono text-xs text-slate-500"><Link to={BASE} className="hover:text-white">~</Link> / services</div>
          <h1 className="mt-5 max-w-4xl font-grotesk text-5xl font-bold leading-[1.02] tracking-tight text-white md:text-7xl">
            Every service, <span className="text-grad">one accountable team.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg">From the first architecture decision to the system running in production — pick where you are and we take it from there.</p>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <Kicker no="01">Core services</Kicker>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <Link key={s.slug} to={link(BASE, `/solutions/${s.slug}`)} className={`group relative flex flex-col overflow-hidden rounded-[24px] border border-white/10 p-7 transition hover:border-d2-indigo/50 ${i === 0 ? 'bg-gradient-to-br from-d2-indigo/20 to-transparent lg:col-span-2' : 'bg-white/[.03]'}`}>
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-d2-lilac"><Icon size={20} /></span>
                    <span className="font-mono text-[11px] uppercase text-slate-500">{s.stage}</span>
                  </div>
                  <h3 className="mt-6 font-grotesk text-2xl font-bold text-white">{s.name}</h3>
                  <p className="mt-2 text-sm">{s.short}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{s.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
                  <div className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-white">Explore <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/5 py-20">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <Kicker no="02">Also available</Kicker>
            <H2 className="mt-3 text-3xl md:text-4xl">Specialist services</H2>
            <p className="mt-3 text-sm">Detail pages use the same template and are added after design sign-off.</p>
            <div className="mt-8 flex flex-wrap gap-2">{moreServices.map((m) => <span key={m} className="rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-sm text-slate-200">{m}</span>)}</div>
          </div>
          <div>
            <Kicker no="03">Operating principles</Kicker>
            <ul className="mt-6 space-y-3">
              {promises.map((p, i) => (
                <li key={p} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-5">
                  <span className="font-mono text-sm text-d2-lilac">0{i + 1}</span><span className="text-white">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ContactPanel title="Not sure which service fits? Ask us." />
    </>
  );
}
