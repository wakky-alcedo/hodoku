// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 公開URLが決まったら環境変数 SITE_URL に入れる（sitemap と OGP の絶対URLに使う）
const site = process.env.SITE_URL;

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [react(), mdx(), ...(site ? [sitemap()] : [])],
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
  },
});
