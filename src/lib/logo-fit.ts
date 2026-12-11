// Customer-story logos are 1256x328 banners (`logo.*` next to the story) with the logo small in the
// middle. To pin one on a photo as a badge (LogoBadge.astro), measure the logo itself (the non-white
// area) once at build time and zoom the banner so the logo fills the badge.
import sharp from 'sharp';
import { readdirSync } from 'node:fs';

/** The badge's shape (width / height) and how much of it the logo may fill. */
const BADGE_RATIO = 5 / 2;
const FILL_W = 0.84;
const FILL_H = 0.66;

export type LogoFit = { width: number; left: number; top: number }; // fractions of the badge

const cache = new Map<string, Promise<LogoFit>>();

/** Where to place the banner image inside the badge, for the story at this URL path. */
export const logoFit = (path: string) => {
  if (!cache.has(path)) cache.set(path, measure(path));
  return cache.get(path)!;
};

async function measure(path: string): Promise<LogoFit> {
  const dir = `src/content/posts${path}`;
  const file = readdirSync(dir).find((f) => /^logo\.(png|jpe?g|webp)$/.test(f));
  if (!file) throw new Error(`${dir}: a customer story with logoCover needs a logo.png banner`);
  const { width: W, height: H } = await sharp(`${dir}/${file}`).metadata();
  const { info } = await sharp(`${dir}/${file}`).flatten({ background: '#fff' }).trim({ threshold: 20 })
    .toBuffer({ resolveWithObject: true });
  // the logo's box, as fractions of the banner
  const x = -(info.trimOffsetLeft ?? 0) / W, y = -(info.trimOffsetTop ?? 0) / H;
  const w = info.width / W, h = info.height / H;
  // banner width in badge widths: the largest that keeps the logo inside FILL_W x FILL_H
  const r = H / W;
  const width = Math.min(FILL_W / w, FILL_H / BADGE_RATIO / (r * h));
  // centre the logo: left in badge widths, top in badge heights
  const left = 0.5 - width * (x + w / 2);
  const top = 0.5 - width * r * BADGE_RATIO * (y + h / 2);
  return { width, left, top };
}
