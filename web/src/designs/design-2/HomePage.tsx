import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Check, Eye, Phone } from 'lucide-react';
import { about, approach, coreValues, missionHighlights } from '@/shared/data/content';
import { services } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { delay, Marquee, PingDot, Reveal, WordBlock, WordReveal } from '@/shared/motion';
import { BASE } from './config';
import { ApproachTimeline, CoreValues, ServiceBento } from './components/blocks';
import { CtaPanel } from './components/Footer';
import { CaseStudiesSection, ChallengesSection, IndustriesSection, StatsStrip, TestimonialsSection } from './components/OptionalSections';
import { Backdrop, Button, Container, H2, Kicker, SectionHead } from './components/ui';

/** Hero visual: a "project console" showing the delivery pipeline and service modules. */
function ProjectConsole() {
  return (
    <div className="relative h-[400px] md:h-[470px]" aria-hidden>
      <div className="absolute inset-0 rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[.07] to-white/[.01] p-5 glow backdrop-blur-sm">
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" /><span className="ml-2">xceltech / project-console</span></span>
          <span className="flex items-center gap-1.5 text-emerald-400"><PingDot colorClass="bg-emerald-400" /> on track</span>
        </div>

        {/* pipeline */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[.04] p-4">
          <div className="font-mono text-[10px] uppercase text-slate-500">delivery pipeline</div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {approach.map((s, i) => (
              <div key={s.title} className="text-center">
                <div className={`mx-auto grid h-8 w-8 place-items-center rounded-full text-[11px] ${i < 2 ? 'bg-d2-indigo text-white' : i === 2 ? 'border-2 border-d2-lilac text-d2-lilac fx-pulse-ring' : 'border border-white/15 text-slate-500'}`}>
                  {i < 2 ? <Check size={14} /> : i + 1}
                </div>
                <div className={`mt-1.5 font-mono text-[10px] ${i <= 2 ? 'text-white' : 'text-slate-500'}`}>{s.title.toLowerCase()}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded bg-white/10">
            <div className="fx-grow-x h-1.5 w-[52%] rounded bg-gradient-to-r from-[#60A5FA] to-[#A78BFA]" />
          </div>
        </div>

        {/* modules */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <div key={s.slug} className="fx-fade-up rounded-xl border border-white/10 bg-white/[.04] p-3" style={delay(900 + i * 120)}>
                <Icon size={16} className="text-d2-lilac" />
                <div className="mt-2 line-clamp-2 font-mono text-[10px] leading-snug text-slate-300">{s.name.toLowerCase()}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 space-y-2 font-mono text-[11px]">
          <div className="flex justify-between rounded-lg bg-white/5 px-3 py-2"><span>✓ requirements understood</span><span className="text-emerald-400">done</span></div>
          <div className="flex justify-between rounded-lg bg-white/5 px-3 py-2"><span>● solution in development</span><span className="text-d2-lilac">now</span></div>
        </div>
      </div>

      <div className="fx-fade-up absolute -bottom-6 -left-6 hidden w-60 rounded-2xl border border-white/10 bg-d2-panel p-4 glow md:block" style={delay(1500)}>
        <div className="font-mono text-[10px] uppercase text-slate-500">our promise</div>
        <div className="mt-1 font-grotesk text-lg font-bold text-white">Quality · Transparency · Support</div>
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <>
      {/* ───────── Split hero ───────── */}
      <section className="relative -mt-24 overflow-hidden pt-24">
        <Backdrop />
        <Container className="relative grid items-center gap-14 pb-24 pt-14 md:pt-20 lg:grid-cols-2">
          <div>
            <span className="fx-fade-up inline-flex items-center gap-2 rounded-full border border-d2-indigo/40 bg-d2-indigo/10 px-3 py-1.5 font-mono text-xs text-d2-lilac">
              <PingDot /> {site.legalName} · your technology partner
            </span>
            <h1 className="mt-6 font-grotesk text-[48px] font-bold leading-[1.02] tracking-tight text-white md:text-[72px]">
              <WordReveal text="Innovate. Transform." start={150} /> <WordBlock at={330}><span className="fx-metal-light">Excel.</span></WordBlock>
            </h1>
            <p className="fx-fade-up mt-6 max-w-lg text-lg" style={delay(650)}>{site.subline}</p>
            <div className="fx-fade-up mt-9 flex flex-wrap gap-3" style={delay(800)}>
              <Button href={link(BASE, '/contact')}>Discuss your project <ArrowRight size={16} /></Button>
              <Button href={site.phoneHref} variant="outline"><Phone size={16} /> {site.phone}</Button>
            </div>
            <ul className="fx-fade-up mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3" style={delay(950)}>
              {missionHighlights.map((m) => (
                <li key={m.title} className="flex items-start gap-2 text-sm">
                  <Check size={15} className="mt-0.5 shrink-0 text-d2-lilac" />
                  <span className="text-slate-300">{m.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="fx-fade-up mx-auto w-full max-w-xl lg:max-w-none" style={delay(400)}><ProjectConsole /></div>
        </Container>
      </section>

      {/* ───────── Values ticker ───────── */}
      <div className="border-y border-white/5 py-6">
        <Marquee duration={34} gap="gap-12">
          {[...coreValues, ...coreValues].map((v, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap font-grotesk text-xl font-bold uppercase text-slate-600">
              {v.title} <span className="text-d2-indigo">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <StatsStrip />

      {/* ───────── Welcome ───────── */}
      <section className="py-20 md:py-28">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHead no="01" kicker="Who we are" title={<>Welcome to <span className="fx-metal-light">Xcel Tech</span></>} />
            <Reveal delay={120}>
              <p className="mt-5 text-lg text-slate-200">{about.paragraphs[0]}</p>
              <p className="mt-4">{about.paragraphs[1]}</p>
              <Link to={link(BASE, '/about')} className="mt-7 inline-flex items-center gap-1 font-semibold text-white transition-all hover:gap-2">More about us <ArrowUpRight size={16} /></Link>
            </Reveal>
          </div>
          <Reveal variant="right">
            <div className="fx-glow-border relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-d2-indigo/20 via-d2-panel to-[#1a0f2e] p-8 md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-d2-violet/30 blur-[90px]" aria-hidden />
              <div className="relative">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-d2-lilac"><Eye size={20} /></span>
                <div className="mt-6"><Kicker>Our vision</Kicker></div>
                <p className="mt-3 font-grotesk text-2xl font-semibold leading-snug text-white">{about.vision}</p>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <Kicker>Our mission</Kicker>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {about.mission.map((m) => (
                      <li key={m} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-d2-lilac" />{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <ChallengesSection />

      {/* ───────── Services bento ───────── */}
      <section className="pb-20 md:pb-28">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead no="02" kicker="Services" title={<>{services.length} services. <span className="fx-metal-light">One team.</span></>} />
            <Reveal><Link to={link(BASE, '/services')} className="text-sm text-white hover:underline">All services →</Link></Reveal>
          </div>
          <div className="mt-12"><ServiceBento /></div>
        </Container>
      </section>

      <CaseStudiesSection />

      {/* ───────── Approach + values ───────── */}
      <section className="relative overflow-hidden border-t border-white/5">
        <div className="fx-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative grid gap-16 py-20 md:grid-cols-2 md:py-28">
          <div>
            <Kicker no="03">Approach</Kicker>
            <H2 className="mt-3">How a project runs</H2>
            <ApproachTimeline />
          </div>
          <div>
            <Kicker no="04">Core values</Kicker>
            <H2 className="mt-3">What we <span className="fx-metal-light">stand for</span></H2>
            <p className="mt-4">The principles behind every project, every team decision and every client relationship.</p>
            <div className="mt-10"><CoreValues cols={2} /></div>
          </div>
        </Container>
      </section>

      <IndustriesSection />
      <TestimonialsSection />
      <CtaPanel />
    </>
  );
}
