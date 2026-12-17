// The only JavaScript on the site: the copy buttons, hands of cards, prompt scaffolds, the home page's moving dots and, on pages with
// one, Mermaid diagrams.
// Every page reads completely without it.

import { defaults, fill, parseScaffold, randomise } from './scaffold.js';

function say(button, text) {
  button.dataset.label ||= button.textContent;
  button.textContent = text;
  clearTimeout(button.timer);
  button.timer = setTimeout(() => (button.textContent = button.dataset.label), 2000);
}

async function copy(button, write) {
  try {
    await write();
    say(button, 'Gekopieerd');
  } catch {
    say(button, 'Kopiëren mislukt');
  }
}

// The home page's hands of cards: another order on every visit, and never the same card on top (the
// rightmost) twice in a row.
for (const list of document.querySelectorAll('.hand')) {
  const cards = [...list.children];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  const key = `top:${list.closest('.category').id}`;
  const href = (card) => card.querySelector('a').getAttribute('href');
  try {
    if (cards.length > 1 && href(cards.at(-1)) === sessionStorage.getItem(key)) cards.unshift(cards.pop());
    sessionStorage.setItem(key, href(cards.at(-1)));
  } catch {
    // No storage (blocked): the shuffle alone will do.
  }
  cards.forEach((card, i) => card.style.setProperty('--n', i - (cards.length - 1) / 2));
  list.append(...cards);
}

// Without a pointer to hover with, the first tap on a card shows its text and the second opens it.
if (matchMedia('(hover: none)').matches) {
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.hand li');
    for (const open of document.querySelectorAll('.hand li.open')) if (open !== card) open.classList.remove('open');
    if (card && !card.classList.contains('open')) {
      e.preventDefault();
      card.classList.add('open');
    }
  });
}

// Prompt scaffolds: the controls fill in the prompt below them, which is what "Kopieer" takes.
for (const box of document.querySelectorAll('.prompt.scaffold')) {
  const scaffold = parseScaffold(box.dataset.scaffold);
  const form = box.querySelector('.fields');
  const output = box.querySelector('code');
  let values = defaults(scaffold.fields);
  const controls = (name) => [...form.querySelectorAll('[data-name]')].filter((c) => c.dataset.name === name);

  const render = () => {
    output.textContent = fill(scaffold, values);
    for (const c of form.querySelectorAll('input[type=range]')) c.nextElementSibling.textContent = c.value;
  };
  const read = (name) => {
    const { kind } = scaffold.fields.find((f) => f.name === name);
    const all = controls(name);
    if (kind === 'multi') return all.filter((c) => c.checked).map((c) => c.value);
    return kind === 'switch' ? all[0].checked : all[0].value;
  };
  const write = () => {
    for (const f of scaffold.fields) {
      for (const c of controls(f.name)) {
        if (f.kind === 'multi') c.checked = values[f.name].includes(c.value);
        else if (f.kind === 'switch') c.checked = values[f.name];
        else c.value = values[f.name];
      }
    }
  };

  form.addEventListener('input', (e) => {
    values[e.target.dataset.name] = read(e.target.dataset.name);
    render();
  });
  const surprise = box.querySelector('.surprise');
  if (surprise) {
    surprise.hidden = false;
    surprise.addEventListener('click', () => {
      values = randomise(scaffold.fields, values);
      write();
      render();
    });
  }
  // A browser may restore what was typed before a reload.
  for (const f of scaffold.fields) values[f.name] = read(f.name);
  form.hidden = false;
  render();
}

for (const button of document.querySelectorAll('.prompt .copy')) {
  button.hidden = false;
  button.addEventListener('click', () => copy(button, () => navigator.clipboard.writeText(button.closest('.prompt').querySelector('code').textContent)));
}

for (const button of document.querySelectorAll('.copy-md')) {
  button.hidden = false;
  button.addEventListener('click', () =>
    copy(button, () => {
      // A ClipboardItem takes a promise: Safari only allows writing straight from the click.
      const text = fetch(button.dataset.md).then(async (r) => {
        if (!r.ok) throw new Error(r.status);
        return new Blob([await r.text()], { type: 'text/plain' });
      });
      return navigator.clipboard.write([new ClipboardItem({ 'text/plain': text })]);
    }),
  );
}

// The home page's dots: they settle into groups once, then follow the field you point at.
const stage = document.querySelector('#stage');
if (stage) {
  const figures = JSON.parse(stage.dataset.figures);
  const dots = stage.querySelectorAll('.dot');
  const show = (id) => {
    stage.dataset.field = id;
    figures[id].forEach((d, i) => {
      Object.assign(dots[i].style, { cx: `${d.x}px`, cy: `${d.y}px`, r: `${d.r}px`, opacity: d.o });
      dots[i].classList.toggle('hollow', d.hollow);
    });
    stage.querySelectorAll('.extra').forEach((g) => g.classList.toggle('on', g.dataset.for === id));
  };
  let chosen = false;
  for (const link of document.querySelectorAll('.jump a')) {
    for (const event of ['pointerenter', 'focus']) {
      link.addEventListener(event, () => {
        chosen = true;
        show(link.dataset.field);
      });
    }
  }
  setTimeout(() => chosen || show('clusteren'), 600);
}

if (document.querySelector('pre.mermaid')) {
  const { default: mermaid } = await import('./mermaid/mermaid.esm.min.mjs');
  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'default' });
  await mermaid.run({ querySelector: 'pre.mermaid' });
}
