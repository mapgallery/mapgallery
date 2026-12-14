import { getCollection } from 'astro:content';
import { absUrl } from '../lib/site';
import { esc } from '../lib/html';
import home from '../data/home.json';

// Homepage plus every indexable, non-hidden post and page.
export async function GET() {
  const [posts, pages] = await Promise.all([getCollection('posts'), getCollection('pages')]);
  const entries = [...posts, ...pages]
    .filter((e) => !e.data.hidden && !(e.data.robots ?? '').includes('noindex'))
    .sort((a, b) => a.data.path.localeCompare(b.data.path));
  const url = (path: string, mod?: Date) =>
    `<url><loc>${esc(absUrl(path))}</loc>${mod ? `<lastmod>${mod.toISOString()}</lastmod>` : ''}</url>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${url('/', new Date(home.updated))}
${entries.map((e) => url(e.data.path, e.data.updated ?? e.data.date)).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
