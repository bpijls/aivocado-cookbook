import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { CATEGORIES, build, checkRecipe } from '../scripts/build.js';
import { createMd } from '../src/markdown.js';

const RECIPE = '---\ntitel: Test\n---\n## Introductie\nHallo\n## Ingrediënten\n- a\n## Variaties\n- b\n## Controle\n- [ ] c\n';
const temps = [];
const temp = () => temps[temps.push(mkdtempSync(path.join(tmpdir(), 'cookbook-'))) - 1];
afterEach(() => temps.splice(0).forEach((d) => rmSync(d, { recursive: true, force: true })));

function content(files) {
  const dir = temp();
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    writeFileSync(path.join(dir, name), text);
  }
  return dir;
}
const run = (contentDir, opts) => {
  const outDir = temp();
  build({ contentDir, outDir, ...opts });
  return { outDir, read: (p) => readFileSync(path.join(outDir, p), 'utf8') };
};

describe('recipe format', () => {
  it('accepts extra sections between Ingrediënten and Variaties', () => {
    expect(checkRecipe('## Introductie\n## Ingrediënten\n## Aan de slag\n## Variaties\n## Controle')).toBeNull();
  });
  it.each([
    ['a missing section', '## Introductie\n## Ingrediënten\n## Variaties'],
    ['a wrong order', '## Ingrediënten\n## Introductie\n## Variaties\n## Controle'],
    ['a section after Controle', '## Introductie\n## Ingrediënten\n## Variaties\n## Controle\n## Meer'],
    ['headings inside a code block', '```\n## Introductie\n## Ingrediënten\n## Variaties\n## Controle\n```'],
  ])('rejects %s', (_name, body) => expect(checkRecipe(body)).not.toBeNull());

  it('names the file that is wrong', () => {
    const dir = content({ 'recepten/genereren/kapot.md': '---\ntitel: Kapot\n---\n## Introductie\n' });
    expect(() => run(dir)).toThrow(/kapot\.md/);
  });
  it('rejects a missing title and an unknown category', () => {
    expect(() => run(content({ 'handleidingen/a.md': '---\n---\nx' }))).toThrow(/front matter|titel/);
    expect(() => run(content({ 'recepten/bakken/a.md': RECIPE }))).toThrow(/recipes go in one of/);
  });
});

describe('renderer', () => {
  const md = createMd();
  it('gives a prompt fence a copy button', () => {
    const html = md.render('```prompt\nDoe <iets>\n```');
    expect(html).toContain('class="copy"');
    expect(html).toContain('Doe &lt;iets&gt;');
  });
  it('escapes raw HTML', () => expect(md.render('<script>alert(1)</script>')).not.toContain('<script>'));
  it('links .md files to their page and opens only external links in a new tab', () => {
    expect(md.render('[a](../x/y.md#z)')).toBe('<p><a href="../x/y.html#z">a</a></p>\n');
    expect(md.render('[a](https://example.com/y.md)')).toContain('href="https://example.com/y.md" target="_blank"');
  });
});

describe('the real content', () => {
  const dir = path.resolve('content');
  it('has a recipe in every category', () => {
    for (const c of CATEGORIES) expect(readdirSync(path.join(dir, 'recepten', c.id)).length).toBeGreaterThan(0);
  });
  it('builds, and every relative link and llms.txt link exists', () => {
    const { outDir } = run(dir, { siteUrl: 'https://example.test/site' });
    const files = readdirSync(outDir, { recursive: true }).filter((f) => /\.(html|md|txt)$/.test(f));
    const missing = [];
    for (const file of files.filter((f) => f !== 'llms-full.txt')) {
      const text = readFileSync(path.join(outDir, file), 'utf8');
      const links = [...text.matchAll(file.endsWith('.html') ? /(?:href|src|data-md)="([^"]+)"/g : /\]\(([^)]+)\)/g)].map((m) => m[1]);
      for (let link of links) {
        link = link.split('#')[0].replace('https://example.test/site/', path.relative(path.dirname(path.join(outDir, file)), outDir) + '/').replace(/^\//, '');
        if (link && !/^[a-z]+:/i.test(link) && !existsSync(path.resolve(outDir, path.dirname(file), link))) missing.push(`${file} → ${link}`);
      }
    }
    expect(missing).toEqual([]);
  });
});
