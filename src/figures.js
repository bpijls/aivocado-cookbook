// The same thirty dots, arranged as each field works. Used at build time: the pages get plain SVG,
// and the home page's large figure gets all arrangements as data for client.js to move between.

const N = 30;
const all = (fn) => Array.from({ length: N }, (_, i) => ({ r: 4.5, o: 1, hollow: false, ...fn(i) }));
const round = (n) => Math.round(n * 10) / 10;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const spiral = (i, cx, cy, gap) => ({ x: round(cx + gap * Math.sqrt(i) * Math.cos(i * GOLDEN)), y: round(cy + gap * Math.sqrt(i) * Math.sin(i * GOLDEN)) });

export const FIGURES = {
  // Not sorted yet: where the home page starts.
  los: all((i) => ({ x: round(12 + ((i * 73) % 216) + ((i * 7) % 5)), y: round(12 + ((i * 47) % 134)) })),
  // Many new things out of one.
  genereren: all((i) => ({ ...spiral(i, 120, 80, 13), r: i ? round(2.5 + i / 8) : 11 })),
  // Into boxes that exist beforehand.
  classificeren: all((i) => {
    const box = i % 3;
    const n = Math.floor(i / 3);
    return { x: 26 + box * 80 + (n % 3) * 14, y: 116 - Math.floor(n / 3) * 16 };
  }),
  // One picked out of many.
  aanbevelen: all((i) => ({ x: 45 + (i % 6) * 30, y: 24 + Math.floor(i / 6) * 28, ...(i === 15 ? { r: 12 } : { o: 0.3 }) })),
  // What happened, and where it goes next.
  voorspellen: all((i) => ({ x: round(12 + i * 7.4), y: round(132 - i * 3.6 + 13 * Math.sin(i / 2.6)), r: 3.8, hollow: i > 21 })),
  // Groups found without boxes.
  clusteren: all((i) => {
    if (i < 13) return spiral(i, 62, 58, 10);
    if (i < 23) return spiral(i - 13, 176, 48, 10);
    return spiral(i - 23, 132, 122, 10);
  }),
};

// Lines that belong to one arrangement only.
const EXTRAS = {
  classificeren: '<path d="M16 60V128H64V60M96 60V128H144V60M176 60V128H224V60"/>',
  aanbevelen: '<circle cx="135" cy="80" r="19"/>',
};

const extra = (id) => (EXTRAS[id] ? `<g class="extra" data-for="${id}">${EXTRAS[id]}</g>` : '');

export function figure(id, { stage = false } = {}) {
  const dots = FIGURES[id]
    .map((d) => `<circle class="dot${d.hollow ? ' hollow' : ''}" cx="${d.x}" cy="${d.y}" r="${d.r}" opacity="${d.o}"/>`)
    .join('');
  const attrs = stage ? ` id="stage" data-figures='${JSON.stringify(FIGURES)}'` : '';
  const extras = stage ? Object.keys(EXTRAS).map(extra).join('') : extra(id);
  return `<svg class="figure" viewBox="0 0 240 160" aria-hidden="true"${attrs}>${extras}${dots}</svg>`;
}
