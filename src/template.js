// Page layouts. Every link is relative (`root` leads back to the site's top), so the site works
// under any path, such as GitHub Pages' /<repo>/.

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function page({ root, title, description, markdownHref, content, math, field }) {
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="alternate" type="text/markdown" href="${markdownHref}">
<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
${math ? `<link rel="stylesheet" href="${root}assets/katex/katex.min.css">\n` : ''}<link rel="stylesheet" href="${root}assets/styles.css">
<link rel="stylesheet" href="${root}assets/markdown.css">
<script type="module" src="${root}assets/client.js"></script>
</head>
<body${field ? ` data-field="${field}"` : ''}>
<a class="skip" href="#inhoud">Naar de inhoud</a>
<header class="site">
<a class="brand" href="${root}index.html"><img src="${root}assets/icon.svg" alt="" width="28" height="28">Cookbook</a>
<nav>
<a href="${root}index.html#recepten">Recepten</a>
<a href="${root}handleidingen/index.html">Handleidingen</a>
</nav>
</header>
<main id="inhoud">
${content}
</main>
<footer class="site">
<p>Minor AI Voor Creatieve Denkers en Ontwerpers</p>
<p>Voor AI-assistenten: <a href="${root}llms.txt">llms.txt</a></p>
</footer>
</body>
</html>
`;
}

export const copyPage = (markdownHref) => `<p class="page-tools">
<button type="button" class="copy-md" data-md="${markdownHref}" hidden>Kopieer als Markdown</button>
<a href="${markdownHref}">Bekijk als Markdown</a>
</p>`;

export const titles = (items, h) =>
  `<ul class="titles">\n${items.map((i) => `<li><a href="${i.href}"><h${h}>${esc(i.title)}</h${h}><p>${esc(i.summary)}</p></a></li>`).join('\n')}\n</ul>`;

// A field's recipes held like a hand of cards: each shows `back` until pointed at. --n is the card's
// place from the middle of the fan; client.js shuffles the cards and numbers them again.
export const hand = (items, back) =>
  `<ul class="hand" style="--count:${items.length}">\n${items
    .map((i, n) => `<li style="--n:${n - (items.length - 1) / 2}"><a href="${i.href}"><span class="hit"></span><span class="card"><span class="back">${back}</span><span class="face"><h4>${esc(i.title)}</h4><p>${esc(i.summary)}</p></span></span></a></li>`)
    .join('\n')}\n</ul>`;
