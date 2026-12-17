# CLAUDE.md

## What this is

A static, Dutch-language site with AI making assignments ("recepten") for students of the minor
*AI Voor Creatieve Denkers en Ontwerpers* (AIvocado), who have little technical background. Plus
manuals ("handleidingen") for setting up their working environment, which are not recipes.

```
content/*.md → scripts/build.js (checks + markdown-it) → dist/ (html, raw .md, llms.txt) → GitHub Pages
```

Live: <https://ai.vocado.nl/> (public repo `bpijls/aivocado-cookbook`; a push to `main` publishes).

No backend and no framework, so it does not use the docker/FastAPI/React template.

## Language rule

The site's name "Cookbook" and the words "recept" and "ingrediënten" are fine. Use **no other
cooking language** in navigation, headings, copy or content unless the user explicitly asks.

## Running the stack

```bash
docker compose up -d --build     # https://cookbook.paws.home; rebuild after every change
docker compose down
npm run build                    # just dist/
npm run preview                  # build + http://localhost:4173
```

Env: `SITE_URL` (absolute links in llms.txt), `APP_DOMAIN`, `CADDY_NETWORK`. The Pages workflow
(`.github/workflows/pages.yml`, GitHub-hosted runners) sets `SITE_URL` itself.

## Tests

```bash
npm run lint
npm run test     # tests/build.test.js: recipe format, renderer, all links of the real content
```

## Architecture

```
content/recepten/<category>/*.md   one recipe per file; the folder is the category
content/handleidingen/*.md         manuals; optional `volgorde` in front matter
content/_sjabloon.md               author template, not published
scripts/build.js                   read, check, render, write dist/; CATEGORIES and home page text
src/markdown.js                    renderer copied from Noted (hva/edu-apps/noted)
src/markdown.css                   its styles, copied from Noted
src/template.js                    HTML layout, header, footer, cards
src/scaffold.js                    prompt scaffolds: parse, check, fill (build and browser)
src/figures.js                     the dot figure of each field (home, recipe header)
src/styles.css                     colour tokens (light/dark) and site layout
src/client.js                      copy buttons, Mermaid
```

## Key constraints

- Front matter needs `titel`. A recipe's `##` headings are Introductie, Ingrediënten, (extra
  sections), Variaties, Controle; the build fails otherwise.
- A ```` ```prompt ```` block with a `---` line is a scaffold (syntax in README.md); without it, a plain
  prompt. `.md` files keep the source. Without JavaScript the choices show in place as `[a / b]`.
- "Controle" is a self-check for the student.
- The first paragraph of a page is its summary (cards, meta description, llms.txt).
- A single newline in Markdown is a line break (as in Noted): one line per paragraph.
- All links in the output are relative, so the site also works under `/<repo>/`. The custom domain `ai.vocado.nl` is set in the repo's Pages settings; DNS is a CNAME to `bpijls.github.io.` at TransIP.
- Every page must read completely without JavaScript; raw HTML in Markdown stays off.
- Keep checklists tight (no blank lines between items), or the box loses its hanging indent.
