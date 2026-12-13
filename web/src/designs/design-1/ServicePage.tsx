import { ArrowLeft, Check, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { services, type Service } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { BASE } from './config';
import { PreFooterCta } from './components/Footer';
import { ApproachSection, PageHero, ServiceGrid } from './components/blocks';
import { Button, Container, SectionHeading } from './components/ui';
import { Metal, Reveal } from './components/effects';

const promises = ['Solutions based on your individual requirements', 'Practical, scalable and result-oriented', 'Quality, transparency and continuous support'];

export function ServicePage({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.name }]}
        eyebrow={`Service ${service.no}`}
        title={service.name}
        intro={service.text}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={link(BASE, '/contact')}>Discuss your requirement</Button>
          <Button href={site.phoneHref} variant="ghost-light"><Phone size={16} /> {site.phone}</Button>
        </div>
      </PageHero>

      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal variant="left">
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-d1-tint via-white to-red-50">
              <div className="fx-dot-pan pointer-events-none absolute inset-0 opacity-60" aria-hidden />
              <span className="pointer-events-none absolute -bottom-6 -right-2 select-none text-[10rem] font-extrabold leading-none text-d1-brand/10">{service.no}</span>
              <span className="fx-icon relative grid h-28 w-28 place-items-center rounded-3xl bg-d1-brand text-white shadow-2xl shadow-red-600/40"><Icon size={52} strokeWidth={1.6} /></span>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="What you get" title={<>{service.short.replace(/\.$/, '')}, <Metal>done right.</Metal></>} />
            <Reveal delay={120}>
              <p className="mt-5 text-lg">{service.text}</p>
              <ul className="mt-6 space-y-3">
                {promises.map((p) => (
                  <li key={p} className="flex items-center gap-3 font-medium text-d1-ink">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-d1-brand text-white"><Check size={14} strokeWidth={3} /></span>{p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <ApproachSection className="bg-d1-mist py-16 md:py-24" />

      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="More services" title={<>Explore our <Metal>other services</Metal></>} />
            <Reveal><Link to={link(BASE, '/services')} className="inline-flex items-center gap-1 text-sm font-semibold text-d1-brand"><ArrowLeft size={15} /> All services</Link></Reveal>
          </div>
          <div className="mt-12"><ServiceGrid items={others} /></div>
        </Container>
      </section>

      <PreFooterCta />
    </>
  );
}
