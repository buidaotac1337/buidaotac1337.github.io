// Identity, contact and SEO defaults.
// Real: name, monogram, location, authorNames. Everything else is still a dummy placeholder.

export const SITE = {
  url: 'https://buidaotac1337.github.io',
  name: 'Bui Duc Trung',
  monogram: 'BDT',
  /** Every spelling of your name used in author lists; matches are highlighted. */
  authorNames: ['Bui Duc Trung', 'Trung Duc Bui'],
  role: 'Software engineer · Placeholder role',
  location: 'Hanoi, Vietnam',
  updated: 'Jan 2026',
  description: 'Dummy portfolio description.',
  thesis: {
    lead: 'A short sentence about what you build.',
    accent: 'A second sentence in accent blue for your main idea.',
  },
  intro:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  contact: [
    { label: 'GitHub', value: 'username', href: 'https://github.com/' },
    { label: 'Email', value: 'jane@example.com', href: 'mailto:jane@example.com' },
  ],
} as const;

export type ContactLink = (typeof SITE.contact)[number];
