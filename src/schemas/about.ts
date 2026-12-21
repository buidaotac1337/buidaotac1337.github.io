import { z } from 'astro/zod';

const link = z.string().optional();

export const aboutSchema = z.object({
  title: z.string(),
  description: z.string(),
  /** Short key/value facts in the sidebar (Based in, Focus, Languages…). */
  facts: z.array(z.object({ label: z.string(), value: z.string(), href: link })).default([]),
  experience: z
    .array(
      z.object({
        period: z.string(),
        role: z.string(),
        org: z.string(),
        href: link,
        summary: z.string().optional(),
      }),
    )
    .default([]),
  education: z
    .array(
      z.object({
        /** Optional: leave out when the years are unknown. */
        period: z.string().optional(),
        degree: z.string(),
        school: z.string(),
        href: link,
        summary: z.string().optional(),
      }),
    )
    .default([]),
  skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })).default([]),
});
