import { z } from 'astro/zod';

export const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  /** Drafts show up in `astro dev` only. */
  draft: z.boolean().default(false),
});
