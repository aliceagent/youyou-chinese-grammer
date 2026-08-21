import { $, $$, el, esc, shuffle, store, say, markYou } from './util.js?v4';
import { vocab, sentences } from './../data/lesson.js?v4';
import * as audio from './audio.js?v4';

const sById = Object.fromEntries(sentences.map(s => [s.id, s]));

/* which dialogue sentence best illustrates a vocab item */
function exampleFor(v) {
  return sentences.find(s => s.zh.includes(v.zh)) || null;
}

function buildDeck(kind) {
  if (kind === 'vocab') {
    return vocab.map(v => {
      const ex = exampleFor(v);
      return {
        id: 'v-' + v.id,
        front: { zh: v.zh, py: v.py },
        back: { zh: v.zh, py: v.py, en: v.en, note: v.note || (v.mw ? 'Measure word: ' + v.mw : '') },
        audio: ex ? ex.id : null,
        tag: v.pos
      };
    });
  }
  if (kind === 'sent') {
    return sentences.filter(s => s.zh.includes('又') && s.id !== 'a01' && s.id !== 'a25').map(s => ({
      id: 's-' + s.id,
      front: { en: s.en },
      back: { zh: s.zh, py: s.py, en: s.en },
      audio: s.id,
      tag: 'say it in Chinese'
    }));
  }
  // listening: audio on the front, meaning on the back
  return sentences.filter(s => s.zh.includes('又')).map(s => ({
    id: 'l-' + s.id,
    front: { listen: true },
    back: { zh: s.zh, py: s.py, en: s.en },
    audio: s.id,
    tag: 'listen first'
  }));
}

let deck = [], i = 0, kind = 'vocab', flipped = false, done = new Set();

function save() { store.set('deck.' + kind, [...done]); }
function load() { done = new Set(store.get('deck.' + kind, [])); }

/**
 * The head row owns the tag and the speaker; the body owns the text. Keeping
 * them in separate grid rows means a long sentence can never wrap underneath
 * the speaker, whatever the card or viewport size.
 */
function faceHTML(f, card) {
  const head = `<div class="fc-head">` +
    (card.tag ? `<span class="fc-tag">${esc(card.tag)}</span>` : `<span></span>`) +
    (f.zh ? `<span class="fc-hear say" data-speak="${esc(f.zh)}" title="Hear it"></span>` : '') +
    `</div>`;

  if (f.listen) {
    return `<div class="fc-head"><span class="fc-tag">${esc(card.tag)}</span></div>` +
           `<div class="fc-body"><div class="fc-zh" style="font-size:2.6rem">🔊</div>` +
           `<div class="fc-en">Press <b>P</b> or tap the speaker, then flip.</div></div>`;
  }
  return head + `<div class="fc-body">` +
    (f.zh ? `<div class="fc-zh">${markYou(f.zh)}</div>` : '') +
    (f.py ? `<div class="fc-py">${esc(f.py)}</div>` : '') +
    (f.en ? `<div class="fc-en">${esc(f.en)}</div>` : '') +
    (f.note ? `<div class="fc-note">${esc(f.note)}</div>` : '') +
    `</div>`;
}

function render() {
  const wrap = $('#flashcard');
  const remaining = deck.filter(c => !done.has(c.id));
  $('#deck-count').textContent = `${done.size} / ${deck.length}`;

  if (!remaining.length) {
    wrap.classList.remove('flip');
    $('#fc-front').innerHTML = `<div class="fc-zh">🎉</div><div class="fc-en">Deck complete</div>`;
    $('#fc-back').innerHTML = '';
    $('#grades').hidden = true;
    $('#deckdone').hidden = false;
    $('#deckdone').innerHTML = `<h4>又快又好！</h4><p>You cleared all ${deck.length} cards in this deck.</p>`;
    return;
  }
  $('#deckdone').hidden = true;

  if (i >= remaining.length) i = 0;
  if (i < 0) i = remaining.length - 1;
  const card = remaining[i];

  flipped = false;
  wrap.classList.remove('flip');
  $('#grades').hidden = true;
  $('#fc-front').innerHTML = faceHTML(card.front, card) + `<div class="fc-hint">click to flip</div>`;
  $('#fc-back').innerHTML = faceHTML(card.back, card);

  wrap.dataset.card = card.id;
  wrap.dataset.audio = card.audio || '';

  if (card.front.listen && card.audio) audio.play(card.audio);
}

function flip() {
  const wrap = $('#flashcard');
  flipped = !flipped;
  wrap.classList.toggle('flip', flipped);
  audio.sfx('card_lift', 0.3);
  $('#grades').hidden = !flipped;
  if (flipped) {
    // hearing the line as the answer appears is the point of every deck
    if (wrap.dataset.audio) audio.play(wrap.dataset.audio);
    say('Card flipped');
  }
}

function grade(ok) {
  const id = $('#flashcard').dataset.card;
  if (ok) { done.add(id); audio.sfx('quiz_sparkle', 0.3); }
  else { i++; }
  save();
  render();
}

export function initCards() {
  load();
  deck = shuffle(buildDeck(kind));
  render();

  $('#flashcard').addEventListener('click', flip);
  $('#flashcard').addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
  });

  $('#card-next').addEventListener('click', () => { i++; render(); });
  $('#card-prev').addEventListener('click', () => { i--; render(); });
  $('#g-again').addEventListener('click', () => grade(false));
  $('#g-got').addEventListener('click', () => grade(true));
  $('#deck-shuffle').addEventListener('click', () => { deck = shuffle(deck); i = 0; render(); });
  $('#deck-reset').addEventListener('click', () => {
    done = new Set(); save(); i = 0; deck = shuffle(deck); render();
  });

  $$('#deck-tabs button').forEach(b => {
    b.addEventListener('click', () => {
      $$('#deck-tabs button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      kind = b.dataset.deck;
      load();
      deck = shuffle(buildDeck(kind));
      i = 0;
      render();
    });
  });

  document.addEventListener('keydown', e => {
    const sec = $('#cards');
    const r = sec.getBoundingClientRect();
    const visible = r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4;
    if (!visible || /input|textarea|select/i.test(document.activeElement.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') { i++; render(); }
    else if (e.key === 'ArrowLeft') { i--; render(); }
    else if (e.key.toLowerCase() === 'p') {
      const a = $('#flashcard').dataset.audio;
      if (a) audio.play(a);
    }
  });
}
