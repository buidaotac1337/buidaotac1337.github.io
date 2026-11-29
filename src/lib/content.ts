import { getCollection } from 'astro:content';

export async function getProjects() {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export async function getPublications() {
  const all = await getCollection('publications');
  return all.sort((a, b) => b.data.year - a.data.year);
}

/** Drafts show up in `astro dev` but never in the production build. */
export async function getPublishedPosts() {
  const all = await getCollection('writing', (p) => import.meta.env.DEV || !p.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' });
}
