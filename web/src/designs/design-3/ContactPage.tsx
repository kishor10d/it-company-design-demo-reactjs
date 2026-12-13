import { contact } from '@/shared/data/content';
import { site } from '@/shared/data/site';
import { Reveal } from '@/shared/motion';
import { PageHero } from './components/blocks';
import { ContactForm } from './components/forms';
import { Container, Em, Label, PillButton, UnderlineLink } from './components/ui';

export function ContactPage() {
  const rows = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'Phone', value: site.phone, href: site.phoneHref },
    { label: 'Website', value: site.website, href: site.websiteUrl },
    { label: 'Head office', value: site.address || site.addressPlaceholder },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        label="Contact us"
        title="Let's connect and grow"
        em="together."
        intro={<><p>{contact.paragraphs[0]}</p><p className="mt-3 font-semibold">{contact.paragraphs[1]}</p></>}
      >
        <PillButton href="#enquiry">Send an enquiry ↓</PillButton>
      </PageHero>

      <section id="enquiry" className="scroll-mt-24 bg-d3-sand py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-12">
          <aside className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Label>{site.legalName}</Label>
              <h2 className="mt-4 font-fraunces text-4xl leading-none md:text-5xl">Tell us about your <Em>requirement.</Em></h2>
              <p className="mt-5 opacity-80">{contact.paragraphs[2]}</p>
              <dl className="mt-8 divide-y divide-d3-ink/20 border-t border-d3-ink">
                {rows.map((r) => (
                  <Reveal key={r.label} className="grid grid-cols-3 gap-4 py-4">
                    <dt><Label className="opacity-60">{r.label}</Label></dt>
                    <dd className="col-span-2 break-words">
                      {r.href ? <UnderlineLink href={r.href}>{r.value}</UnderlineLink> : r.value}
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </aside>
          <div className="min-w-0 md:col-span-7 md:col-start-6"><ContactForm /></div>
        </Container>
      </section>
    </>
  );
}
