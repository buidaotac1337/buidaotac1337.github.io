import { getEntry, type CollectionEntry } from 'astro:content';

export type About = CollectionEntry<'about'>;

/** The single "Who am I" entry (src/content/about/index.md). */
export async function getAbout(): Promise<About> {
  const entry = await getEntry('about', 'index');
  if (!entry) throw new Error('Missing src/content/about/index.md');
  return entry;
}
