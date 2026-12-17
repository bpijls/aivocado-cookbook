// Markdown renderer, copied from Noted (tools-ict/study-tools/noted, src/methods/markdown/md.js)
// without the note-taking parts (form fields, saved task boxes, pasted images). Raw HTML is off.
//
// On top of CommonMark (+ tables, strikethrough, linkify, line breaks as typed):
//   admonitions     !!! note "Title" / ??? tip (folded) / ???+ tip (open), content indented 4 spaces
//   math            $x$ inline, $$ y=ax+b $$ on one line or as a block
//   task lists      - [ ] / - [x]
//   ```mermaid      diagrams, drawn in the browser
//   ```prompt       a prompt the reader can copy

import MarkdownIt from 'markdown-it';

// → { front: the YAML lines or null, body }
export function splitFrontMatter(text) {
  const m = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
  if (!m) return { front: null, body: text };
  return { front: m[1], body: text.slice(m[0].length) };
}

// ── Task lists ─────────────────────────────────────────────────────────────

function taskLists(md) {
  md.core.ruler.after('inline', 'task_lists', (state) => {
    const t = state.tokens;
    for (let i = 2; i < t.length; i++) {
      if (t[i].type !== 'inline' || t[i - 1].type !== 'paragraph_open' || t[i - 2].type !== 'list_item_open') continue;
      const first = t[i].children[0];
      const m = first && first.type === 'text' && /^\[([ xX])\][ \t]/.exec(first.content);
      if (!m) continue;
      first.content = first.content.slice(m[0].length);
      const box = new state.Token('task', 'input', 0);
      box.meta = { checked: m[1] !== ' ' };
      t[i].children.unshift(box);
      t[i - 2].attrJoin('class', 'task-item');
    }
  });
  md.renderer.rules.task = (tokens, idx) => {
    const { checked } = tokens[idx].meta;
    return `<input type="checkbox" class="task" aria-label="Afvinken"${checked ? ' checked' : ''}> `;
  };
}

// ── Admonitions ────────────────────────────────────────────────────────────

// Kinds as in MkDocs Material; anything else looks like a note.
const KINDS = {
  note: 'note', seealso: 'note',
  abstract: 'abstract', summary: 'abstract', tldr: 'abstract',
  info: 'info', todo: 'info',
  tip: 'tip', hint: 'tip', important: 'tip',
  success: 'success', check: 'success', done: 'success',
  question: 'question', help: 'question', faq: 'question',
  warning: 'warning', caution: 'warning', attention: 'warning',
  failure: 'failure', fail: 'failure', missing: 'failure',
  danger: 'danger', error: 'danger',
  bug: 'bug',
  example: 'example',
  quote: 'quote', cite: 'quote',
};
export const admonitionKind = (kind) => KINDS[kind] || 'note';

const ADMONITION = /^(!!!|\?\?\?\+?)[ \t]+([\w-]+)(?:[ \t]+"(.*)")?[ \t]*$/;

function admonitions(md) {
  function rule(state, startLine, endLine, silent) {
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    const m = ADMONITION.exec(state.src.slice(state.bMarks[startLine] + state.tShift[startLine], state.eMarks[startLine]));
    if (!m) return false;
    if (silent) return true;
    let last = startLine;
    for (let next = startLine + 1; next < endLine; next++) {
      if (state.isEmpty(next)) continue;
      if (state.sCount[next] - state.blkIndent < 4) break;
      last = next;
    }
    const kind = m[2].toLowerCase();
    const title = m[3] ?? kind.charAt(0).toUpperCase() + kind.slice(1);
    const old = { parent: state.parentType, max: state.lineMax, indent: state.blkIndent };
    const open = state.push('admonition_open', 'div', 1);
    open.block = true;
    open.map = [startLine, last + 1];
    open.meta = { kind: admonitionKind(kind), title, fold: m[1] === '!!!' ? null : m[1] === '???' ? 'closed' : 'open' };
    state.parentType = 'admonition';
    state.lineMax = last + 1;
    state.blkIndent += 4;
    state.md.block.tokenize(state, startLine + 1, last + 1);
    state.blkIndent = old.indent;
    state.lineMax = old.max;
    state.parentType = old.parent;
    state.push('admonition_close', 'div', -1).meta = open.meta;
    state.line = last + 1;
    return true;
  }
  md.block.ruler.before('fence', 'admonition', rule, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
  const esc = md.utils.escapeHtml;
  md.renderer.rules.admonition_open = (tokens, idx) => {
    const { kind, title, fold } = tokens[idx].meta;
    if (!fold) return `<div class="admonition adm-${kind}">${title ? `<p class="admonition-title">${esc(title)}</p>` : ''}\n`;
    return `<details class="admonition adm-${kind}"${fold === 'open' ? ' open' : ''}><summary class="admonition-title">${esc(title || kind)}</summary>\n`;
  };
  md.renderer.rules.admonition_close = (tokens, idx) => (tokens[idx].meta.fold ? '</details>\n' : '</div>\n');
}

// ── Math ───────────────────────────────────────────────────────────────────

function math(md) {
  // $$…$$ starting a line: on one line (`$$ y=ax+b $$`) or up to a line that ends with $$.
  function block(state, startLine, endLine, silent) {
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    const first = state.src.slice(state.bMarks[startLine] + state.tShift[startLine], state.eMarks[startLine]);
    if (!first.startsWith('$$')) return false;
    const rest = first.slice(2);
    let content;
    let last = startLine;
    if (/\$\$\s*$/.test(rest) && rest.trim().length > 2) content = rest.replace(/\$\$\s*$/, '');
    else {
      const lines = [rest];
      let closed = false;
      for (let next = startLine + 1; next < endLine; next++) {
        const line = state.src.slice(state.bMarks[next] + state.tShift[next], state.eMarks[next]);
        if (/\$\$\s*$/.test(line)) {
          lines.push(line.replace(/\$\$\s*$/, ''));
          last = next;
          closed = true;
          break;
        }
        lines.push(line);
      }
      if (!closed) return false;
      content = lines.join('\n');
    }
    if (silent) return true;
    const t = state.push('math_block', 'div', 0);
    t.block = true;
    t.content = content.trim();
    t.map = [startLine, last + 1];
    state.line = last + 1;
    return true;
  }

  // $$…$$ or $…$ inside a line. A single $ needs no space inside it and no digit after it, so
  // "costs $5 and $10" stays text.
  function inline(state, silent) {
    const src = state.src;
    const start = state.pos;
    if (src[start] !== '$') return false;
    const display = src[start + 1] === '$';
    const open = display ? 2 : 1;
    let end = start + open;
    for (;;) {
      end = src.indexOf(display ? '$$' : '$', end);
      if (end < 0) return false;
      if (src[end - 1] !== '\\') break;
      end += 1;
    }
    const content = src.slice(start + open, end);
    if (!content.trim()) return false;
    if (!display && (/^\s|\s$/.test(content) || /\d/.test(src[end + 1] || ''))) return false;
    if (!silent) {
      const t = state.push(display ? 'math_display' : 'math_inline', 'span', 0);
      t.content = content.trim();
    }
    state.pos = end + open;
    return true;
  }

  md.block.ruler.before('fence', 'math_block', block, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
  md.inline.ruler.before('escape', 'math_inline', inline);
  const tex = (content, display, env) => {
    if (env.renderMath) return env.renderMath(content, display);
    return `<code class="math">${md.utils.escapeHtml(content)}</code>`;
  };
  md.renderer.rules.math_inline = (t, i, _o, env) => tex(t[i].content, false, env);
  md.renderer.rules.math_display = (t, i, _o, env) => tex(t[i].content, true, env);
  md.renderer.rules.math_block = (t, i, _o, env) => `<div class="math-block">${tex(t[i].content, true, env)}</div>\n`;
}

// ── Links, images, code ────────────────────────────────────────────────────

// A link to another page's Markdown file goes to that page (the .md files stay readable as they are).
export const pageHref = (href) => (/^(?![a-z][a-z0-9+.-]*:|\/\/)[^#?]+\.md(?=$|#|\?)/i.test(href) ? href.replace(/\.md(?=$|#|\?)/i, '.html') : href);

function extras(md) {
  const image = md.renderer.rules.image;
  md.renderer.rules.image = (tokens, idx, opts, env, self) => {
    tokens[idx].attrSet('loading', 'lazy');
    return image(tokens, idx, opts, env, self);
  };
  const link = md.renderer.rules.link_open || ((tokens, idx, opts, _env, self) => self.renderToken(tokens, idx, opts));
  md.renderer.rules.link_open = (tokens, idx, opts, env, self) => {
    const href = tokens[idx].attrGet('href') || '';
    if (/^(https?:)?\/\//i.test(href)) {
      tokens[idx].attrSet('target', '_blank');
      tokens[idx].attrSet('rel', 'noopener noreferrer');
    } else tokens[idx].attrSet('href', pageHref(href));
    return link(tokens, idx, opts, env, self);
  };

  const fence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, idx, opts, env, self) => {
    const t = tokens[idx];
    const lang = t.info.trim().toLowerCase();
    const esc = md.utils.escapeHtml;
    if (lang === 'mermaid') return `<pre class="mermaid">${esc(t.content.trim())}</pre>\n`;
    // The button stays hidden without JavaScript (client.js shows it).
    if (lang === 'prompt')
      return `<figure class="prompt"><figcaption><span>Prompt</span><button type="button" class="copy" hidden>Kopieer</button></figcaption><pre><code>${esc(t.content.replace(/\n$/, ''))}</code></pre></figure>\n`;
    return fence(tokens, idx, opts, env, self);
  };
}

// opts.highlight(code, lang) → HTML or ''.
export function createMd({ highlight } = {}) {
  const md = new MarkdownIt({ html: false, linkify: true, breaks: true, highlight });
  md.use(admonitions).use(math).use(taskLists).use(extras);
  return md;
}
