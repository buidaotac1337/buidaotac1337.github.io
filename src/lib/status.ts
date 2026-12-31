// Project status → the only place colour is used for meaning.
// Full class names are spelled out so Tailwind can see them.

export const STATUSES = ['shipped', 'in-progress', 'research'] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS: Record<Status, { label: string; dot: string }> = {
  shipped: { label: 'shipped', dot: 'bg-ok' },
  'in-progress': { label: 'in progress', dot: 'bg-warn' },
  research: { label: 'research', dot: 'bg-info' },
};
