/**
 * Switches for optional sections.
 * Sections set to false are built and styled but still have placeholder content
 * (see shared/data/*) — add the real content first, then flip the switch to true.
 */
export const features = {
  /** Floating "Corporate / Dark Tech / Editorial" switcher for the client review (bottom-left). */
  designSwitcher: true,
  /** Home: pinned "Challenges we solve" scroll scene (general challenges in data/content.ts). */
  challengesScene: true,
  /** Home: statistics card (needs real numbers in data/site.ts → stats). */
  stats: false,
  /** Home: "Industries we serve" (data/industries.ts — list to be confirmed by the client). */
  industries: true,
  /** Home: case-study carousel (data/caseStudies.ts). */
  caseStudies: false,
  /** Home: client logos + testimonials (data/site.ts). */
  testimonials: false,
} as const;
// Social links show automatically in the footers once site.socials (data/site.ts) is filled.
