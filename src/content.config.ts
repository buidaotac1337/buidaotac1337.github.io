// Collections. Schemas live in src/schemas, queries in src/lib/content.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { projectSchema } from '@/schemas/project';
import { publicationSchema } from '@/schemas/publication';
import { postSchema } from '@/schemas/post';

const fromDir = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/*.{md,mdx}' });

export const collections = {
  projects: defineCollection({ loader: fromDir('projects'), schema: projectSchema }),
  publications: defineCollection({ loader: fromDir('publications'), schema: publicationSchema }),
  writing: defineCollection({ loader: fromDir('writing'), schema: postSchema }),
};
