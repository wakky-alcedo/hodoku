import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const collections = {
  /** 機械学習コース（全7回）。ml-visual-lab から取り込んだもの */
  ml: defineCollection({
    loader: glob({ pattern: 'm*.mdx', base: './src/content/ml' }),
    schema: z.object({
      number: z.number().int().min(1).max(7),
      title: z.string(),
      minutes: z.number().int().positive(),
      description: z.string(),
      colab: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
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
