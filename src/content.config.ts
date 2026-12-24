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
  /** 特許を1つの原理から読む解説。請求項などのデータは src/patents/data/ にある */
  patents: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/patents' }),
    schema: z.object({
      title: z.string(),
      lead: z.string(),
      question: z.string(),
      order: z.number(),
      minutes: z.number(),
      updated: z.string(),
      /** 本文で読む特許の番号。先頭が主役 */
      patents: z.array(z.string().regex(/^\d{7}$/)).min(1),
      draft: z.boolean().default(false),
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
