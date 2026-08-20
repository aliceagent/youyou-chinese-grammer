import { $, el, esc } from './util.js?v2';
import { lookup } from './../data/dict.js?v2';
import { speak } from './speak.js?v2';

/**
 * Hover (or tap) any Chinese token to see the word it belongs to, its pinyin,
 * its English, and a button to hear it. Tokens are produced by markYou() in
 * util.js, so a multi-character word is one token and reports as a whole.
 */

let card = null, hideT = null, current = null;

function build() {
  card = el('div', 'hovercard');
  card.hidden = true;
  card.innerHTML =
    `<button class="hc-play" type="button" aria-label="Hear this word">🔊</button>
     <div class="hc-body">
       <div class="hc-zh"></div>
       <div class="hc-py"></div>
       <div class="hc-en"></div>
     </div>`;
  document.body.appendChild(card);

  card.addEventListener('mouseenter', () => clearTimeout(hideT));
  card.addEventListener('mouseleave', hide);
  card.querySelector('.hc-play').addEventListener('click', e => {
    e.stopPropagation();
    if (current) speak(current, card);
  });
}

function place(tok) {
  const r = tok.getBoundingClientRect();
  card.hidden = false;
  // measure, then decide which side it fits on
  const cw = card.offsetWidth, chh = card.offsetHeight;
  let left = r.left + r.width / 2 - cw / 2 + scrollX;
  left = Math.max(8 + scrollX, Math.min(left, scrollX + innerWidth - cw - 8));
  let top = r.top + scrollY - chh - 10;
  card.classList.remove('below');
  if (r.top - chh - 10 < 0) {            // no room above — flip under the word
    top = r.bottom + scrollY + 10;
    card.classList.add('below');
  }
  card.style.left = left + 'px';
  card.style.top = top + 'px';
}

function show(tok) {
  const w = tok.dataset.w;
  if (!w) return;
  clearTimeout(hideT);
  const e = lookup(w);
  current = w;
  card.querySelector('.hc-zh').textContent = e.zh;
  card.querySelector('.hc-py').textContent = e.py;
  card.querySelector('.hc-en').textContent = e.en || '—';
  place(tok);
  card.classList.add('on');
}

function hide() {
  hideT = setTimeout(() => {
    card.classList.remove('on');
    card.hidden = true;
    current = null;
  }, 140);
}

export function initHoverCard() {
  build();

  document.addEventListener('mouseover', e => {
    const t = e.target.closest('.tok');
    if (t) show(t);
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest('.tok') && !e.relatedTarget?.closest?.('.hovercard')) hide();
  });

  /**
   * Touch devices get no hover, so a tap opens the card — but only when the
   * word is not inside a control. Tokens sit inside quiz options, transcript
   * rows and chips, and those must keep working exactly as before.
   */
  document.addEventListener('click', e => {
    const t = e.target.closest('.tok');
    if (!t) { if (!e.target.closest('.hovercard')) hide(); return; }
    if (t.closest('button, a, select, input, [role="button"]')) return;
    show(t);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') hide();
  });
  addEventListener('scroll', () => { if (current) hide(); }, { passive: true });
}
