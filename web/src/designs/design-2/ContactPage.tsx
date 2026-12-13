import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { contact } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { FlowLines, Reveal } from '@/shared/motion';
import { PageHero } from './components/blocks';
import { ContactForm } from './components/forms';
import { Button, Container, Kicker, SectionHead } from './components/ui';

export function ContactPage() {
  const rows = [
    { icon: Mail, label: 'email', value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: 'phone', value: site.phone, href: site.phoneHref },
    { icon: Globe, label: 'website', value: site.website, href: site.websiteUrl },
    { icon: MapPin, label: 'head office', value: site.address || site.addressPlaceholder },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        kicker="Contact us"
        title="Let's connect and"
        metal="grow together."
        intro={<><p>{contact.paragraphs[0]}</p><p className="mt-3 text-white">{contact.paragraphs[1]}</p></>}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#enquiry">Send an enquiry</Button>
          <Button href={site.phoneHref} variant="outline"><Phone size={16} /> {site.phone}</Button>
        </div>
      </PageHero>

      <section id="enquiry" className="scroll-mt-28 pb-20 md:pb-28">
        <Container className="grid gap-10 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <SectionHead kicker="Business enquiry" title="Tell us about your requirement" intro={contact.paragraphs[2]} />
            <div className="mt-8"><ContactForm /></div>
          </div>
          <aside className="space-y-4">
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1A1F4D] via-[#12132A] to-[#2A0F3A] p-7 glow">
                <FlowLines />
                <div className="relative">
                  <Kicker>Contact information</Kicker>
                  <div className="mt-2 font-grotesk text-xl font-bold text-white">{site.legalName}</div>
                  <ul className="mt-6 space-y-5">
                    {rows.map(({ icon: Icon, label, value, href }) => (
                      <li key={label} className="flex gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-d2-lilac"><Icon size={18} /></span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[11px] text-slate-500">{label}</span>
                          {href ? (
                            <a href={href} className="break-words font-semibold text-white hover:text-d2-lilac" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{value}</a>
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
              <div className="fx-glow-border rounded-[24px] border border-white/10 bg-white/[.03] p-6">
                <div className="font-grotesk text-lg font-bold text-white">Have a requirement?</div>
                <p className="mt-2 text-sm">{contact.cta.replace(/^Have a requirement\?\s*/, '')}</p>
              </div>
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
