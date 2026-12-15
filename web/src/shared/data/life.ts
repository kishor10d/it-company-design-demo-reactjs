import type { IconKey } from '../icons';

/**
 * "Life at Xcel Tech" page (structure modelled on sumagoinfotech.com/life-at-sumago).
 * The copy is built from the client document's Careers and Team text.
 *
 * PHOTOS: none supplied yet, so every photo shows a branded placeholder.
 * To add real photos: put the files in web/public/life/ and set `src`, e.g.
 *   { src: '/life/diwali-2026.jpg', caption: 'Diwali celebration', category: 'celebrations' }
 * Captions are used as the photo's alt text — describe what's in the picture.
 */

export const life = {
  title: 'Life at Xcel Tech',
  heroLead: 'Learn, innovate and grow — together.',
  heroIntro:
    'We believe great technology is built by great people. At Xcel Tech you work in an environment that encourages teamwork, creativity, professional development and continuous improvement.',
  cultureTitle: 'Where great work and good people meet',
  cultureIntro:
    'We bring together people with diverse skills, knowledge and experience who share a common passion for technology and innovation — and who enjoy solving real problems for our clients.',
  pillarsTitle: 'The things that shape how we work',
  offClockTitle: 'Life at Xcel Tech, off the clock too',
  offClockIntro: 'Celebrations, outings, learning sessions and milestones — the moments that make us a team.',
  joinTitle: 'Want to build with us?',
  joinText:
    'We welcome passionate, talented and enthusiastic people who want to learn, innovate and grow with us.',
};

/** Four culture pillars (from the document's Team and Careers wording). */
export const lifePillars: Array<{ title: string; text: string; icon: IconKey }> = [
  { title: 'Continuous learning', text: 'New tools, new ideas and new skills are part of the job — we invest in learning and skill development.', icon: 'graduation' },
  { title: 'Real ownership', text: 'We encourage ownership and a problem-solving mindset, so every project receives the attention it deserves.', icon: 'badge' },
  { title: 'Collaboration over silos', text: 'We work as one team — sharing knowledge and supporting each other to deliver the best possible solutions.', icon: 'users' },
  { title: 'Quality & standards', text: 'High standards of quality and professionalism in everything we build, from the first idea to ongoing support.', icon: 'award' },
];

export type LifeCategoryId = 'celebrations' | 'outings' | 'learning' | 'milestones';

export const lifeCategories: Array<{ id: LifeCategoryId; label: string; icon: IconKey }> = [
  { id: 'celebrations', label: 'Celebrations & festivals', icon: 'sparkles' },
  { id: 'outings', label: 'Team outings', icon: 'map' },
  { id: 'learning', label: 'Learning sessions', icon: 'graduation' },
  { id: 'milestones', label: 'Milestones', icon: 'award' },
];

export type LifePhoto = {
  /** Photo path in /public (e.g. '/life/team-2026.jpg'). Empty = placeholder. */
  src?: string;
  caption: string;
  category: LifeCategoryId;
};

/** Photo strip under "Where great work and good people meet" — PLACEHOLDERS. */
export const culturePhotos: LifePhoto[] = [
  { caption: 'The Xcel Tech team', category: 'milestones' },
  { caption: 'Our workspace', category: 'milestones' },
  { caption: 'Project planning session', category: 'learning' },
  { caption: 'Team lunch', category: 'outings' },
  { caption: 'Festival celebration', category: 'celebrations' },
  { caption: 'Knowledge-sharing session', category: 'learning' },
  { caption: 'Client delivery day', category: 'milestones' },
  { caption: 'Team outing', category: 'outings' },
];

/** Filterable "off the clock" gallery — PLACEHOLDERS. */
export const lifeGallery: LifePhoto[] = [
  { caption: 'Diwali celebration', category: 'celebrations' },
  { caption: 'Team outing', category: 'outings' },
  { caption: 'Tech talk', category: 'learning' },
  { caption: 'Company anniversary', category: 'milestones' },
  { caption: 'Ganesh Utsav', category: 'celebrations' },
  { caption: 'Workshop day', category: 'learning' },
  { caption: 'Weekend trek', category: 'outings' },
  { caption: 'Project launch', category: 'milestones' },
  { caption: 'Holi celebration', category: 'celebrations' },
  { caption: 'Certification day', category: 'learning' },
  { caption: 'Team dinner', category: 'outings' },
  { caption: 'New office opening', category: 'milestones' },
];

/**
 * Current openings — add them here (they appear on the Life page).
 * Empty = a "send your resume" message instead.
 */
export const openings: Array<{ title: string; team: string; location: string }> = [];
