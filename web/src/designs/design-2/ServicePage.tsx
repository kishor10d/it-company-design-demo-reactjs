import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getCaseStudy } from '@/shared/data/caseStudies';
import { industries } from '@/shared/data/industries';
import { services, type Service } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { ContactPanel } from './components/ContactPanel';
import { Backdrop, Button, Chip, Container, H2, Kicker } from './components/ui';

/** Service detail TEMPLATE — every /solutions/[slug] page renders through this. */
export function ServicePage({ service: s }: { service: Service }) {
  const Icon = icons[s.icon];
  const cs = getCaseStudy(s.caseStudySlug);
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative -mt-24 overflow-hidden pt-24">
        <Backdrop />
        <Container className="relative grid items-end gap-10 pb-16 pt-14 md:grid-cols-5 md:pt-20">
          <div className="md:col-span-3">
            <div className="font-mono text-xs text-slate-500">
              <Link to={BASE} className="hover:text-white">~</Link> / <Link to={link(BASE, '/solutions')} className="hover:text-white">services</Link> / {s.slug}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-d2-indigo/40 bg-d2-indigo/10 px-3 py-1.5 font-mono text-xs text-d2-lilac"><Icon size={14} /> {s.name}</div>
            <h1 className="mt-5 font-grotesk text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">{s.heroTitle}</h1>
            <p className="mt-5 max-w-xl text-lg">{s.heroIntro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={link(BASE, '/contact')}>Book a free consultation</Button>
              <Button href={site.phoneHref} variant="outline">Talk to an engineer</Button>
            </div>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/[.04] p-6 glow md:col-span-2">
            <div className="font-mono text-[11px] uppercase text-d2-lilac">outcomes</div>
            <ul className="mt-4 space-y-3">
              {s.outcomes.tags.map((t) => <li key={t} className="flex items-center gap-3 text-white"><span className="grid h-6 w-6 place-items-center rounded-full bg-d2-indigo/25 text-d2-lilac"><Check size={13} /></span>{t}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5">{s.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
          </div>
        </Container>
      </section>

      {/* Understanding — bento */}
      <section className="py-20">
        <Container>
          <Kicker no="01">The discipline</Kicker>
          <H2 className="mt-3">{s.understanding.title}</H2>
          <p className="mt-4 max-w-2xl">{s.understanding.intro}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {s.understanding.cards.map((c, i) => (
              <div key={c.title} className={`rounded-[24px] border border-white/10 p-7 ${i === 0 ? 'bg-gradient-to-br from-d2-indigo/25 to-transparent' : 'bg-white/[.03]'}`}>
                <div className="font-mono text-xs text-d2-lilac">0{i + 1}</div>
                <h3 className="mt-3 font-grotesk text-xl font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm">{c.text}</p>
              </div>
            ))}
          </div>
          <ul className="mt-4 grid gap-4 md:grid-cols-4">
            {s.understanding.points.map((p) => <li key={p} className="rounded-2xl border border-white/10 bg-white/[.02] p-5 text-sm text-slate-200">{p}</li>)}
          </ul>
        </Container>
      </section>

      {/* Benefits */}
      <section className="border-y border-white/5 bg-white/[.015] py-20">
        <Container>
          <Kicker no="02">Business case</Kicker>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 md:grid-cols-4">
            {s.benefits.map((b) => (
              <div key={b.title} className="bg-d2-bg p-7">
                <h3 className="font-grotesk text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 text-sm">{b.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Offerings */}
      <section className="py-20">
        <Container>
          <Kicker no="03">What we build</Kicker>
          <H2 className="mt-3">What you can commission.</H2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {s.offerings.map((o) => (
              <div key={o.title} className="rounded-[24px] border border-white/10 bg-white/[.03] p-7 transition hover:border-d2-indigo/40">
                <h3 className="font-grotesk text-xl font-bold text-white">{o.title}</h3>
                <p className="mt-1 text-sm">{o.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">{o.capabilities.map((c) => <Chip key={c}>{c}</Chip>)}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Before / after */}
      <section className="pb-20">
        <Container>
          <Kicker no="04">Before → after</Kicker>
          <div className="mt-8 space-y-3">
            {s.outcomes.rows.map((r) => (
              <div key={r.today} className="grid items-center gap-3 rounded-2xl border border-white/10 bg-white/[.02] p-5 md:grid-cols-[1fr_auto_1fr]">
                <span className="text-slate-500 line-through decoration-slate-600">{r.today}</span>
                <ArrowRight size={18} className="hidden text-d2-lilac md:block" />
                <span className="text-white">{r.after}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process + industries + tech */}
      <section className="border-t border-white/5 py-20">
        <Container className="grid gap-16 md:grid-cols-2">
          <div>
            <Kicker no="05">Process</Kicker>
            <ol className="relative mt-8 pl-10">
              <span className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-gradient-to-b from-d2-indigo via-d2-violet to-white/5" aria-hidden />
              {s.process.map((p, i) => (
                <li key={p.title} className="relative pb-6 last:pb-0">
                  <span className="absolute -left-10 top-0 grid h-6 w-6 place-items-center rounded-full bg-d2-indigo font-mono text-[10px] text-white">{i + 1}</span>
                  <h4 className="font-grotesk text-lg font-semibold text-white">{p.title}</h4>
                  <p className="text-sm">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-12">
            <div>
              <Kicker no="06">Industries</Kicker>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.industrySlugs.map((slug) => {
                  const ind = industries.find((x) => x.slug === slug);
                  return ind ? <Link key={slug} to={link(BASE, '/industries')} className="rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-sm text-slate-200 hover:border-white/25">{ind.name}</Link> : null;
                })}
              </div>
            </div>
            <div>
              <Kicker no="07">Stack</Kicker>
              <div className="mt-6 flex flex-wrap gap-2">{s.tech.map((t) => <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-white">{t}</span>)}</div>
            </div>
            <div>
              <Kicker no="08">Why us</Kicker>
              <ul className="mt-6 grid grid-cols-2 gap-2">
                {s.whyUs.map((w) => <li key={w} className="flex items-center gap-2 text-sm text-slate-200"><Check size={15} className="text-d2-lilac" />{w}</li>)}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Proof */}
      {cs && (
        <section className="pb-20">
          <Container>
            <Link to={link(BASE, '/impact')} className="group block rounded-[28px] border border-white/10 bg-gradient-to-br from-[#14173A] to-[#0B0C16] p-8 glow md:p-12">
              <Kicker>proof of work · {cs.industry}</Kicker>
              <div className="mt-4 grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2">
                  <h3 className="font-grotesk text-3xl font-bold text-white">{cs.title}</h3>
                  <p className="mt-3">{cs.challenge}</p>
                  <p className="mt-2 text-white">{cs.summary}</p>
                </div>
                <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
                  {cs.metrics.map((m) => <div key={m.label} className="rounded-xl border border-white/10 bg-white/[.03] p-3"><div className="font-grotesk text-xl font-bold text-white">{m.value}</div><div className="font-mono text-[10px] uppercase">{m.label}</div></div>)}
                </div>
              </div>
              <div className="mt-6 inline-flex items-center gap-1 font-semibold text-white">Read the case study <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div>
            </Link>
          </Container>
        </section>
      )}

      {/* Related */}
      <section className="pb-16">
        <Container>
          <Kicker>related services</Kicker>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to={link(BASE, `/solutions/${r.slug}`)} className="rounded-2xl border border-white/10 bg-white/[.03] p-5 hover:border-d2-indigo/40">
                <div className="font-grotesk font-semibold text-white">{r.name}</div><div className="mt-1 text-sm">{r.short}</div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactPanel title={`Let’s talk about ${s.name.toLowerCase()}.`} />
    </>
  );
}
