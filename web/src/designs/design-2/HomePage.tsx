import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { CountUp } from '@/shared/components/CountUp';
import { caseStudies } from '@/shared/data/caseStudies';
import { deliveryProcess } from '@/shared/data/home';
import { industries } from '@/shared/data/industries';
import { services } from '@/shared/data/services';
import { clientLogos, stats, testimonials } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { CaseTabs } from './components/CaseTabs';
import { ContactPanel } from './components/ContactPanel';
import { Backdrop, Button, Chip, Container, H2, Kicker } from './components/ui';

export function HomePage() {
  const [flagship, ...rest] = [services.find((s) => s.slug === 'ai-and-intelligent-automation')!, ...services.filter((s) => s.slug !== 'ai-and-intelligent-automation')];
  const FlagIcon = icons[flagship.icon];

  return (
    <>
      {/* Split hero */}
      <section className="relative -mt-24 overflow-hidden pt-24">
        <Backdrop />
        <Container className="relative grid items-center gap-12 pb-20 pt-14 md:grid-cols-2 md:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-d2-indigo/40 bg-d2-indigo/10 px-3 py-1.5 font-mono text-xs text-d2-lilac">▲ NEW · AI voice agents now live</span>
            <h1 className="mt-6 font-grotesk text-[44px] font-bold leading-[1.02] tracking-tight text-white md:text-[68px]">
              Engineering the systems <span className="text-grad">that run what&apos;s next.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg">Consulting, product engineering and applied AI for teams that can&apos;t afford to stand still.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={link(BASE, '/contact')}>Book a free consultation</Button>
              <Button href={link(BASE, '/impact')} variant="outline">See our work →</Button>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <dd className="font-grotesk text-3xl font-bold text-white"><CountUp value={s.value} suffix={s.suffix} /></dd>
                  <dt className="mt-1 text-xs">{s.short}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Console visual */}
          <div className="relative h-[380px] md:h-[460px]" aria-hidden>
            <div className="absolute inset-0 rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[.06] to-white/[.01] p-5 glow">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-500"><span>nexora / ops-console</span><span className="text-emerald-400">● all systems operational</span></div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[['UPTIME', '99.98%'], ['DEPLOYS/WK', '42'], ['AI CALLS', '12.4k']].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-white/10 bg-white/5 p-3"><div className="font-mono text-[10px]">{k}</div><div className="font-grotesk text-xl font-bold text-white">{v}</div></div>
                ))}
              </div>
              <div className="relative mt-4 h-40 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <svg viewBox="0 0 400 120" className="absolute inset-x-0 bottom-0 h-32 w-full" preserveAspectRatio="none">
                  <defs><linearGradient id="d2g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7C6CFF" stopOpacity=".55" /><stop offset="1" stopColor="#7C6CFF" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0 90 C40 80 60 95 100 70 S170 40 210 55 280 20 320 30 380 10 400 15 V120 H0Z" fill="url(#d2g)" />
                  <path d="M0 90 C40 80 60 95 100 70 S170 40 210 55 280 20 320 30 380 10 400 15" fill="none" stroke="#A78BFA" strokeWidth="2" />
                </svg>
              </div>
              <div className="mt-4 space-y-2 font-mono text-[11px]">
                <div className="flex justify-between rounded-lg bg-white/5 px-3 py-2"><span>✓ erp-core · build passed</span><span className="text-emerald-400">2m ago</span></div>
                <div className="flex justify-between rounded-lg bg-white/5 px-3 py-2"><span>✓ voice-agent · lead booked</span><span className="text-d2-lilac">now</span></div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden w-56 rounded-2xl border border-white/10 bg-d2-panel p-4 glow md:block">
              <div className="text-xs">Client satisfaction</div>
              <div className="mt-1 font-grotesk text-2xl font-bold text-white">4.9 / 5</div>
              <div className="mt-2 h-1.5 rounded bg-white/10"><div className="h-1.5 w-[96%] rounded bg-gradient-to-r from-[#60A5FA] to-[#A78BFA]" /></div>
            </div>
          </div>
        </Container>
      </section>

      {/* Logo marquee */}
      <div className="overflow-hidden border-y border-white/5 py-7">
        <div className="animate-marquee flex w-max gap-14 whitespace-nowrap font-grotesk text-xl font-bold uppercase text-slate-600">
          {[...clientLogos, ...clientLogos].map((l, i) => <span key={i}>{l}</span>)}
        </div>
      </div>

      {/* Proof */}
      <section className="py-20 md:py-28">
        <Container>
          <Kicker no="01">Proof</Kicker>
          <H2 className="mt-3">Shipped, live, and earning.</H2>
          <CaseTabs items={caseStudies} href={link(BASE, '/impact')} />
        </Container>
      </section>

      {/* Bento services */}
      <section className="pb-20 md:pb-28">
        <Container>
          <Kicker no="02">Capabilities</Kicker>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <H2>Fifteen services. One team.</H2>
            <Link to={link(BASE, '/solutions')} className="text-sm text-white hover:underline">All services →</Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-2">
            <Link to={link(BASE, `/solutions/${flagship.slug}`)} className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-d2-indigo/25 to-[#0B0C16] p-8 md:col-span-2 md:row-span-2">
              <div className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full border border-[#A78BFA]/30 transition group-hover:scale-110" />
              <div className="absolute -bottom-2 -right-2 h-52 w-52 rounded-full border border-[#A78BFA]/40" />
              <div className="relative">
                <div className="flex items-center gap-2 font-mono text-xs text-d2-lilac"><FlagIcon size={14} /> FLAGSHIP</div>
                <h3 className="mt-3 font-grotesk text-3xl font-bold text-white">{flagship.name}</h3>
                <p className="mt-3 max-w-sm">{flagship.short} In production, not pilots.</p>
              </div>
              <div className="relative mt-10 flex flex-wrap gap-2">{flagship.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
            </Link>
            {rest.slice(0, 4).map((s) => {
              const Icon = icons[s.icon];
              return (
                <Link key={s.slug} to={link(BASE, `/solutions/${s.slug}`)} className="group rounded-[24px] border border-white/10 bg-white/[.03] p-6 transition hover:border-d2-indigo/50 hover:bg-white/[.05]">
                  <div className="flex items-start justify-between"><Icon size={24} className="text-d2-lilac" /><ArrowUpRight size={18} className="text-slate-600 transition group-hover:text-white" /></div>
                  <h3 className="mt-4 font-grotesk text-xl font-bold text-white">{s.name.replace(' Engineering', '')}</h3>
                  <p className="mt-2 text-sm">{s.short}</p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Timeline + industries */}
      <section className="border-t border-white/5">
        <Container className="grid gap-16 py-20 md:grid-cols-2 md:py-28">
          <div>
            <Kicker no="03">Process</Kicker>
            <h2 className="mt-3 font-grotesk text-4xl font-bold text-white">How a build runs</h2>
            <ol className="relative mt-10 pl-10">
              <span className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-gradient-to-b from-d2-indigo via-d2-violet to-white/5" aria-hidden />
              {deliveryProcess.map((p, i) => (
                <li key={p.no} className="relative pb-7 last:pb-0">
                  <span className={`absolute -left-10 top-0 h-6 w-6 rounded-full ${i === deliveryProcess.length - 1 ? 'border-2 border-d2-violet bg-d2-bg' : 'bg-d2-indigo ring-4 ring-d2-indigo/20'}`} />
                  <div className="font-mono text-[11px] uppercase text-d2-lilac">{p.when}</div>
                  <h4 className="font-grotesk text-lg font-semibold text-white">{p.title}</h4>
                  <p className="text-sm">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Kicker no="04">Sectors</Kicker>
            <h2 className="mt-3 font-grotesk text-4xl font-bold text-white">Built for your industry</h2>
            <div className="mt-10 flex flex-wrap gap-3">
              {industries.map((ind, i) => (
                <Link key={ind.slug} to={link(BASE, '/industries')} className={`rounded-full border px-4 py-2.5 transition ${i === 1 ? 'border-d2-indigo/50 bg-d2-indigo/15 text-white' : 'border-white/10 bg-white/[.03] text-slate-200 hover:border-white/25'}`}>{ind.name}</Link>
              ))}
            </div>
            <div className="mt-10 space-y-4">
              {testimonials.slice(0, 2).map((t) => (
                <figure key={t.name} className="rounded-2xl border border-white/10 bg-white/[.03] p-6">
                  <blockquote className="text-white">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3 text-sm"><span className="h-9 w-9 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#A78BFA]" /><span><span className="text-white">{t.name}</span> · {t.role}, {t.company}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContactPanel />
    </>
  );
}
