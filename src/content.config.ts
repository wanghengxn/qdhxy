import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    author: z.string().default('wanghengxian'),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const goingGlobal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/global' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    author: z.string().default('wanghengxian'),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights, goingGlobal };
