import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { contact } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { ContactForm } from './components/ContactForm';
import { PageHero } from './components/blocks';
import { Button, Container, SectionHeading } from './components/ui';
import { Reveal } from './components/effects';

export function ContactPage() {
  const rows = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
    { icon: Globe, label: 'Website', value: site.website, href: site.websiteUrl },
    { icon: MapPin, label: 'Head office', value: site.address || site.addressPlaceholder },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Contact us"
        title="Let's connect and"
        metal="grow together."
        intro={<><p>{contact.paragraphs[0]}</p><p className="mt-3 text-white">{contact.paragraphs[1]}</p></>}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#enquiry">Send an enquiry</Button>
          <Button href={site.phoneHref} variant="ghost-light"><Phone size={16} /> {site.phone}</Button>
        </div>
      </PageHero>

      <section id="enquiry" className="scroll-mt-24 py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <SectionHeading eyebrow="Business enquiry" title="Tell us about your requirement" intro={contact.paragraphs[2]} />
            <div className="mt-8"><ContactForm /></div>
          </div>
          <aside className="space-y-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl bg-d1-ink p-7 text-neutral-300">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-d1-brand/40 blur-[80px]" aria-hidden />
                <div className="relative">
                  <div className="text-xs font-bold uppercase tracking-[.2em] text-red-300">Contact information</div>
                  <div className="mt-2 text-xl font-bold text-white">{site.legalName}</div>
                  <ul className="mt-6 space-y-5">
                    {rows.map(({ icon: Icon, label, value, href }) => (
                      <li key={label} className="flex gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-d1-brand text-white"><Icon size={18} /></span>
                        <span className="min-w-0">
                          <span className="block text-xs uppercase tracking-wider text-neutral-500">{label}</span>
                          {href ? (
                            <a href={href} className="break-words font-semibold text-white hover:text-red-300" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{value}</a>
                          ) : (
                            <span className="font-semibold text-white">{value}</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="fx-glow-border rounded-2xl border border-neutral-200 p-7">
                <div className="text-lg font-bold text-d1-ink">Have a requirement?</div>
                <p className="mt-2 text-sm">{contact.cta.replace(/^Have a requirement\?\s*/, '')}</p>
              </div>
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
