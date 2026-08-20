import { sentences } from './../data/lesson.js?v2';
import * as audio from './audio.js?v2';
import { toast, say } from './util.js?v2';

/**
 * Click-to-hear on every piece of Chinese on the page.
 *
 * The film gave us 25 recorded sentences and nothing smaller, so anything that
 * is not one of those lines (single words, pattern tiles, sentences the learner
 * builds) is spoken by the browser's Chinese voice. A recording always wins when
 * the text matches a line exactly — those are the real voices from the film.
 *
 * Rather than hand-placing a speaker on every template, anything carrying
 * data-speak gets one injected, and loose Chinese inside prose is wrapped
 * automatically. A MutationObserver repeats that for content rendered later
 * (quiz questions, flashcards, builder output).
 */

const recorded = new Map(sentences.map(s => [norm(s.zh), s.id]));
const CJK = /[一-鿿]+[一-鿿　-〿]*/g;

const PROSE = [
  '.rule p', '.c-diff', '.m-why', '.chipnote', '.qz-fb', '.fc-note',
  '.bnote', '.an-note', '.an-gloss', '.rule h4', '.contrast h4', '.lede',
  '.qz-ask', '.rev', '.deckdone p', '.h2', '.h3'
].join(',');

function norm(s) {
  return String(s).replace(/[\s“”"'。！!？?，,、：:；;（）()．.]/g, '');
}

let voice = null, warned = false;

function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  if (!vs.length) return;
  voice = vs.find(v => /^zh[-_]?(CN|Hans)/i.test(v.lang)) ||
          vs.find(v => /^zh/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.addEventListener('voiceschanged', pickVoice);
}

export function speak(text, el) {
  const id = recorded.get(norm(text));
  if (id) { flash(el); return audio.play(id); }

  if (!('speechSynthesis' in window)) return nudge();
  speechSynthesis.cancel();
  audio.stop();
  if (!voice) pickVoice();
  if (!voice) return nudge();

  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang || 'zh-CN';
  u.rate = 0.85;                     // a touch slower than native pace
  speechSynthesis.speak(u);
  flash(el);
  say('Speaking: ' + text);
}

function nudge() {
  if (warned) return;
  warned = true;
  toast('No Chinese voice in this browser — the 25 film lines still play.');
}

function flash(el) {
  if (!el) return;
  el.classList.add('speaking');
  setTimeout(() => el.classList.remove('speaking'), 800);
}

/* ---------- give every speakable thing a visible button ---------- */

function addButton(el) {
  if (el.querySelector(':scope > .spk') || el.querySelector(':scope > .abtn')) return;
  const b = document.createElement('span');
  b.className = 'spk';
  b.textContent = '🔊';
  b.setAttribute('aria-hidden', 'true');
  // the speaker only ever speaks — it must not also flip the flashcard,
  // pick the builder tile, or answer the quiz question it sits inside
  b.addEventListener('click', e => {
    e.stopPropagation();
    e.preventDefault();
    speak(el.dataset.speak, el);
  });
  el.appendChild(b);
}

/** Wrap bare Chinese inside explanatory prose so it can be heard too. */
function wrapProse(node) {
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
    acceptNode(t) {
      if (!t.nodeValue || !/[一-鿿]/.test(t.nodeValue)) return NodeFilter.FILTER_REJECT;
      if (t.parentElement.closest('[data-speak], .say, .spk')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const hits = [];
  while (walker.nextNode()) hits.push(walker.currentNode);

  hits.forEach(t => {
    const frag = document.createDocumentFragment();
    let last = 0;
    t.nodeValue.replace(CJK, (m, i) => {
      if (i > last) frag.appendChild(document.createTextNode(t.nodeValue.slice(last, i)));
      const s = document.createElement('span');
      s.className = 'say inline';
      s.dataset.speak = m;
      s.tabIndex = 0;
      s.setAttribute('role', 'button');
      s.title = 'Hear it';
      s.textContent = m;
      frag.appendChild(s);
      last = i + m.length;
      return m;
    });
    if (last < t.nodeValue.length) frag.appendChild(document.createTextNode(t.nodeValue.slice(last)));
    t.parentNode.replaceChild(frag, t);
  });
}

let observer = null;

function enhance(root = document) {
  if (observer) observer.disconnect();

  root.querySelectorAll(PROSE).forEach(p => {
    if (p.dataset.cjkDone) return;
    p.dataset.cjkDone = '1';
    wrapProse(p);
  });

  root.querySelectorAll('[data-speak]').forEach(el => {
    if (el.dataset.spkDone) return;
    el.dataset.spkDone = '1';
    if (!el.classList.contains('inline')) addButton(el);
  });

  if (observer) observer.observe(document.body, { childList: true, subtree: true });
}

/* ---------- boot ---------- */

export function initSpeak() {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-speak]');
    if (!t) return;
    // don't hijack a real control that merely sits inside a speakable block
    const ctl = e.target.closest('button, a, select, input');
    if (ctl && ctl !== t && !ctl.classList.contains('spk')) return;
    speak(t.dataset.speak, t);
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = document.activeElement;
    if (t && t.matches('[data-speak][tabindex]')) {
      e.preventDefault();
      speak(t.dataset.speak, t);
    }
  });

  let queued = false;
  observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; enhance(); });
  });

  enhance();
  observer.observe(document.body, { childList: true, subtree: true });
}
