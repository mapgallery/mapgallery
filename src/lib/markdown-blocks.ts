// Custom Markdown blocks, as satteri directives (astro.config.mjs turns on `directive`):
//
//   ::protocols            the full protocols & formats panel (src/data/protocols.json)
//
//   :::faq                 an FAQ accordion: each ### heading is a question, the Markdown up to
//   ### Wat kost het?      the next ### its answer. Optional attributes: {name=faq} makes it
//                          exclusive (one item open at a time), {open} opens the first item.
//   Het antwoord.
//   :::
//
// The questions are also handed back as `faq` (FaqEntry[]) in the frontmatter data, for the FAQPage
// structured data: Astro exposes it as `remarkPluginFrontmatter.faq`.
//
// `directive` also reads `:word` in running text as an inline directive ("12:30" → "12" + ":30");
// those are put back as the text they were. Restart the dev server after changing protocols.json.
import type { ContainerDirective, LeafDirective, TextDirective, MdastNode, MdastContent, MdastVisitorContext } from 'satteri';
import { protocolsHtml } from './protocols';

/** Markdown features for the site processor and for renderFaq (src/lib/faq.ts). */
export const features = { gfm: true, smartPunctuation: true, directive: true };

export type FaqEntry = { question: string; text: string };

const leafBlocks: Record<string, () => string> = { protocols: protocolsHtml };
const FAQ_ATTRIBUTES = new Set(['name', 'open']);

// Plain text for structured data, as a reader sees it: no raw HTML, a space at line breaks and
// between blocks (paragraphs, list items, cells).
const INLINE = new Set(['paragraph', 'heading', 'emphasis', 'strong', 'delete', 'link', 'linkReference', 'tableCell']);
const text = (n: MdastNode): string =>
  n.type === 'html' ? '' : n.type === 'break' ? ' ' : 'value' in n ? String(n.value)
    : 'children' in n ? (n.children as MdastNode[]).map(text).join(INLINE.has(n.type) ? '' : ' ') : '';
const plainText = (nodes: MdastNode[]) => nodes.map(text).join(' ').replace(/\s+/g, ' ').trim();

const el = (tag: string, props: Record<string, unknown>, children: unknown[]) =>
  ({ type: `faq-${tag}`, data: { hName: tag, hProperties: props }, children }) as unknown as MdastContent;

// A directive we don't own: put back the text it was parsed from, or fail if that would lose something.
const restore = (node: TextDirective | LeafDirective, ctx: MdastVisitorContext, prefix: string) => {
  if (node.children?.length || Object.keys(node.attributes ?? {}).length)
    throw new Error(`Write "${prefix}${node.name}[…]{…}" differently: it reads as a Markdown directive`);
  const text = { type: 'text', value: prefix + node.name } as MdastContent;
  ctx.replaceNode(node, node.type === 'leafDirective' ? ({ type: 'paragraph', children: [text] } as MdastContent) : text);
};

export const markdownBlocks = {
  name: 'markdown-blocks',
  containerDirective(node: ContainerDirective, ctx: MdastVisitorContext) {
    if (node.name !== 'faq') throw new Error(`Unknown Markdown block :::${node.name} (only :::faq exists)`);
    const attrs = node.attributes ?? {};
    const unknown = Object.keys(attrs).filter((k) => !FAQ_ATTRIBUTES.has(k));
    if (unknown.length) throw new Error(`:::faq has unknown attributes: ${unknown.join(', ')}`);
    const items: { question: MdastNode & { children: MdastNode[] }; answer: MdastNode[] }[] = [];
    for (const child of node.children as MdastNode[]) {
      if (child.type === 'heading' && child.depth === 3) items.push({ question: child as any, answer: [] });
      else if (items.length) items.at(-1)!.answer.push(child);
      else throw new Error(':::faq must start with a ### question');
    }
    if (!items.length) throw new Error(':::faq has no ### questions');
    const fm = (ctx.data as { astro?: { frontmatter?: { faq?: FaqEntry[] } } }).astro?.frontmatter;
    if (fm) fm.faq = [
      ...(fm.faq ?? []),
      ...items.map((it) => ({ question: plainText([it.question]), text: plainText(it.answer) })),
    ];
    ctx.replaceNode(node, el('div', { className: ['faq'] }, items.map((it, i) =>
      el('details', { className: ['faq__item'], ...(attrs.name ? { name: attrs.name } : {}), ...('open' in attrs && i === 0 ? { open: true } : {}) }, [
        el('summary', {}, it.question.children),
        el('div', { className: ['faq__answer'] }, it.answer),
      ]))));
  },
  leafDirective(node: LeafDirective, ctx: MdastVisitorContext) {
    const block = leafBlocks[node.name];
    if (!block) return restore(node, ctx, '::');
    if (node.children?.length || Object.keys(node.attributes ?? {}).length) throw new Error(`::${node.name} takes no label or attributes`);
    ctx.replaceNode(node, { type: 'html', value: block() } as MdastContent);
  },
  textDirective: (node: TextDirective, ctx: MdastVisitorContext) => restore(node, ctx, ':'),
};
