import { Link } from 'react-router';
import { about, approach, missionHighlights } from '@/shared/data/content';
import { services } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { link } from '@/shared/lib/paths';
import { delay, FlowLines, Marquee, Reveal, WordBlock, WordReveal } from '@/shared/motion';
import { BASE } from './config';
import { ApproachSticky, ServiceRows, ValuesLine } from './components/blocks';
import { CaseStudiesSection, ChallengesSection, IndustriesSection, StatsSentence, TestimonialSection } from './components/OptionalSections';
import { ArtBlock, Container, Em, Label, PillButton, UnderlineLink } from './components/ui';

export function HomePage() {
  return (
    <>
      {/* ───────── Oversized hero ───────── */}
      <Container className="pb-12 pt-14 md:pt-20">
        <div className="fx-fade-up"><Label>{site.legalName} — your technology partner</Label></div>
        <h1 className="mt-6 font-fraunces text-[min(16.5vw,64px)] leading-[.92] tracking-[-0.03em] sm:text-[min(16vw,150px)]">
          <WordReveal text="Innovate." start={120} />
          <br />
          <WordReveal text="Transform." start={260} />
          <br />
          <WordBlock at={420}><Em>Excel.</Em></WordBlock>
        </h1>
        <div className="fx-fade-up mt-12 grid gap-8 border-t border-d3-ink/15 pt-8 md:grid-cols-12" style={delay(700)}>
          <p className="text-lg leading-relaxed md:col-span-5">{site.subline}</p>
          <ul className="space-y-1 text-sm md:col-span-3 md:col-start-8">
            <li><Label className="mb-2 opacity-60">We promise</Label></li>
            {missionHighlights.map((m) => <li key={m.title}>{m.title}</li>)}
          </ul>
          <div className="text-sm md:col-span-2"><UnderlineLink href={link(BASE, '/contact')}>Discuss your project →</UnderlineLink></div>
        </div>
      </Container>

      <Container><ArtBlock variant={0} label="Studio photography — the Xcel Tech team" className="h-64 md:h-[520px]" /></Container>

      {/* ───────── Ticker ───────── */}
      <div className="mt-16 border-y border-d3-ink py-5">
        <Marquee duration={36} gap="gap-6">
          {[...approach, ...approach].map((s, k) => (
            <span key={k} className="flex items-center gap-6 whitespace-nowrap font-fraunces text-3xl italic md:text-5xl">
              {s.title} <span className="not-italic text-d3-rust">✺</span>
            </span>
          ))}
        </Marquee>
      </div>

      <StatsSentence />

      {/* ───────── Welcome statement ───────── */}
      <Container className="py-20 md:py-28">
        <Label>Welcome to Xcel Tech</Label>
        <Reveal>
          <p className="mt-6 max-w-6xl font-fraunces text-3xl leading-[1.15] tracking-tight md:text-[56px]">
            At Xcel Tech, we believe technology is more than just a tool — it is an <Em>opportunity</Em> to innovate, grow, and transform businesses.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="text-lg leading-relaxed opacity-80 md:col-span-5">{about.paragraphs[1]}</p>
          <div className="md:col-span-3 md:col-start-8"><UnderlineLink href={link(BASE, '/about')}>More about us →</UnderlineLink></div>
        </Reveal>
      </Container>

      <ChallengesSection />

      {/* ───────── Services list ───────── */}
      <Container className="pb-20 md:pb-28">
        <div className="flex items-end justify-between border-b border-d3-ink pb-6">
          <h2 className="font-fraunces text-4xl md:text-6xl">Services</h2>
          <Link to={link(BASE, '/services')} className="fx-underline text-sm hover:text-d3-rust">({String(services.length).padStart(2, '0')}) — view all →</Link>
        </div>
        <ServiceRows />
      </Container>

      <CaseStudiesSection />

      {/* ───────── Vision (dark) ───────── */}
      <section className="relative overflow-hidden bg-d3-ink py-20 text-d3-cream md:py-32">
        <div className="absolute inset-0 opacity-50"><FlowLines /></div>
        <Reveal as="figure" className="relative mx-auto max-w-[1100px] px-5 text-center md:px-10">
          <Label className="opacity-70">Our vision</Label>
          <div className="mt-4 font-fraunces text-8xl leading-none text-d3-rust">“</div>
          <blockquote className="font-fraunces text-3xl leading-[1.2] md:text-5xl">{about.vision}</blockquote>
          <figcaption className="fx-text-shine mt-8 text-sm uppercase tracking-[.3em]">{site.tagline}</figcaption>
        </Reveal>
      </section>

      <ApproachSticky title={<>What happens after you say <Em>yes.</Em></>} />

      {/* ───────── Core values ───────── */}
      <Container className="border-t border-d3-ink/15 py-20 md:py-28">
        <Label>Our core values</Label>
        <Reveal><ValuesLine className="mt-6" /></Reveal>
        <div className="mt-10 flex flex-wrap gap-3">
          <PillButton href={link(BASE, '/about')}>Who we are →</PillButton>
          <PillButton href={link(BASE, '/careers')} dark={false}>Join the team</PillButton>
        </div>
      </Container>

      <TestimonialSection />
      <IndustriesSection />
    </>
  );
}
