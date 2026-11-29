import { z } from 'astro/zod';

export const LANGS = ['en', 'vi'] as const;
export type Lang = (typeof LANGS)[number];

export const noteSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  /** Last meaningful revision, shown next to the date. */
  updated: z.coerce.date().optional(),
  /** Lowercase kebab-case, e.g. "web-security". Each tag gets a page at /notes/tags/<tag>/. */
  tags: z
    .array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'tags must be kebab-case'))
    .default([]),
  /** Language of this note. */
  lang: z.enum(LANGS).default('en'),
  /** Notes that are translations of each other share the same key. */
  translationKey: z.string().optional(),
  /** Notes with the same series name are listed together, ordered by `part`. */
  series: z.object({ name: z.string(), part: z.number().int().positive() }).optional(),
  /** Drafts show up in `astro dev` only. */
  draft: z.boolean().default(false),
});
