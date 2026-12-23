// Markdown -> HTML with the docs' extended syntax:
// :::type[Title] admonitions, <Tabs>/<TabItem> and <Cards>/<Card> blocks, <Badge> pills, Shiki dual-theme code.
import MarkdownIt from 'markdown-it';
import { createHighlighter } from 'shiki';
import { icon } from './icons.mjs';

const LANG_ALIASES = {
  yml: 'yaml', sh: 'bash', shell: 'bash', dockerfile: 'docker',
  js: 'javascript', ts: 'typescript', conf: 'ini', text: 'txt', plaintext: 'txt',
};
const SHIKI_LANGS = ['yaml', 'bash', 'docker', 'java', 'properties', 'json', 'typescript',
  'javascript', 'css', 'markdown', 'sql', 'powershell', 'html', 'xml', 'ini', 'nginx', 'python', 'diff'];

let highlighter = null;
export async function initHighlighter() {
  highlighter = await createHighlighter({
    themes: ['github-light', 'github-dark'],
    langs: SHIKI_LANGS,
  });
}

function highlight(code, lang) {
  let l = (lang || '').toLowerCase();
  l = LANG_ALIASES[l] ?? l;
  if (!highlighter || !SHIKI_LANGS.includes(l)) l = 'txt';
  try {
    return highlighter.codeToHtml(code, {
      lang: l,
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light',
    });
  } catch {
    return null;
  }
}

export function createRenderer() {
  const md = new MarkdownIt({ html: true, linkify: true });

  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx];
    const info = (token.info || '').trim();
    const lang = info.split(/\s+/)[0] || '';
    // ```bash title="foo" support
    const titleMatch = info.match(/title="([^"]+)"/);
    const html = highlight(token.content.replace(/\n$/, ''), lang);
    const inner = html ?? `<pre class="shiki"><code>${escapeHtml(token.content)}</code></pre>`;
    const normalisedLang = LANG_ALIASES[lang.toLowerCase()] ?? lang.toLowerCase();
    const label = titleMatch
      ? `<span class="codeblock-title">${escapeHtml(titleMatch[1])}</span>`
      : normalisedLang && normalisedLang !== 'txt'
        ? `<span class="codeblock-lang">${escapeHtml(lang)}</span>`
        : '';
    return `<div class="codeblock">` +
      `<div class="codeblock-head">` + label +
      `<button class="codeblock-copy" type="button" aria-label="Copy code">` +
      `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>` +
      `</button></div>` +
      inner + `</div>\n`;
  };

  // heading anchors
  md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const next = tokens[idx + 1];
    if (next && next.type === 'inline' && ['h2', 'h3', 'h4'].includes(token.tag)) {
      const slug = slugify(plainText(next));
      const used = env.__anchors ?? (env.__anchors = new Map());
      let final = slug;
      let n = used.get(slug) ?? 0;
      if (n > 0) final = `${slug}-${n}`;
      used.set(slug, n + 1);
      token.attrSet('id', final);
      (env.headings ?? (env.headings = [])).push({ level: Number(token.tag[1]), id: final, text: plainText(next) });
      return `<${token.tag} id="${final}" class="anchor-heading">`;
    }
    return self.renderToken(tokens, idx, options);
  };
  md.renderer.rules.heading_close = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const open = tokens[idx - 2];
    if (open && open.attrGet && open.attrGet('id') && ['h2', 'h3', 'h4'].includes(token.tag)) {
      return `<a class="anchor-link" href="#${open.attrGet('id')}" aria-label="Direct link">#</a></${token.tag}>`;
    }
    return self.renderToken(tokens, idx, options);
  };

  return md;
}

// Badge text is left out so a pill in a heading doesn't change its anchor or ToC entry
function plainText(inlineToken) {
  if (!inlineToken.children) return inlineToken.content;
  let inBadge = false;
  return inlineToken.children.filter(t => {
    if (t.type === 'html_inline') inBadge = t.content.startsWith('<span class="badge"') || (inBadge && t.content !== '</span>');
    return !inBadge && (t.type === 'text' || t.type === 'code_inline');
  }).map(t => t.content).join('').trim();
}

export function slugify(text) {
  return text.toLowerCase().trim()
    .replace(/[^\w\- ]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const ADMONITION_ICONS = {
  note: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  tip: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z"/></svg>',
  info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8h.01M12 12v4"/></svg>',
  warning: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>',
  caution: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>',
  danger: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
};
const ADMONITION_LABELS = { note: 'Note', tip: 'Tip', info: 'Info', warning: 'Warning', caution: 'Caution', danger: 'Danger' };

// Pre-pass: convert the non-standard syntax into raw-HTML islands that
// markdown-it will pass through, recursing so inner markdown still renders.
export function preprocess(source, renderInner, resolveHref = (h) => h) {
  let out = source.replace(/\r\n?/g, '\n');
  // strip MDX imports
  out = out.replace(/^import\s+.*from\s+['"][^'"]+['"];?\s*$/gm, '');
  out = transformCards(out, renderInner, resolveHref);
  out = transformTabs(out, renderInner);
  out = transformAdmonitions(out, renderInner);
  out = transformBadges(out);
  out = transformVideos(out);
  // <details>/<summary> pass through natively; <br/> ok.
  return out;
}

// <Video id="YouTubeId" title="..." /> -> lazy 16:9 privacy-enhanced YouTube embed
function transformVideos(src) {
  return src.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((part, i) => i % 2 ? part
    : part.replace(/<Video\s+([^>]*?)\/>/g, (whole, attrs) => {
      const attr = (name) => (attrs.match(new RegExp(`${name}="([^"]*)"`)) || [])[1] || '';
      const id = attr('id');
      if (!/^[\w-]{11}$/.test(id)) return whole;
      const title = escapeHtml(attr('title') || 'Video');
      return `<figure class="video-figure"><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" ` +
        `title="${title}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" ` +
        `allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>` +
        `<figcaption>${title}</figcaption></figure>`;
    })).join('');
}

// <Badge>Login required</Badge> -> pill; code spans and fences are left alone
function transformBadges(src) {
  return src.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((part, i) => i % 2 ? part
    : part.replace(/<Badge>([^<]+)<\/Badge>/g, (_, text) => `<span class="badge">${escapeHtml(text.trim())}</span>`)).join('');
}

function transformAdmonitions(src, renderInner) {
  const lines = src.split('\n');
  const out = [];
  const stack = [];
  for (const line of lines) {
    const open = line.match(/^:::(note|tip|info|warning|caution|danger)(?:\[(.*?)\]?)?\s*(.*)$/);
    if (open) {
      stack.push({ type: open[1], title: (open[2] ?? open[3] ?? '').replace(/\]$/, '').trim(), lines: [] });
      continue;
    }
    if (/^:::\s*$/.test(line) && stack.length) {
      const adm = stack.pop();
      const type = adm.type;
      const title = adm.title || ADMONITION_LABELS[type];
      const inner = renderInner(adm.lines.join('\n'));
      const html = `<div class="admonition admonition-${type}">` +
        `<div class="admonition-heading">${ADMONITION_ICONS[type]}<span>${escapeHtml(title)}</span></div>` +
        `<div class="admonition-content">\n\n${inner}\n\n</div></div>`;
      if (stack.length) stack[stack.length - 1].lines.push(html);
      else out.push(html);
      continue;
    }
    if (stack.length) stack[stack.length - 1].lines.push(line);
    else out.push(line);
  }
  // Unclosed admonition: emit content as-is rather than dropping it.
  while (stack.length) {
    const adm = stack.shift();
    out.push(`:::${adm.type}${adm.title ? ' ' + adm.title : ''}`, ...adm.lines);
  }
  return out.join('\n');
}

// Finds balanced <Tag ...>...</Tag> blocks, tolerating same-tag nesting.
function findBalancedBlocks(src, tag) {
  const openRe = new RegExp(`<${tag}(\\s[^>]*)?>`, 'g');
  const anyRe = new RegExp(`<${tag}(\\s[^>]*)?>|</${tag}>`, 'g');
  const blocks = [];
  let m;
  while ((m = openRe.exec(src)) !== null) {
    anyRe.lastIndex = openRe.lastIndex;
    let depth = 1;
    let t;
    while (depth > 0 && (t = anyRe.exec(src)) !== null) {
      depth += t[0].startsWith('</') ? -1 : 1;
    }
    if (depth !== 0) break; // unbalanced: leave the rest untouched
    blocks.push({
      start: m.index,
      end: anyRe.lastIndex,
      attrs: m[1] ?? '',
      inner: src.slice(openRe.lastIndex, anyRe.lastIndex - `</${tag}>`.length),
    });
    openRe.lastIndex = anyRe.lastIndex;
  }
  return blocks;
}

// Strips the common leading indentation MDX allows inside JSX children,
// which plain markdown would otherwise read as an indented code block.
function dedent(src) {
  const lines = src.split('\n');
  let min = Infinity;
  for (const l of lines) {
    if (!l.trim()) continue;
    min = Math.min(min, l.match(/^ */)[0].length);
  }
  if (!isFinite(min) || min === 0) return src;
  return lines.map(l => l.slice(min)).join('\n');
}

function transformTabs(src, renderInner, state = { n: 0 }) {
  const blocks = findBalancedBlocks(src, 'Tabs');
  if (!blocks.length) return src;
  let out = '';
  let pos = 0;
  for (const block of blocks) {
    out += src.slice(pos, block.start);
    out += renderTabsBlock(block, renderInner, state);
    pos = block.end;
  }
  return out + src.slice(pos);
}

function renderTabsBlock(block, renderInner, state) {
  const groupId = (block.attrs.match(/groupId="([^"]+)"/) || [])[1] || `tabs-${state.n}`;
  const uid = `tabs-${state.n++}`;
  const items = findBalancedBlocks(block.inner, 'TabItem').map((b, i) => ({
    value: (b.attrs.match(/value="([^"]+)"/) || [])[1] || `tab-${i}`,
    label: (b.attrs.match(/label="([^"]+)"/) || [])[1] || `Tab ${i + 1}`,
    isDefault: /\bdefault\b/.test(b.attrs),
    content: dedent(b.inner),
  }));
  if (!items.length) return block.inner;
  const defaultIdx = Math.max(0, items.findIndex(i => i.isDefault));
  const tabs = items.map((it, i) =>
    `<button role="tab" class="tab-btn${i === defaultIdx ? ' active' : ''}" data-value="${escapeHtml(it.value)}" aria-selected="${i === defaultIdx}">${escapeHtml(it.label)}</button>`
  ).join('');
  const panels = items.map((it, i) =>
    `<div role="tabpanel" class="tab-panel${i === defaultIdx ? ' active' : ''}" data-value="${escapeHtml(it.value)}">\n\n${renderInner(it.content)}\n\n</div>`
  ).join('\n');
  // Only tab sets with an explicit groupId sync across the site; anonymous
  // ones would otherwise collide on a generated id shared between pages.
  const synced = /groupId="/.test(block.attrs);
  // variant="prominent" makes a pick-one setup choice harder to miss.
  const prominent = /variant="prominent"/.test(block.attrs);
  return `<div class="tabs${prominent ? ' tabs-prominent' : ''}" data-group="${escapeHtml(groupId)}" data-sync="${synced}" id="${uid}">` +
    `<div class="tab-list" role="tablist">${tabs}</div>${panels}</div>`;
}

// <Cards cols="3" compact><Card title="..." href="./x.md" icon="cloud" accent="cloud">text or links</Card></Cards>
// The title link stretches over the card; links in the body stay clickable.
function transformCards(src, renderInner, resolveHref) {
  const blocks = findBalancedBlocks(src, 'Cards');
  if (!blocks.length) return src;
  let out = '';
  let pos = 0;
  for (const block of blocks) {
    out += src.slice(pos, block.start);
    const cols = (block.attrs.match(/cols="(\d)"/) || [])[1] || '2';
    const cards = findBalancedBlocks(block.inner, 'Card').map((b) => {
      const attr = (name) => (b.attrs.match(new RegExp(`${name}="([^"]*)"`)) || [])[1] || '';
      const title = escapeHtml(attr('title'));
      const link = attr('href') ? resolveHref(attr('href')) : '';
      const body = b.inner.trim() ? renderInner(dedent(b.inner).trim()) : '';
      return `<div class="card${link ? ' card-link' : ''}"${attr('accent') ? ` data-accent="${escapeHtml(attr('accent'))}"` : ''}>` +
        (attr('icon') ? `<span class="card-icon">${icon(attr('icon'), 20)}</span>` : '') +
        `<div class="card-title">${link ? `<a href="${escapeHtml(link)}">${title}</a>` : title}</div>` +
        (body ? `<div class="card-body">${body}</div>` : '') +
        `</div>`;
    });
    const compact = /\bcompact\b/.test(block.attrs) ? ' cards-compact' : '';
    out += `<div class="cards cards-${cols}${compact}">${cards.join('')}</div>\n`;
    pos = block.end;
  }
  return out + src.slice(pos);
}
