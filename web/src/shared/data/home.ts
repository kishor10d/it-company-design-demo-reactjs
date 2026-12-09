import type { IconKey } from '../icons';

/** Four-step "what we do" model shown on every Home design. */
export const pillars: Array<{ no: string; title: string; text: string; serviceSlug: string; icon: IconKey }> = [
  { no: '01', title: 'Advise', text: 'Vendor-neutral roadmaps and architecture decisions you can defend to the board.', serviceSlug: 'technology-advisory', icon: 'compass' },
  { no: '02', title: 'Build', text: 'Enterprise software, web platforms and mobile apps engineered to last.', serviceSlug: 'web-platform-engineering', icon: 'layers' },
  { no: '03', title: 'Automate', text: 'AI agents and workflow automation that take repetitive work off your team.', serviceSlug: 'ai-and-intelligent-automation', icon: 'sparkles' },
  { no: '04', title: 'Sustain', text: 'Cloud, DevOps and long-term support that keep everything fast and online.', serviceSlug: 'cloud-and-devops-engineering', icon: 'cloud' },
];

/** Delivery process used on Home + service pages. */
export const deliveryProcess = [
  { no: 1, title: 'Discovery', text: 'Goals, users, constraints', when: 'Week 1' },
  { no: 2, title: 'Architecture', text: 'Stack, integrations, plan', when: 'Week 2' },
  { no: 3, title: 'Design', text: 'UX flows and a UI system', when: 'Week 2–3' },
  { no: 4, title: 'Build & QA', text: 'Two-week sprints with demos', when: 'Week 3+' },
  { no: 5, title: 'Deploy', text: 'Zero-downtime launch', when: 'Go-live' },
  { no: 6, title: 'Support', text: 'Enablement and evolution', when: 'Ongoing' },
] as const;

/** Shorter 5-step version used on Contact pages. */
export const engagementSteps = [
  { title: 'Discovery call', text: 'A free 30-minute conversation about your goals — not our services.', when: 'Week 1' },
  { title: 'Solution workshop', text: 'We map the current system, the risks and the realistic options together.', when: 'Week 1–2' },
  { title: 'Proposal & plan', text: 'Clear scope, milestones and transparent commercials, agreed up front.', when: 'Week 2' },
  { title: 'Kick-off & build', text: 'One named contact, working software every sprint, live progress.', when: 'Week 3+' },
  { title: 'Go-live & partnership', text: 'Launch, team enablement and ongoing improvement.', when: 'Ongoing' },
] as const;

export const promises = [
  'One named point of contact for the whole engagement',
  'Working software every two weeks — not slide decks',
  'Scope, change control and billing agreed up front',
  'Code, documentation and access handed over to you',
] as const;

/** Business problems shown in the "Challenges we solve" scroll scene. */
export const challenges = [
  'Software slowing you down',
  'Too much manual work',
  'Systems that don’t talk',
  'Reports take days',
  'Customers find it hard to use',
  'Not sure where AI fits',
  'Downtime keeps hitting',
  'No one owns the roadmap',
] as const;
