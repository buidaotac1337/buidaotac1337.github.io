// Everything personal lives here. Edit this file first.
// All values below are dummy placeholders.

export const SITE = {
  url: 'https://buidaotac1337.github.io',
  name: 'Jane Doe',
  monogram: 'JD',
  role: 'Software engineer · Placeholder role',
  location: 'City, Country',
  updated: 'Jan 2026',
  description: 'Dummy portfolio description.',
  thesis: {
    lead: 'A short sentence about what you build.',
    accent: 'A second sentence in accent blue for your main idea.',
  },
  intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  contact: [
    { label: 'GitHub', value: 'username', href: 'https://github.com/' },
    { label: 'Email', value: 'jane@example.com', href: 'mailto:jane@example.com' },
  ],
} as const;

export const NAV = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Writing', href: '/writing/' },
] as const;
