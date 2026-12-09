import { Link } from 'react-router';
import { getCaseStudy } from '@/shared/data/caseStudies';
import { industries } from '@/shared/data/industries';
import { services, type Service } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { ArtBlock, Container, Label, UnderlineLink } from './components/ui';

const roman = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'];

/** Service detail TEMPLATE — every /solutions/[slug] page renders through this. */
export function ServicePage({ service: s }: { service: Service }) {
  const cs = getCaseStudy(s.caseStudySlug);
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];

  return (
    <>
      {/* Hero */}
      <Container className="pb-12 pt-14 md:pt-20">
        <Label>
          <Link to={BASE} className="hover:text-d3-rust">Home</Link> / <Link to={link(BASE, '/solutions')} className="hover:text-d3-rust">Services</Link> / {s.name}
        </Label>
        <h1 className="mt-6 max-w-6xl font-fraunces text-5xl leading-[.95] tracking-[-0.03em] md:text-[96px]">{s.heroTitle}</h1>
        <div className="mt-12 grid gap-8 border-t border-d3-ink/15 pt-8 md:grid-cols-12">
          <p className="text-lg leading-relaxed md:col-span-6">{s.heroIntro}</p>
          <div className="text-sm md:col-span-3 md:col-start-9">
            <Label className="opacity-60">Discipline</Label>
            <div className="mt-1">{s.name}</div>
            <div className="opacity-70">{s.tags.join(' · ')}</div>
          </div>
          <div className="text-sm md:col-span-1"><UnderlineLink href={link(BASE, '/contact')}>Enquire →</UnderlineLink></div>
        </div>
      </Container>

      <Container><ArtBlock variant={idx} label={`${s.name} — visual`} className="h-56 md:h-[440px]" /></Container>

      {/* Understanding */}
      <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <Label>The discipline</Label>
          <h2 className="mt-4 font-fraunces text-4xl leading-tight md:text-6xl">{s.understanding.title}</h2>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="font-fraunces text-2xl leading-snug md:text-3xl">{s.understanding.intro}</p>
          <ul className="mt-8 divide-y divide-d3-ink/20 border-t border-d3-ink">
            {s.understanding.points.map((p, i) => <li key={p} className="flex gap-5 py-4"><span className="font-fraunces italic text-d3-rust">{roman[i]}.</span>{p}</li>)}
          </ul>
        </div>
      </Container>

      {/* Cards */}
      <section className="bg-d3-sand py-20">
        <Container className="grid gap-px bg-d3-ink/20 md:grid-cols-3">
          {s.understanding.cards.map((c) => (
            <div key={c.title} className="bg-d3-sand p-8 md:p-10">
              <h3 className="font-fraunces text-3xl">{c.title}</h3>
              <p className="mt-3 opacity-80">{c.text}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Offerings list */}
      <Container className="py-20 md:py-28">
        <div className="flex items-end justify-between border-b border-d3-ink pb-6"><h2 className="font-fraunces text-4xl md:text-6xl">What you can commission</h2></div>
        {s.offerings.map((o, i) => (
          <div key={o.title} className="grid gap-4 border-b border-d3-ink/20 py-8 md:grid-cols-12">
            <span className="text-sm opacity-60 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
            <div className="md:col-span-5"><h3 className="font-fraunces text-3xl">{o.title}</h3><p className="mt-1 opacity-80">{o.text}</p></div>
            <div className="flex flex-wrap content-start gap-2 md:col-span-6">{o.capabilities.map((c) => <span key={c} className="rounded-full border border-d3-ink/30 px-4 py-1.5 text-sm">{c}</span>)}</div>
          </div>
        ))}
      </Container>

      {/* Before / after */}
      <section className="bg-d3-ink py-20 text-d3-cream md:py-28">
        <Container>
          <Label className="opacity-60">Before & after</Label>
          <h2 className="mt-4 font-fraunces text-4xl md:text-6xl">What <em className="text-d3-rust">changes.</em></h2>
          <div className="mt-12 grid gap-px bg-d3-cream/15 md:grid-cols-2">
            {s.outcomes.rows.map((r) => (
              <div key={r.today} className="bg-d3-ink p-8">
                <p className="text-sm line-through opacity-50">{r.today}</p>
                <p className="mt-3 font-fraunces text-2xl">{r.after}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 font-fraunces text-2xl italic text-d3-rust md:text-3xl">{s.outcomes.tags.join(' · ')}</p>
        </Container>
      </section>

      {/* Process (sticky) */}
      <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4"><div className="md:sticky md:top-28"><Label>Process</Label><h2 className="mt-4 font-fraunces text-4xl leading-none md:text-6xl">How the work <em className="text-d3-rust">runs.</em></h2></div></div>
        <ol className="divide-y divide-d3-ink/20 border-t border-d3-ink md:col-span-7 md:col-start-6">
          {s.process.map((p, i) => (
            <li key={p.title} className="grid grid-cols-6 gap-4 py-6">
              <span className="font-fraunces text-3xl text-d3-rust">{roman[i]}.</span>
              <div className="col-span-5"><h3 className="text-xl font-semibold">{p.title}</h3><p className="mt-1 text-sm opacity-80">{p.text}</p></div>
            </li>
          ))}
        </ol>
      </Container>

      {/* Benefits + why us + tech */}
      <section className="border-y border-d3-ink">
        <Container className="grid gap-12 py-16 md:grid-cols-3">
          <div><Label>Why invest</Label><ul className="mt-5 space-y-3">{s.benefits.map((b) => <li key={b.title}><div className="font-fraunces text-xl">{b.title}</div><div className="text-sm opacity-70">{b.text}</div></li>)}</ul></div>
          <div><Label>Why us</Label><ul className="mt-5 space-y-2">{[...s.whyUs, ...site.certifications].map((w) => <li key={w} className="font-fraunces text-xl">— {w}</li>)}</ul></div>
          <div>
            <Label>Industries</Label>
            <p className="mt-5 font-fraunces text-xl leading-relaxed">{s.industrySlugs.map((slug) => industries.find((x) => x.slug === slug)?.name).filter(Boolean).join(' / ')}</p>
            <Label className="mt-8">Stack</Label>
            <p className="mt-3 text-sm leading-relaxed">{s.tech.join(' · ')}</p>
          </div>
        </Container>
      </section>

      {/* Proof */}
      {cs && (
        <section className="bg-d3-sand py-20 md:py-28">
          <Container className="grid items-center gap-8 md:grid-cols-12">
            <ArtBlock variant={1} className="h-64 md:col-span-7 md:h-[420px]" />
            <div className="md:col-span-5">
              <Label>Proof — {cs.industry}</Label>
              <h3 className="mt-4 font-fraunces text-3xl leading-tight md:text-5xl">{cs.title}</h3>
              <p className="mt-5">{cs.challenge}</p>
              <div className="mt-6"><UnderlineLink href={link(BASE, '/impact')}>Read the story</UnderlineLink></div>
            </div>
          </Container>
        </section>
      )}

      {/* Next service */}
      <Link to={link(BASE, `/solutions/${next.slug}`)} className="group block border-b border-d3-ink">
        <Container className="flex items-center justify-between py-14">
          <div><Label className="opacity-60">Next service</Label><div className="mt-2 font-fraunces text-4xl transition group-hover:italic group-hover:text-d3-rust md:text-6xl">{next.name}</div></div>
          <span className="text-4xl transition group-hover:translate-x-2 group-hover:text-d3-rust">→</span>
        </Container>
      </Link>
    </>
  );
}
