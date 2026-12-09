/**
 * Company-wide content. Replace the placeholder brand ("Nexora") with the
 * client's real details — every design reads from this one file.
 */
export const site = {
  name: 'Nexora',
  legalName: 'Nexora Technologies Pvt. Ltd.',
  tagline: 'Technology consulting & product engineering',
  foundedYear: 2013,
  copyrightYear: 2026,
  description:
    'Nexora is a technology consulting and product engineering partner helping enterprises, founders and public bodies advise, build, automate and sustain the software they run on.',
  email: 'hello@nexora.tech',
  businessEmail: 'business@nexora.tech',
  phone: '+91 90000 00000',
  phoneHref: 'tel:+919000000000',
  certifications: ['ISO 9001:2015', 'CMMI Maturity Level 5'],
  socials: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'X', href: '#' },
  ],
  partnerUrl: '#',
} as const;

export const stats = [
  { value: 13, suffix: '+', label: 'Years in business', short: 'years' },
  { value: 700, suffix: '+', label: 'Projects delivered', short: 'projects shipped' },
  { value: 70, suffix: '+', label: 'Specialists', short: 'specialists' },
  { value: 610, suffix: '+', label: 'Clients served', short: 'clients' },
] as const;

export const clientMix = [
  { value: '50+', label: 'Government bodies' },
  { value: '500+', label: 'Domestic businesses' },
  { value: '60+', label: 'International clients' },
] as const;

export const offices = [
  {
    id: 'pune',
    label: 'Headquarters',
    city: 'Pune',
    address: 'Office No. 000, Placeholder Business Park, Baner Road, Pune 411045',
    phone: '+91 90000 00000',
    phoneHref: 'tel:+919000000000',
    email: 'hello@nexora.tech',
    hours: 'Mon–Fri · 9 am – 7 pm',
    mapUrl: 'https://maps.google.com/?q=Baner+Road+Pune',
  },
  {
    id: 'mumbai',
    label: 'Delivery centre',
    city: 'Mumbai',
    address: 'Floor 0, Placeholder Tower, Andheri East, Mumbai 400069',
    phone: '+91 90000 00001',
    phoneHref: 'tel:+919000000001',
    email: 'hello@nexora.tech',
    hours: 'Mon–Fri · 9 am – 7 pm',
    mapUrl: 'https://maps.google.com/?q=Andheri+East+Mumbai',
  },
] as const;

export const clientLogos = ['ACME', 'Globex', 'Initech', 'Umbrella', 'Stark', 'Wayne', 'Hooli'] as const;

export const testimonials = [
  {
    quote: 'They understood how our plant actually runs before writing a line of code. The new ERP is now the one screen everyone trusts.',
    name: 'Rahul Mehta',
    role: 'COO',
    company: 'Client Co. (Manufacturing)',
  },
  {
    quote: 'Weekly demos, honest status reports and no surprises at go-live. It is the calmest launch we have had.',
    name: 'Priya Nair',
    role: 'Director',
    company: 'Client Co. (Healthcare)',
  },
  {
    quote: 'The AI voice agent answers every call and books meetings overnight. It paid for itself within a quarter.',
    name: 'Amit Joshi',
    role: 'Founder',
    company: 'Client Co. (Real Estate)',
  },
] as const;
