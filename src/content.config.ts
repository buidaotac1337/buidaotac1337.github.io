import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { STATUSES } from './lib/status';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(STATUSES),
    /** Short chip label, e.g. TOOL, RAG, SEC. */
    kind: z.string().max(8),
    stack: z.array(z.string()).default([]),
    year: z.number().int(),
    featured: z.boolean().default(false),
    /** Lower comes first. */
    order: z.number().default(100),
    /** Private repos: show the write-up, never a source link. */
    private: z.boolean().default(false),
    repo: z.string().optional(),
    demo: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number().int(),
    location: z.string().optional(),
    note: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, publications, writing };
