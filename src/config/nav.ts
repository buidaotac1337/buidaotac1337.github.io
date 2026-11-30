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
