import { existsSync } from 'node:fs';

/** A homepage hero chapter as written in home.json (hero.chapters). */
type ChapterData = { chip: string; credit: string; label: string; media: string };
export type HeroChapter = Omit<ChapterData, 'media'> & { src720: string; src1280: string; poster: string };

/** Each chapter's video lives in public/media/home/<media>-{720,1280}.mp4 and <media>-poster.webp. Fails the
 *  build if a file is missing, so a renamed export can't ship as a 404. */
export function heroChapters(chapters: ChapterData[]): HeroChapter[] {
  return chapters.map(({ media, ...c }) => {
    const [src720, src1280, poster] = ['720.mp4', '1280.mp4', 'poster.webp'].map((f) => `/media/home/${media}-${f}`);
    for (const f of [src720, src1280, poster]) if (!existsSync(`public${f}`)) throw new Error(`Hero video missing: public${f}`);
    return { ...c, src720, src1280, poster };
  });
}
