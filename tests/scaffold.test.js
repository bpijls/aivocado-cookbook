import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createMd } from '../src/markdown.js';
import { canRandomise, defaults, fallback, fill, parseScaffold, randomise } from '../src/scaffold.js';

const SOURCE = `Plek
Ideeën | regels 5
Toon | lijst: vrolijk, zakelijk
Woorden | schuif: 10-60, 5
Voor wie | meerdere: kinderen, studenten, ouderen
Uitleg | aan: Leg uit waarom.
---
Bij {{ Plek }} in een {{Toon}} toon, {{ Woorden }} woorden, voor {{ Voor wie }}.

{{ Uitleg }}

{{ Ideeën }}`;
const scaffold = parseScaffold(SOURCE);

describe('parseScaffold', () => {
  it('leaves a prompt without --- alone', () => expect(parseScaffold('Noem [iets] - nu')).toBeNull());
  it('reads every kind, and the English aliases', () => {
    expect(scaffold.fields.map((f) => f.kind)).toEqual(['text', 'lines', 'list', 'slider', 'multi', 'switch']);
    const en = parseScaffold('a | text\nb | lines\nc | list x; y, z\nd | slider 0, 1, 0.25\ne | multi: p\nf | switch: S.\n---\n{{a}}{{b}}{{c}}{{d}}{{e}}{{f}}');
    expect(en.fields.map((f) => f.kind)).toEqual(['text', 'lines', 'list', 'slider', 'multi', 'switch']);
    expect(en.fields[2].options).toEqual(['x', 'y, z']);
  });
  it.each([
    ['an unknown kind', 'a | kleur: x\n---\n{{a}}', /unknown kind/],
    ['no options', 'a | lijst:\n---\n{{a}}', /no options/],
    ['a switch without a sentence', 'a | aan\n---\n{{a}}', /no sentence/],
    ['a bad range', 'a | schuif: 5-5\n---\n{{a}}', /min must be below max/],
    ['a range that is not numbers', 'a | schuif: veel\n---\n{{a}}', /expected min-max/],
    ['an undeclared name', 'a\n---\n{{a}} {{b}}', /without an element/],
    ['an unused element', 'a\nb\n---\n{{a}}', /not used/],
    ['a double element', 'a\na\n---\n{{a}}', /twice/],
    ['no elements', '---\nx', /no elements/],
  ])('rejects %s', (_n, source, message) => expect(() => parseScaffold(source)).toThrow(message));
});

describe('fill', () => {
  it('starts from the defaults and drops the lines that stay empty', () => {
    expect(fill(scaffold, defaults(scaffold.fields))).toBe('Bij [Plek] in een vrolijk toon, 35 woorden, voor [Voor wie].\n\n[Ideeën]');
  });
  it('joins picks in Dutch and adds the switch sentence', () => {
    const values = { ...defaults(scaffold.fields), Plek: 'het plein', 'Voor wie': ['kinderen', 'studenten', 'ouderen'], Uitleg: true, Ideeën: 'a\nb' };
    expect(fill(scaffold, values)).toBe('Bij het plein in een vrolijk toon, 35 woorden, voor kinderen, studenten en ouderen.\n\nLeg uit waarom.\n\na\nb');
  });
  it('shows the choices in place without JavaScript', () => {
    expect(fallback(scaffold)).toContain('Bij [Plek] in een [vrolijk / zakelijk] toon, [10 tot 60] woorden');
    expect(fallback(scaffold)).toContain('[Leg uit waarom.]');
  });
});

describe('randomise', () => {
  it('changes choices, keeps typed text, stays on a step', () => {
    const values = { ...defaults(scaffold.fields), Plek: 'hier' };
    for (const r of [0, 0.3, 0.999]) {
      const next = randomise(scaffold.fields, values, () => r);
      expect(next.Plek).toBe('hier');
      expect(next.Woorden % 5).toBe(0);
      expect(next.Woorden).toBeGreaterThanOrEqual(10);
      expect(next.Woorden).toBeLessThanOrEqual(60);
      expect(next['Voor wie'].length).toBeGreaterThan(0);
    }
    expect(canRandomise(parseScaffold('a\n---\n{{a}}').fields)).toBe(false);
  });
});

describe('rendering', () => {
  const md = createMd();
  it('renders hidden controls with unique ids and escapes what authors write', () => {
    const block = '```prompt\n<b> | lijst: "x", <i>\n---\n{{ <b> }}\n```\n';
    const html = md.render(block + block);
    expect(html).toContain('<div class="fields" hidden>');
    expect(html).not.toMatch(/<b>|<i>/);
    expect(html).toContain('id="p1-0"');
    expect(html).toContain('id="p2-0"');
  });
  it('keeps a plain prompt as it was', () => expect(md.render('```prompt\nHoi\n```')).not.toContain('scaffold'));
  it('has a working example in the author template', () => {
    const block = /```prompt\n([\s\S]*?)\n```/.exec(readFileSync('content/_sjabloon.md', 'utf8'))[1];
    expect(parseScaffold(block).fields).toHaveLength(6);
  });
});
