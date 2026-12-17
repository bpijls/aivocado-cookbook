// content/*.md → dist/: an HTML page and a plain .md file for every page, plus llms.txt.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import hljs from 'highlight.js/lib/common';
import katex from 'katex';
import { parse as parseYaml } from 'yaml';
import { createMd, splitFrontMatter } from '../src/markdown.js';
import { figure } from '../src/figures.js';
import { parseScaffold } from '../src/scaffold.js';
import { copyPage, esc, hand, page, titles } from '../src/template.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

export const CATEGORIES = [
  { id: 'genereren', name: 'Genereren', text: 'AI maakt iets nieuws: tekst, beeld, geluid of code.' },
  { id: 'classificeren', name: 'Classificeren', text: 'AI deelt dingen in bij groepen die jij vooraf kiest.' },
  { id: 'aanbevelen', name: 'Aanbevelen', text: 'AI stelt voor wat bij iemand past.' },
  { id: 'voorspellen', name: 'Voorspellen', text: 'AI schat op basis van voorbeelden wat er gaat gebeuren.' },
  { id: 'clusteren', name: 'Clusteren', text: 'AI zoekt zelf groepen in een verzameling.' },
];

const md = createMd({
  highlight: (code, lang) => (lang && hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang, ignoreIllegals: true }).value : ''),
});

const renderMath = (tex, display) => katex.renderToString(tex, { displayMode: display, throwOnError: false, trust: false });

const SUMMARY = 'Recepten om met AI zelf dingen te maken en te testen.';
const INTRO =
  'Hier vind je recepten om met AI zelf iets te maken en uit te proberen. Je hoeft niet te kunnen programmeren. Volg een recept, verander het gerust en kijk wat er gebeurt.';

// The page's ## headings, in order (a ## inside a code block does not count).
function headings(body) {
  const tokens = md.parse(body, {});
  return tokens.flatMap((t, i) => (t.type === 'heading_open' && t.tag === 'h2' && t.level === 0 ? [tokens[i + 1].content.trim()] : []));
}

// Introductie, Ingrediënten, (anything), Variaties, Controle.
export function checkRecipe(body) {
  const found = headings(body);
  const n = found.length;
  const ok = found[0] === 'Introductie' && found[1] === 'Ingrediënten' && found[n - 2] === 'Variaties' && found[n - 1] === 'Controle';
  return ok ? null : `expected "## Introductie", "## Ingrediënten", …, "## Variaties", "## Controle"; found: ${found.join(', ') || 'no ## headings'}`;
}

// The first paragraph as plain text, for cards, descriptions and llms.txt.
function summary(body) {
  const tokens = md.parse(body, {});
  const i = tokens.findIndex((t) => t.type === 'paragraph_open' && t.level === 0);
  if (i < 0) return '';
  const text = tokens[i + 1].children
    .map((c) => (c.type === 'softbreak' || c.type === 'hardbreak' ? ' ' : ['text', 'code_inline'].includes(c.type) ? c.content : ''))
    .join('')
    .trim();
  return text.length > 160 ? `${text.slice(0, 160).replace(/\s+\S*$/, '')}…` : text;
}

function readPage(file) {
  const fail = (message) => {
    throw new Error(`${file}: ${message}`);
  };
  const { front, body } = splitFrontMatter(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
  if (front === null) fail('no front matter (--- titel: … ---) at the top');
  let data;
  try {
    data = parseYaml(front);
  } catch (e) {
    fail(`front matter is not valid YAML: ${e.message}`);
  }
  if (!data?.titel) fail('no "titel" in the front matter');
  for (const token of md.parse(body, {})) {
    if (token.type !== 'fence' || token.info.trim().toLowerCase() !== 'prompt') continue;
    try {
      parseScaffold(token.content);
    } catch (e) {
      fail(e.message);
    }
  }
  return { file, slug: path.basename(file, '.md'), title: String(data.titel), order: data.volgorde ?? 999, body: body.trim(), summary: summary(body), fail };
}

const list = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }) : []);

function readFolder(dir) {
  return list(dir)
    .filter((f) => f.isFile() && f.name.endsWith('.md'))
    .map((f) => {
      if (f.name === 'index.md') throw new Error(`${path.join(dir, f.name)}: "index" is the name of the overview page`);
      return readPage(path.join(dir, f.name));
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'nl'));
}

export function readContent(contentDir) {
  const recipeDir = path.join(contentDir, 'recepten');
  for (const entry of list(recipeDir)) {
    if (!CATEGORIES.some((c) => c.id === entry.name)) {
      throw new Error(`${path.join(recipeDir, entry.name)}: recipes go in one of: ${CATEGORIES.map((c) => c.id).join(', ')}`);
    }
  }
  const categories = CATEGORIES.map((c) => {
    const recipes = readFolder(path.join(recipeDir, c.id));
    for (const r of recipes) {
      const error = checkRecipe(r.body);
      if (error) r.fail(error);
    }
    return { ...c, recipes };
  });
  return { categories, manuals: readFolder(path.join(contentDir, 'handleidingen')) };
}

export function build({ contentDir = path.join(ROOT, 'content'), outDir = path.join(ROOT, 'dist'), siteUrl = process.env.SITE_URL || '' } = {}) {
  const { categories, manuals } = readContent(contentDir);
  const base = siteUrl && `${siteUrl.replace(/\/+$/, '')}/`;
  const url = (p) => `${base}${p}`;
  const write = (p, text) => {
    mkdirSync(path.dirname(path.join(outDir, p)), { recursive: true });
    writeFileSync(path.join(outDir, p), text);
  };
  let usesMath = false;
  let usesMermaid = false;

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  // Images and other files next to the Markdown keep their place.
  for (const dir of ['recepten', 'handleidingen']) {
    const from = path.join(contentDir, dir);
    if (existsSync(from)) cpSync(from, path.join(outDir, dir), { recursive: true, filter: (f) => !f.endsWith('.md') });
  }

  // One content page: dist/<dir>/<slug>.html + .md. → its Markdown.
  const article = (p, dir, label, category) => {
    const root = '../'.repeat(dir.split('/').length);
    const html = md.render(p.body, { renderMath });
    const math = html.includes('class="katex');
    usesMath ||= math;
    usesMermaid ||= html.includes('<pre class="mermaid">');
    const markdown = `# ${p.title}\n\n_${label}_\n\n${p.body}\n`;
    write(`${dir}/${p.slug}.md`, markdown);
    write(
      `${dir}/${p.slug}.html`,
      page({
        root,
        math,
        field: category?.id,
        title: `${p.title} · Cookbook`,
        description: p.summary,
        markdownHref: `${p.slug}.md`,
        content: `<article>
<header class="band">
<div class="column">
<p class="crumb">${category ? `<a href="${root}index.html#${category.id}">Recept in ${category.name}</a>` : '<a href="index.html">Handleiding</a>'}</p>
<h1>${esc(p.title)}</h1>
</div>
${category ? figure(category.id) : ''}
</header>
<div class="column">
${copyPage(`${p.slug}.md`)}
<div class="md-body">
${html}</div>
</div>
</article>`,
      }),
    );
    return markdown;
  };

  const full = [];
  for (const c of categories) for (const r of c.recipes) full.push(article(r, `recepten/${c.id}`, `Recept · ${c.name}`, c));
  for (const m of manuals) full.push(article(m, 'handleidingen', 'Handleiding'));

  const mdList = (items, dir) => items.map((i) => `- [${i.title}](${dir}${i.slug}.md): ${i.summary}`).join('\n');
  const recipeSections = (level, link) =>
    categories.map((c) => `${level} ${c.name}\n\n${c.text}\n\n${c.recipes.length ? mdList(c.recipes, link(c)) : 'Nog geen recepten.'}`).join('\n\n');

  write(
    'index.html',
    page({
      root: '',
      title: 'Cookbook · AI Voor Creatieve Denkers en Ontwerpers',
      description: SUMMARY,
      markdownHref: 'index.md',
      content: `<section class="hero">
<div>
<h1>Maak iets met AI</h1>
<p>${INTRO}</p>
<p><a href="handleidingen/index.html">Nieuw hier? Begin bij de handleidingen</a></p>
</div>
${figure('los', { stage: true })}
<nav class="jump" aria-label="Soorten recepten">
${categories.map((c) => `<a href="#${c.id}" data-field="${c.id}">${c.name}</a>`).join('\n')}
</nav>
</section>
<section id="recepten">
<h2 class="hidden-title">Recepten</h2>
${categories
  .map(
    (c) => `<section class="category" id="${c.id}" data-field="${c.id}">
<div class="about">
${figure(c.id)}
<h3>${c.name}</h3>
<p>${c.text}</p>
</div>
${c.recipes.length ? hand(c.recipes.map((r) => ({ ...r, href: `recepten/${c.id}/${r.slug}.html` })), figure(c.id)) : '<p class="empty">Nog geen recepten.</p>'}
</section>`,
  )
  .join('\n')}
</section>`,
    }),
  );
  write('index.md', `# Maak iets met AI\n\n${INTRO}\n\n[Handleidingen](handleidingen/index.md)\n\n${recipeSections('##', (c) => `recepten/${c.id}/`)}\n`);

  const manualsIntro = 'Zo richt je je werkplek in. Dit zijn geen recepten. Je doet dit om aan de slag te kunnen.';
  write(
    'handleidingen/index.html',
    page({
      root: '../',
      title: 'Handleidingen · Cookbook',
      description: manualsIntro,
      markdownHref: 'index.md',
      content: `<div class="column page">
<h1>Handleidingen</h1>
<p>${manualsIntro}</p>
${titles(manuals.map((m) => ({ ...m, href: `${m.slug}.html` })), 2)}
</div>`,
    }),
  );
  write('handleidingen/index.md', `# Handleidingen\n\n${manualsIntro}\n\n${mdList(manuals, '')}\n`);

  write(
    'llms.txt',
    `# Cookbook: AI Voor Creatieve Denkers en Ontwerpers

> ${SUMMARY} De studenten hebben weinig technische ervaring. Alle pagina's zijn in het Nederlands en staan ook als Markdown online.

Elk recept heeft de onderdelen Introductie, Ingrediënten, Variaties en Controle. Alle tekst in één bestand: ${url('llms-full.txt')}

Een \`\`\`prompt-blok met een regel --- is een invulprompt: boven die regel staan de keuzes (naam | soort: opties), eronder de prompt met {{ naam }} op de plek van elke keuze.

## Handleidingen (werkomgeving inrichten, geen recepten)

${mdList(manuals, url('handleidingen/'))}

${recipeSections('## Recepten:', (c) => url(`recepten/${c.id}/`))}
`,
  );
  write('llms-full.txt', `${full.join('\n---\n\n')}`);

  // Assets (the fonts are served from the site itself: no requests to other servers)
  const assets = path.join(outDir, 'assets');
  mkdirSync(assets, { recursive: true });
  for (const f of ['client.js', 'scaffold.js', 'styles.css', 'markdown.css', 'icon.svg']) cpSync(path.join(ROOT, 'src', f), path.join(assets, f));
  mkdirSync(path.join(assets, 'fonts'), { recursive: true });
  for (const family of ['bricolage-grotesque', 'atkinson-hyperlegible-next']) {
    const files = path.join(path.dirname(require.resolve(`@fontsource-variable/${family}/package.json`)), 'files');
    for (const set of ['latin', 'latin-ext']) {
      const name = `${family}-${set}-wght-normal.woff2`;
      cpSync(path.join(files, name), path.join(assets, 'fonts', name));
    }
  }
  const packageDist = (name) => path.join(path.dirname(require.resolve(`${name}/package.json`)), 'dist');
  if (usesMath) {
    const from = packageDist('katex');
    cpSync(path.join(from, 'katex.min.css'), path.join(assets, 'katex/katex.min.css'));
    cpSync(path.join(from, 'fonts'), path.join(assets, 'katex/fonts'), { recursive: true });
  }
  if (usesMermaid) {
    const from = packageDist('mermaid');
    cpSync(from, path.join(assets, 'mermaid'), {
      recursive: true,
      filter: (f) => f === from || f === path.join(from, 'mermaid.esm.min.mjs') || (f.startsWith(path.join(from, 'chunks', 'mermaid.esm.min')) && !f.endsWith('.map')) || f === path.join(from, 'chunks'),
    });
  }
  write('.nojekyll', '');
  return { recipes: categories.reduce((n, c) => n + c.recipes.length, 0), manuals: manuals.length };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  try {
    const { recipes, manuals } = build();
    console.log(`dist/: ${recipes} recipes, ${manuals} manuals`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
