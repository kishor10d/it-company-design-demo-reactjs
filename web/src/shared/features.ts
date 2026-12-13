/**
 * Section switches.
 * These sections are built and styled but have NO content from the client yet,
 * so they are hidden. Add real content (see shared/data/*) and flip a switch to true.
 */
export const features = {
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
  /** Footer + Contact: social links (shows automatically when site.socials is not empty). */
} as const;
