// Project status → the only place colour is used for meaning.
// Full class names are spelled out so Tailwind can see them.

export const STATUSES = ['shipped', 'in-progress', 'research'] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS: Record<Status, { label: string; bar: string; dot: string }> = {
  shipped: { label: 'shipped', bar: 'border-ok', dot: 'bg-ok' },
  'in-progress': { label: 'in progress', bar: 'border-warn', dot: 'bg-warn' },
  research: { label: 'research', bar: 'border-info', dot: 'bg-info' },
};
