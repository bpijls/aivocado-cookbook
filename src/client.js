// The only JavaScript on the site: the copy buttons, the home page's moving dots and, on pages with
// one, Mermaid diagrams.
// Every page reads completely without it.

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
