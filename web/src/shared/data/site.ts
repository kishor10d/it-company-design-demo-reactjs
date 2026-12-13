/**
 * Company-wide details for Xcel Tech (from "Xcel_Tech_Website_Content.docx").
 * Every page reads from this file.
 */
export const site = {
  name: 'Xcel Tech',
  legalName: 'Xcel Tech India',
  tagline: 'Innovate. Transform. Excel.',
  subline: 'Empowering Businesses Through Technology, Innovation and Excellence.',
  description:
    'Xcel Tech delivers reliable, innovative and technology-driven solutions that help businesses overcome challenges, improve efficiency and achieve their goals.',
  copyrightYear: 2026,
  website: 'www.xceltech.in',
  websiteUrl: 'https://www.xceltech.in',
  email: 'info@xceltech.in',
  careersEmail: 'HR@xceltech.in',
  phone: '+91 96840 18767',
  phoneHref: 'tel:+919684018767',
  /** Not provided yet in the client document. */
  /** Head office. */
  address: '15/2/1, 2nd Floor, Shanti Plaza, Karve Nagar, Pune, Maharashtra, India – 411052' as string,
  addressPlaceholder: 'Office address will be published soon',
  /** Office hours — not provided yet (hidden while empty). */
  hours: '' as string,
  /** Add the client's social profiles here when available (hidden while empty). */
  socials: [] as Array<{ label: string; href: string }>,
} as const;

/* --------------------------------------------------------------------------
   DRAFT / PLACEHOLDER DATA — not supplied by the client.
   Only used by sections that are switched OFF in shared/features.ts.
   Replace with real figures before switching those sections on.
   -------------------------------------------------------------------------- */
export const stats = [
  { value: 0, suffix: '+', label: 'Years in business', short: 'years' },
  { value: 0, suffix: '+', label: 'Projects delivered', short: 'projects' },
  { value: 0, suffix: '+', label: 'Team members', short: 'people' },
  { value: 0, suffix: '+', label: 'Clients served', short: 'clients' },
] as const;

export const clientMix = [
  { value: '—', label: 'Government bodies' },
  { value: '—', label: 'Domestic businesses' },
  { value: '—', label: 'International clients' },
] as const;

export const clientLogos = ['Client A', 'Client B', 'Client C', 'Client D', 'Client E', 'Client F'] as const;

export const testimonials = [
  { quote: 'Client testimonial to be added.', name: 'Client Name', role: 'Role', company: 'Company' },
  { quote: 'Client testimonial to be added.', name: 'Client Name', role: 'Role', company: 'Company' },
  { quote: 'Client testimonial to be added.', name: 'Client Name', role: 'Role', company: 'Company' },
] as const;

export const offices = [
  {
    id: 'hq',
    label: 'Office',
    city: 'Xcel Tech India',
    address: site.address || site.addressPlaceholder,
    phone: site.phone,
    phoneHref: site.phoneHref,
    email: site.email,
    hours: site.hours,
    mapUrl: '',
  },
] as const;
