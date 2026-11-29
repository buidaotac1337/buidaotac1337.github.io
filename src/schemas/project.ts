import { z } from 'astro/zod';
import { STATUSES } from '@/lib/status';

export const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  status: z.enum(STATUSES),
  /** Short chip label, e.g. TOOL, WEB, ML. */
  kind: z.string().max(8),
  stack: z.array(z.string()).default([]),
  year: z.number().int(),
  /** Shown on the home page. */
  featured: z.boolean().default(false),
  /** Lower comes first. */
  order: z.number().default(100),
  /** Private repos: show the write-up, never a source link. */
  private: z.boolean().default(false),
  repo: z.string().optional(),
  demo: z.string().optional(),
});
