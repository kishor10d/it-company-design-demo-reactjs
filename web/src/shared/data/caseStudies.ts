export type CaseStudy = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  industry: string;
  summary: string;
  challenge: string;
  modules: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'smart-manufacturing-erp',
    title: 'One operating system for the entire manufacturing operation',
    shortTitle: 'One OS for the whole plant',
    category: 'Enterprise Software',
    industry: 'Manufacturing',
    summary: 'A real-time ERP connecting purchasing, stores, quality, production and finance on a single platform.',
    challenge: 'Requisitions on paper, stock in spreadsheets and supplier payments delayed by manual checks.',
    modules: ['Production', 'Purchasing', 'Stores', 'Quality', 'Finance', 'Leadership'],
    stack: ['MERN', 'RBAC', 'Workflow engine'],
    metrics: [
      { value: '6', label: 'Departments connected' },
      { value: '1', label: 'Source of truth' },
      { value: '24/7', label: 'Live visibility' },
    ],
  },
  {
    slug: 'ai-voice-automation-platform',
    title: 'A voice workforce that never misses a customer call',
    shortTitle: 'A voice agent that never sleeps',
    category: 'AI & Automation',
    industry: 'Professional Services',
    summary: 'An AI voice agent that answers every call, qualifies the lead and books the meeting — day or night.',
    challenge: 'Missed calls after hours were going straight to competitors; hiring could not cover peaks.',
    modules: ['Voice agent', 'Lead qualification', 'Calendar booking', 'Control dashboard'],
    stack: ['Node.js', 'Conversational AI', 'Telephony'],
    metrics: [
      { value: '100%', label: 'Calls answered' },
      { value: '24/7', label: 'Availability' },
      { value: '0', label: 'Extra headcount' },
    ],
  },
  {
    slug: 'multi-vendor-b2b2c-marketplace',
    title: 'An aggregator marketplace for a fragmented, high-value trade',
    shortTitle: 'B2B2C aggregator platform',
    category: 'Platform & Commerce',
    industry: 'Retail & E-commerce',
    summary: 'Buyer and seller apps plus an operator console that verifies sellers and curates listings.',
    challenge: 'An offline, trust-poor market where buyers could not find genuine stock and sellers could not reach buyers.',
    modules: ['Buyer app', 'Seller app', 'Operator console', 'Subscriptions'],
    stack: ['React Native', 'MERN', 'CDN'],
    metrics: [
      { value: '3', label: 'Connected surfaces' },
      { value: 'OTP', label: 'Verified onboarding' },
      { value: 'SaaS', label: 'Recurring revenue' },
    ],
  },
  {
    slug: 'proptech-property-portal',
    title: 'A lead-generation engine for real estate',
    shortTitle: 'Real-estate lead engine',
    category: 'PropTech Platform',
    industry: 'Real Estate',
    summary: 'An SEO-first property marketplace with a structured lead pipeline behind it.',
    challenge: 'Stale listings and enquiries lost between portals, spreadsheets and phone calls.',
    modules: ['Public marketplace', 'Search & filters', 'Lead pipeline', 'Operations console'],
    stack: ['React', 'Node.js', 'MongoDB'],
    metrics: [
      { value: '1', label: 'Lead pipeline' },
      { value: 'SEO', label: 'First architecture' },
      { value: 'Mobile', label: 'First design' },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
