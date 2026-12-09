import { Link } from 'react-router';
import { offices, site } from '@/shared/data/site';
import { BASE } from './config';
import { ContactForm } from './components/ContactForm';
import { Container, Label } from './components/ui';

export function ContactPage() {
  return (
    <>
      <Container className="pb-10 pt-14 md:pt-20">
        <Label><Link to={BASE} className="hover:text-d3-rust">Home</Link> / Contact</Label>
        <h1 className="mt-6 font-fraunces text-[54px] leading-[.92] tracking-[-0.03em] md:text-[132px]">
          Let&apos;s talk<br />about your <em className="text-d3-rust">project.</em>
        </h1>
      </Container>

      <Container className="grid gap-14 pb-20 md:grid-cols-12 md:pb-28">
        <div id="schedule" className="scroll-mt-24 md:col-span-8"><ContactForm /></div>
        <aside className="space-y-10 text-sm md:col-span-3 md:col-start-10">
          <div>
            <Label className="opacity-60">Write to us</Label>
            <a href={`mailto:${site.email}`} className="mt-3 block font-fraunces text-2xl hover:text-d3-rust">{site.email}</a>
          </div>
          <div>
            <Label className="opacity-60">Call us</Label>
            <a href={site.phoneHref} className="mt-3 block font-fraunces text-2xl hover:text-d3-rust">{site.phone}</a>
          </div>
          {offices.map((o) => (
            <div key={o.id}>
              <Label className="opacity-60">{o.label}</Label>
              <div className="mt-3 font-fraunces text-2xl">{o.city}</div>
              <p className="mt-1 opacity-80">{o.address}</p>
              <p className="opacity-80">{o.hours}</p>
              <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline decoration-d3-rust underline-offset-4">Directions ↗</a>
            </div>
          ))}
          <div className="border-t border-d3-ink pt-6 opacity-80">Replies within one business day. {site.certifications.join(' · ')}.</div>
        </aside>
      </Container>
    </>
  );
}
