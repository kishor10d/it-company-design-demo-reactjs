import type { IconKey } from '../icons';

/**
 * Xcel Tech service categories (from the client document).
 * NOTE from the document: "suggested service categories — they must be aligned with
 * Xcel Tech's actual business offerings before publication."
 * Adding an entry here creates /services/<slug> automatically.
 */
export type Service = {
  no: string;
  slug: string;
  name: string;
  icon: IconKey;
  /** One-paragraph description from the client document. */
  text: string;
  /** Short line for cards and menus. */
  short: string;
};

export const services: Service[] = [
  {
    no: '01',
    slug: 'it-consulting-and-technology-solutions',
    name: 'IT Consulting & Technology Solutions',
    icon: 'compass',
    short: 'The right technology for your business objectives.',
    text: 'Helping businesses identify the right technologies, optimize their IT infrastructure, and implement solutions that support their business objectives.',
  },
  {
    no: '02',
    slug: 'website-development',
    name: 'Website Development',
    icon: 'globe',
    short: 'Responsive websites that build credibility.',
    text: 'Designing and developing professional, responsive, and user-friendly websites that strengthen online presence and business credibility.',
  },
  {
    no: '03',
    slug: 'software-development',
    name: 'Software Development',
    icon: 'code',
    short: 'Custom software for your operations.',
    text: 'Developing customized software solutions to simplify business processes, improve productivity, and address specific operational requirements.',
  },
  {
    no: '04',
    slug: 'digital-transformation',
    name: 'Digital Transformation',
    icon: 'workflow',
    short: 'Modern tools and automated workflows.',
    text: 'Helping businesses adopt modern digital technologies, automate workflows, and improve operational efficiency.',
  },
  {
    no: '05',
    slug: 'it-support-and-maintenance',
    name: 'IT Support & Maintenance',
    icon: 'lifebuoy',
    short: 'Ongoing support for smooth operations.',
    text: 'Providing technical assistance, troubleshooting, maintenance, and ongoing support to ensure smooth business operations.',
  },
  {
    no: '06',
    slug: 'customized-business-solutions',
    name: 'Customized Business Solutions',
    icon: 'puzzle',
    short: 'Tailored solutions for unique challenges.',
    text: 'Understanding unique business challenges and delivering tailored technology solutions that align with organizational goals.',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
