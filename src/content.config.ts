import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const collections = {
  /** 機械学習コース（全7回）。本文はここ、図とクイズは src/ml/ にある */
  ml: defineCollection({
    loader: glob({ pattern: 'm*.mdx', base: './src/content/ml' }),
    schema: z.object({
      number: z.number().int().min(1).max(7),
      title: z.string(),
      minutes: z.number().int().positive(),
      description: z.string(),
    }),
  }),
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
