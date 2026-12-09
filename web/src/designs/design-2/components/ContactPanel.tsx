import { Mail, MapPin, Phone } from 'lucide-react';
import { offices, site } from '@/shared/data/site';
import { ContactForm } from './ContactForm';
import { Container } from './ui';

/** Gradient panel with the enquiry form — closes the Home and service pages. */
export function ContactPanel({ title = 'Let’s build what your business needs next.' }: { title?: string }) {
  return (
    <section className="pb-20 pt-4">
      <Container>
        <div className="relative grid gap-10 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#1A1F4D] via-[#12132A] to-[#2A0F3A] p-7 glow md:grid-cols-2 md:p-14">
          <div>
            <h2 className="font-grotesk text-4xl font-bold leading-tight text-white md:text-5xl">{title}</h2>
            <p className="mt-4">Tell us the problem. A specialist replies within one business day.</p>
            <div className="mt-8 space-y-3 font-mono text-sm">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white"><Mail size={15} /> {site.email}</a>
              <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone size={15} /> {site.phone}</a>
              <div className="flex items-center gap-2"><MapPin size={15} /> {offices.map((o) => o.city).join(' · ')}</div>
            </div>
          </div>
          <ContactForm compact />
        </div>
      </Container>
    </section>
  );
}
