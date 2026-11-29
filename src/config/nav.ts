// Main menu. `requires` hides an item until that collection has published entries.

export interface NavItem {
  label: string;
  href: string;
  requires?: 'writing';
}

export const NAV: NavItem[] = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Writing', href: '/writing/', requires: 'writing' },
];
