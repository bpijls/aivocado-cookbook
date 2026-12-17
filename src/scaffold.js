// Prompt scaffolds: element lines, a --- line, then a template with {{ name }} placeholders.
// Shared by the build and the browser, so no imports. Line syntax as in Noted's form fields:
//   name                      text box          name | regels 5           larger text box
//   name | lijst: a, b        drop-down         name | schuif: 10-60, 5   slider (min-max, step)
//   name | meerdere: a, b     pick several      name | aan: A sentence.   switch that adds it

const KIND = {
  tekst: 'text', text: 'text', regels: 'lines', lines: 'lines', lijst: 'list', list: 'list',
  schuif: 'slider', slider: 'slider', meerdere: 'multi', multi: 'multi', aan: 'switch', switch: 'switch',
};
const SPLIT = /^[ \t]*---[ \t]*$/m;
const PLACEHOLDER = /\{\{\s*([^{}\n]*?)\s*\}\}/g;

function sliderNumbers(rest) {
  const parts = rest
    .replace(/(\d)\s*-\s*(?=-?\d)/g, '$1 ')
    .split(/\s*(?:,|;|\.\.|–|\bto\b|\btot\b|\s)\s*/i)
    .filter(Boolean);
  const nums = parts.map(Number);
  return parts.length >= 2 && parts.length <= 3 && nums.every(Number.isFinite) ? nums : null;
}

function parseField(line) {
  const bar = line.indexOf('|');
  const name = (bar < 0 ? line : line.slice(0, bar)).trim();
  const fail = (why) => {
    throw new Error(`prompt element "${line.trim()}": ${why}`);
  };
  if (!name || /[{}]/.test(name)) fail('expected "name" or "name | kind: options"');
  if (bar < 0) return { name, kind: 'text' };
  const m = /^\s*([a-z]+)\s*:?\s*(.*)$/i.exec(line.slice(bar + 1));
  const kind = m && KIND[m[1].toLowerCase()];
  if (!kind) fail(`unknown kind, use one of: ${Object.keys(KIND).join(', ')}`);
  const rest = m[2].trim();
  if (kind === 'list' || kind === 'multi') {
    const options = [...new Set(rest.split(rest.includes(';') ? ';' : ',').map((x) => x.trim()).filter(Boolean))];
    if (!options.length) fail('no options');
    return { name, kind, options };
  }
  if (kind === 'switch') return rest ? { name, kind, sentence: rest } : fail('no sentence to add');
  if (kind === 'lines') return { name, kind, rows: Math.min(30, Math.max(1, Number(/\d+/.exec(rest)?.[0]) || 3)) };
  if (kind === 'slider') {
    const [min, max, step = 1] = sliderNumbers(rest) || fail('expected min-max or min-max, step');
    if (!(min < max) || !(step > 0) || step > max - min) fail('min must be below max, and the step must fit between them');
    return { name, kind, min, max, step };
  }
  return { name, kind };
}

// → { fields, template }, or null for a plain prompt (no --- line). Throws on a mistake.
export function parseScaffold(source) {
  const split = SPLIT.exec(source);
  if (!split) return null;
  const fields = source.slice(0, split.index).split('\n').filter((l) => l.trim()).map(parseField);
  const template = source.slice(split.index + split[0].length).replace(/^\n/, '').trimEnd();
  if (!fields.length) throw new Error('prompt has a --- line but no elements above it');
  const names = fields.map((f) => f.name);
  const twice = names.find((n, i) => names.indexOf(n) !== i);
  if (twice) throw new Error(`prompt element "${twice}" is declared twice`);
  const used = new Set([...template.matchAll(PLACEHOLDER)].map((m) => m[1]));
  for (const n of used) if (!names.includes(n)) throw new Error(`prompt uses {{ ${n} }} without an element of that name`);
  for (const n of names) if (!used.has(n)) throw new Error(`prompt element "${n}" is not used in the template`);
  return { fields, template };
}

// The slider's middle, on a step.
function middle({ min, max, step }) {
  const decimals = (String(step).split('.')[1] || '').length;
  return Number((min + Math.round((max - min) / 2 / step) * step).toFixed(decimals));
}

export function defaults(fields) {
  return Object.fromEntries(
    fields.map((f) => [f.name, f.kind === 'list' ? f.options[0] : f.kind === 'slider' ? middle(f) : f.kind === 'multi' ? [] : f.kind === 'switch' ? false : '']),
  );
}

const joinDutch = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} en ${items.at(-1)}` : items[0] || '');

function valueText(f, v) {
  if (f.kind === 'multi') return joinDutch(v);
  if (f.kind === 'switch') return v ? f.sentence : '';
  if (f.kind === 'text' || f.kind === 'lines') return String(v).trim() || `[${f.name}]`;
  return String(v);
}

// What a reader without JavaScript (or an AI reading the page) sees: the choices, in place.
function choiceText(f) {
  if (f.kind === 'list' || f.kind === 'multi') return `[${f.options.join(' / ')}]`;
  if (f.kind === 'slider') return `[${f.min} tot ${f.max}]`;
  if (f.kind === 'switch') return `[${f.sentence}]`;
  return `[${f.name}]`;
}

function substitute({ fields, template }, text) {
  const byName = new Map(fields.map((f) => [f.name, f]));
  return template
    .split('\n')
    .flatMap((line) => {
      if (!line.match(PLACEHOLDER)) return [line];
      // A line holding only placeholders that come out empty disappears.
      const alone = !line.replace(PLACEHOLDER, '').trim();
      if (alone && [...line.matchAll(PLACEHOLDER)].every((m) => !text(byName.get(m[1])))) return [];
      const out = line.replace(PLACEHOLDER, (_m, name) => {
        const f = byName.get(name);
        // Nothing picked in the middle of a sentence would leave a hole.
        return text(f) || (f.kind === 'multi' ? `[${f.name}]` : '');
      });
      return [out.trimEnd()];
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export const fill = (scaffold, values) => substitute(scaffold, (f) => valueText(f, values[f.name]));
export const fallback = (scaffold) => substitute(scaffold, choiceText);

export const canRandomise = (fields) => fields.some((f) => f.kind !== 'text' && f.kind !== 'lines');

// New choices for everything that offers one; typed text stays.
export function randomise(fields, values, random = Math.random) {
  const pick = (n) => Math.floor(random() * n);
  const next = { ...values };
  for (const f of fields) {
    if (f.kind === 'list') next[f.name] = f.options[pick(f.options.length)];
    else if (f.kind === 'switch') next[f.name] = random() < 0.5;
    else if (f.kind === 'slider') {
      const decimals = (String(f.step).split('.')[1] || '').length;
      next[f.name] = Number((f.min + pick(Math.floor((f.max - f.min) / f.step + 1e-9) + 1) * f.step).toFixed(decimals));
    } else if (f.kind === 'multi') {
      const some = f.options.filter(() => random() < 0.5);
      next[f.name] = some.length ? some : [f.options[pick(f.options.length)]];
    }
  }
  return next;
}
