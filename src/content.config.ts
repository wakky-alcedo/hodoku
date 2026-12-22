import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
    schema: z.object({
      title: z.string(),
      lead: z.string(),
      question: z.string(),
      order: z.number(),
      minutes: z.number(),
      updated: z.string(),
      draft: z.boolean().default(false),
    }),
  }),
};
