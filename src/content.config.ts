import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    abstract: z.string(),
    paperNumber: z.string(),
    series: z.string().default('Volume I'),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    weight: z.number().default(100),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Maxwell Calkin'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { papers };
