import type { IconKey } from '../icons';

/**
 * Page copy for Xcel Tech, taken from "Xcel_Tech_Website_Content.docx".
 * Edit the words here — the pages only handle layout.
 */

/* ----------------------------- Who we are ------------------------------ */
export const about = {
  title: 'Welcome to Xcel Tech',
  paragraphs: [
    'At Xcel Tech, we believe technology is more than just a tool — it is an opportunity to innovate, grow, and transform businesses.',
    'We are committed to delivering reliable, innovative, and technology-driven solutions that help businesses overcome challenges, improve efficiency, and achieve their goals.',
    "Our focus is on understanding our clients' requirements and providing solutions that combine technical expertise, creativity, and a customer-centric approach.",
    'We aim to build long-term relationships with our clients by delivering quality, transparency, and continuous support.',
  ],
  vision:
    'To become a trusted technology partner for businesses by delivering innovative solutions that create meaningful impact and drive sustainable growth.',
  mission: [
    'Deliver reliable and innovative technology solutions.',
    'Help businesses embrace digital transformation.',
    'Maintain high standards of quality and professionalism.',
    'Build lasting relationships through trust and customer satisfaction.',
  ],
};

export const coreValues: Array<{ title: string; icon: IconKey }> = [
  { title: 'Innovation', icon: 'lightbulb' },
  { title: 'Integrity', icon: 'shield' },
  { title: 'Customer Commitment', icon: 'handshake' },
  { title: 'Quality Excellence', icon: 'award' },
  { title: 'Continuous Learning', icon: 'graduation' },
  { title: 'Teamwork', icon: 'users' },
];

/** Short versions of the four mission points (used in the Home hero card). */
export const missionHighlights: Array<{ title: string; text: string; icon: IconKey }> = [
  { title: 'Reliable & innovative', text: 'Technology solutions you can depend on.', icon: 'badge' },
  { title: 'Digital transformation', text: 'Helping businesses embrace modern technology.', icon: 'workflow' },
  { title: 'Quality & professionalism', text: 'High standards on every engagement.', icon: 'award' },
  { title: 'Lasting relationships', text: 'Built on trust and customer satisfaction.', icon: 'handshake' },
];

export const team = {
  title: 'Our Team',
  lead: 'At Xcel Tech, our strength lies in our people.',
  paragraphs: [
    'We bring together individuals with diverse skills, knowledge, and experience who share a common passion for technology and innovation.',
    'Our team believes in collaboration, continuous learning, and delivering the best possible solutions to our clients.',
    'We encourage creativity, ownership, and a problem-solving mindset to ensure every project receives the attention it deserves.',
  ],
  /**
   * Leadership profiles — add them once finalised (name, designation, short bio, photo).
   * The grid on the Team page appears automatically when this list is not empty.
   */
  members: [] as Array<{ name: string; role: string; bio: string; photo?: string }>,
};

export const careers = {
  title: 'Build Your Future With Xcel Tech',
  paragraphs: [
    'We believe great technology is built by great people.',
    'At Xcel Tech, we welcome passionate, talented, and enthusiastic individuals who want to learn, innovate, and grow with us.',
    'We offer an environment that encourages teamwork, creativity, professional development, and continuous improvement.',
  ],
  whyJoin: [
    { text: 'Opportunities to work on exciting projects.', icon: 'rocket' as IconKey },
    { text: 'Continuous learning and skill development.', icon: 'graduation' as IconKey },
    { text: 'Collaborative and supportive work environment.', icon: 'users' as IconKey },
    { text: 'Opportunities for professional growth.', icon: 'trending' as IconKey },
    { text: 'A culture that values innovation and new ideas.', icon: 'lightbulb' as IconKey },
  ],
  applyText: 'Send your resume and a brief introduction to:',
};

/* ------------------------------- Services ------------------------------ */
export const servicesIntro = {
  title: 'Technology Solutions That Move Businesses Forward',
  paragraphs: [
    'At Xcel Tech, we provide technology solutions designed to help organizations work smarter, operate efficiently, and stay competitive in a rapidly evolving digital world.',
    'Our services are focused on delivering practical, scalable, and result-oriented solutions based on individual business requirements.',
  ],
};

/** "Our Approach" — five steps used on Home, Services and every service page. */
export const approach: Array<{ title: string; text: string; icon: IconKey }> = [
  { title: 'Understand', text: 'We understand your business, challenges, and requirements.', icon: 'search' },
  { title: 'Plan', text: 'We develop a suitable strategy and solution roadmap.', icon: 'map' },
  { title: 'Develop', text: 'We design and implement the proposed solution.', icon: 'code' },
  { title: 'Deliver', text: 'We ensure quality, functionality, and timely delivery.', icon: 'rocket' },
  { title: 'Support', text: 'We provide ongoing assistance and improvement.', icon: 'lifebuoy' },
];

/* -------------------------------- Contact ------------------------------ */
export const contact = {
  title: "Let's Connect and Grow Together",
  paragraphs: [
    'Have a project in mind? Looking for a reliable technology partner? Or simply want to explore how technology can help your business?',
    "We'd love to hear from you.",
    "Connect with Xcel Tech, and let's discuss how we can turn your ideas into practical solutions.",
  ],
  cta: "Have a requirement? Let's discuss your project and find the right solution together.",
};

/* ------------------- Hidden section (switched off) --------------------- */
/** Draft copy for the "Challenges we solve" scroll scene — not from the client document. */
export const challenges = [
  'Outdated website',
  'Too much manual work',
  'Software that doesn’t fit',
  'Systems that don’t talk',
  'IT issues slowing you down',
  'Unsure where to start',
] as const;
