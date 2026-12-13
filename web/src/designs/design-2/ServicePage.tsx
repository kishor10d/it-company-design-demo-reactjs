import { Check, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { services, type Service } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { FlowLines, Reveal } from '@/shared/motion';
import { BASE } from './config';
import { ApproachRow, PageHero, ServiceBento } from './components/blocks';
import { CtaPanel } from './components/Footer';
import { Button, Container, SectionHead } from './components/ui';

const promises = ['Solutions based on your individual requirements', 'Practical, scalable and result-oriented', 'Quality, transparency and continuous support'];

export function ServicePage({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <PageHero crumbs={[{ label: 'Services', to: '/services' }, { label: service.name }]} kicker={`Service ${service.no}`} title={service.name} intro={service.text}>
        <div className="flex flex-wrap gap-3">
          <Button href={link(BASE, '/contact')}>Discuss your requirement</Button>
          <Button href={site.phoneHref} variant="outline"><Phone size={16} /> {site.phone}</Button>
        </div>
      </PageHero>

      <section className="pb-16 md:pb-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <Reveal variant="left">
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-d2-indigo/25 via-d2-panel to-[#1a0f2e] glow">
              <FlowLines />
              <span className="pointer-events-none absolute -bottom-6 right-4 select-none font-grotesk text-[9rem] font-bold leading-none text-white/[.05]">{service.no}</span>
              <span className="fx-icon fx-pulse-ring relative grid h-28 w-28 place-items-center rounded-[28px] bg-gradient-to-br from-d2-indigo to-d2-violet text-white"><Icon size={52} strokeWidth={1.6} /></span>
            </div>
          </Reveal>
          <div>
            <SectionHead kicker="What you get" title={<>{service.short.replace(/\.$/, '')}, <span className="fx-metal-light">done right.</span></>} />
            <Reveal delay={120}>
              <p className="mt-5 text-lg">{service.text}</p>
              <ul className="mt-6 space-y-3">
                {promises.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-slate-200">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-d2-indigo/20 text-d2-lilac"><Check size={14} strokeWidth={3} /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-y border-white/5 py-16 md:py-24">
        <div className="fx-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative">
          <SectionHead kicker="Our approach" title="How we deliver it" />
          <ApproachRow />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead kicker="More services" title="Explore our other services" />
            <Reveal><Link to={link(BASE, '/services')} className="text-sm text-white hover:underline">All services →</Link></Reveal>
          </div>
          <div className="mt-12"><ServiceBento items={others} /></div>
        </Container>
      </section>

      <CtaPanel />
    </>
  );
}
