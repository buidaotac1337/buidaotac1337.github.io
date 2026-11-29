import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;

export const noteHref = (n: Note) => `/notes/${n.id}/`;
export const tagHref = (tag: string) => `/notes/tags/${tag}/`;

/** Drafts are included in `astro dev` but never in the production build. Newest first. */
export async function getNotes(): Promise<Note[]> {
  const all = await getCollection('notes', (n) => import.meta.env.DEV || !n.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Every tag with its note count, most used first. */
export function getTags(notes: Note[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const n of notes) for (const t of n.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Other parts of the same series, ordered by part (includes `note` itself). */
export function getSeries(note: Note, notes: Note[]): Note[] {
  const name = note.data.series?.name;
  if (!name) return [];
  return notes
    .filter((n) => n.data.series?.name === name && n.data.lang === note.data.lang)
    .sort((a, b) => a.data.series!.part - b.data.series!.part);
}

/** The same note in other languages. */
export function getTranslations(note: Note, notes: Note[]): Note[] {
  const key = note.data.translationKey;
  if (!key) return [];
  return notes.filter((n) => n.id !== note.id && n.data.translationKey === key);
}

/** Rough reading time in minutes, at ~200 words per minute. */
export function readingMinutes(note: Note): number {
  const words = (note.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
