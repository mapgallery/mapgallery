// Tabler-style outline icons (24×24, stroked): sectors, protocol groups, data sources and the nav.
export const iconPaths: Record<string, string> = {
  building: 'M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16',
  road: 'M4 19 8 5M16 5l4 14M12 8V6M12 13v-2M12 18v-2',
  droplet: 'M7.5 19.4c2.6 2.1 6.4 2.1 9 0 2.6-2.1 3.26-5.7 1.57-8.55l-4.9-7.26a1.4 1.4 0 0 0-2.34 0l-4.9 7.26C4.24 13.7 4.9 17.3 7.5 19.4z',
  tower: 'M5 3h1a1 1 0 0 1 1 1v2h3V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2h3V4a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v4.4a2 2 0 0 1-.34 1.1l-1.32 2a2 2 0 0 0-.34 1.1V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-7.4a2 2 0 0 0-.34-1.1l-1.32-2A2 2 0 0 1 5 8.4V4a1 1 0 0 1 1-1zM10 21v-5a2 2 0 1 1 4 0v5',
  bandage: 'M14 12v.01M10 12v.01M12 10v.01M12 14v.01M4.5 12.5l8-8a4.95 4.95 0 0 1 7 7l-8 8a4.95 4.95 0 0 1-7-7',
  firetruck: 'M3 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 18h8m4 0h2v-6a5 5 0 0 0-5-5h-1l1.5 5H21M12 18V7h3M3 17v-5h9M3 9l18-6M6 12V8',
  external: 'M12 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6M11 13l9-9M15 4h5v5',
  chevron: 'm6 9 6 6 6-6',
  layers: 'M12 4 4 8l8 4 8-4-8-4M4 12l8 4 8-4M4 16l8 4 8-4',
  tiles: 'M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM14 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1zM4 15a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM14 15a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z',
  upload: 'M7 18a4.6 4.4 0 0 1 0-9 5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1M9 15l3-3 3 3M12 12v9',
  pulse: 'M3 12h4l3 8 4-16 3 8h4',
  globe: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18',
  sheet: 'M14 3v4a1 1 0 0 0 1 1h4M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2zM8 11h8v7H8zM8 15h8M11 11v7',
  cube: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM12 22V12M12 12l8.73-5.04M3.27 6.96 12 12',
};

/** Icon tints: the colours of the logo, cycled (set as `--c` on an `.icon-chip`). */
const tints = ['var(--sky)', 'var(--green)', 'var(--orange)', 'var(--blue-bright)'];
export const tint = (i: number) => `--c:${tints[i % tints.length]}`;

/** An icon as an SVG string (Icon.astro renders this; generated HTML uses it directly). */
export const iconSvg = (name: string, size = 24, cls?: string) =>
  `<svg${cls ? ` class="${cls}"` : ''} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPaths[name] ?? ''}"/></svg>`;
