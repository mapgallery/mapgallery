import { getPosts, summary, absUrl, SITE } from '../lib/site';

export async function GET() {
  const posts = await getPosts();
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: SITE.title,
    home_page_url: absUrl('/'),
    feed_url: absUrl('/feed.json'),
    language: 'nl',
    items: posts.map((p) => ({
      id: absUrl(p.data.path),
      url: absUrl(p.data.path),
      title: p.data.title,
      summary: summary(p),
      content_text: summary(p),
      date_published: p.data.date.toISOString(),
      date_modified: (p.data.updated ?? p.data.date).toISOString(),
    })),
  };
  return new Response(JSON.stringify(feed, null, 2), { headers: { 'Content-Type': 'application/feed+json' } });
}
