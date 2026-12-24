import { getCollection, type CollectionEntry } from 'astro:content';
import tags from '../data/tags.json';
import authors from '../data/authors.json';
import menus from '../data/menus.json';

export const SITE = {
  name: 'MapGallery',
  legalName: 'MapGallery B.V.',
  title: 'MapGallery, het Nederlandse kaartplatform',
  url: 'https://mapgallery.eu',
  description:
    'MapGallery, het Nederlandse kaartplatform: kaartviewer voor de hele organisatie, in 2D en 3D. Gehost in Nederland, ISO 27001, vaste prijs per organisatie.',
  email: 'info@mapgallery.eu',
  /** Zammad (helpdesk) origin: the contact form creates tickets through its web-form API. */
  zammadUrl: 'https://mapgallery.zammad.com',
  logo: '/media/website/MapGallery-Logo-RGB-XSmall-op-transparant.png',
  shareImage: '/media/website/mapgallery-deventer.jpg',
  address: { street: 'Verlengde Lageweg 19', room: 'Kamer 0.45', postalCode: '1628 PM', locality: 'Hoorn', country: 'NL' },
  linkedin: 'https://www.linkedin.com/company/mapgallery',
  sameAs: [
    'https://www.wikidata.org/wiki/Q142958525',
    'https://www.linkedin.com/company/mapgallery',
    'https://github.com/mapgallery',
    'https://www.softwarecatalogus.nl/pakket/mapgallery',
  ],
};
export const ORG_ID = `${SITE.url}/#organization`;
export const addressLines = [SITE.address.street, SITE.address.room, `${SITE.address.postalCode} ${SITE.address.locality}`];

export { tags, authors, menus };
export type Post = CollectionEntry<'posts'>;
export type Page = CollectionEntry<'pages'>;

/** Absolute URL for a site path. */
export const absUrl = (path: string) => new URL(path, SITE.url).href;
/** Links that leave the site get rel=noopener and, in menus, an external-link icon. */
export const isExternal = (href?: string | null) => !!href && /^https?:/.test(href);
/** "<page> - MapGallery, het Nederlandse kaartplatform" */
export const pageTitle = (title: string) => `${title} - ${SITE.title}`;

/** The one-line summary shown on cards, in feeds and as fallback meta description. */
export const summary = (entry: Post | Page) => entry.data.lead ?? entry.data.excerpt;

/** Listed posts (hidden ones are built but not listed), newest first. */
export async function getPosts() {
  const posts = await getCollection('posts', (p) => !p.data.hidden);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const postsByTag = (posts: Post[], tag: string) => posts.filter((p) => p.data.tags.includes(tag));
/** Tags that get a tag page: the ones in tags.json with at least one listed post. */
export const tagsWithPosts = (posts: Post[]) => tags.filter((t) => postsByTag(posts, t.slug).length > 0);
/** `sizes` for an image in a .card-grid card (3 / 2 / 1 columns). */
export const cardImageSizes = '(min-width: 1240px) 370px, (min-width: 1000px) 30vw, (min-width: 700px) 46vw, 92vw';

const tagNames = new Map(tags.map((t) => [t.slug, t.name]));
export const tagName = (slug: string) => tagNames.get(slug) ?? slug;
export const authorName = (slug: string) => {
  const author = authors.find((a) => a.slug === slug);
  if (!author) throw new Error(`Unknown author "${slug}": add it to src/data/authors.json`);
  return author.name;
};

const fmt = new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
export const formatDate = (d: Date) => fmt.format(d);

export function contactSource(path: string) {
  const slug = path.split('/').filter(Boolean).pop() || 'home';
  if (slug === 'alternatieven-kaartviewer') return 'vergelijking';
  if (slug === 'kaartviewer-keuzehulp') return 'keuzehulp';
  if (slug === 'gemaakt-met-mapgallery') return 'viewer';
  return slug;
}
