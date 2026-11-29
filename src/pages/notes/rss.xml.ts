import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/config/site';
import { getNotes, noteHref } from '@/lib/content';

export async function GET(context: APIContext) {
  const notes = await getNotes();
  return rss({
    title: `${SITE.name} · Notes`,
    description: 'Notes on what I learn and build.',
    site: context.site ?? SITE.url,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: noteHref(n),
      categories: n.data.tags,
    })),
  });
}
