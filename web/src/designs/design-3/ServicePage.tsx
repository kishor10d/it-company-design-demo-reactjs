import { services, type Service } from '@/shared/data/services';
import { site } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import { link } from '@/shared/lib/paths';
import { Reveal } from '@/shared/motion';
import { BASE } from './config';
import { ApproachSticky, PageHero, ServiceRows } from './components/blocks';
import { ArtBlock, Container, Em, Label, PillButton } from './components/ui';

const promises = ['Solutions based on your individual requirements', 'Practical, scalable and result-oriented', 'Quality, transparency and continuous support'];

export function ServicePage({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  const idx = services.findIndex((s) => s.slug === service.slug);
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero crumbs={[{ label: 'Services', to: '/services' }, { label: service.name }]} label={`Service — ${service.no}`} title={service.name} intro={service.text}>
        <PillButton href={link(BASE, '/contact')}>Discuss your requirement →</PillButton>
        <PillButton href={site.phoneHref} dark={false}>{site.phone}</PillButton>
      </PageHero>

      <Container>
        <div className="relative">
          <ArtBlock variant={idx} className="h-56 md:h-[420px]" />
          <span className="absolute bottom-6 right-6 grid h-20 w-20 place-items-center rounded-full bg-d3-cream text-d3-rust md:h-28 md:w-28" aria-hidden>
            <Icon size={40} strokeWidth={1.4} />
          </span>
        </div>
      </Container>

      <Container className="grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <Label>What you get</Label>
          <Reveal>
            <h2 className="mt-4 font-fraunces text-4xl leading-[1.02] md:text-6xl">
              {service.short.replace(/\.$/, '')}, <Em>done right.</Em>
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal><p className="text-lg leading-relaxed">{service.text}</p></Reveal>
          <ul className="mt-8 divide-y divide-d3-ink/20 border-t border-d3-ink">
            {promises.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 80} className="flex items-center gap-4 py-4">
                <span className="text-d3-rust">✺</span> {p}
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>

      <section className="bg-d3-sand">
        <ApproachSticky title={<>How we <Em>deliver it.</Em></>} />
      </section>

      <Container className="py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-d3-ink pb-6">
          <h2 className="font-fraunces text-4xl md:text-6xl">More services</h2>
          <PillButton href={link(BASE, '/services')} dark={false} className="shrink-0 px-5 py-2.5 text-sm">All services</PillButton>
        </div>
        <ServiceRows items={others} />
      </Container>
    </>
  );
}
