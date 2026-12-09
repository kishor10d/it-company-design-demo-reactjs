import type { IconKey } from '../icons';

export type Service = {
  slug: string;
  name: string;
  stage: 'Consult' | 'Design' | 'Build' | 'Operate';
  icon: IconKey;
  short: string;
  tags: string[];
  heroTitle: string;
  heroIntro: string;
  understanding: { title: string; intro: string; points: string[]; cards: { title: string; text: string }[] };
  benefits: { title: string; text: string }[];
  offerings: { title: string; text: string; capabilities: string[] }[];
  outcomes: { rows: { today: string; after: string }[]; tags: string[] };
  industrySlugs: string[];
  process: { title: string; text: string }[];
  whyUs: string[];
  tech: string[];
  caseStudySlug: string;
};

export const services: Service[] = [
  {
    slug: 'web-platform-engineering',
    name: 'Web Platform Engineering',
    stage: 'Build',
    icon: 'layout',
    short: 'Fast, secure web platforms your team can change without a rebuild.',
    tags: ['Next.js', 'Headless CMS', 'Performance'],
    heroTitle: 'A website that grows with you, not against you.',
    heroIntro:
      'We engineer web platforms that load fast, rank well and let your marketing team publish without raising a ticket — and that your next developer can pick up on day one.',
    understanding: {
      title: 'A platform is more than pages.',
      intro:
        'The real cost of a website is every change you make after launch. We design the content model, components and infrastructure so those changes stay cheap.',
      points: [
        'Content is structured once and reused everywhere',
        'A component library keeps every page on-brand',
        'Performance budgets are checked on every release',
        'Documentation and access are handed to your team',
      ],
      cards: [
        { title: 'Speed by design', text: 'Core Web Vitals treated as a requirement, not a nice-to-have.' },
        { title: 'Self-serve publishing', text: 'Editors create pages from approved blocks — no developer needed.' },
        { title: 'Built to hand over', text: 'Mainstream stack, typed code and clear docs you fully own.' },
      ],
    },
    benefits: [
      { title: 'Faster pages, more revenue', text: 'Every second saved on load time lifts conversion.' },
      { title: 'Changes in days', text: 'Modular architecture keeps change requests small.' },
      { title: 'Marketing moves alone', text: 'Campaign pages go live without engineering queues.' },
      { title: 'No more re-platforming', text: 'Scales with traffic and teams for years.' },
    ],
    offerings: [
      { title: 'Corporate & marketing sites', text: 'Brand sites with CMS, SEO and analytics wired in.', capabilities: ['Headless CMS', 'SEO foundations', 'Analytics events', 'Multi-language'] },
      { title: 'Customer & partner portals', text: 'Secure logged-in areas for self-service.', capabilities: ['SSO / OAuth', 'Role-based access', 'Document centre', 'Notifications'] },
      { title: 'Design systems', text: 'Reusable, accessible component libraries.', capabilities: ['Tokens & theming', 'Storybook docs', 'WCAG 2.2 AA', 'Figma parity'] },
      { title: 'Re-platforming', text: 'Move off legacy CMSs without losing rankings.', capabilities: ['Content migration', 'Redirect mapping', 'SEO parity checks', 'Phased cut-over'] },
    ],
    outcomes: {
      rows: [
        { today: 'Every small change needs a developer and a quote', after: 'Editors publish from approved blocks the same day' },
        { today: 'Slow pages on mobile, falling search rankings', after: 'Performance budget enforced on every release' },
        { today: 'Each redesign means a full rebuild', after: 'A platform your team extends for years' },
        { today: 'Knowledge locked with one agency', after: 'Typed code, docs and access in your hands' },
      ],
      tags: ['Faster load & better SEO', 'Scales without re-platforming', 'Lower maintenance cost'],
    },
    industrySlugs: ['retail-and-e-commerce', 'professional-services', 'healthcare', 'education', 'real-estate', 'government-and-public-sector'],
    process: [
      { title: 'Discovery', text: 'Audience, goals, content and integrations.' },
      { title: 'Content model', text: 'Structure content once so it can be reused.' },
      { title: 'Design system', text: 'Tokens and components before pages.' },
      { title: 'Build', text: 'Sprints with a live preview link.' },
      { title: 'Quality & accessibility', text: 'Performance, SEO and WCAG checks.' },
      { title: 'Launch & handover', text: 'Zero-downtime cut-over and team training.' },
    ],
    whyUs: ['Performance as a release gate', 'Certified engineering process', 'Accessible by default', 'Built to hand over'],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Headless CMS', 'Vercel / AWS', 'Edge CDN'],
    caseStudySlug: 'proptech-property-portal',
  },
  {
    slug: 'ai-and-intelligent-automation',
    name: 'AI & Intelligent Automation',
    stage: 'Build',
    icon: 'sparkles',
    short: 'AI agents and automation that take repetitive work off your team.',
    tags: ['LLMs', 'Voice AI', 'Workflow automation'],
    heroTitle: 'Give your team back the hours that repetitive work takes.',
    heroIntro:
      'We find the processes where AI and automation pay back fastest, prove them on your own data and run them in production with the guardrails your business needs.',
    understanding: {
      title: 'Practical AI, measured in hours saved.',
      intro:
        'Most AI projects stall at the demo. We start from a business process and a measurable outcome, then pick the simplest technology that achieves it.',
      points: [
        'Use cases ranked by value and feasibility',
        'Pilots run on your real data, not samples',
        'Human review where decisions carry risk',
        'Monitoring for accuracy, cost and drift',
      ],
      cards: [
        { title: 'Workflow automation', text: 'Rules and integrations that remove copy-paste work.' },
        { title: 'AI assistants', text: 'Chat and voice agents trained on your own knowledge.' },
        { title: 'Applied ML', text: 'Forecasting, classification and document extraction.' },
      ],
    },
    benefits: [
      { title: 'Capacity without headcount', text: 'Handle peaks without hiring for them.' },
      { title: '24/7 response', text: 'Customers get answers at any hour.' },
      { title: 'Consistent decisions', text: 'Every case handled the same, auditable way.' },
      { title: 'Pilots that ship', text: 'Production-grade from the first sprint.' },
    ],
    offerings: [
      { title: 'AI opportunity assessment', text: 'A ranked shortlist with ROI estimates.', capabilities: ['Process mapping', 'Value vs. feasibility', 'Data readiness', 'Roadmap'] },
      { title: 'Chat & voice agents', text: 'Assistants that answer, qualify and book.', capabilities: ['RAG on your docs', 'CRM & calendar sync', 'Human hand-off', 'Multilingual'] },
      { title: 'Document intelligence', text: 'Read invoices, forms and contracts automatically.', capabilities: ['OCR + LLM extraction', 'Validation rules', 'Review queue', 'ERP integration'] },
      { title: 'Workflow automation', text: 'Connect systems and remove manual steps.', capabilities: ['Approvals', 'Integrations', 'Alerts', 'Audit trail'] },
    ],
    outcomes: {
      rows: [
        { today: 'Calls and enquiries missed after office hours', after: 'An AI agent answers, qualifies and books 24/7' },
        { today: 'Staff re-typing data between systems', after: 'Integrations move data automatically' },
        { today: 'AI pilots that never reach production', after: 'Monitored agents running on real workloads' },
        { today: 'Decisions vary by who handles the case', after: 'Consistent, logged and reviewable outcomes' },
      ],
      tags: ['Automated workflows', 'Faster decisions', 'Scalable operations'],
    },
    industrySlugs: ['banking-and-financial-services', 'healthcare', 'retail-and-e-commerce', 'manufacturing', 'real-estate', 'professional-services'],
    process: [
      { title: 'Find the use cases', text: 'Map processes and size the opportunity.' },
      { title: 'Check the data', text: 'Quality, access and privacy review.' },
      { title: 'Prove it', text: 'A pilot on real data with clear success metrics.' },
      { title: 'Add guardrails', text: 'Human review, limits and fallbacks.' },
      { title: 'Integrate & deploy', text: 'Connect to CRM, ERP and channels.' },
      { title: 'Monitor & improve', text: 'Track accuracy, cost and adoption.' },
    ],
    whyUs: ['Value before hype', 'Proven on your data', 'Guardrails built in', 'Production, not pilots'],
    tech: ['OpenAI / Claude APIs', 'LangChain', 'Python', 'Node.js', 'Vector databases', 'Twilio / telephony', 'MLOps'],
    caseStudySlug: 'ai-voice-automation-platform',
  },
  {
    slug: 'mobile-app-engineering',
    name: 'Mobile App Engineering',
    stage: 'Build',
    icon: 'phone',
    short: 'One codebase, every phone — apps customers keep using.',
    tags: ['React Native', 'iOS', 'Android'],
    heroTitle: 'An app your customers open again tomorrow.',
    heroIntro: 'Cross-platform iOS and Android apps for customers, field teams and partners — designed around real usage and built on one maintainable codebase.',
    understanding: {
      title: 'An app is a channel you own.',
      intro: 'Done well, an app turns occasional customers into regular ones and paper processes into real-time data.',
      points: ['One codebase for iOS and Android', 'Offline-first for field teams', 'Analytics from the first release', 'Store releases automated'],
      cards: [
        { title: 'Customer apps', text: 'Ordering, booking, loyalty and support.' },
        { title: 'Business apps', text: 'Field service, inspections and sales.' },
        { title: 'Enterprise mobility', text: 'Secure apps on managed devices.' },
      ],
    },
    benefits: [
      { title: 'Higher engagement', text: 'Push, loyalty and personalisation.' },
      { title: 'Paper goes digital', text: 'Field data captured at the source.' },
      { title: 'Faster to market', text: 'One team ships both platforms.' },
      { title: 'Lower running cost', text: 'One codebase to maintain.' },
    ],
    offerings: [
      { title: 'Customer apps', text: 'Accounts, ordering, tracking, loyalty.', capabilities: ['Payments', 'Push notifications', 'Ratings', 'Loyalty'] },
      { title: 'Field & workforce apps', text: 'Offline-capable tools for teams on the move.', capabilities: ['Offline sync', 'Photo & signature capture', 'GPS', 'Checklists'] },
      { title: 'Companion apps', text: 'Apps for connected devices and IoT.', capabilities: ['Bluetooth', 'Device pairing', 'Live telemetry', 'Alerts'] },
      { title: 'App rescue', text: 'Stabilise and modernise an existing app.', capabilities: ['Crash fixing', 'Performance', 'Upgrade path', 'Test automation'] },
    ],
    outcomes: {
      rows: [
        { today: 'Field teams fill paper forms', after: 'Data captured on the phone, synced instantly' },
        { today: 'Two native teams, two release schedules', after: 'One codebase, one release train' },
        { today: 'Customers call to check order status', after: 'Live tracking and notifications in the app' },
        { today: 'No idea how the app is used', after: 'Product analytics drive the roadmap' },
      ],
      tags: ['Cross-platform reach', 'Higher retention', 'Faster time-to-market'],
    },
    industrySlugs: ['retail-and-e-commerce', 'logistics-and-transportation', 'healthcare', 'hospitality-and-tourism', 'real-estate', 'education'],
    process: [
      { title: 'Discovery', text: 'Users, journeys and success metrics.' },
      { title: 'UX research', text: 'Prototypes tested with real users.' },
      { title: 'UI design', text: 'Native-feeling design system.' },
      { title: 'Build', text: 'Sprints with TestFlight / Play beta builds.' },
      { title: 'Quality', text: 'Device testing and automated checks.' },
      { title: 'Launch & grow', text: 'Store release, analytics, iteration.' },
    ],
    whyUs: ['Business-first thinking', 'One codebase, two platforms', 'Security by design', 'Long-term partnership'],
    tech: ['React Native', 'Expo', 'TypeScript', 'Node.js APIs', 'Firebase', 'App Store / Play CI'],
    caseStudySlug: 'smart-manufacturing-erp',
  },
  {
    slug: 'enterprise-software-engineering',
    name: 'Enterprise Software Engineering',
    stage: 'Build',
    icon: 'database',
    short: 'Replace core systems without stopping the business.',
    tags: ['ERP', 'Legacy modernisation', 'Integration'],
    heroTitle: 'Modernise the system your business runs on — without stopping it.',
    heroIntro: 'Custom ERP, CRM and operations platforms, plus staged migrations off legacy software with zero-downtime cut-overs.',
    understanding: {
      title: 'Core systems carry the whole business.',
      intro: 'We modernise in reversible stages so operations keep running while the old system is retired piece by piece.',
      points: ['Architecture review before code', 'Staged, reversible migration', 'Data migrated and reconciled', 'Full documentation'],
      cards: [
        { title: 'Legacy modernisation', text: 'Move off ageing systems safely.' },
        { title: 'Custom business systems', text: 'ERP, CRM and workflow platforms.' },
        { title: 'Integration', text: 'Connect the tools you already have.' },
      ],
    },
    benefits: [
      { title: 'One source of truth', text: 'Every team works from the same data.' },
      { title: 'Lower cost of ownership', text: 'Less firefighting, fewer licences.' },
      { title: 'Safer releases', text: 'Automated tests and audit trails.' },
      { title: 'Room to grow', text: 'Architecture sized for the next five years.' },
    ],
    offerings: [
      { title: 'Custom ERP', text: 'Procure-to-pay and production in one platform.', capabilities: ['Approvals engine', 'Inventory', 'Finance sync', 'Role-based access'] },
      { title: 'Legacy migration', text: 'Retire old systems in stages.', capabilities: ['Strangler pattern', 'Data reconciliation', 'Parallel runs', 'Cut-over plan'] },
      { title: 'Integration hub', text: 'APIs between ERP, CRM, payments and more.', capabilities: ['REST / GraphQL', 'Event bus', 'Retries & monitoring', 'Partner APIs'] },
      { title: 'Dashboards', text: 'Live views for leadership.', capabilities: ['KPIs', 'Drill-downs', 'Scheduled reports', 'Alerts'] },
    ],
    outcomes: {
      rows: [
        { today: 'Spreadsheets reconciled by hand every week', after: 'One real-time platform across departments' },
        { today: 'Fear of touching the old system', after: 'Staged, reversible modernisation' },
        { today: 'Approvals lost in email', after: 'Workflow engine with a full audit trail' },
        { today: 'Leadership sees last month’s numbers', after: 'Live dashboards for every department' },
      ],
      tags: ['Maintainable systems', 'Lower total cost', 'Faster, safer releases'],
    },
    industrySlugs: ['manufacturing', 'healthcare', 'logistics-and-transportation', 'banking-and-financial-services', 'government-and-public-sector', 'retail-and-e-commerce'],
    process: [
      { title: 'Discovery', text: 'Processes, data and pain points.' },
      { title: 'Architecture', text: 'Domain model and migration strategy.' },
      { title: 'Build', text: 'Module by module, with demos.' },
      { title: 'Data migration', text: 'Cleansed, mapped, reconciled.' },
      { title: 'Cut-over', text: 'Parallel run and switch.' },
      { title: 'Support', text: 'Hypercare and continuous improvement.' },
    ],
    whyUs: ['Architecture-first', 'Staged, reversible migration', 'Secure by design', 'Built to hand over'],
    tech: ['Node.js / NestJS', 'React', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS / Azure'],
    caseStudySlug: 'smart-manufacturing-erp',
  },
  {
    slug: 'cloud-and-devops-engineering',
    name: 'Cloud & DevOps Engineering',
    stage: 'Operate',
    icon: 'cloud',
    short: 'Release faster, stay online and keep the cloud bill in check.',
    tags: ['AWS', 'CI/CD', 'Kubernetes'],
    heroTitle: 'Ship more often. Break less. Spend less on cloud.',
    heroIntro: 'Cloud architecture, migration, CI/CD pipelines and observability that make releases routine and outages rare.',
    understanding: {
      title: 'Reliability is engineered, not hoped for.',
      intro: 'We codify infrastructure, automate delivery and instrument everything so problems show up on a dashboard before customers notice.',
      points: ['Infrastructure as code', 'Automated pipelines', 'Monitoring and alerting', 'Cost reviews every month'],
      cards: [
        { title: 'Cloud infrastructure', text: 'Well-architected AWS, Azure or GCP.' },
        { title: 'Delivery pipelines', text: 'Build, test and deploy on every merge.' },
        { title: 'Observability', text: 'Logs, metrics and traces in one place.' },
      ],
    },
    benefits: [
      { title: 'Ship more, break less', text: 'Small, automated, reversible releases.' },
      { title: 'Uptime you can promise', text: 'Redundancy and fast recovery.' },
      { title: 'A bill you understand', text: 'Right-sized resources, tagged spend.' },
      { title: 'Scale on demand', text: 'Autoscaling for traffic peaks.' },
    ],
    offerings: [
      { title: 'Cloud migration', text: 'Phased moves from on-prem or between clouds.', capabilities: ['Assessment', 'Landing zone', 'Phased migration', 'Rollback plan'] },
      { title: 'CI/CD pipelines', text: 'Automated build, test and deploy.', capabilities: ['GitHub Actions', 'Preview environments', 'Blue/green', 'Quality gates'] },
      { title: 'Observability', text: 'See problems before users do.', capabilities: ['Dashboards', 'Alerting', 'Tracing', 'On-call runbooks'] },
      { title: 'Cost optimisation', text: 'Cut waste without cutting reliability.', capabilities: ['Right-sizing', 'Reserved capacity', 'Tagging', 'Monthly reviews'] },
    ],
    outcomes: {
      rows: [
        { today: 'Monthly, manual, nerve-racking releases', after: 'Automated deploys several times a week' },
        { today: 'Outages found by customers', after: 'Alerts and dashboards catch issues first' },
        { today: 'A cloud bill nobody can explain', after: 'Tagged, right-sized and reviewed spend' },
        { today: 'Servers configured by hand', after: 'Everything reproducible from code' },
      ],
      tags: ['Higher uptime', 'Faster deployments', 'Optimised cloud spend'],
    },
    industrySlugs: ['retail-and-e-commerce', 'banking-and-financial-services', 'professional-services', 'healthcare', 'education', 'logistics-and-transportation'],
    process: [
      { title: 'Assess', text: 'Current setup, risks and costs.' },
      { title: 'Design', text: 'Target architecture and plan.' },
      { title: 'Codify', text: 'Infrastructure as code.' },
      { title: 'Automate', text: 'Pipelines and environments.' },
      { title: 'Migrate', text: 'Phased, with rollback.' },
      { title: 'Operate', text: 'Monitoring, on-call, optimisation.' },
    ],
    whyUs: ['Automated & reliable', 'Cost-disciplined', 'Secure by design', 'Built to scale'],
    tech: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Grafana'],
    caseStudySlug: 'multi-vendor-b2b2c-marketplace',
  },
  {
    slug: 'technology-advisory',
    name: 'Technology Advisory',
    stage: 'Consult',
    icon: 'compass',
    short: 'Make the expensive technology decision once — and get it right.',
    tags: ['Architecture review', 'Roadmaps', 'Due diligence'],
    heroTitle: 'Clear, independent advice before you commit the budget.',
    heroIntro: 'Vendor-neutral architecture reviews, technology roadmaps and build-vs-buy decisions, written so the whole leadership team can act on them.',
    understanding: {
      title: 'Advice you can defend in the boardroom.',
      intro: 'We assess what you have, lay out honest options with costs and risks, and recommend one — in plain language.',
      points: ['Evidence over opinion', 'Risks named and costed', 'Roadmap sequenced by value', 'No vendor commissions'],
      cards: [
        { title: 'Architecture assessment', text: 'Where the system will break next.' },
        { title: 'Technology roadmap', text: 'What to do, in what order, and why.' },
        { title: 'Decision support', text: 'Build vs buy, vendor selection, due diligence.' },
      ],
    },
    benefits: [
      { title: 'Confident decisions', text: 'Options compared on the same criteria.' },
      { title: 'Reduced risk', text: 'Problems found before they are funded.' },
      { title: 'Business alignment', text: 'Technology plans tied to goals.' },
      { title: 'Truly neutral', text: 'We do not resell any product.' },
    ],
    offerings: [
      { title: 'Architecture review', text: 'System map, bottlenecks and risks.', capabilities: ['System mapping', 'Scalability review', 'Security review', 'Findings report'] },
      { title: 'Technology roadmap', text: 'A sequenced 12–24 month plan.', capabilities: ['Dependencies', 'Budget ranges', 'Quick wins', 'Milestones'] },
      { title: 'Build vs buy', text: 'Compare options on total cost.', capabilities: ['Requirements', 'Vendor shortlist', 'TCO model', 'Recommendation'] },
      { title: 'Tech due diligence', text: 'For investors and acquirers.', capabilities: ['Code review', 'Team assessment', 'Risk register', 'Board summary'] },
    ],
    outcomes: {
      rows: [
        { today: 'Big decisions made on vendor promises', after: 'Options compared on evidence and cost' },
        { today: 'Hidden risks in the current system', after: 'Risks named, prioritised and costed' },
        { today: 'A wish-list instead of a plan', after: 'A roadmap sequenced by value' },
        { today: 'Technical reports nobody reads', after: 'Plain-language, board-ready findings' },
      ],
      tags: ['Confident decisions', 'Reduced risk', 'Aligned tech & business'],
    },
    industrySlugs: ['government-and-public-sector', 'banking-and-financial-services', 'manufacturing', 'healthcare', 'education', 'professional-services'],
    process: [
      { title: 'Understand the goal', text: 'Business drivers and constraints.' },
      { title: 'Assess', text: 'Systems, code, data and team.' },
      { title: 'Map options', text: 'Realistic alternatives.' },
      { title: 'Weigh trade-offs', text: 'Cost, risk, time, fit.' },
      { title: 'Recommend', text: 'One clear recommendation.' },
      { title: 'Roadmap & handover', text: 'Sequenced plan, then on-call advice.' },
    ],
    whyUs: ['Independent by design', 'Cross-industry experience', 'Board-ready clarity', 'Trusted partner'],
    tech: ['Architecture review', 'Cloud strategy', 'Security assessment', 'TCO modelling', 'Roadmapping'],
    caseStudySlug: 'multi-vendor-b2b2c-marketplace',
  },
];

/** Additional services listed (no detail page yet — added after design sign-off). */
export const moreServices = [
  'Program & Delivery Management',
  'Data Analytics & Insights',
  'Product Engineering',
  'Experience Design (UI/UX)',
  'Digital Growth & Marketing',
  'Quality Engineering',
  'Blockchain Solutions',
  'IoT & Connected Products',
  'Managed Outsourcing',
] as const;

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** The two services surfaced in the navigation menu. */
export const menuServiceSlugs = ['web-platform-engineering', 'ai-and-intelligent-automation'] as const;
