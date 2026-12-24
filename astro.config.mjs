// @ts-check
import { rename, rmdir, copyFile } from 'node:fs/promises';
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
  integrations: [{
    name: 'legacy-static-urls',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        // Directory format emits license.html/index.html. Serve the original file URL directly.
        const file = (/** @type {string} */ path) => new URL(path, dir);
        await rename(file('license.html/index.html'), file('license-redirect.tmp'));
        await rmdir(file('license.html'));
        await rename(file('license-redirect.tmp'), file('license.html'));
        await copyFile(file('sitemap.xml'), file('sitemap-0.xml'));
      },
    },
  }],
  redirects: {
    '/gemaakt-met-mapgallery/': '/',
    '/kaartviewer-keuzehulp': '/kaartviewer/kaartviewer-keuzehulp/',
    '/klanten/gemeente-haarlem/': '/gemeente-haarlem/',
    '/license.html': '/',
    '/page/2/': '/',
    '/authors/b-baas/page/2/': '/authors/b-baas/',
  },
});
