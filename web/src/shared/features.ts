/**
 * Switches.
 * These sections are built and styled but have NO content from the client yet,
 * so they are hidden. Add real content (see shared/data/*) and flip a switch to true.
 */
export const features = {
  /** Floating "Corporate / Dark Tech / Editorial" switcher for the client review (bottom-left). */
  designSwitcher: true,
  /** Home: pinned "Challenges we solve" scroll scene (uses draft copy in data/content.ts). */
  challengesScene: false,
  /** Home: statistics card (needs real numbers in data/site.ts → stats). */
  stats: false,
  /** Home: industries marquee (data/industries.ts). */
  industries: false,
  /** Home: case-study carousel (data/caseStudies.ts). */
  caseStudies: false,
  /** Home: client logos + testimonials (data/site.ts). */
  testimonials: false,
} as const;
// Social links show automatically in the footers once site.socials (data/site.ts) is filled.
