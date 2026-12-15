import { services } from './services';

export type NavItem = { label: string; path: string; description?: string };
export type NavGroup = { label: string; items: NavItem[] };

/** Dropdown menus. Plain links (Home, Contact) are added by the Header. */
export const navGroups: NavGroup[] = [
  {
    label: 'Who We Are',
    items: [
      { label: 'About us', path: '/about', description: 'Our story, vision, mission and values' },
      { label: 'Our team', path: '/team', description: 'The people behind Xcel Tech' },
      { label: 'Life at Xcel Tech', path: '/life', description: 'Our culture, moments and milestones' },
      { label: 'Careers', path: '/careers', description: 'Build your future with us' },
    ],
  },
  {
    label: 'Our Services',
    items: [
      { label: 'All services', path: '/services', description: 'Everything we do, and how we work' },
      ...services.map((s) => ({ label: s.name, path: `/services/${s.slug}`, description: s.short })),
    ],
  },
];

/** Pages that exist in the menu/footer but have no client content yet. */
export const upcomingPages: Record<string, { title: string; summary: string }> = {
  privacy: { title: 'Privacy policy', summary: 'How we collect, use and protect the information you share with us. The full policy will be published soon.' },
  terms: { title: 'Terms & conditions', summary: 'The terms of use for this website will be published soon.' },
};
