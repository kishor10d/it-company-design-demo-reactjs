import { Link } from 'react-router';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { getCaseStudy } from '@/shared/data/caseStudies';
import { industries } from '@/shared/data/industries';
import { services, type Service } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { HeroBackdrop, MetalTail } from './components/effects';
import { PreFooterCta } from './components/Footer';
import { Button, Container, SectionHeading, Tag } from './components/ui';

/** Service detail TEMPLATE — every /solutions/[slug] page renders through this. */
export function ServicePage({ service: s }: { service: Service }) {
  const Icon = icons[s.icon];
  const cs = getCaseStudy(s.caseStudySlug);
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-d1-night">
        <HeroBackdrop particles={10} />
        <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <nav className="d1-fade-up text-xs text-white/50" aria-label="Breadcrumb">
              <Link to={BASE} className="hover:text-d1-brand">Home</Link> / <Link to={link(BASE, '/solutions')} className="hover:text-d1-brand">Services</Link> / <span className="text-white/90">{s.name}</span>
            </nav>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-4 py-1.5 text-xs font-semibold text-d1-brand"><Icon size={14} /> {s.name}</span>
            <h1 style={{ ['--d' as string]: '120ms' }} className="d1-fade-up mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-5xl"><MetalTail text={s.heroTitle} light /></h1>
            <p style={{ ['--d' as string]: '260ms' }} className="d1-fade-up mt-5 max-w-2xl text-lg text-white/70">{s.heroIntro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={link(BASE, '/contact#schedule')}>Schedule a free consultation</Button>
              <Button href={site.phoneHref} variant="ghost-light"><Phone size={16} /> Talk with an expert</Button>
            </div>
          </div>
          <div className="d1-lift rounded-2xl border border-neutral-200 bg-white p-7 shadow-xl shadow-neutral-200/60 lg:col-span-2">
            <div className="text-xs font-bold uppercase tracking-[.2em] text-d1-brand">What you get</div>
            <ul className="mt-5 space-y-4">
              {s.understanding.points.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-d1-ink"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-50 text-d1-brand"><Check size={14} /></span>{p}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-100 pt-5">{s.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
        </Container>
      </section>

      {/* Understanding */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Understanding the discipline" title={s.understanding.title} intro={s.understanding.intro} />
          <div data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {s.understanding.cards.map((c, i) => (
              <div key={c.title} className="d1-lift rounded-2xl border border-neutral-200 bg-d1-mist p-7">
                <div className="font-extrabold text-d1-brand">0{i + 1}</div>
                <h3 className="mt-3 text-lg font-bold text-d1-ink">{c.title}</h3>
                <p className="mt-2 text-sm">{c.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Business case */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container>
          <SectionHeading center eyebrow="The business case" title={`Why businesses invest in ${s.name.toLowerCase()}`} />
          <div data-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.benefits.map((b, i) => (
              <div key={b.title} className="d1-lift rounded-2xl border border-neutral-200 bg-white p-7 text-center">
                <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-d1-brand font-bold text-white">{i + 1}</div>
                <h3 className="mt-4 font-bold text-d1-ink">{b.title}</h3>
                <p className="mt-2 text-sm">{b.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Offerings */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="What we build" title="What you can commission — and what each one ships with" />
          <div data-stagger className="mt-12 grid gap-6 md:grid-cols-2">
            {s.offerings.map((o, i) => (
              <div key={o.title} className="d1-lift rounded-2xl border border-neutral-200 p-7 transition hover:border-d1-brand/40 hover:shadow-lg">
                <div className="flex items-start justify-between gap-4">
                  <div><h3 className="text-lg font-bold text-d1-ink">{o.title}</h3><p className="mt-1 text-sm">{o.text}</p></div>
                  <span className="text-sm font-extrabold text-red-200">0{i + 1}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {o.capabilities.map((c) => <span key={c} className="rounded-full bg-d1-tint px-3 py-1 text-xs font-semibold text-d1-brand">{c}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Outcomes */}
      <section className="d1-red-glow bg-d1-ink py-16 md:py-24">
        <Container>
          <SectionHeading light eyebrow="Business outcomes" title="Where you are today, and what changes" />
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
            <div className="grid grid-cols-2 bg-white/5 text-xs font-bold uppercase tracking-[.15em]">
              <div className="p-4 text-neutral-400">Today</div><div className="p-4 text-red-300">With Nexora</div>
            </div>
            {s.outcomes.rows.map((r) => (
              <div key={r.today} className="grid grid-cols-2 border-t border-white/10 text-sm">
                <div className="p-4 text-neutral-400 md:p-5">{r.today}</div>
                <div className="flex gap-2 p-4 text-white md:p-5"><ArrowRight size={16} className="mt-0.5 shrink-0 text-red-300" />{r.after}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">{s.outcomes.tags.map((t) => <span key={t} className="rounded-full bg-d1-brand px-4 py-2 text-sm font-semibold text-white">{t}</span>)}</div>
        </Container>
      </section>

      {/* Industries + process */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Industries" title="The same discipline, shaped to your sector" />
            <div data-stagger className="mt-8 grid grid-cols-2 gap-3">
              {s.industrySlugs.map((slug) => {
                const ind = industries.find((x) => x.slug === slug);
                if (!ind) return null;
                const I = icons[ind.icon];
                return (
                  <Link key={slug} to={link(BASE, '/industries')} className="flex items-center gap-3 rounded-xl border border-neutral-200 p-4 text-sm font-semibold text-d1-ink hover:border-d1-brand/40 hover:bg-d1-tint">
                    <I size={20} className="text-d1-brand" />{ind.name}
                  </Link>
                );
              })}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Our process" title="How the engagement runs" />
            <ol className="mt-8 space-y-0">
              {s.process.map((p, i) => (
                <li key={p.title} className="relative flex gap-5 pb-6 last:pb-0">
                  {i < s.process.length - 1 && <span className="absolute left-[19px] top-10 h-full w-0.5 bg-red-100" aria-hidden />}
                  <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-d1-brand bg-white text-sm font-bold text-d1-brand">{i + 1}</span>
                  <div className="pt-1.5"><h4 className="font-bold text-d1-ink">{p.title}</h4><p className="text-sm">{p.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Why us + tech */}
      <section className="bg-d1-mist py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why Nexora" title="Why teams choose us" />
            <ul data-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.whyUs.map((w) => <li key={w} className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4 text-sm font-semibold text-d1-ink"><Check size={18} className="text-d1-brand" />{w}</li>)}
              {site.certifications.map((c) => <li key={c} className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4 text-sm font-semibold text-d1-ink"><Check size={18} className="text-d1-brand" />{c} certified</li>)}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Technology" title="Mainstream technology you can hire for later" />
            <div className="mt-8 flex flex-wrap gap-3">{s.tech.map((t) => <span key={t} className="rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-d1-ink">{t}</span>)}</div>
          </div>
        </Container>
      </section>

      {/* Proof */}
      {cs && (
        <section className="py-16 md:py-24">
          <Container>
            <SectionHeading eyebrow="Proof of work" title="Work that has already shipped" />
            <div data-stagger className="d1-lift mt-10 grid overflow-hidden rounded-2xl border border-neutral-200 md:grid-cols-5">
              <div className="bg-gradient-to-br from-d1-brand to-[#EF4A4E] p-8 text-white md:col-span-2">
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs">{cs.category} · {cs.industry}</span>
                <div data-stagger className="mt-8 grid grid-cols-3 gap-3 text-center">
                  {cs.metrics.map((m) => <div key={m.label}><div className="text-2xl font-extrabold">{m.value}</div><div className="text-[11px] text-red-100">{m.label}</div></div>)}
                </div>
              </div>
              <div className="p-8 md:col-span-3">
                <h3 className="text-2xl font-bold text-d1-ink">{cs.title}</h3>
                <p className="mt-3"><span className="font-semibold text-d1-ink">Challenge: </span>{cs.challenge}</p>
                <p className="mt-2"><span className="font-semibold text-d1-ink">Solution: </span>{cs.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">{cs.stack.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                <Link to={link(BASE, '/impact')} className="mt-6 inline-block text-sm font-semibold text-d1-brand hover:underline">Read the case study →</Link>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Related */}
      <section className="bg-d1-mist py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between"><SectionHeading eyebrow="Related" title="Other services" /><Link to={link(BASE, '/solutions')} className="text-sm font-semibold text-d1-brand">All services →</Link></div>
          <div data-stagger className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to={link(BASE, `/solutions/${r.slug}`)} className="d1-lift rounded-2xl border border-neutral-200 bg-white p-6 transition hover:shadow-lg">
                <h3 className="font-bold text-d1-ink">{r.name}</h3><p className="mt-1 text-sm">{r.short}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <div className="pt-16 md:pt-24" />
      <PreFooterCta />
    </>
  );
}
