// FAQs kept as data (home.json: `{ question, answer }` with Markdown answers) are rendered through the
// same :::faq block as the FAQs written in pages (src/lib/markdown-blocks.ts), so both give the same
// markup and the same structured data.
import { markdownToHtml } from 'satteri';
import { markdownBlocks, features, type FaqEntry } from './markdown-blocks';

/** The accordion HTML and the questions for faqLd. `attributes` as on :::faq, e.g. '{name=faq open}'. */
export const renderFaq = (items: { question: string; answer: string }[], attributes = '') => {
  // Questions become ### headings and answers sit inside :::faq, so neither may carry their own structure.
  for (const f of items) {
    if (/[\n*_`#<>[\]]/.test(f.question)) throw new Error(`FAQ question "${f.question}": one line, no Markdown characters (* _ \` # < > [ ])`);
    if (/^(#{1,6} |:::)/m.test(f.answer)) throw new Error(`FAQ answer to "${f.question}" has a heading or ::: line`);
  }
  const source = `:::faq${attributes}\n${items.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}\n:::\n`;
  const { html, data } = markdownToHtml(source, { features, mdastPlugins: [markdownBlocks], data: { astro: { frontmatter: {} } } });
  return { html, faq: ((data as any).astro.frontmatter.faq ?? []) as FaqEntry[] };
};

/** FAQPage structured data for the questions shown on a page (pass to Base's `jsonLd`). */
export const faqLd = (items: FaqEntry[]) => items.length > 0 ? {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.text } })),
} : undefined;
