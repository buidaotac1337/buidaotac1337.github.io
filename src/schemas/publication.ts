import { z } from 'astro/zod';

export const publicationSchema = z.object({
  title: z.string(),
  /** Exactly as printed on the paper; your own name is highlighted via SITE.authorNames. */
  authors: z.array(z.string()).min(1),
  /** Short venue for the chip, e.g. "ISIEA". */
  venue: z.string(),
  year: z.number().int(),
  /** Full proceedings or journal name. */
  proceedings: z.string().optional(),
  publisher: z.string().optional(),
  pages: z.string().optional(),
  location: z.string().optional(),
  /** Bare DOI, e.g. "10.1145/3460179.3460191"; rendered as a doi.org link. */
  doi: z.string().optional(),
  note: z.string().optional(),
  /** Extra links (PDF, slides, code). */
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
});
