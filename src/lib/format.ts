export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' });
}

/** 1 → "01" */
export const pad2 = (n: number) => String(n).padStart(2, '0');
