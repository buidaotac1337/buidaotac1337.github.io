import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

export const postHref = (p: Post) => `/writing/${p.id}/`;

/** Drafts are included in `astro dev` but never in the production build. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('writing', (p) => import.meta.env.DEV || !p.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
