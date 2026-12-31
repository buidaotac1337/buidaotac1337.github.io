import { z } from 'astro/zod';

const link = z.string().optional();

/** Labelled groups of items, each with an optional note, link and star. */
const linkedGroups = z
  .array(
    z.object({
      group: z.string(),
      items: z.array(
        z.object({
          name: z.string(),
          note: z.string().optional(),
          href: link,
          favourite: z.boolean().default(false),
        }),
      ),
    }),
  )
  .default([]);

export const aboutSchema = z.object({
  title: z.string(),
  description: z.string(),
  /** Short key/value facts in the sidebar (Based in, Focus, Languages…). */
  facts: z.array(z.object({ label: z.string(), value: z.string(), href: link })).default([]),
  /** Current interests, grouped by area. First section of the Profile tab. */
  interests: linkedGroups,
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
  /** One frame per hobby, with an optional link in its corner. */
  hobbies: z
    .array(
      z.object({
        title: z.string(),
        link: z.object({ label: z.string(), href: z.string() }).optional(),
        groups: z.array(
          z.object({
            group: z.string(),
            items: z.array(z.object({ name: z.string(), note: z.string().optional() })),
          }),
        ),
      }),
    )
    .default([]),
  /** Ranked food lists, best first. Names in Vietnamese, notes in English. */
  food: z
    .array(
      z.object({
        group: z.string(),
        items: z.array(z.object({ name: z.string(), note: z.string().optional() })),
      }),
    )
    .default([]),
  /** PCs in use now, one frame each, shown above the hardware list. */
  pcs: z
    .array(
      z.object({
        title: z.string(),
        /** `value` is one line of text, or a list shown one per line. */
        parts: z.array(
          z.object({ label: z.string(), value: z.union([z.string(), z.array(z.string()).min(1)]) }),
        ),
      }),
    )
    .default([]),
  /** Pieces worth showing off, grouped by type. */
  collection: linkedGroups,
  /** Laptops, grouped into current and past. Specs go in the note. */
  laptops: linkedGroups,
  /** Software, grouped by what it is for. */
  software: linkedGroups,
  /** PC parts used over the years, grouped by type. Groups without items are hidden. */
  hardware: z
    .array(
      z.object({
        group: z.string(),
        items: z
          .array(
            z.object({
              name: z.string(),
              note: z.string().optional(),
              /** primary / secondary: in that PC now. owned: have it. past: gone. */
              status: z.enum(['primary', 'secondary', 'owned', 'past']).optional(),
              /** Shows a small black star after the name. */
              favourite: z.boolean().default(false),
              href: link,
            }),
          )
          .default([]),
      }),
    )
    .default([]),
});
