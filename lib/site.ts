
export const contact = {
  email: 'hello@letteredyoel.com',
  substack: 'https://yoellettered.substack.com',
  subscribe: 'https://yoellettered.substack.com/subscribe',
  linkedin: 'https://www.linkedin.com/in/joel-kwasi-asare-apawu',
  philpeople: 'https://philpeople.org/profiles/joel-kwasi-asare-apawu',
  thesis: 'https://hdl.handle.net/20.500.11956/205849',
  dormdrop: 'https://dormdrop.cz',
  moyeni: 'https://moyeni.app',
};

export type Profile = {
  slug: 'founder' | 'business' | 'academic' | 'creative';
  name: string;
  short: string;
  line: string;
  tags: string;
};

export const profiles: Profile[] = [
  {
    slug: 'founder',
    name: 'The Founder',
    short: 'Founder',
    line: 'Building a circular economy for student communities, from zero technical knowledge to a live PWA with real users.',
    tags: 'DormDrop · Streaking · circular economy',
  },
  {
    slug: 'business',
    name: 'Business & Product',
    short: 'Business',
    line: 'Regional Security Operations Centre for EMEA: incident assessment, operational response and stakeholder communication across distributed sites.',
    tags: 'Security operations · RSOC · EMEA',
  },
  {
    slug: 'academic',
    name: 'Academic & Research',
    short: 'Academic',
    line: 'Prospective PhD researcher investigating epistemic identity and agency in AI-mediated environments.',
    tags: 'Prospective PhD · post-phenomenology · language',
  },
  {
    slug: 'creative',
    name: 'The Creative',
    short: 'Creative',
    line: 'Documentary filmmaker. Poet. Fiction writer. Work that studies the textures of ordinary life with an uncommon eye.',
    tags: 'Documentary film · poetry · fiction',
  },
];

export type Piece = {
  kind: 'Prologue' | 'Essay' | 'Poems' | 'Research';
  date: string;
  title: string;
  text: string;
  tags: string[];
  href: string;
  status: string;
};

// Six main areas. The four profile pages are reached from the home page, the Work page and the footer.
export const nav: { href: string; label: string; also?: string[] }[] = [
  { href: '/work', label: 'Work', also: ['/founder', '/business', '/creative'] },
  { href: '/academic', label: 'Research' },
  { href: '/writing', label: 'Writing', also: ['/poems'] },
  { href: '/studio', label: 'Studio' },
  { href: '/about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];
