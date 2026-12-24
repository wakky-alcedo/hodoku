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
      /** この回の想定読者と、必要な前提。冒頭に出す */
      reader: z.string(),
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
      /** 本文の前に出す全体像。細部の用語を使わず、それぞれ1〜2文で書く */
      overview: z.object({ /** 作品の前で何が起きるか */ scene: z.string(), /** 何に困っていたか */ problem: z.string(), /** 中心の工夫 */ idea: z.string() }),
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
      /** 想定読者と、必要な前提。冒頭に出す */
      reader: z.string(),
      question: z.string(),
      order: z.number(),
      minutes: z.number(),
      updated: z.string(),
      draft: z.boolean().default(false),
    }),
  }),
};
