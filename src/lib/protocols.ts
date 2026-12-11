// The supported protocols and formats (src/data/protocols.json), as one panel. Used in Markdown via
// `::protocols` (see markdown-blocks.ts).
import protocols from '../data/protocols.json';
import { iconSvg, tint } from './icons';
import { esc } from './html';

export { protocols };

export const protocolsHtml = () =>
  `<div class="panel protocols" id="standaarden"><h3 class="protocols__title">Ondersteunde protocollen en formaten</h3>` +
  protocols.map((g, i) =>
    `<div class="protocols__group"><h4 class="protocols__label icon-label"><span class="icon-chip" style="${tint(i)}">${iconSvg(g.icon, 18)}</span>${esc(g.label)}</h4>` +
    `<ul class="protocols__chips">${g.items.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('') +
  `</div>`;
