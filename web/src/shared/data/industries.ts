import type { IconKey } from '../icons';

export const industries: Array<{ slug: string; name: string; short: string; icon: IconKey }> = [
  { slug: 'logistics-and-transportation', name: 'Logistics & Transportation', short: 'Logistics', icon: 'truck' },
  { slug: 'manufacturing', name: 'Manufacturing', short: 'Manufacturing', icon: 'factory' },
  { slug: 'healthcare', name: 'Healthcare', short: 'Healthcare', icon: 'stethoscope' },
  { slug: 'banking-and-financial-services', name: 'Banking & Financial Services', short: 'Banking & Finance', icon: 'landmark' },
  { slug: 'education', name: 'Education', short: 'Education', icon: 'graduation' },
  { slug: 'retail-and-e-commerce', name: 'Retail & E-commerce', short: 'Retail & E-com', icon: 'cart' },
  { slug: 'government-and-public-sector', name: 'Government & Public Sector', short: 'Government', icon: 'building' },
  { slug: 'hospitality-and-tourism', name: 'Hospitality & Tourism', short: 'Hospitality', icon: 'hotel' },
  { slug: 'real-estate', name: 'Real Estate', short: 'Real Estate', icon: 'globe' },
  { slug: 'professional-services', name: 'Professional Services', short: 'Professional Svcs', icon: 'briefcase' },
];
