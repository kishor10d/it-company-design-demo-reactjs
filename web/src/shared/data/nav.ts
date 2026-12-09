import { menuServiceSlugs, services } from './services';
import { caseStudies } from './caseStudies';

export type NavItem = { label: string; path: string; description?: string; sub?: boolean };
export type NavGroup = { label: string; items: NavItem[] };

const menuServices = menuServiceSlugs.map((slug) => services.find((s) => s.slug === slug)!);

/**
 * Paths are relative to the design root (e.g. "/solutions" → "/design-1/solutions").
 * `sub: true` marks the 1–2 sample sub-pages shown inside each menu.
 */
export const navGroups: NavGroup[] = [
  {
    label: 'Who We Are',
    items: [
      { label: 'About us', path: '/about', description: 'Our story, values and certifications' },
      { label: 'Our team', path: '/team', description: 'The people behind every build' },
      { label: 'Life at Nexora', path: '/life', description: 'Culture, events and milestones' },
      { label: 'Careers', path: '/careers', description: 'Open roles and growth paths' },
    ],
  },
  {
    label: 'Services',
    items: [
      { label: 'All services', path: '/solutions', description: 'Everything we do, by stage' },
      ...menuServices.map((s) => ({ label: s.name, path: `/solutions/${s.slug}`, sub: true })),
      { label: 'Industries', path: '/industries', description: 'Ten sectors we know well' },
      { label: 'AI & Innovation', path: '/innovation', description: 'Applied AI and R&D' },
    ],
  },
  {
    label: 'Our Work',
    items: [
      { label: 'How we deliver', path: '/how-we-deliver', description: 'What happens after you say yes' },
      { label: 'Case studies', path: '/impact', description: 'Outcomes from shipped projects' },
      ...caseStudies.slice(0, 1).map((c) => ({ label: c.shortTitle, path: '/impact', sub: true })),
      { label: 'Blog', path: '/blog', description: 'Engineering and business insights' },
    ],
  },
];

/** Main pages not yet designed — rendered by each design's "coming soon" template. */
export const upcomingPages: Record<string, { title: string; summary: string }> = {
  about: { title: 'About us', summary: 'Company story, milestones, vision, values, certifications and clients.' },
  team: { title: 'Our team', summary: 'Founders, leadership team and a look inside the studio.' },
  life: { title: 'Life at Nexora', summary: 'Culture, events gallery and open roles.' },
  careers: { title: 'Careers', summary: 'Values, growth path, open roles and job detail template.' },
  industries: { title: 'Industries', summary: 'Ten sectors, each with an industry detail template.' },
  innovation: { title: 'AI & Innovation', summary: 'Applied AI, automation and data intelligence.' },
  'how-we-deliver': { title: 'How we deliver', summary: 'Engagement model, delivery centres and infrastructure.' },
  impact: { title: 'Case studies', summary: 'Case study index and the case study detail template.' },
  blog: { title: 'Blog', summary: 'Filterable article list and the blog post template.' },
  privacy: { title: 'Privacy policy', summary: 'How enquiry data, cookies and analytics are handled.' },
  terms: { title: 'Terms & conditions', summary: 'Website terms of use.' },
};
