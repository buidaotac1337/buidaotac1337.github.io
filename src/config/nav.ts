// Main menu. `requires` hides an item until that collection has published entries.

export interface NavItem {
  label: string;
  href: string;
  requires?: 'notes';
}

export const NAV: NavItem[] = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Notes', href: '/notes/', requires: 'notes' },
  { label: 'Who am I', href: '/about/' },
];

export interface AboutTab {
  label: string;
  href: string;
  /** Lead text and SEO description of the tab. The profile tab uses its own. */
  description?: string;
}

/** Tabs on the "Who am I" pages. */
export const ABOUT_TABS = {
  profile: { label: 'Profile', href: '/about/' },
  hobbies: {
    label: 'Hobbies',
    href: '/about/hobbies/',
    description: 'What I do for fun.',
  },
  food: {
    label: 'Food and drinks',
    href: '/about/food/',
    description: 'What I like to eat and drink, best first.',
  },
  hardware: {
    label: 'Hardware',
    href: '/about/hardware/',
    description: 'The PC and laptop I use now, and everything I have used so far.',
  },
  software: {
    label: 'Software',
    href: '/about/software/',
    description: 'The tools I code, write, research and test my PCs with.',
  },
} satisfies Record<string, AboutTab>;

export type AboutTabId = keyof typeof ABOUT_TABS;
