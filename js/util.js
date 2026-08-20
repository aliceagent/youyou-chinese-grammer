import { tokenize } from './../data/dict.js?v2';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}

/** Escape text before it goes anywhere near innerHTML. */
export function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/**
 * Render Chinese as hoverable word tokens, keeping the film's coral 又 badge.
 * Every token carries the word it belongs to, so hovering one character of
 * 西瓜 reports "watermelon" rather than "west".
 */
export function markYou(zh) {
  return tokenize(String(zh)).map(t => {
    if (t.word === null) return esc(t.text);
    // deliberately not focusable: one tab stop per character would wreck
    // keyboard navigation. The containing block stays focusable instead.
    const cls = 'tok' + (t.word === '又' ? ' you' : '');
    return `<span class="${cls}" data-w="${esc(t.word)}">${esc(t.text)}</span>`;
  }).join('');
}

/** The three-tier sentence block used everywhere on the page. */
export function sentHTML(s, { you = true } = {}) {
  const zh = you ? markYou(s.zh) : esc(s.zh);
  return `<span class="sent-zh">${zh}</span>` +
         (s.py ? `<span class="sent-py">${esc(s.py)}</span>` : '') +
         (s.en ? `<span class="sent-en">${esc(s.en)}</span>` : '');
}

export const fmt = t => {
  if (!isFinite(t)) t = 0;
  const m = Math.floor(t / 60), s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
};

export const shuffle = a => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

export const store = {
  get(k, d) {
    try { const v = localStorage.getItem('yy.' + k); return v ? JSON.parse(v) : d; }
    catch { return d; }
  },
  set(k, v) {
    try { localStorage.setItem('yy.' + k, JSON.stringify(v)); } catch { /* private mode */ }
  },
  del(k) {
    try { localStorage.removeItem('yy.' + k); } catch { /* ignore */ }
  }
};

let toastT;
export function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2200);
}

export function say(msg) {
  const l = $('#live');
  if (l) l.textContent = msg;
}
