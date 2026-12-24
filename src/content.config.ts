import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { readFileSync } from 'node:fs';

// The URL comes from the folder: src/content/posts/gemeente-haarlem/index.md → /gemeente-haarlem/,
// src/content/pages/webgis/overstappen/index.md → /webgis/overstappen/. The loader fills in `path`
// before validation, so frontmatter must not set it.
//
// Astro reuses an entry's cached render while its .md file is unchanged. The Markdown blocks
// (src/lib/markdown-blocks.ts) also depend on code and data, so their source is part of the
// fingerprint: change any of these files and every entry renders again.
const RENDER_INPUTS = ['src/lib/markdown-blocks.ts', 'src/lib/protocols.ts', 'src/lib/icons.ts', 'src/lib/html.ts', 'src/data/protocols.json'];
const renderInputs = RENDER_INPUTS.map((f) => readFileSync(f, 'utf8')).join('\0');

const byFolder = (base: string): Loader => {
  const loader = glob({ pattern: '**/*.md', base });
  return {
    ...loader,
    load: (ctx) => loader.load({
      ...ctx,
      generateDigest: (data) => ctx.generateDigest(typeof data === 'string' ? `${data}\0${renderInputs}` : data),
      parseData: (props) => {
        if ('path' in props.data) throw new Error(`${props.filePath}: remove \`path:\`, the URL comes from the folder name`);
        if ('faq' in props.data) throw new Error(`${props.filePath}: write the FAQ as a :::faq block in the text, not as \`faq:\``);
        return ctx.parseData({ ...props, data: { ...props.data, path: `/${props.id}/` } });
      },
    }),
  };
};

const shared = (image: any) => ({
  title: z.string(),
  path: z.string(), // set by byFolder
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  lead: z.string().optional(),
  excerpt: z.string().default(''),
  cover: image().optional(),
  coverAlt: z.string().default(''),
  coverAnimated: z.string().optional(), // animated WebP served as-is from public/
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  robots: z.string().optional(),
  hidden: z.boolean().default(false),
});

const posts = defineCollection({
  loader: byFolder('./src/content/posts'),
  schema: ({ image }) => z.object({
    ...shared(image),
    tags: z.array(z.string()).default([]),
    author: z.string().default('b-baas'),
    // Customer stories: the cover is a client-logo banner (1256×328, logo centred in white space).
    // `photo` (from the client's world) is then the picture on cards and as article cover, with the
    // logo pinned on it as a badge; without a photo the logo banner itself is the picture.
    logoCover: z.boolean().default(false),
    photo: image().optional(),
    photoAlt: z.string().default(""),
  }),
});

const pages = defineCollection({
  loader: byFolder('./src/content/pages'),
  schema: ({ image }) => z.object({
    ...shared(image),
    children: z.array(z.string()).default([]),
    contactCard: z.boolean().default(false), // show e-mail + address below the text
  }),
});

export const collections = { posts, pages };
