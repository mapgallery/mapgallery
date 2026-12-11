// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { markdownBlocks, features } from './src/lib/markdown-blocks.ts';

export default defineConfig({
  site: 'https://mapgallery.eu',
  trailingSlash: 'always',
  // Always emit CSS as separate files (Astro inlines stylesheets under 4 kB by default).
  build: { format: 'directory', inlineStylesheets: 'never' },
  // ::protocols and :::faq blocks in Markdown (src/lib/markdown-blocks.ts)
  markdown: { processor: satteri({ features, mdastPlugins: [markdownBlocks] }) },
  // Publii generated paginated duplicates of these listings; send them to the canonical page
  redirects: {
    '/page/2/': '/',
    '/authors/b-baas/page/2/': '/authors/b-baas/',
  },
});
